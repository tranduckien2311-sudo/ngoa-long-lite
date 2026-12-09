import { TROOPS, getTroopCounterMultiplier } from '../data/troops';
import {
  BattleEvent,
  BattleEventEffect,
  BattleResult,
  BattleUnit,
  DamageType,
  TargetScope,
} from '../types/game';

const MAX_ROUNDS = 30;
const MAX_MORALE = 300;
const INITIAL_MORALE = 50;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function cloneUnits(units: BattleUnit[]): BattleUnit[] {
  return units.map((u) => ({ ...u, skill: { ...u.skill } }));
}

function getRow(slot: number): number {
  return Math.floor(slot / 3);
}

function getCol(slot: number): number {
  return slot % 3;
}

/**
 * Find primary target in enemy formation:
 * 1. Check same lane (row) front-to-back (col 0 -> 1 -> 2)
 * 2. Otherwise check lanes 0 -> 1 -> 2 front-to-back
 */
function findPrimaryEnemy(attacker: BattleUnit, enemies: BattleUnit[]): BattleUnit | null {
  const alive = enemies.filter((e) => e.alive);
  if (alive.length === 0) return null;

  const myRow = getRow(attacker.slot);
  const sameRow = alive
    .filter((e) => getRow(e.slot) === myRow)
    .sort((a, b) => getCol(a.slot) - getCol(b.slot));
  if (sameRow.length > 0) return sameRow[0];

  // Fallback: top-to-bottom lane order, front-most first
  const sorted = [...alive].sort((a, b) => {
    const rowDiff = getRow(a.slot) - getRow(b.slot);
    if (rowDiff !== 0) return rowDiff;
    return getCol(a.slot) - getCol(b.slot);
  });
  return sorted[0];
}

function selectTargets(
  attacker: BattleUnit,
  scope: TargetScope,
  allies: BattleUnit[],
  enemies: BattleUnit[]
): BattleUnit[] {
  const aliveAllies = allies.filter((u) => u.alive);
  const aliveEnemies = enemies.filter((u) => u.alive);

  switch (scope) {
    case 'self':
      return [attacker];
    case 'all_allies':
      return aliveAllies.sort((a, b) => a.slot - b.slot);
    case 'ally_lowest': {
      if (aliveAllies.length === 0) return [];
      const sorted = [...aliveAllies].sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
      return [sorted[0]];
    }
    case 'all':
      return aliveEnemies.sort((a, b) => a.slot - b.slot);
    case 'single': {
      const primary = findPrimaryEnemy(attacker, aliveEnemies);
      return primary ? [primary] : [];
    }
    case 'line': {
      // Same row (horizontal lane pierce front->back)
      const primary = findPrimaryEnemy(attacker, aliveEnemies);
      if (!primary) return [];
      const targetRow = getRow(primary.slot);
      return aliveEnemies
        .filter((e) => getRow(e.slot) === targetRow)
        .sort((a, b) => getCol(a.slot) - getCol(b.slot));
    }
    case 'row': {
      // Vertical column sweep (same depth column, e.g., entire frontline 0,3,6)
      const primary = findPrimaryEnemy(attacker, aliveEnemies);
      if (!primary) return [];
      const targetCol = getCol(primary.slot);
      return aliveEnemies
        .filter((e) => getCol(e.slot) === targetCol)
        .sort((a, b) => getRow(a.slot) - getRow(b.slot));
    }
    case 'cross': {
      const primary = findPrimaryEnemy(attacker, aliveEnemies);
      if (!primary) return [];
      const pr = getRow(primary.slot);
      const pc = getCol(primary.slot);
      return aliveEnemies.filter((e) => {
        const er = getRow(e.slot);
        const ec = getCol(e.slot);
        return Math.abs(er - pr) + Math.abs(ec - pc) <= 1;
      });
    }
  }
}

function calcDamage(
  attacker: BattleUnit,
  defender: BattleUnit,
  damageType: DamageType,
  multiplier: number,
  moraleBonus: number
): { damage: number; isCrit: boolean } {
  let atk = attacker.physAtk;
  let def = defender.physDef;

  if (damageType === 'tactics') {
    atk = attacker.tacticsAtk;
    def = defender.tacticsDef;
  } else if (damageType === 'strategy') {
    atk = attacker.stratAtk;
    def = defender.stratDef;
  }

  if (attacker.atkBuffTurns > 0) atk *= 1.25;
  if (defender.defBuffTurns > 0) def *= 1.25;

  // Classic Ngọa Long inspired defense mitigation curve so high defense matters without 0-damage deadlocks
  const rawBase = Math.max(atk * 0.22, atk - def * 0.52);
  const troopMod = getTroopCounterMultiplier(attacker.troopType, defender.troopType);
  const shieldMod = defender.shieldTurns > 0 ? 0.72 : 1.0;

  const isCrit = Math.random() < attacker.critChance;
  const critMod = isCrit ? 1.45 : 1.0;
  const variance = 0.94 + Math.random() * 0.12;

  const finalDamage = Math.max(
    18,
    Math.round(rawBase * multiplier * moraleBonus * troopMod * shieldMod * critMod * variance)
  );
  return { damage: finalDamage, isCrit };
}

function calcHeal(healer: BattleUnit, multiplier: number, moraleBonus: number): number {
  let stat = healer.stratAtk;
  if (healer.atkBuffTurns > 0) stat *= 1.2;
  const variance = 0.95 + Math.random() * 0.1;
  return Math.max(40, Math.round(stat * 1.45 * multiplier * moraleBonus * variance));
}

export function simulateBattle(
  rawPlayerUnits: BattleUnit[],
  rawEnemyUnits: BattleUnit[]
): BattleResult {
  const playerUnits = cloneUnits(rawPlayerUnits).map((u) => ({
    ...u,
    hp: u.maxHp,
    morale: INITIAL_MORALE,
    alive: true,
    stunned: 0,
    atkBuffTurns: 0,
    defBuffTurns: 0,
    shieldTurns: 0,
    burnTurns: 0,
    burnDamage: 0,
  }));

  const enemyUnits = cloneUnits(rawEnemyUnits).map((u) => ({
    ...u,
    hp: u.maxHp,
    morale: INITIAL_MORALE,
    alive: true,
    stunned: 0,
    atkBuffTurns: 0,
    defBuffTurns: 0,
    shieldTurns: 0,
    burnTurns: 0,
    burnDamage: 0,
  }));

  const initialPlayerUnits = cloneUnits(playerUnits);
  const initialEnemyUnits = cloneUnits(enemyUnits);

  const events: BattleEvent[] = [];
  let eventId = 1;

  const isSideAlive = (units: BattleUnit[]) => units.some((u) => u.alive);

  let finalRound = 1;

  for (let round = 1; round <= MAX_ROUNDS; round++) {
    finalRound = round;
    events.push({
      id: eventId++,
      round,
      type: 'round_start',
      effects: [],
      log: `--- Hiệp ${round} ---`,
    });

    // Build alternating turn queue ordered by slot 0..8
    const pQueue = playerUnits.filter((u) => u.alive).sort((a, b) => a.slot - b.slot);
    const eQueue = enemyUnits.filter((u) => u.alive).sort((a, b) => a.slot - b.slot);

    let pIdx = 0;
    let eIdx = 0;
    let turnSide: 'player' | 'enemy' = 'player';

    while (pIdx < pQueue.length || eIdx < eQueue.length) {
      if (!isSideAlive(playerUnits) || !isSideAlive(enemyUnits)) break;

      let actor: BattleUnit | null = null;
      if (turnSide === 'player') {
        while (pIdx < pQueue.length && !pQueue[pIdx].alive) pIdx++;
        if (pIdx < pQueue.length) {
          actor = pQueue[pIdx++];
        } else {
          while (eIdx < eQueue.length && !eQueue[eIdx].alive) eIdx++;
          if (eIdx < eQueue.length) actor = eQueue[eIdx++];
        }
        turnSide = 'enemy';
      } else {
        while (eIdx < eQueue.length && !eQueue[eIdx].alive) eIdx++;
        if (eIdx < eQueue.length) {
          actor = eQueue[eIdx++];
        } else {
          while (pIdx < pQueue.length && !pQueue[pIdx].alive) pIdx++;
          if (pIdx < pQueue.length) actor = pQueue[pIdx++];
        }
        turnSide = 'player';
      }

      if (!actor || !actor.alive) continue;

      // Burn DoT at start of actor turn
      if (actor.burnTurns > 0) {
        const burnDmg = Math.max(20, actor.burnDamage);
        actor.hp = Math.max(0, actor.hp - burnDmg);
        actor.burnTurns--;
        const killed = actor.hp <= 0;
        if (killed) actor.alive = false;

        events.push({
          id: eventId++,
          round,
          type: 'burn',
          actorUid: actor.uid,
          actorName: actor.name,
          actorSide: actor.side,
          actorSlot: actor.slot,
          actorNewMorale: actor.morale,
          effects: [
            {
              targetUid: actor.uid,
              targetName: actor.name,
              targetSide: actor.side,
              targetSlot: actor.slot,
              damage: burnDmg,
              newHp: actor.hp,
              maxHp: actor.maxHp,
              newMorale: actor.morale,
              killed,
            },
          ],
          log: `${actor.name} chịu ${burnDmg} sát thương Thiêu Đốt${killed ? ' và tử trận!' : '.'}`,
        });

        if (killed) continue;
      }

      // Tick down status buffs at turn start
      if (actor.atkBuffTurns > 0) actor.atkBuffTurns--;
      if (actor.defBuffTurns > 0) actor.defBuffTurns--;
      if (actor.shieldTurns > 0) actor.shieldTurns--;

      // Stun check
      if (actor.stunned > 0) {
        actor.stunned--;
        events.push({
          id: eventId++,
          round,
          type: 'stun_skip',
          actorUid: actor.uid,
          actorName: actor.name,
          actorSide: actor.side,
          actorSlot: actor.slot,
          actorNewMorale: actor.morale,
          effects: [],
          log: `${actor.name} đang bị Choáng, mất lượt xuất chiêu!`,
        });
        continue;
      }

      const allies = actor.side === 'player' ? playerUnits : enemyUnits;
      const enemies = actor.side === 'player' ? enemyUnits : playerUnits;
      if (!isSideAlive(enemies)) break;

      const useSkill = actor.morale >= 100;

      if (useSkill) {
        const skill = actor.skill;
        const moraleBonus = 1 + Math.max(0, actor.morale - 100) * 0.005;
        // Consume morale, apply any self-morale recovery
        actor.morale = clamp(skill.moraleChangeSelf ?? 0, 0, MAX_MORALE);

        // Apply self-only buffs if damage skill carries shield/atk/def buff
        if (skill.damageType !== 'support' && skill.damageType !== 'heal') {
          if (skill.shieldTurns) actor.shieldTurns = Math.max(actor.shieldTurns, skill.shieldTurns);
          if (skill.atkBuffTurns) actor.atkBuffTurns = Math.max(actor.atkBuffTurns, skill.atkBuffTurns);
          if (skill.defBuffTurns) actor.defBuffTurns = Math.max(actor.defBuffTurns, skill.defBuffTurns);
        }

        const targets = selectTargets(actor, skill.scope, allies, enemies);
        const effects: BattleEventEffect[] = [];

        if (skill.damageType === 'support' || skill.damageType === 'heal') {
          for (const t of targets) {
            let healAmt = 0;
            if (skill.multiplier > 0) {
              healAmt = calcHeal(actor, skill.multiplier, moraleBonus);
              t.hp = Math.min(t.maxHp, t.hp + healAmt);
            }
            let moraleDelta = 0;
            if (skill.moraleChangeAllies) {
              const prev = t.morale;
              t.morale = clamp(t.morale + skill.moraleChangeAllies, 0, MAX_MORALE);
              moraleDelta = t.morale - prev;
            }
            const statuses: string[] = [];
            if (skill.atkBuffTurns) {
              t.atkBuffTurns = Math.max(t.atkBuffTurns, skill.atkBuffTurns);
              statuses.push('+Công');
            }
            if (skill.defBuffTurns) {
              t.defBuffTurns = Math.max(t.defBuffTurns, skill.defBuffTurns);
              statuses.push('+Thủ');
            }
            if (skill.shieldTurns) {
              t.shieldTurns = Math.max(t.shieldTurns, skill.shieldTurns);
              statuses.push('Khiên');
            }

            effects.push({
              targetUid: t.uid,
              targetName: t.name,
              targetSide: t.side,
              targetSlot: t.slot,
              heal: healAmt > 0 ? healAmt : undefined,
              moraleDelta: moraleDelta !== 0 ? moraleDelta : undefined,
              newHp: t.hp,
              maxHp: t.maxHp,
              newMorale: t.morale,
              statusApplied: statuses.length > 0 ? statuses.join(' ') : undefined,
            });
          }

          const parts: string[] = [];
          if (skill.moraleChangeAllies) parts.push(`+${skill.moraleChangeAllies} Sĩ khí`);
          if (skill.multiplier > 0) parts.push('hồi Binh lực');
          if (skill.atkBuffTurns) parts.push('tăng Công');
          if (skill.defBuffTurns) parts.push('tăng Thủ');
          if (skill.shieldTurns) parts.push('tạo Khiên');

          events.push({
            id: eventId++,
            round,
            type: 'action',
            actorUid: actor.uid,
            actorName: actor.name,
            actorSide: actor.side,
            actorSlot: actor.slot,
            actorNewMorale: actor.morale,
            actionName: skill.name,
            isSkill: true,
            damageType: skill.damageType,
            effects,
            log: `★ ${actor.name} tung [${skill.name}]: ${parts.join(', ')} cho đồng đội!`,
          });
        } else {
          // Damaging skill
          let totalDmg = 0;
          let killCount = 0;
          for (const t of targets) {
            const { damage, isCrit } = calcDamage(
              actor,
              t,
              skill.damageType,
              skill.multiplier,
              moraleBonus
            );
            t.hp = Math.max(0, t.hp - damage);
            totalDmg += damage;
            const killed = t.hp <= 0;
            if (killed) {
              t.alive = false;
              killCount++;
            }

            let moraleDelta = 0;
            if (!killed) {
              const prev = t.morale;
              if (skill.moraleChangeEnemy && skill.moraleChangeEnemy < 0) {
                t.morale = clamp(t.morale + skill.moraleChangeEnemy, 0, MAX_MORALE);
              } else {
                t.morale = clamp(t.morale + 25, 0, MAX_MORALE);
              }
              moraleDelta = t.morale - prev;
            }

            const statuses: string[] = [];
            if (!killed && skill.stunChance && Math.random() < skill.stunChance) {
              t.stunned = Math.max(t.stunned, 1);
              statuses.push('Choáng');
            }
            if (!killed && skill.burnTurns) {
              t.burnTurns = Math.max(t.burnTurns, skill.burnTurns);
              t.burnDamage = Math.max(t.burnDamage, Math.round(damage * 0.28));
              statuses.push('Thiêu Đốt');
            }

            effects.push({
              targetUid: t.uid,
              targetName: t.name,
              targetSide: t.side,
              targetSlot: t.slot,
              damage,
              moraleDelta: moraleDelta !== 0 ? moraleDelta : undefined,
              newHp: t.hp,
              maxHp: t.maxHp,
              newMorale: t.morale,
              isCrit,
              killed,
              statusApplied: statuses.length > 0 ? statuses.join(' ') : undefined,
            });
          }

          events.push({
            id: eventId++,
            round,
            type: 'action',
            actorUid: actor.uid,
            actorName: actor.name,
            actorSide: actor.side,
            actorSlot: actor.slot,
            actorNewMorale: actor.morale,
            actionName: skill.name,
            isSkill: true,
            damageType: skill.damageType,
            effects,
            log: `★ ${actor.name} tung [${skill.name}] gây tổng ${totalDmg.toLocaleString('vi-VN')} sát thương${
              killCount > 0 ? ` (hạ gục ${killCount} tướng)` : ''
            }!`,
          });
        }
      } else {
        // Normal attack based on TroopType!
        const troop = TROOPS[actor.troopType];
        const effects: BattleEventEffect[] = [];

        if (troop.normalAction === 'drum') {
          // Trống quân: không gây sát thương, +34 sĩ khí toàn đội
          const aliveAllies = allies.filter((a) => a.alive);
          for (const ally of aliveAllies) {
            const prev = ally.morale;
            ally.morale = clamp(ally.morale + 34, 0, MAX_MORALE);
            effects.push({
              targetUid: ally.uid,
              targetName: ally.name,
              targetSide: ally.side,
              targetSlot: ally.slot,
              moraleDelta: ally.morale - prev,
              newHp: ally.hp,
              maxHp: ally.maxHp,
              newMorale: ally.morale,
            });
          }
          events.push({
            id: eventId++,
            round,
            type: 'action',
            actorUid: actor.uid,
            actorName: actor.name,
            actorSide: actor.side,
            actorSlot: actor.slot,
            actorNewMorale: actor.morale,
            actionName: 'Cổ Vũ Trống Trận',
            isSkill: false,
            damageType: 'support',
            effects,
            log: `${actor.name} (Trống Quân) gõ trống cổ vũ, tăng +34 Sĩ khí cho toàn đội.`,
          });
        } else if (troop.normalAction === 'heal') {
          // Y sư: hồi máu cho đồng minh thấp tỉ lệ máu nhất, +25 sĩ khí bản thân
          actor.morale = clamp(actor.morale + 25, 0, MAX_MORALE);
          const targets = selectTargets(actor, 'ally_lowest', allies, enemies);
          if (targets.length > 0) {
            const t = targets[0];
            const healAmt = calcHeal(actor, 0.72, 1.0);
            t.hp = Math.min(t.maxHp, t.hp + healAmt);
            effects.push({
              targetUid: t.uid,
              targetName: t.name,
              targetSide: t.side,
              targetSlot: t.slot,
              heal: healAmt,
              newHp: t.hp,
              maxHp: t.maxHp,
              newMorale: t.morale,
            });
            events.push({
              id: eventId++,
              round,
              type: 'action',
              actorUid: actor.uid,
              actorName: actor.name,
              actorSide: actor.side,
              actorSlot: actor.slot,
              actorNewMorale: actor.morale,
              actionName: 'Trị Liệu',
              isSkill: false,
              damageType: 'heal',
              effects,
              log: `${actor.name} (Y Sư) trị liệu cho ${t.name} hồi +${healAmt.toLocaleString('vi-VN')} binh lực.`,
            });
          }
        } else if (troop.normalAction === 'dance') {
          // Vũ nữ: đánh nhẹ và trừ 25 sĩ khí mục tiêu, +25 sĩ khí bản thân
          actor.morale = clamp(actor.morale + 25, 0, MAX_MORALE);
          const target = findPrimaryEnemy(actor, enemies);
          if (target) {
            const { damage, isCrit } = calcDamage(actor, target, 'strategy', 0.65, 1.0);
            target.hp = Math.max(0, target.hp - damage);
            const killed = target.hp <= 0;
            if (killed) target.alive = false;
            const prevMorale = target.morale;
            if (!killed) {
              target.morale = clamp(target.morale - 25, 0, MAX_MORALE);
            }
            effects.push({
              targetUid: target.uid,
              targetName: target.name,
              targetSide: target.side,
              targetSlot: target.slot,
              damage,
              moraleDelta: killed ? 0 : target.morale - prevMorale,
              newHp: target.hp,
              maxHp: target.maxHp,
              newMorale: target.morale,
              isCrit,
              killed,
              statusApplied: killed ? undefined : '-25 Sĩ khí',
            });
            events.push({
              id: eventId++,
              round,
              type: 'action',
              actorUid: actor.uid,
              actorName: actor.name,
              actorSide: actor.side,
              actorSlot: actor.slot,
              actorNewMorale: actor.morale,
              actionName: 'Vũ Điệu Mê Hoặc',
              isSkill: false,
              damageType: 'strategy',
              effects,
              log: `${actor.name} (Vũ Nữ) tấn công ${target.name} gây ${damage} sát thương và trừ 25 Sĩ khí${
                killed ? ' (tử trận)' : ''
              }.`,
            });
          }
        } else {
          // Standard combat troops: +25 morale to attacker, +25 morale to defender
          actor.morale = clamp(actor.morale + 25, 0, MAX_MORALE);
          const target = findPrimaryEnemy(actor, enemies);
          if (target) {
            const dmgType: DamageType = actor.troopType === 'strategist' ? 'strategy' : 'physical';
            const { damage, isCrit } = calcDamage(actor, target, dmgType, 1.0, 1.0);
            target.hp = Math.max(0, target.hp - damage);
            const killed = target.hp <= 0;
            if (killed) target.alive = false;
            let moraleDelta = 0;
            if (!killed) {
              const prev = target.morale;
              target.morale = clamp(target.morale + 25, 0, MAX_MORALE);
              moraleDelta = target.morale - prev;
            }
            effects.push({
              targetUid: target.uid,
              targetName: target.name,
              targetSide: target.side,
              targetSlot: target.slot,
              damage,
              moraleDelta,
              newHp: target.hp,
              maxHp: target.maxHp,
              newMorale: target.morale,
              isCrit,
              killed,
            });
            events.push({
              id: eventId++,
              round,
              type: 'action',
              actorUid: actor.uid,
              actorName: actor.name,
              actorSide: actor.side,
              actorSlot: actor.slot,
              actorNewMorale: actor.morale,
              actionName: dmgType === 'strategy' ? 'Mưu Kích' : 'Đánh Thường',
              isSkill: false,
              damageType: dmgType,
              effects,
              log: `${actor.name} tấn công ${target.name} gây ${damage}${isCrit ? ' (Bạo kích!)' : ''} sát thương${
                killed ? ' — hạ gục mục tiêu!' : '.'
              }`,
            });
          }
        }
      }
    }

    if (!isSideAlive(playerUnits) || !isSideAlive(enemyUnits)) {
      break;
    }
  }

  const playerAliveCount = playerUnits.filter((u) => u.alive).length;
  const enemyAliveCount = enemyUnits.filter((u) => u.alive).length;
  const winner: 'player' | 'enemy' = enemyAliveCount === 0 && playerAliveCount > 0 ? 'player' : 'enemy';

  let stars = 0;
  if (winner === 'player') {
    const lossRatio = (playerUnits.length - playerAliveCount) / Math.max(1, playerUnits.length);
    if (lossRatio === 0) stars = 3;
    else if (lossRatio <= 0.4) stars = 2;
    else stars = 1;
  }

  events.push({
    id: eventId++,
    round: finalRound,
    type: 'battle_end',
    effects: [],
    log:
      winner === 'player'
        ? `🏆 CHIẾN THẮNG sau ${finalRound} hiệp! Còn sống ${playerAliveCount}/${playerUnits.length} tướng (${stars}★).`
        : `💀 THẤT BẠI sau ${finalRound} hiệp! Hãy điều chỉnh trận hình, nâng cấp tướng hoặc cường hóa trang bị.`,
  });

  return {
    winner,
    rounds: finalRound,
    initialPlayerUnits,
    initialEnemyUnits,
    finalPlayerUnits: playerUnits,
    finalEnemyUnits: enemyUnits,
    events,
    playerSurviving: playerAliveCount,
    playerTotal: playerUnits.length,
    stars,
  };
}

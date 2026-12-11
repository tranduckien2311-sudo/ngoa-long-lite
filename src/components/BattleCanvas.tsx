import React, { useEffect, useRef } from 'react';
import { QUALITY_META } from '../data/equipment';
import { BattleEvent, BattleUnit, DamageType, TroopType } from '../types/game';
import {
  BattleEventLite,
  createVfxState,
  renderSkillVfx,
  spawnSkillVfx,
  UnitPos,
  VfxDamageType,
} from './battleVfx';
import {
  createCutinState,
  CUTIN_LEAD_MS,
  renderCutin,
  scaleMs,
  spawnCutin,
} from './battleCutin';

interface LiveUnitState {
  hp: number;
  maxHp: number;
  morale: number;
  alive: boolean;
}

interface BattleCanvasProps {
  playerUnits: BattleUnit[];
  enemyUnits: BattleUnit[];
  unitStates: Record<string, LiveUnitState>;
  latestEvent: BattleEvent | null;
  speed: 1 | 2 | 4;
  bgImage: string;
}

interface Vec2 {
  x: number;
  y: number;
}

interface DashAnim {
  uid: string;
  from: Vec2;
  to: Vec2;
  startTime: number;
  duration: number;
  troopType: TroopType;
  isSkill: boolean;
}

interface ProjectileAnim {
  kind: 'arrow' | 'fireball' | 'lightning' | 'wave' | 'tactics_beam' | 'heal' | 'dancer';
  from: Vec2;
  to: Vec2;
  startTime: number;
  duration: number;
  color: string;
}

interface SlashEffect {
  pos: Vec2;
  startTime: number;
  duration: number;
  color: string;
  scale: number;
  isBlock: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatText {
  x: number;
  y: number;
  text: string;
  color: string;
  startTime: number;
  duration: number;
  big?: boolean;
}

interface HitFlash {
  startTime: number;
  duration: number;
  dirX: number;
  dirY: number;
  isBlock: boolean;
}

interface ActionAnim {
  uid: string;
  startTime: number;
  duration: number;
  animRow: number; // 1: slash, 2: thrust, 3: shoot, 4: spellcast
  frameCount: number;
}

const QUALITY_HEX: Record<string, string> = {
  white: '#e7e5e4',
  blue: '#60a5fa',
  green: '#34d399',
  yellow: '#facc15',
  red: '#f87171',
  purple: '#c084fc',
  orange: '#fb923c',
};

export const BattleCanvas: React.FC<BattleCanvasProps> = ({
  playerUnits,
  enemyUnits,
  unitStates,
  latestEvent,
  speed,
  bgImage,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const unitsRef = useRef<{ player: BattleUnit[]; enemy: BattleUnit[]; byUid: Map<string, BattleUnit> }>({
    player: playerUnits,
    enemy: enemyUnits,
    byUid: new Map(),
  });
  const statesRef = useRef<Record<string, LiveUnitState>>(unitStates);
  const smoothHpRef = useRef<Record<string, number>>({});
  const smoothMoraleRef = useRef<Record<string, number>>({});
  const bgImgRef = useRef<HTMLImageElement | null>(null);

  const dashesRef = useRef<DashAnim[]>([]);
  const actionAnimsRef = useRef<ActionAnim[]>([]);
  const spriteMapRef = useRef<Record<string, HTMLImageElement>>({});
  const projectilesRef = useRef<ProjectileAnim[]>([]);
  const slashesRef = useRef<SlashEffect[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const floatTextsRef = useRef<FloatText[]>([]);
  const hitFlashesRef = useRef<Record<string, HitFlash>>({});
  const shakeRef = useRef<{ until: number; intensity: number }>({ until: 0, intensity: 0 });
  const vfxRef = useRef(createVfxState());
  const cutinRef = useRef(createCutinState());
  const lastFrameRef = useRef<number>(0);
  const lastEventIdRef = useRef<number>(-1);
  const layoutSizeRef = useRef<{ w: number; h: number }>({ w: 960, h: 460 });

  // Sync units map
  useEffect(() => {
    const byUid = new Map<string, BattleUnit>();
    [...playerUnits, ...enemyUnits].forEach((u) => {
      byUid.set(u.uid, u);
      if (smoothHpRef.current[u.uid] === undefined) {
        smoothHpRef.current[u.uid] = u.maxHp;
      }
      if (smoothMoraleRef.current[u.uid] === undefined) {
        smoothMoraleRef.current[u.uid] = u.morale;
      }
    });
    unitsRef.current = { player: playerUnits, enemy: enemyUnits, byUid };
  }, [playerUnits, enemyUnits]);

  useEffect(() => {
    statesRef.current = unitStates;
  }, [unitStates]);

  // Load background image
  useEffect(() => {
    const img = new Image();
    img.src = bgImage;
    img.onload = () => {
      bgImgRef.current = img;
    };
  }, [bgImage]);

  // Preload 16 multi-frame troop sprite sheets (8 troops x 2 sides)
  useEffect(() => {
    const troopTypes: TroopType[] = [
      'infantry',
      'spear',
      'cavalry',
      'archer',
      'strategist',
      'drummer',
      'dancer',
      'healer',
    ];
    const sides: Array<'player' | 'enemy'> = ['player', 'enemy'];
    for (const t of troopTypes) {
      for (const s of sides) {
        const key = `${t}_${s}`;
        if (!spriteMapRef.current[key]) {
          const im = new Image();
          im.src = `./assets/troops/${key}.webp`;
          im.onload = () => {
            spriteMapRef.current[key] = im;
          };
        }
      }
    }
  }, []);

  // Compute slot center coordinates in canvas CSS pixels
  const getSlotCenter = (side: 'player' | 'enemy', slot: number, w: number, h: number): Vec2 => {
    const row = Math.floor(slot / 3); // 0..2
    const col = slot % 3; // 0 = front, 1 = mid, 2 = back
    const isPortrait = w < 620;

    if (!isPortrait) {
      // Landscape: Player LEFT (col 2,1,0 left-to-right), Enemy RIGHT (col 0,1,2 left-to-right)
      const padX = w * 0.06;
      const sideWidth = w * 0.39;
      const cellW = sideWidth / 3;
      const topPad = h * 0.14;
      const gridH = h * 0.76;
      const cellH = gridH / 3;

      if (side === 'player') {
        const displayCol = 2 - col;
        return {
          x: padX + displayCol * cellW + cellW * 0.5,
          y: topPad + row * cellH + cellH * 0.5,
        };
      } else {
        const startX = w - padX - sideWidth;
        return {
          x: startX + col * cellW + cellW * 0.5,
          y: topPad + row * cellH + cellH * 0.5,
        };
      }
    } else {
      // Portrait: Enemy TOP (front bottom), Player BOTTOM (front top)
      const padX = w * 0.05;
      const gridW = w * 0.9;
      const cellW = gridW / 3;
      const sideH = h * 0.41;
      const cellH = sideH / 3;

      if (side === 'enemy') {
        const topStart = h * 0.05;
        const displayRow = 2 - col; // col 0 (front) is at bottom of top grid
        return {
          x: padX + row * cellW + cellW * 0.5,
          y: topStart + displayRow * cellH + cellH * 0.5,
        };
      } else {
        const botStart = h * 0.54;
        const displayRow = col; // col 0 (front) is at top of bottom grid
        return {
          x: padX + row * cellW + cellW * 0.5,
          y: botStart + displayRow * cellH + cellH * 0.5,
        };
      }
    }
  };

  // Trigger animations whenever a new BattleEvent arrives
  useEffect(() => {
    if (!latestEvent || latestEvent.id === lastEventIdRef.current) return;
    lastEventIdRef.current = latestEvent.id;

    if (latestEvent.type !== 'action' && latestEvent.type !== 'burn') return;

    const now = performance.now();
    const { w, h } = layoutSizeRef.current;
    const durScale = speed === 4 ? 0.42 : speed === 2 ? 0.68 : 1;

    const actor = latestEvent.actorUid ? unitsRef.current.byUid.get(latestEvent.actorUid) : undefined;
    const actorPos = actor ? getSlotCenter(actor.side, actor.slot, w, h) : null;
    const dmgType: DamageType = latestEvent.damageType ?? 'physical';

    // Spawn Ngoa Long Cut-in + Skill VFX (Muse 3 + Muse 4)
    const getUnitPos = (uid: string): UnitPos | null => {
      const u = unitsRef.current.byUid.get(uid);
      if (!u) return null;
      const c = getSlotCenter(u.side, u.slot, w, h);
      const isP = w < 620;
      return { x: c.x, y: c.y, w: isP ? 52 : 68, h: isP ? 52 : 68, side: u.side };
    };
    const evLite: BattleEventLite = {
      actorUid: latestEvent.actorUid ?? '',
      actorSide: latestEvent.actorSide ?? 'player',
      isSkill: Boolean(latestEvent.isSkill),
      damageType: dmgType as VfxDamageType,
      actionName: latestEvent.actionName ?? '',
      effects: latestEvent.effects.map((eff) => ({
        targetUid: eff.targetUid,
        damage: eff.damage,
        heal: eff.heal,
        isCrit: eff.isCrit,
        statusApplied: eff.statusApplied,
      })),
    };

    let skillTimer: number | undefined;
    if (latestEvent.type === 'action') {
      if (latestEvent.isSkill) {
        spawnCutin(
          cutinRef.current,
          vfxRef.current,
          evLite,
          getUnitPos,
          speed,
          actor?.accentColor ?? '#ffd24a'
        );
        skillTimer = window.setTimeout(() => {
          spawnSkillVfx(vfxRef.current, evLite, getUnitPos, { w, h });
          if (vfxRef.current.shake > 0) {
            shakeRef.current = {
              until: performance.now() + 260,
              intensity: Math.max(shakeRef.current.intensity, vfxRef.current.shake),
            };
            vfxRef.current.shake = 0;
          }
        }, scaleMs(CUTIN_LEAD_MS, speed));
      } else {
        spawnSkillVfx(vfxRef.current, evLite, getUnitPos, { w, h });
      }
    }

    // Spawn attack animation from actor
    if (actor && actorPos && latestEvent.effects.length > 0) {
      const firstEff = latestEvent.effects[0];
      const firstTargetPos = getSlotCenter(firstEff.targetSide, firstEff.targetSlot, w, h);

      const isMelee =
        (actor.troopType === 'infantry' || actor.troopType === 'spear' || actor.troopType === 'cavalry') &&
        dmgType !== 'strategy' &&
        dmgType !== 'heal' &&
        dmgType !== 'support';

      if (isMelee && firstEff.targetSide !== actor.side) {
        // Charge forward right up to target!
        const dx = firstTargetPos.x - actorPos.x;
        const dy = firstTargetPos.y - actorPos.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const stopDist = Math.min(48, dist * 0.35);
        const dest: Vec2 = {
          x: firstTargetPos.x - (dx / dist) * stopDist,
          y: firstTargetPos.y - (dy / dist) * stopDist,
        };
        dashesRef.current.push({
          uid: actor.uid,
          from: actorPos,
          to: dest,
          startTime: now,
          duration: 520 * durScale,
          troopType: actor.troopType,
          isSkill: Boolean(latestEvent.isSkill),
        });
      }

      // Trigger multi-frame attack/cast sprite animation row
      // Compact 6-row layout: 0=walk(9), 1=slash(6), 2=thrust(8), 3=shoot(13), 4=spellcast(7), 5=hurt(6)
      let animRow = 1;
      let frameCount = 6;
      if (actor.troopType === 'spear' || actor.troopType === 'cavalry') {
        animRow = 2;
        frameCount = 8;
      } else if (actor.troopType === 'archer') {
        animRow = 3;
        frameCount = 13;
      } else if (
        actor.troopType === 'strategist' ||
        actor.troopType === 'drummer' ||
        actor.troopType === 'dancer' ||
        actor.troopType === 'healer' ||
        dmgType === 'strategy' ||
        dmgType === 'heal' ||
        dmgType === 'support'
      ) {
        animRow = 4;
        frameCount = 7;
      }
      actionAnimsRef.current.push({
        uid: actor.uid,
        startTime: now + (isMelee ? 160 * durScale : 0),
        duration: (isMelee ? 260 : 440) * durScale,
        animRow,
        frameCount,
      });

      // Projectiles / Skill VFX for each target
      latestEvent.effects.forEach((eff, idx) => {
        const tPos = getSlotCenter(eff.targetSide, eff.targetSlot, w, h);
        const delay = idx * 35 * durScale;

        if (dmgType === 'heal' || (eff.heal && eff.heal > 0)) {
          projectilesRef.current.push({
            kind: 'heal',
            from: actorPos,
            to: tPos,
            startTime: now + delay,
            duration: 520 * durScale,
            color: '#34d399',
          });
        } else if (dmgType === 'support' || actor.troopType === 'drummer') {
          projectilesRef.current.push({
            kind: 'wave',
            from: actorPos,
            to: tPos,
            startTime: now + delay,
            duration: 500 * durScale,
            color: '#fbbf24',
          });
        } else if (actor.troopType === 'dancer' && !eff.damage) {
          projectilesRef.current.push({
            kind: 'dancer',
            from: actorPos,
            to: tPos,
            startTime: now + delay,
            duration: 460 * durScale,
            color: '#c084fc',
          });
        } else if (dmgType === 'strategy') {
          projectilesRef.current.push({
            kind: latestEvent.isSkill ? 'lightning' : 'fireball',
            from: actorPos,
            to: tPos,
            startTime: now + delay,
            duration: 460 * durScale,
            color: latestEvent.isSkill ? '#38bdf8' : '#fb923c',
          });
        } else if (dmgType === 'tactics' && latestEvent.isSkill) {
          projectilesRef.current.push({
            kind: 'tactics_beam',
            from: actorPos,
            to: tPos,
            startTime: now + delay,
            duration: 440 * durScale,
            color: '#f59e0b',
          });
        } else if (actor.troopType === 'archer') {
          for (let a = 0; a < 3; a++) {
            projectilesRef.current.push({
              kind: 'arrow',
              from: { x: actorPos.x, y: actorPos.y + (a - 1) * 8 },
              to: { x: tPos.x, y: tPos.y + (a - 1) * 6 },
              startTime: now + delay + a * 35 * durScale,
              duration: 340 * durScale,
              color: '#fde68a',
            });
          }
        }

        // Hit effects, block shield, sparks & floating text
        const impactTime = now + (isMelee ? 220 : 260) * durScale + delay;

        if (eff.damage && eff.damage > 0) {
          const targetUnit = unitsRef.current.byUid.get(eff.targetUid);
          const isBlock = Boolean(!eff.isCrit && targetUnit && eff.damage < targetUnit.maxHp * 0.14);

          const dirX = actorPos ? Math.sign(tPos.x - actorPos.x) || 1 : 1;
          const dirY = actorPos ? Math.sign(tPos.y - actorPos.y) : 0;

          hitFlashesRef.current[eff.targetUid] = {
            startTime: impactTime,
            duration: 280 * durScale,
            dirX,
            dirY,
            isBlock,
          };

          slashesRef.current.push({
            pos: tPos,
            startTime: impactTime,
            duration: 320 * durScale,
            color: eff.isCrit ? '#fde047' : latestEvent.isSkill ? '#fb923c' : '#f8fafc',
            scale: latestEvent.isSkill ? 1.45 : eff.isCrit ? 1.25 : 0.95,
            isBlock,
          });

          // Spawn hit sparks
          const sparkCount = latestEvent.isSkill ? 14 : eff.isCrit ? 12 : 7;
          for (let s = 0; s < sparkCount; s++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 1.4 + Math.random() * 3.4;
            particlesRef.current.push({
              x: tPos.x,
              y: tPos.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 0.8,
              life: 0,
              maxLife: 24 + Math.random() * 14,
              size: 2 + Math.random() * 2.5,
              color: eff.isCrit ? '#fde047' : latestEvent.isSkill ? '#f97316' : '#fef08a',
            });
          }

          if (latestEvent.isSkill || eff.isCrit) {
            shakeRef.current = {
              until: impactTime + 220 * durScale,
              intensity: latestEvent.isSkill ? 6 : 4,
            };
          }

          floatTextsRef.current.push({
            x: tPos.x,
            y: tPos.y - 26,
            text: `${eff.isCrit ? 'BẠO! ' : isBlock ? 'ĐỠ! ' : ''}-${eff.damage.toLocaleString('vi-VN')}`,
            color: eff.isCrit ? '#fde047' : isBlock ? '#93c5fd' : '#f87171',
            startTime: impactTime,
            duration: 900 * durScale,
            big: Boolean(eff.isCrit || latestEvent.isSkill),
          });
        }

        if (eff.heal && eff.heal > 0) {
          floatTextsRef.current.push({
            x: tPos.x,
            y: tPos.y - 24,
            text: `+${eff.heal.toLocaleString('vi-VN')}`,
            color: '#34d399',
            startTime: now + 180 * durScale,
            duration: 900 * durScale,
          });
          for (let p = 0; p < 8; p++) {
            particlesRef.current.push({
              x: tPos.x + (Math.random() - 0.5) * 34,
              y: tPos.y + 12,
              vx: (Math.random() - 0.5) * 0.6,
              vy: -1.1 - Math.random() * 1.4,
              life: 0,
              maxLife: 32,
              size: 3,
              color: '#6ee7b7',
            });
          }
        }

        if (eff.moraleDelta && eff.moraleDelta !== 0 && !eff.damage) {
          floatTextsRef.current.push({
            x: tPos.x,
            y: tPos.y - 38,
            text: `${eff.moraleDelta > 0 ? '+' : ''}${eff.moraleDelta} SK`,
            color: eff.moraleDelta > 0 ? '#fcd34d' : '#d8b4fe',
            startTime: now + 140 * durScale,
            duration: 850 * durScale,
          });
        }
      });
    }
    return () => {
      if (skillTimer !== undefined) window.clearTimeout(skillTimer);
    };
  }, [latestEvent, speed]);

  // Main 60 FPS Render Loop
  useEffect(() => {
    let rafId = 0;

    const drawSoldier = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      troop: TroopType,
      facingRight: boolean,
      isPlayer: boolean,
      bob: number,
      swingAngle: number,
      isBlocking: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y + bob);
      const dir = facingRight ? 1 : -1;
      ctx.scale(dir, 1);

      const armorMain = isPlayer ? '#0ea5e9' : '#dc2626';
      const armorDark = isPlayer ? '#0369a1' : '#7f1d1d';
      const trim = '#fbbf24';

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.ellipse(0, 9, troop === 'cavalry' ? 12 : 7, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      if (troop === 'cavalry') {
        // Horse body
        ctx.fillStyle = isPlayer ? '#92400e' : '#44403c';
        ctx.beginPath();
        ctx.ellipse(-1, 3, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Horse neck & head
        ctx.beginPath();
        ctx.moveTo(6, 1);
        ctx.lineTo(11, -5);
        ctx.lineTo(14, -2);
        ctx.lineTo(9, 4);
        ctx.closePath();
        ctx.fill();
        // Legs
        ctx.strokeStyle = isPlayer ? '#78350f' : '#292524';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, 6);
        ctx.lineTo(-7, 10);
        ctx.moveTo(4, 6);
        ctx.lineTo(6, 10);
        ctx.stroke();

        // Rider torso + head
        ctx.fillStyle = armorMain;
        ctx.fillRect(-4, -9, 7, 10);
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(-0.5, -12, 3.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = armorDark;
        ctx.fillRect(-4, -15, 7, 2.5);

        // Long lance
        ctx.save();
        ctx.translate(1, -5);
        ctx.rotate(swingAngle - 0.15);
        ctx.strokeStyle = '#d6d3d1';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-6, 2);
        ctx.lineTo(18, -3);
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(17, -5);
        ctx.lineTo(23, -3.5);
        ctx.lineTo(17, -1);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.restore();
        return;
      }

      if (troop === 'drummer') {
        // War Drum
        ctx.fillStyle = '#991b1b';
        ctx.strokeStyle = trim;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.fill();
        // Drumsticks pulsing
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-9, -9 + Math.sin(bob * 4) * 2);
        ctx.lineTo(-2, -2);
        ctx.moveTo(9, -9 - Math.sin(bob * 4) * 2);
        ctx.lineTo(2, -2);
        ctx.stroke();
        ctx.restore();
        return;
      }

      // Standard humanoid soldier
      // Body / Robe
      ctx.fillStyle =
        troop === 'strategist'
          ? '#e0f2fe'
          : troop === 'healer'
          ? '#10b981'
          : troop === 'dancer'
          ? '#d946ef'
          : armorMain;
      ctx.beginPath();
      ctx.roundRect(-4.5, -5, 9, 12, 2);
      ctx.fill();
      ctx.strokeStyle = armorDark;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Head
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(0, -8.5, 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Helmet / Hat
      ctx.fillStyle = troop === 'strategist' ? '#1e293b' : troop === 'dancer' ? '#f472b6' : armorDark;
      ctx.beginPath();
      ctx.arc(0, -9.8, 3.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = trim;
      ctx.fillRect(-3.8, -10.2, 7.6, 1.3);

      // Weapon by troopType
      ctx.save();
      ctx.translate(3, -1);
      ctx.rotate(swingAngle);

      if (troop === 'infantry') {
        // Broad Saber
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 2);
        ctx.lineTo(9, -7);
        ctx.stroke();
        // Shield in front
        ctx.fillStyle = isBlocking ? '#38bdf8' : trim;
        ctx.strokeStyle = armorDark;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(isBlocking ? 3 : 1, -4, 4.5, 9, 2);
        ctx.fill();
        ctx.stroke();
      } else if (troop === 'spear') {
        ctx.strokeStyle = '#a8a29e';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-5, 3);
        ctx.lineTo(14, -4);
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(13, -6);
        ctx.lineTo(18, -4.5);
        ctx.lineTo(13, -2);
        ctx.closePath();
        ctx.fill();
      } else if (troop === 'archer') {
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(2, -1, 6, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(2, -7);
        ctx.lineTo(2, 5);
        ctx.stroke();
      } else if (troop === 'strategist') {
        // Feather fan
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 7, -0.8, 0.2);
        ctx.closePath();
        ctx.fill();
      } else if (troop === 'dancer') {
        // Flowing silk ribbon
        ctx.strokeStyle = '#f0abfc';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(6, -8 + bob * 3, 12, -2);
        ctx.stroke();
      } else if (troop === 'healer') {
        // Glowing medicine gourd
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(4, -2, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      ctx.restore();
    };

    const drawSquad = (
      ctx: CanvasRenderingContext2D,
      unit: BattleUnit,
      center: Vec2,
      now: number,
      isPortrait: boolean
    ) => {
      const live = statesRef.current[unit.uid] ?? {
        hp: unit.maxHp,
        maxHp: unit.maxHp,
        morale: unit.morale,
        alive: true,
      };

      // Smooth HP & Morale lerp
      const curHp = smoothHpRef.current[unit.uid] ?? live.hp;
      const nextHp = curHp + (live.hp - curHp) * 0.18;
      smoothHpRef.current[unit.uid] = Math.abs(live.hp - nextHp) < 1 ? live.hp : nextHp;

      const curMorale = smoothMoraleRef.current[unit.uid] ?? live.morale;
      const nextMorale = curMorale + (live.morale - curMorale) * 0.18;
      smoothMoraleRef.current[unit.uid] = Math.abs(live.morale - nextMorale) < 0.5 ? live.morale : nextMorale;

      if (!live.alive && nextHp <= 1) {
        // Fallen banner marker
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#44403c';
        ctx.beginPath();
        ctx.ellipse(center.x, center.y + 4, 22, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fca5a5';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BẠI TRẬN', center.x, center.y + 8);
        ctx.restore();
        return;
      }

      // Compute active dash offset
      let drawX = center.x;
      let drawY = center.y;
      let swingAngle = 0;
      const dash = dashesRef.current.find((d) => d.uid === unit.uid && now >= d.startTime && now <= d.startTime + d.duration);
      if (dash) {
        const t = (now - dash.startTime) / dash.duration;
        // Ease out to target (0..0.42), strike (0.42..0.62), return (0.62..1.0)
        let progress = 0;
        if (t < 0.42) {
          progress = 1 - Math.pow(1 - t / 0.42, 2);
        } else if (t < 0.62) {
          progress = 1;
          swingAngle = Math.sin(((t - 0.42) / 0.2) * Math.PI) * 1.15;
        } else {
          progress = 1 - (t - 0.62) / 0.38;
        }
        drawX = dash.from.x + (dash.to.x - dash.from.x) * progress;
        drawY = dash.from.y + (dash.to.y - dash.from.y) * progress;
      }

      // Hit recoil & block shield
      const flash = hitFlashesRef.current[unit.uid];
      let isHitNow = false;
      let isBlockingNow = false;
      if (flash && now >= flash.startTime && now <= flash.startTime + flash.duration) {
        isHitNow = true;
        isBlockingNow = flash.isBlock;
        const ht = (now - flash.startTime) / flash.duration;
        const recoil = Math.sin(ht * Math.PI) * (flash.isBlock ? 5 : 9);
        drawX += flash.dirX * recoil;
        drawY += flash.dirY * recoil;
      }

      const hpRatio = Math.max(0, Math.min(1, nextHp / Math.max(1, live.maxHp)));
      const facingRight = unit.side === 'player';

      // Ground tile aura
      ctx.save();
      ctx.fillStyle =
        unit.side === 'player' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)';
      ctx.strokeStyle =
        nextMorale >= 100
          ? '#fbbf24'
          : unit.side === 'player'
          ? 'rgba(52, 211, 153, 0.45)'
          : 'rgba(248, 113, 113, 0.45)';
      ctx.lineWidth = nextMorale >= 100 ? 2 : 1;
      ctx.beginPath();
      ctx.ellipse(drawX, drawY + 8, isPortrait ? 34 : 44, isPortrait ? 13 : 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Full morale golden glow
      if (nextMorale >= 100) {
        const pulse = 0.25 + 0.18 * Math.sin(now * 0.008);
        ctx.fillStyle = `rgba(251, 191, 36, ${pulse})`;
        ctx.beginPath();
        ctx.ellipse(drawX, drawY + 6, isPortrait ? 38 : 48, isPortrait ? 16 : 20, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Squad formation positions (scales count down as HP drops!)
      const scale = isPortrait ? 0.82 : 1;
      const isCav = unit.troopType === 'cavalry';
      const isDrum = unit.troopType === 'drummer';
      const maxSoldiers = isCav ? 3 : isDrum ? 1 : 5;
      const visibleCount = Math.max(1, Math.ceil(hpRatio * maxSoldiers));

      const offsets: Vec2[] = isCav
        ? [
            { x: 12, y: -7 },
            { x: -14, y: 2 },
            { x: 10, y: 9 },
          ]
        : isDrum
        ? [{ x: 0, y: 0 }]
        : [
            { x: -15, y: -9 },
            { x: 12, y: -9 },
            { x: -2, y: -1 },
            { x: -16, y: 8 },
            { x: 14, y: 8 },
          ];

      const spriteKey = `${unit.troopType}_${unit.side}`;
      const spriteImg = spriteMapRef.current[spriteKey];

      // Determine current multi-frame animation row & frame index
      // Rows: 0=walk(9f), 1=slash(6f), 2=thrust(8f), 3=shoot(13f), 4=spellcast(7f), 5=hurt(6f)
      let spriteRow = 0;
      let spriteCol = 0;
      const activeAct = actionAnimsRef.current.find(
        (a) => a.uid === unit.uid && now >= a.startTime && now <= a.startTime + a.duration
      );
      if (isHitNow && !isBlockingNow) {
        spriteRow = 5;
        const ht = Math.min(0.99, (now - flash.startTime) / Math.max(1, flash.duration));
        spriteCol = Math.min(3, Math.floor(ht * 4));
      } else if (activeAct) {
        spriteRow = activeAct.animRow;
        const at = Math.min(0.99, (now - activeAct.startTime) / Math.max(1, activeAct.duration));
        spriteCol = Math.min(activeAct.frameCount - 1, Math.floor(at * activeAct.frameCount));
      } else if (dash) {
        spriteRow = 0;
        const dt = (now - dash.startTime) / Math.max(1, dash.duration);
        spriteCol = Math.floor(dt * 18) % 9;
      } else {
        // Subtle breathing / marching idle
        spriteRow = 0;
        spriteCol = Math.floor((now * 0.003 + unit.slot) % 2) === 0 ? 0 : 1;
      }

      const spriteDrawSize = (isPortrait ? 38 : 48) * (isCav ? 0.92 : 1);
      const qHex = QUALITY_HEX[unit.quality] ?? '#e7e5e4';

      // Afterimage dash trail when charging
      if (dash && (now - dash.startTime) / Math.max(1, dash.duration) < 0.62) {
        const dtDash = (now - dash.startTime) / Math.max(1, dash.duration);
        for (let g = 1; g <= 2; g++) {
          const gp = Math.max(0, dtDash - g * 0.08);
          const gx = dash.from.x + (dash.to.x - dash.from.x) * Math.min(1, gp / 0.42);
          const gy = dash.from.y + (dash.to.y - dash.from.y) * Math.min(1, gp / 0.42);
          ctx.save();
          ctx.globalAlpha = 0.22 / g;
          ctx.fillStyle = qHex;
          ctx.beginPath();
          ctx.ellipse(gx, gy - 2, 16 * scale, 18 * scale, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      for (let i = 0; i < visibleCount; i++) {
        const isCommander = i === 0;
        const unitScale = isCommander ? 1.24 : 0.85;
        const off = isCommander ? { x: 0, y: -2 } : offsets[i];
        const sx = drawX + off.x * scale;
        const sy = drawY + off.y * scale;
        const bob = Math.sin(now * 0.006 + i * 1.1 + unit.slot) * 1.2;
        const curDrawSize = spriteDrawSize * unitScale;

        // Commander quality ring underneath
        if (isCommander) {
          ctx.save();
          ctx.strokeStyle = qHex;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.ellipse(sx, sy + 12 * scale, 15 * scale, 5.5 * scale, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        if (spriteImg && spriteImg.complete && spriteImg.naturalWidth >= 832) {
          ctx.save();
          // Ground shadow
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.beginPath();
          ctx.ellipse(
            sx,
            sy + 11 * scale,
            (isCav ? 15 : 9) * scale * unitScale,
            3.5 * scale * unitScale,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();

          // Cavalry mount silhouette underneath rider
          if (isCav) {
            ctx.save();
            ctx.translate(sx, sy + 4 * scale + bob);
            ctx.scale((facingRight ? 1 : -1) * unitScale, unitScale);
            ctx.fillStyle = unit.side === 'player' ? '#92400e' : '#3f3f46';
            ctx.beginPath();
            ctx.ellipse(0, 2, 14 * scale, 6.5 * scale, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(8 * scale, 0);
            ctx.lineTo(15 * scale, -7 * scale);
            ctx.lineTo(19 * scale, -3 * scale);
            ctx.lineTo(12 * scale, 3 * scale);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }

          // Draw crisp LPC 64x64 sprite frame
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            spriteImg,
            spriteCol * 64,
            spriteRow * 64,
            64,
            64,
            sx - curDrawSize / 2,
            sy - curDrawSize * 0.68 + bob - (isCav ? 6 * scale : 0),
            curDrawSize,
            curDrawSize
          );

          // Commander faction banner / avatarChar badge
          if (isCommander) {
            const flagX = sx + (facingRight ? -15 : 15) * scale;
            const flagY = sy - curDrawSize * 0.52 + bob;
            ctx.fillStyle = unit.side === 'player' ? '#065f46' : '#7f1d1d';
            ctx.strokeStyle = qHex;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(flagX, flagY, 7 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#fef3c7';
            ctx.font = `bold ${Math.round(8 * scale)}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(unit.avatarChar, flagX, flagY + 0.5);
          }

          // War drum in front of drummer
          if (isDrum) {
            ctx.fillStyle = '#991b1b';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(sx + (facingRight ? 12 : -12) * scale, sy + 4 * scale, 8 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#fef3c7';
            ctx.beginPath();
            ctx.arc(sx + (facingRight ? 12 : -12) * scale, sy + 4 * scale, 4.8 * scale, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else {
          drawSoldier(
            ctx,
            sx,
            sy,
            unit.troopType,
            facingRight,
            unit.side === 'player',
            bob,
            swingAngle,
            isBlockingNow
          );
        }
      }

      // Status overlays: Shield, Burn, Stun
      if (unit.shieldTurns > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(drawX, drawY - 4, 24 * scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (unit.burnTurns > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(249, 115, 22, ${0.45 + 0.25 * Math.sin(now * 0.015)})`;
        ctx.beginPath();
        ctx.arc(drawX + Math.sin(now * 0.01) * 6, drawY - 22 * scale, 4 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (unit.stunned > 0) {
        ctx.save();
        ctx.fillStyle = '#fde047';
        for (let st = 0; st < 2; st++) {
          const ang = now * 0.008 + st * Math.PI;
          ctx.beginPath();
          ctx.arc(drawX + Math.cos(ang) * 12 * scale, drawY - 26 * scale + Math.sin(ang) * 3, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Hit flash overlay or Block energy shield arc
      if (isHitNow) {
        ctx.save();
        if (isBlockingNow) {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(drawX + (facingRight ? 12 : -12), drawY - 2, 22 * scale, -Math.PI * 0.45, Math.PI * 0.45, !facingRight);
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(254, 202, 202, 0.35)';
          ctx.beginPath();
          ctx.arc(drawX, drawY - 2, 24 * scale, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Unit Plate: Name + Skill + HP Bar + Morale Bar
      const barW = isPortrait ? 68 : 88;
      const plateY = drawY + (isPortrait ? 20 : 25);

      ctx.save();
      // HP Bar
      ctx.fillStyle = 'rgba(12, 10, 9, 0.85)';
      ctx.fillRect(drawX - barW / 2 - 1, plateY - 1, barW + 2, 7);
      ctx.fillStyle = unit.side === 'player' ? '#10b981' : '#ef4444';
      ctx.fillRect(drawX - barW / 2, plateY, barW * hpRatio, 5);

      // Morale Bar
      const moralePct = Math.min(1, nextMorale / 100);
      ctx.fillStyle = 'rgba(12, 10, 9, 0.85)';
      ctx.fillRect(drawX - barW / 2 - 1, plateY + 6, barW + 2, 4.5);
      ctx.fillStyle = nextMorale >= 100 ? '#fde047' : '#d97706';
      ctx.fillRect(drawX - barW / 2, plateY + 7, barW * moralePct, 2.5);

      // Name + Skill label
      ctx.textAlign = 'center';
      ctx.font = `bold ${isPortrait ? 10 : 11}px sans-serif`;
      ctx.strokeStyle = 'rgba(0,0,0,0.9)';
      ctx.lineWidth = 3;
      const qColor = QUALITY_HEX[unit.quality] ?? '#fef3c7';
      ctx.strokeText(unit.name, drawX, plateY - 5);
      ctx.fillStyle = qColor;
      ctx.fillText(unit.name, drawX, plateY - 5);

      // Skill name below bars
      ctx.font = `600 ${isPortrait ? 8.5 : 9.5}px sans-serif`;
      const skillText = `⚡ ${unit.skill.name}`;
      ctx.strokeText(skillText, drawX, plateY + 20);
      ctx.fillStyle = '#fde68a';
      ctx.fillText(skillText, drawX, plateY + 20);
      ctx.restore();
    };

    const render = (now: number) => {
      const dtSec = lastFrameRef.current
        ? Math.min(1 / 30, Math.max(0.001, (now - lastFrameRef.current) / 1000))
        : 0.016;
      lastFrameRef.current = now;

      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        const w = Math.max(300, Math.floor(rect.width));
        const h = Math.max(320, Math.floor(rect.height));
        layoutSizeRef.current = { w, h };

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          // Screen shake
          if (now < shakeRef.current.until) {
            const mag = shakeRef.current.intensity;
            ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
          }

          // 1. Background image
          ctx.fillStyle = '#14110f';
          ctx.fillRect(0, 0, w, h);
          if (bgImgRef.current) {
            const img = bgImgRef.current;
            const imgRatio = img.width / img.height;
            const canvasRatio = w / h;
            let dw = w;
            let dh = h;
            let ox = 0;
            let oy = 0;
            if (canvasRatio > imgRatio) {
              dh = w / imgRatio;
              oy = (h - dh) / 2;
            } else {
              dw = h * imgRatio;
              ox = (w - dw) / 2;
            }
            ctx.globalAlpha = 0.42;
            ctx.drawImage(img, ox, oy, dw, dh);
            ctx.globalAlpha = 1;
          }

          // Atmospheric dark vignette
          const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.15, w / 2, h / 2, w * 0.72);
          grad.addColorStop(0, 'rgba(12, 10, 9, 0.12)');
          grad.addColorStop(1, 'rgba(12, 10, 9, 0.68)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          const isPortrait = w < 620;

          // 2. Subtle 9-slot grid markers
          for (const side of ['player', 'enemy'] as const) {
            for (let s = 0; s < 9; s++) {
              const c = getSlotCenter(side, s, w, h);
              ctx.strokeStyle =
                side === 'player' ? 'rgba(52, 211, 153, 0.12)' : 'rgba(248, 113, 113, 0.12)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.ellipse(c.x, c.y + 8, isPortrait ? 30 : 40, isPortrait ? 11 : 14, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
          }

          // Side Labels
          ctx.font = 'bold 11px sans-serif';
          ctx.fillStyle = 'rgba(110, 231, 183, 0.85)';
          ctx.textAlign = 'left';
          ctx.fillText(isPortrait ? 'PHE TA ▲' : 'PHE TA →', 12, isPortrait ? h - 10 : 18);
          ctx.fillStyle = 'rgba(252, 165, 165, 0.85)';
          ctx.textAlign = 'right';
          ctx.fillText(isPortrait ? '▼ PHE ĐỊCH' : '← PHE ĐỊCH', w - 12, 18);

          // 3. Draw Squads (sorted by Y for proper overlap depth)
          const allUnits = [...unitsRef.current.player, ...unitsRef.current.enemy].map((u) => ({
            unit: u,
            center: getSlotCenter(u.side, u.slot, w, h),
          }));
          allUnits.sort((a, b) => a.center.y - b.center.y);
          for (const item of allUnits) {
            drawSquad(ctx, item.unit, item.center, now, isPortrait);
          }

          // 3.5 Ngoa Long Cut-in dimming & Skill VFX (Muse 3 + Muse 4)
          const cutinShake = renderCutin(ctx, cutinRef.current, dtSec, { w, h });
          if (cutinShake > 0) {
            shakeRef.current = {
              until: now + 120,
              intensity: Math.max(shakeRef.current.intensity, cutinShake),
            };
          }
          renderSkillVfx(ctx, vfxRef.current, dtSec);

          // 4. Draw Projectiles & Skill VFX
          projectilesRef.current = projectilesRef.current.filter((p) => now <= p.startTime + p.duration);
          for (const p of projectilesRef.current) {
            if (now < p.startTime) continue;
            const t = Math.max(0, Math.min(1, (now - p.startTime) / p.duration));

            ctx.save();
            if (p.kind === 'arrow') {
              const x = p.from.x + (p.to.x - p.from.x) * t;
              const arc = -Math.sin(t * Math.PI) * 42;
              const y = p.from.y + (p.to.y - p.from.y) * t + arc;
              const angle = Math.atan2(p.to.y - p.from.y - Math.cos(t * Math.PI) * 42, p.to.x - p.from.x);
              ctx.translate(x, y);
              ctx.rotate(angle);
              ctx.strokeStyle = '#fde68a';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(-12, 0);
              ctx.lineTo(8, 0);
              ctx.stroke();
              ctx.fillStyle = '#ffffff';
              ctx.beginPath();
              ctx.moveTo(8, -3);
              ctx.lineTo(14, 0);
              ctx.lineTo(8, 3);
              ctx.closePath();
              ctx.fill();
            } else if (p.kind === 'fireball') {
              const x = p.from.x + (p.to.x - p.from.x) * t;
              const y = p.from.y + (p.to.y - p.from.y) * t - Math.sin(t * Math.PI) * 30;
              const fg = ctx.createRadialGradient(x, y, 2, x, y, 16);
              fg.addColorStop(0, '#fef08a');
              fg.addColorStop(0.5, '#f97316');
              fg.addColorStop(1, 'rgba(239,68,68,0)');
              ctx.fillStyle = fg;
              ctx.beginPath();
              ctx.arc(x, y, 16, 0, Math.PI * 2);
              ctx.fill();
            } else if (p.kind === 'lightning') {
              // Sky bolt hitting target
              ctx.strokeStyle = '#7dd3fc';
              ctx.lineWidth = 4 * (1 - t * 0.5);
              ctx.shadowColor = '#38bdf8';
              ctx.shadowBlur = 14;
              ctx.beginPath();
              ctx.moveTo(p.to.x + (Math.random() - 0.5) * 16, 0);
              ctx.lineTo(p.to.x - 10, p.to.y * 0.4);
              ctx.lineTo(p.to.x + 12, p.to.y * 0.7);
              ctx.lineTo(p.to.x, p.to.y);
              ctx.stroke();
              // Impact ring
              ctx.strokeStyle = `rgba(125, 211, 252, ${1 - t})`;
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.arc(p.to.x, p.to.y, 12 + t * 38, 0, Math.PI * 2);
              ctx.stroke();
            } else if (p.kind === 'tactics_beam') {
              const x = p.from.x + (p.to.x - p.from.x) * t;
              const y = p.from.y + (p.to.y - p.from.y) * t;
              const bg = ctx.createLinearGradient(p.from.x, p.from.y, x, y);
              bg.addColorStop(0, 'rgba(245, 158, 11, 0)');
              bg.addColorStop(1, 'rgba(253, 224, 71, 0.95)');
              ctx.strokeStyle = bg;
              ctx.lineWidth = 10 * (1 - t * 0.35);
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(p.from.x, p.from.y);
              ctx.lineTo(x, y);
              ctx.stroke();
            } else if (p.kind === 'wave') {
              ctx.strokeStyle = `rgba(251, 191, 36, ${1 - t})`;
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.arc(p.from.x, p.from.y, 14 + t * 90, 0, Math.PI * 2);
              ctx.stroke();
              ctx.strokeStyle = `rgba(253, 224, 71, ${(1 - t) * 0.7})`;
              ctx.beginPath();
              ctx.arc(p.to.x, p.to.y, 10 + t * 28, 0, Math.PI * 2);
              ctx.stroke();
            } else if (p.kind === 'heal') {
              ctx.strokeStyle = `rgba(52, 211, 153, ${1 - t})`;
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.arc(p.to.x, p.to.y, 10 + t * 30, 0, Math.PI * 2);
              ctx.stroke();
            } else if (p.kind === 'dancer') {
              ctx.strokeStyle = `rgba(192, 132, 252, ${1 - t})`;
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(p.from.x, p.from.y);
              ctx.quadraticCurveTo(
                (p.from.x + p.to.x) / 2,
                (p.from.y + p.to.y) / 2 - 40,
                p.to.x,
                p.to.y
              );
              ctx.stroke();
            }
            ctx.restore();
          }

          // 5. Slash Arcs at impact
          slashesRef.current = slashesRef.current.filter((s) => now <= s.startTime + s.duration);
          for (const sl of slashesRef.current) {
            if (now < sl.startTime) continue;
            const t = (now - sl.startTime) / sl.duration;
            ctx.save();
            ctx.translate(sl.pos.x, sl.pos.y);
            ctx.globalAlpha = 1 - t;
            ctx.strokeStyle = sl.isBlock ? '#38bdf8' : sl.color;
            ctx.lineWidth = 4 * sl.scale * (1 - t * 0.4);
            ctx.beginPath();
            ctx.arc(0, 0, 20 * sl.scale + t * 14, -Math.PI * 0.7, Math.PI * 0.25);
            ctx.stroke();
            ctx.restore();
          }

          // 6. Particles
          particlesRef.current = particlesRef.current.filter((pt) => pt.life < pt.maxLife);
          for (const pt of particlesRef.current) {
            pt.x += pt.vx;
            pt.y += pt.vy;
            pt.vy += 0.06;
            pt.life += 1;
            ctx.save();
            ctx.globalAlpha = 1 - pt.life / pt.maxLife;
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // 7. Floating Combat Numbers
          floatTextsRef.current = floatTextsRef.current.filter((ft) => now <= ft.startTime + ft.duration);
          for (const ft of floatTextsRef.current) {
            if (now < ft.startTime) continue;
            const t = (now - ft.startTime) / ft.duration;
            ctx.save();
            ctx.globalAlpha = t < 0.75 ? 1 : (1 - t) / 0.25;
            ctx.font = `900 ${ft.big ? 16 : 13}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.strokeStyle = 'rgba(0,0,0,0.95)';
            ctx.lineWidth = 4;
            const fy = ft.y - t * 34;
            ctx.strokeText(ft.text, ft.x, fy);
            ctx.fillStyle = ft.color;
            ctx.fillText(ft.text, ft.x, fy);
            ctx.restore();
          }

          // Cleanup expired dashes & action anims
          dashesRef.current = dashesRef.current.filter((d) => now <= d.startTime + d.duration);
          actionAnimsRef.current = actionAnimsRef.current.filter((a) => now <= a.startTime + a.duration);

          ctx.restore();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Unused QUALITY_META reference safeguard not needed
  void QUALITY_META;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[430px] sm:h-[460px] md:h-[470px] rounded-2xl overflow-hidden border border-amber-700/40 shadow-2xl bg-stone-950"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

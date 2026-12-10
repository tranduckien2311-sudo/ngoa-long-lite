import { BUILDINGS, getBuildingUpgradeCost, getTechUpgradeCost, TECHS } from '../data/buildings';
import { EQUIPMENTS, getEquipmentValue, QUALITY_META, resolveEquipmentId } from '../data/equipment';
import { FORMATIONS } from '../data/formations';
import { GENERALS } from '../data/generals';
import * as Phase3 from '../data/phase3';
import {
  ARMY_SEALS,
  getArmySealBonus,
  getFeastBonus,
  getFeastCost,
  getRebirthBonus,
  getRebirthCost,
  getTroopTierMultiplier,
  getTroopTierUpgradeCost,
  MAX_FEAST_LEVEL,
  MAX_REBIRTH_LEVEL,
  MAX_TROOP_TIER,
  TROOP_TIER_NAMES,
} from '../data/phase3';
import { TROOPS } from '../data/troops';
import {
  ArmySealId,
  BattleResult,
  BattleUnit,
  BuildingId,
  EquipmentSlot,
  EquipmentSubstat,
  FormationId,
  GeneralDef,
  OwnedEquipment,
  OwnedGeneral,
  PlayerFaction,
  Quality,
  SaveData,
  StageDef,
  TechId,
  TroopType,
} from '../types/game';

export const SAVE_STORAGE_KEY = 'ngoa_long_lite_save_v1';
export const MAX_COLLECTION_CHARGES = 12;
export const COLLECTION_REGEN_MS = 180_000;

function syncSingleCollectionCharge(
  rawCharges: number | undefined,
  rawLastRegenAt: number | undefined,
  now: number
): { charges: number; lastRegenAt: number } {
  if (typeof rawCharges !== 'number' || !Number.isFinite(rawCharges)) {
    return { charges: MAX_COLLECTION_CHARGES, lastRegenAt: now };
  }

  const clampedCharges = Math.max(0, Math.min(MAX_COLLECTION_CHARGES, Math.floor(rawCharges)));
  const validLastRegen =
    typeof rawLastRegenAt === 'number' && Number.isFinite(rawLastRegenAt) ? rawLastRegenAt : now;

  if (clampedCharges >= MAX_COLLECTION_CHARGES) {
    return { charges: MAX_COLLECTION_CHARGES, lastRegenAt: validLastRegen };
  }

  if (now < validLastRegen) {
    return { charges: clampedCharges, lastRegenAt: now };
  }

  const elapsed = now - validLastRegen;
  const gained = Math.floor(elapsed / COLLECTION_REGEN_MS);
  if (gained <= 0) {
    return { charges: clampedCharges, lastRegenAt: validLastRegen };
  }

  const nextCharges = Math.min(MAX_COLLECTION_CHARGES, clampedCharges + gained);
  const nextLastRegenAt =
    nextCharges >= MAX_COLLECTION_CHARGES
      ? now
      : validLastRegen + gained * COLLECTION_REGEN_MS;

  return { charges: nextCharges, lastRegenAt: nextLastRegenAt };
}

export function syncCollectionCharges(save: SaveData, now = Date.now()): SaveData {
  const tax = syncSingleCollectionCharge(save.taxCharges, save.lastTaxRegenAt, now);
  const food = syncSingleCollectionCharge(save.foodCharges, save.lastFoodRegenAt, now);

  if (
    tax.charges === save.taxCharges &&
    tax.lastRegenAt === save.lastTaxRegenAt &&
    food.charges === save.foodCharges &&
    food.lastRegenAt === save.lastFoodRegenAt
  ) {
    return save;
  }

  return {
    ...save,
    taxCharges: tax.charges,
    lastTaxRegenAt: tax.lastRegenAt,
    foodCharges: food.charges,
    lastFoodRegenAt: food.lastRegenAt,
  };
}

const QUALITY_ORDER: Quality[] = ['white', 'blue', 'green', 'yellow', 'red', 'purple', 'orange'];

interface ResourceCost {
  silver?: number;
  food?: number;
  merit?: number;
  prestige?: number;
  gold?: number;
}

interface ConfidantBonusTotals {
  physAtkPct: number;
  tacticsAtkPct: number;
  stratAtkPct: number;
  allDefPct: number;
  hpPct: number;
  critPct: number;
}

interface ConfidantMeta {
  id: string;
  name: string;
  maxLevel: number;
  bonusStat?: string;
  bonusPerLevel?: number;
}

const phase3Exports = Phase3 as unknown as Record<string, unknown>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toFiniteNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function createDefaultArmySeals(): Record<ArmySealId, number> {
  return {
    atk_seal: 0,
    def_seal: 0,
    hp_seal: 0,
    tactics_seal: 0,
    strat_seal: 0,
    crit_seal: 0,
  };
}

function getPhase3Function(names: string[]): ((...args: unknown[]) => unknown) | null {
  for (const name of names) {
    const candidate = phase3Exports[name];
    if (typeof candidate === 'function') {
      return candidate as (...args: unknown[]) => unknown;
    }
  }
  return null;
}

function parseResourceCost(raw: unknown, defaultCurrency: keyof ResourceCost = 'silver'): ResourceCost | null {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return { [defaultCurrency]: Math.max(0, Math.round(raw)) };
  }
  if (!isRecord(raw)) return null;
  const cost: ResourceCost = {};
  if (typeof raw.silver === 'number' && raw.silver > 0) cost.silver = Math.round(raw.silver);
  if (typeof raw.food === 'number' && raw.food > 0) cost.food = Math.round(raw.food);
  if (typeof raw.merit === 'number' && raw.merit > 0) cost.merit = Math.round(raw.merit);
  if (typeof raw.prestige === 'number' && raw.prestige > 0) cost.prestige = Math.round(raw.prestige);
  if (typeof raw.gold === 'number' && raw.gold > 0) cost.gold = Math.round(raw.gold);
  return Object.keys(cost).length > 0 ? cost : null;
}

function checkAndDeductCost(
  save: SaveData,
  cost: ResourceCost
): { resources?: SaveData['resources']; error?: string } {
  const missing: string[] = [];
  if (cost.silver && save.resources.silver < cost.silver) {
    missing.push(`${cost.silver.toLocaleString('vi-VN')} Bạc`);
  }
  if (cost.food && save.resources.food < cost.food) {
    missing.push(`${cost.food.toLocaleString('vi-VN')} Lương`);
  }
  if (cost.merit && save.resources.merit < cost.merit) {
    missing.push(`${cost.merit.toLocaleString('vi-VN')} Chiến Công`);
  }
  if (cost.prestige && save.resources.prestige < cost.prestige) {
    missing.push(`${cost.prestige.toLocaleString('vi-VN')} Uy Danh`);
  }
  if (cost.gold && save.resources.gold < cost.gold) {
    missing.push(`${cost.gold.toLocaleString('vi-VN')} Vàng`);
  }
  if (missing.length > 0) {
    return { error: `Không đủ tài nguyên! Cần ${missing.join(', ')}.` };
  }
  return {
    resources: {
      silver: save.resources.silver - (cost.silver ?? 0),
      food: save.resources.food - (cost.food ?? 0),
      merit: save.resources.merit - (cost.merit ?? 0),
      prestige: save.resources.prestige - (cost.prestige ?? 0),
      gold: save.resources.gold - (cost.gold ?? 0),
    },
  };
}

function resolveArmySealCost(currentLevel: number): ResourceCost {
  const fn = getPhase3Function(['getArmySealUpgradeCost', 'getArmySealCost']);
  if (fn) {
    const parsed = parseResourceCost(fn(currentLevel), 'merit');
    if (parsed) return parsed;
  }
  const lvl = Math.max(0, Math.floor(currentLevel));
  return {
    silver: Math.round((2500 + lvl * 1800 + lvl * lvl * 250) / 50) * 50,
    merit: Math.round((500 + lvl * 400 + lvl * lvl * 60) / 25) * 25,
  };
}

function getConfidantCatalog(): ConfidantMeta[] {
  const raw = phase3Exports.CONFIDANTS;
  const maxLvlGlobal = toFiniteNumber(phase3Exports.MAX_CONFIDANT_LEVEL, 20);
  const list: ConfidantMeta[] = [];

  const pushEntry = (idFallback: string, entry: unknown): void => {
    if (!isRecord(entry)) return;
    const id = typeof entry.id === 'string' ? entry.id : idFallback;
    if (!id) return;
    const name = typeof entry.name === 'string' ? entry.name : id;
    const maxLevel = toFiniteNumber(entry.maxLevel, maxLvlGlobal);
    const bonusStat =
      typeof entry.bonusStat === 'string'
        ? entry.bonusStat
        : typeof entry.stat === 'string'
          ? entry.stat
          : typeof entry.statKey === 'string'
            ? entry.statKey
            : typeof entry.bonusType === 'string'
              ? entry.bonusType
              : undefined;
    const bonusPerLevel = toFiniteNumber(
      entry.bonusPerLevel ?? entry.baseBonus ?? entry.pctPerLevel,
      2
    );
    list.push({ id, name, maxLevel, bonusStat, bonusPerLevel });
  };

  if (Array.isArray(raw)) {
    for (const item of raw) {
      pushEntry('', item);
    }
  } else if (isRecord(raw)) {
    for (const [key, item] of Object.entries(raw)) {
      pushEntry(key, item);
    }
  }

  return list;
}

function applyStatBonusToConfidantTotals(
  totals: ConfidantBonusTotals,
  statKey: string | undefined,
  value: number
): void {
  if (!statKey || value === 0) return;
  const key = statKey.toLowerCase();
  if (key === 'physatkpct' || key === 'physatk' || key === 'phys_atk') {
    totals.physAtkPct += value;
  } else if (key === 'tacticsatkpct' || key === 'tacticsatk' || key === 'tactics_atk') {
    totals.tacticsAtkPct += value;
  } else if (key === 'stratatkpct' || key === 'stratatk' || key === 'strat_atk') {
    totals.stratAtkPct += value;
  } else if (key === 'alldefpct' || key === 'alldef' || key === 'all_def' || key === 'def' || key === 'defpct') {
    totals.allDefPct += value;
  } else if (key === 'hppct' || key === 'hp' || key === 'maxhp' || key === 'maxhppct' || key === 'army_hp') {
    totals.hpPct += value;
  } else if (key === 'allatkpct' || key === 'allatk' || key === 'all_atk') {
    totals.physAtkPct += value;
    totals.tacticsAtkPct += value;
    totals.stratAtkPct += value;
  } else if (key === 'critpct' || key === 'crit' || key === 'critchance') {
    totals.critPct += value;
  }
}

function resolveConfidantBonuses(confidants: Record<string, number> | undefined): ConfidantBonusTotals {
  const totals: ConfidantBonusTotals = {
    physAtkPct: 0,
    tacticsAtkPct: 0,
    stratAtkPct: 0,
    allDefPct: 0,
    hpPct: 0,
    critPct: 0,
  };
  if (!confidants) return totals;

  const totalFn = getPhase3Function([
    'getTotalConfidantBonuses',
    'getConfidantTotalBonuses',
    'getTotalConfidantBonus',
    'getConfidantTotalBonus',
    'computeConfidantBonuses',
  ]);
  if (totalFn) {
    const res = totalFn(confidants);
    if (isRecord(res)) {
      totals.physAtkPct += toFiniteNumber(res.physAtkPct);
      totals.tacticsAtkPct += toFiniteNumber(res.tacticsAtkPct);
      totals.stratAtkPct += toFiniteNumber(res.stratAtkPct);
      totals.allDefPct += toFiniteNumber(res.allDefPct);
      totals.hpPct += toFiniteNumber(res.hpPct);
      totals.critPct += toFiniteNumber(res.critPct ?? res.critChancePct);
      return totals;
    }
  }

  const singleFn = getPhase3Function(['getConfidantBonus']);
  const catalog = getConfidantCatalog();
  const catalogMap = new Map(catalog.map((c) => [c.id, c]));

  for (const [confId, rawLevel] of Object.entries(confidants)) {
    const level = Math.max(0, Math.floor(toFiniteNumber(rawLevel)));
    if (level <= 0) continue;
    const meta = catalogMap.get(confId);

    if (singleFn) {
      const singleRes = singleFn(confId, level);
      if (typeof singleRes === 'number' && Number.isFinite(singleRes)) {
        applyStatBonusToConfidantTotals(totals, meta?.bonusStat, singleRes);
        continue;
      }
      if (isRecord(singleRes)) {
        const directMatched =
          'physAtkPct' in singleRes ||
          'tacticsAtkPct' in singleRes ||
          'stratAtkPct' in singleRes ||
          'allDefPct' in singleRes ||
          'hpPct' in singleRes;
        if (directMatched) {
          totals.physAtkPct += toFiniteNumber(singleRes.physAtkPct);
          totals.tacticsAtkPct += toFiniteNumber(singleRes.tacticsAtkPct);
          totals.stratAtkPct += toFiniteNumber(singleRes.stratAtkPct);
          totals.allDefPct += toFiniteNumber(singleRes.allDefPct);
          totals.hpPct += toFiniteNumber(singleRes.hpPct);
          totals.critPct += toFiniteNumber(singleRes.critPct);
          continue;
        }
        if (typeof singleRes.value === 'number') {
          const statKey =
            typeof singleRes.stat === 'string'
              ? singleRes.stat
              : typeof singleRes.bonusStat === 'string'
                ? singleRes.bonusStat
                : meta?.bonusStat;
          applyStatBonusToConfidantTotals(totals, statKey, singleRes.value);
          continue;
        }
      }
    }

    if (meta) {
      applyStatBonusToConfidantTotals(totals, meta.bonusStat, level * (meta.bonusPerLevel ?? 2));
    }
  }

  return totals;
}

function resolveConfidantGiftCost(currentLevel: number, confidantId: string): ResourceCost {
  const fn = getPhase3Function(['getConfidantGiftCost', 'getConfidantCost', 'getGiftConfidantCost']);
  if (fn) {
    const parsed = parseResourceCost(fn(currentLevel, confidantId), 'silver');
    if (parsed) return parsed;
  }
  const lvl = Math.max(0, Math.floor(currentLevel));
  return {
    silver: Math.round((2000 + lvl * 1200 + lvl * lvl * 150) / 50) * 50,
    gold: lvl >= 5 ? 10 + (lvl - 5) * 4 : 0,
  };
}

function resolveReforgeCost(quality: Quality, level: number): ResourceCost {
  const fn = getPhase3Function(['getReforgeCost', 'getEquipmentReforgeCost']);
  if (fn) {
    const parsed = parseResourceCost(fn(quality, level), 'silver');
    if (parsed) return parsed;
  }
  const qualFactor = QUALITY_META[quality].multiplier;
  return {
    silver: Math.round((1500 * qualFactor + level * 150) / 50) * 50,
    gold: quality === 'orange' ? 60 : quality === 'purple' ? 40 : quality === 'red' ? 20 : quality === 'yellow' ? 10 : 0,
  };
}

function resolveRolledSubstats(
  quality: Quality,
  slot: EquipmentSlot
): { substats: EquipmentSubstat[]; reforgeGrade?: unknown } {
  const fn = getPhase3Function([
    'rollEquipmentSubstats',
    'rollSubstats',
    'generateEquipmentSubstats',
    'reforgeEquipmentSubstats',
  ]);
  if (fn) {
    const rolled = fn(quality, slot);
    if (Array.isArray(rolled)) {
      return { substats: rolled as EquipmentSubstat[] };
    }
    if (isRecord(rolled) && Array.isArray(rolled.substats)) {
      return {
        substats: rolled.substats as EquipmentSubstat[],
        reforgeGrade: rolled.reforgeGrade ?? rolled.grade,
      };
    }
  }

  const qualIndex = Math.max(0, QUALITY_ORDER.indexOf(quality));
  const count = qualIndex >= 3 ? 3 : qualIndex >= 1 ? 2 : 1;
  const pool: Array<{ stat: string; label: string; min: number; max: number; isPercent?: boolean }> = [
    { stat: 'hp', label: 'Binh Lực', min: 120, max: 360 },
    { stat: 'physAtk', label: 'Vật Công', min: 25, max: 90 },
    { stat: 'tacticsAtk', label: 'Chiến Công', min: 25, max: 90 },
    { stat: 'stratAtk', label: 'Mưu Công', min: 25, max: 90 },
    { stat: 'physDef', label: 'Vật Thủ', min: 20, max: 70 },
    { stat: 'tacticsDef', label: 'Chiến Thủ', min: 20, max: 70 },
    { stat: 'stratDef', label: 'Mưu Thủ', min: 20, max: 70 },
    { stat: 'crit', label: 'Bạo Kích', min: 1, max: 4, isPercent: true },
  ];
  const scale = QUALITY_META[quality].multiplier;
  const picked: unknown[] = [];
  for (let i = 0; i < count; i++) {
    const entry = pool[Math.floor(Math.random() * pool.length)];
    const rawVal = entry.min + Math.random() * (entry.max - entry.min);
    const val = entry.isPercent
      ? Number((rawVal * (0.85 + qualIndex * 0.15)).toFixed(1))
      : Math.round(rawVal * scale);
    picked.push({
      stat: entry.stat,
      label: entry.label,
      value: val,
      isPercent: Boolean(entry.isPercent),
    });
  }
  return { substats: picked as EquipmentSubstat[] };
}

function resolveArenaFirstRankReward(
  prevRank: number,
  nextRank: number
): { silver: number; prestige: number; gold: number } {
  const fn = getPhase3Function(['getArenaRankUpReward', 'getArenaFirstRankReward', 'getArenaBreakthroughReward']);
  if (fn) {
    const res = fn(prevRank, nextRank);
    if (isRecord(res)) {
      return {
        silver: toFiniteNumber(res.silver),
        prestige: toFiniteNumber(res.prestige),
        gold: toFiniteNumber(res.gold),
      };
    }
  }
  const rankJump = Math.max(1, prevRank - nextRank);
  const rankPrestigeScale = Math.max(1, 21 - nextRank);
  return {
    silver: rankJump * 1000 + rankPrestigeScale * 400,
    prestige: rankJump * 120 + rankPrestigeScale * 45,
    gold: Math.max(20, rankJump * 15 + rankPrestigeScale * 5),
  };
}

export function createUid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function createInitialSave(): SaveData {
  const now = Date.now();
  return syncCollectionCharges(
    {
      version: 1,
      playerName: 'Chúa Công',
      faction: null,
      resources: {
        silver: 3500,
        food: 2500,
        merit: 1800,
        prestige: 300,
        gold: 120,
      },
      buildings: {
        main_hall: 3,
        residence: 2,
        farm: 2,
        barracks: 2,
        academy: 2,
        smithy: 2,
        tavern: 2,
      },
      techs: {
        phys_atk: 1,
        phys_def: 1,
        tactics_atk: 1,
        tactics_def: 0,
        strat_atk: 1,
        strat_def: 0,
        army_hp: 1,
        formation_mastery: 0,
      },
      generals: [],
      unlockedGenerals: [],
      inventory: [],
      formation: {
        formationId: 'fish_scale',
        slots: {},
      },
      clearedStages: {},
      towerFloor: 0,
      armySeals: createDefaultArmySeals(),
      confidants: {},
      arenaRank: 21,
      sandboxMode: false,
      totalBattles: 0,
      totalWins: 0,
      lastSavedAt: now,
    },
    now
  );
}

export function selectFaction(save: SaveData, faction: PlayerFaction, playerName?: string): SaveData {
  const starterIds =
    faction === 'wei'
      ? ['cao_cao', 'zhen_ji', 'pei_yuanshao']
      : faction === 'shu'
      ? ['liu_bei', 'yue_ying', 'pei_yuanshao']
      : ['sun_quan', 'da_qiao', 'pei_yuanshao'];

  const eqWeapon: OwnedEquipment = { uid: createUid('eq'), defId: 'equip_weapon_white', level: 2 };
  const eqArmor: OwnedEquipment = { uid: createUid('eq'), defId: 'equip_armor_white', level: 2 };
  const eqHorse: OwnedEquipment = { uid: createUid('eq'), defId: 'equip_horse_white', level: 1 };
  const eqTally: OwnedEquipment = { uid: createUid('eq'), defId: 'equip_talisman_white', level: 2 };

  const generals: OwnedGeneral[] = starterIds.map((id, idx) => {
    const def = GENERALS[id];
    const eq: Partial<Record<EquipmentSlot, string>> = {};
    if (idx === 0) {
      eq.weapon = eqWeapon.uid;
      eq.horse = eqHorse.uid;
      eq.tally = eqTally.uid;
    } else if (idx === 1) {
      eq.armor = eqArmor.uid;
    }
    return {
      generalId: id,
      level: idx === 0 ? 3 : 2,
      quality: def.baseQuality,
      awakened: false,
      troopType: def.defaultTroop,
      troopTier: 1,
      rebirthLevel: 0,
      feastLevel: 0,
      equipment: eq,
    };
  });

  // Place starter 3 generals into Ngư Lân Trận [3, 1, 4, 7, 5]
  const slots: Record<number, string> = {
    3: starterIds[2], // Front tank (Trung lập: Bùi Nguyên Thiệu)
    4: starterIds[0], // Chủ soái phe
    1: starterIds[1], // Tướng Blue phe mình
  };

  return {
    ...save,
    playerName: playerName?.trim() || 'Chúa Công',
    faction,
    generals,
    unlockedGenerals: Array.from(new Set([...(save.unlockedGenerals ?? []), ...starterIds])),
    inventory: [eqWeapon, eqArmor, eqHorse, eqTally],
    formation: {
      formationId: 'fish_scale',
      slots,
    },
    lastSavedAt: Date.now(),
  };
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const base = createInitialSave();
    const merged: SaveData = {
      ...base,
      ...parsed,
      resources: { ...base.resources, ...(parsed.resources ?? {}) },
      buildings: { ...base.buildings, ...(parsed.buildings ?? {}) },
      techs: { ...base.techs, ...(parsed.techs ?? {}) },
      formation: parsed.formation ?? base.formation,
      generals: (parsed.generals ?? []).map((g) => ({
        ...g,
        quality: ((g.quality as string) === 'gold' ? 'orange' : g.quality) as Quality,
      })),
      unlockedGenerals: Array.isArray(parsed.unlockedGenerals) ? parsed.unlockedGenerals : [],
      inventory: (parsed.inventory ?? []).map((eq) => ({
        ...eq,
        defId: resolveEquipmentId(eq.defId),
      })),
      clearedStages: parsed.clearedStages ?? {},
      armySeals: { ...createDefaultArmySeals(), ...(parsed.armySeals ?? {}) },
      confidants: { ...(parsed.confidants ?? {}) },
      arenaRank: typeof parsed.arenaRank === 'number' ? parsed.arenaRank : 21,
      taxCharges: parsed.taxCharges,
      foodCharges: parsed.foodCharges,
      lastTaxRegenAt: parsed.lastTaxRegenAt,
      lastFoodRegenAt: parsed.lastFoodRegenAt,
    };
    return syncCollectionCharges(merged);
  } catch {
    return createInitialSave();
  }
}

export function persistSave(save: SaveData): void {
  try {
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify({ ...save, lastSavedAt: Date.now() }));
  } catch {
    // Ignore storage quota issues
  }
}

export function exportSaveJson(save: SaveData): string {
  return JSON.stringify(save, null, 2);
}

export function importSaveJson(jsonText: string): { save?: SaveData; error?: string } {
  try {
    const parsed = JSON.parse(jsonText) as Partial<SaveData>;
    if (!parsed || typeof parsed !== 'object' || !parsed.resources || !parsed.buildings) {
      return { error: 'Dữ liệu JSON không hợp lệ hoặc thiếu cấu trúc SaveData.' };
    }
    const base = createInitialSave();
    const merged: SaveData = syncCollectionCharges({
      ...base,
      ...parsed,
      resources: { ...base.resources, ...parsed.resources },
      buildings: { ...base.buildings, ...parsed.buildings },
      techs: { ...base.techs, ...(parsed.techs ?? {}) },
      generals: Array.isArray(parsed.generals) ? parsed.generals : [],
      unlockedGenerals: Array.isArray(parsed.unlockedGenerals) ? parsed.unlockedGenerals : [],
      inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
      clearedStages: parsed.clearedStages ?? {},
      armySeals: { ...createDefaultArmySeals(), ...(parsed.armySeals ?? {}) },
      confidants: { ...(parsed.confidants ?? {}) },
      arenaRank: typeof parsed.arenaRank === 'number' ? parsed.arenaRank : 21,
      taxCharges: parsed.taxCharges,
      foodCharges: parsed.foodCharges,
      lastTaxRegenAt: parsed.lastTaxRegenAt,
      lastFoodRegenAt: parsed.lastFoodRegenAt,
      lastSavedAt: Date.now(),
    });
    return { save: merged };
  } catch {
    return { error: 'Không thể giải mã JSON. Vui lòng kiểm tra lại chuỗi đã dán.' };
  }
}

export interface ComputedGeneralStats {
  maxHp: number;
  physAtk: number;
  physDef: number;
  tacticsAtk: number;
  tacticsDef: number;
  stratAtk: number;
  stratDef: number;
  critChance: number;
  power: number;
}

export function computeGeneralStats(save: SaveData, owned: OwnedGeneral): ComputedGeneralStats {
  const def = GENERALS[owned.generalId];
  const troop = TROOPS[owned.troopType];
  const qualMod = QUALITY_META[owned.quality].multiplier;
  const awakenMod = owned.awakened ? 1.2 : 1.0;

  // Phase 3: Troop Tier, Rebirth, Feast
  const troopTierMod = getTroopTierMultiplier(owned.troopTier ?? 1);
  const rebirthBonus = getRebirthBonus(owned.rebirthLevel ?? 0);
  const feastBonus = getFeastBonus(owned.feastLevel ?? 0);

  // Equipment bonuses & substats from all 7 equipped slots
  let eqWeapon = 0;
  let eqArmor = 0;
  let eqCloak = 0;
  let eqShield = 0;
  let eqHorse = 0;
  let eqBook = 0;
  let eqTally = 0;

  let subHpFlat = 0;
  let subPhysAtkFlat = 0;
  let subPhysDefFlat = 0;
  let subTacticsAtkFlat = 0;
  let subTacticsDefFlat = 0;
  let subStratAtkFlat = 0;
  let subStratDefFlat = 0;
  let subHpPct = 0;
  let subPhysAtkPct = 0;
  let subPhysDefPct = 0;
  let subTacticsAtkPct = 0;
  let subTacticsDefPct = 0;
  let subStratAtkPct = 0;
  let subStratDefPct = 0;
  let subCritBonus = 0;

  for (const [slot, uid] of Object.entries(owned.equipment)) {
    if (!uid) continue;
    const item = save.inventory.find((i) => i.uid === uid);
    if (!item) continue;
    const val = getEquipmentValue(item.defId, item.level);
    if (slot === 'weapon') eqWeapon += val;
    else if (slot === 'armor') eqArmor += val;
    else if (slot === 'cloak') eqCloak += val;
    else if (slot === 'shield') eqShield += val;
    else if (slot === 'horse') eqHorse += val;
    else if (slot === 'book') eqBook += val;
    else if (slot === 'tally') eqTally += val;

    if (Array.isArray(item.substats)) {
      for (const rawSub of item.substats as unknown[]) {
        if (!isRecord(rawSub)) continue;
        const statName =
          typeof rawSub.stat === 'string'
            ? rawSub.stat
            : typeof rawSub.type === 'string'
              ? rawSub.type
              : typeof rawSub.key === 'string'
                ? rawSub.key
                : '';
        const subVal = toFiniteNumber(rawSub.value);
        if (!statName || subVal === 0) continue;

        const lower = statName.toLowerCase();
        const isPct = Boolean(rawSub.isPercent) || lower.endsWith('pct');

        if (lower === 'hp' || lower === 'maxhp' || lower === 'army_hp' || lower === 'hppct' || lower === 'maxhppct') {
          if (isPct) subHpPct += subVal;
          else subHpFlat += subVal;
        } else if (lower === 'physatk' || lower === 'phys_atk' || lower === 'physatkpct') {
          if (isPct) subPhysAtkPct += subVal;
          else subPhysAtkFlat += subVal;
        } else if (lower === 'physdef' || lower === 'phys_def' || lower === 'physdefpct') {
          if (isPct) subPhysDefPct += subVal;
          else subPhysDefFlat += subVal;
        } else if (lower === 'tacticsatk' || lower === 'tactics_atk' || lower === 'tacticsatkpct') {
          if (isPct) subTacticsAtkPct += subVal;
          else subTacticsAtkFlat += subVal;
        } else if (lower === 'tacticsdef' || lower === 'tactics_def' || lower === 'tacticsdefpct') {
          if (isPct) subTacticsDefPct += subVal;
          else subTacticsDefFlat += subVal;
        } else if (lower === 'stratatk' || lower === 'strat_atk' || lower === 'stratatkpct') {
          if (isPct) subStratAtkPct += subVal;
          else subStratAtkFlat += subVal;
        } else if (lower === 'stratdef' || lower === 'strat_def' || lower === 'stratdefpct') {
          if (isPct) subStratDefPct += subVal;
          else subStratDefFlat += subVal;
        } else if (lower === 'allatk' || lower === 'all_atk' || lower === 'allatkpct') {
          if (isPct) {
            subPhysAtkPct += subVal;
            subTacticsAtkPct += subVal;
            subStratAtkPct += subVal;
          } else {
            subPhysAtkFlat += subVal;
            subTacticsAtkFlat += subVal;
            subStratAtkFlat += subVal;
          }
        } else if (lower === 'alldef' || lower === 'all_def' || lower === 'alldefpct') {
          if (isPct) {
            subPhysDefPct += subVal;
            subTacticsDefPct += subVal;
            subStratDefPct += subVal;
          } else {
            subPhysDefFlat += subVal;
            subTacticsDefFlat += subVal;
            subStratDefFlat += subVal;
          }
        } else if (lower === 'crit' || lower === 'critchance' || lower === 'crit_chance' || lower === 'critpct') {
          subCritBonus += isPct || subVal >= 1 ? subVal / 100 : subVal;
        }
      }
    }
  }

  const lvl = owned.level;
  const lvlScale = 1 + (lvl - 1) * 0.14;
  const barracksHp = (save.buildings.barracks ?? 1) * 120;

  // Effective base attributes with Rebirth statBonus
  const effLeadership = def.leadership + rebirthBonus.statBonus;
  const effValor = def.valor + rebirthBonus.statBonus;
  const effIntellect = def.intellect + rebirthBonus.statBonus;

  // Base attributes scaled by Troop, Troop Tier, Quality, Awakening & Rebirth HP%
  let maxHp =
    (780 + effLeadership * 12 * lvlScale + barracksHp + eqTally) *
    troop.hpMod *
    troopTierMod *
    qualMod *
    awakenMod *
    (1 + rebirthBonus.hpPct / 100);
  let physAtk =
    (effLeadership * 3.1 * lvlScale + eqWeapon * 1.45) *
    troop.physAtkMod *
    troopTierMod *
    qualMod *
    awakenMod;
  let physDef =
    (effLeadership * 2.1 * lvlScale + eqArmor * 1.35) *
    troop.physDefMod *
    troopTierMod *
    qualMod *
    awakenMod;
  let tacticsAtk =
    (effValor * 3.3 * lvlScale + eqHorse * 1.5) *
    troop.tacticsAtkMod *
    troopTierMod *
    qualMod *
    awakenMod;
  let tacticsDef =
    (effValor * 2.0 * lvlScale + eqCloak * 1.35) *
    troop.tacticsDefMod *
    troopTierMod *
    qualMod *
    awakenMod;
  let stratAtk =
    (effIntellect * 3.3 * lvlScale + eqBook * 1.5) *
    troop.stratAtkMod *
    troopTierMod *
    qualMod *
    awakenMod;
  let stratDef =
    (effIntellect * 2.0 * lvlScale + eqShield * 1.35) *
    troop.stratDefMod *
    troopTierMod *
    qualMod *
    awakenMod;
  let critChance = 0.08 + (owned.troopType === 'archer' ? 0.08 : 0) + (owned.awakened ? 0.05 : 0);

  // Tech bonuses
  physAtk *= 1 + (save.techs.phys_atk ?? 0) * (TECHS.phys_atk.bonusPerLevel / 100);
  physDef *= 1 + (save.techs.phys_def ?? 0) * (TECHS.phys_def.bonusPerLevel / 100);
  tacticsAtk *= 1 + (save.techs.tactics_atk ?? 0) * (TECHS.tactics_atk.bonusPerLevel / 100);
  tacticsDef *= 1 + (save.techs.tactics_def ?? 0) * (TECHS.tactics_def.bonusPerLevel / 100);
  stratAtk *= 1 + (save.techs.strat_atk ?? 0) * (TECHS.strat_atk.bonusPerLevel / 100);
  stratDef *= 1 + (save.techs.strat_def ?? 0) * (TECHS.strat_def.bonusPerLevel / 100);
  maxHp *= 1 + (save.techs.army_hp ?? 0) * (TECHS.army_hp.bonusPerLevel / 100);

  // Formation bonus
  const form = FORMATIONS[save.formation.formationId];
  const formLevel = (save.techs.formation_mastery ?? 0) + 1;
  const formBonusPct = (form.bonusPerLevel * formLevel) / 100;
  if (form.bonusStat === 'physAtk') physAtk *= 1 + formBonusPct;
  else if (form.bonusStat === 'tacticsAtk') tacticsAtk *= 1 + formBonusPct;
  else if (form.bonusStat === 'stratAtk') stratAtk *= 1 + formBonusPct;
  else if (form.bonusStat === 'physDef') physDef *= 1 + formBonusPct;
  else if (form.bonusStat === 'allDef') {
    physDef *= 1 + formBonusPct;
    tacticsDef *= 1 + formBonusPct;
    stratDef *= 1 + formBonusPct;
  } else if (form.bonusStat === 'crit') {
    critChance += formBonusPct;
  }

  // Phase 3: Feast flat bonuses
  maxHp += feastBonus.hpFlat;
  physAtk += feastBonus.allAtkFlat;
  tacticsAtk += feastBonus.allAtkFlat;
  stratAtk += feastBonus.allAtkFlat;

  // Phase 3: 6 Army Seals flat bonuses
  const seals = save.armySeals;
  if (seals) {
    maxHp += getArmySealBonus('hp_seal', seals.hp_seal ?? 0);
    physAtk += getArmySealBonus('atk_seal', seals.atk_seal ?? 0);
    tacticsAtk += getArmySealBonus('tactics_seal', seals.tactics_seal ?? 0);
    stratAtk += getArmySealBonus('strat_seal', seals.strat_seal ?? 0);
    const sealDef = getArmySealBonus('def_seal', seals.def_seal ?? 0);
    physDef += sealDef;
    tacticsDef += sealDef;
    stratDef += sealDef;
    critChance += getArmySealBonus('crit_seal', seals.crit_seal ?? 0) / 100;
  }

  // Phase 3: Equipment substats (flat + pct)
  maxHp += subHpFlat;
  physAtk += subPhysAtkFlat;
  physDef += subPhysDefFlat;
  tacticsAtk += subTacticsAtkFlat;
  tacticsDef += subTacticsDefFlat;
  stratAtk += subStratAtkFlat;
  stratDef += subStratDefFlat;
  critChance += subCritBonus;

  if (subHpPct !== 0) maxHp *= 1 + subHpPct / 100;
  if (subPhysAtkPct !== 0) physAtk *= 1 + subPhysAtkPct / 100;
  if (subPhysDefPct !== 0) physDef *= 1 + subPhysDefPct / 100;
  if (subTacticsAtkPct !== 0) tacticsAtk *= 1 + subTacticsAtkPct / 100;
  if (subTacticsDefPct !== 0) tacticsDef *= 1 + subTacticsDefPct / 100;
  if (subStratAtkPct !== 0) stratAtk *= 1 + subStratAtkPct / 100;
  if (subStratDefPct !== 0) stratDef *= 1 + subStratDefPct / 100;

  // Phase 3: 6 Confidants percentage bonuses
  const confBonus = resolveConfidantBonuses(save.confidants);
  if (confBonus.hpPct !== 0) maxHp *= 1 + confBonus.hpPct / 100;
  if (confBonus.physAtkPct !== 0) physAtk *= 1 + confBonus.physAtkPct / 100;
  if (confBonus.tacticsAtkPct !== 0) tacticsAtk *= 1 + confBonus.tacticsAtkPct / 100;
  if (confBonus.stratAtkPct !== 0) stratAtk *= 1 + confBonus.stratAtkPct / 100;
  if (confBonus.allDefPct !== 0) {
    physDef *= 1 + confBonus.allDefPct / 100;
    tacticsDef *= 1 + confBonus.allDefPct / 100;
    stratDef *= 1 + confBonus.allDefPct / 100;
  }
  if (confBonus.critPct !== 0) critChance += confBonus.critPct / 100;

  const result: ComputedGeneralStats = {
    maxHp: Math.round(maxHp),
    physAtk: Math.round(physAtk),
    physDef: Math.round(physDef),
    tacticsAtk: Math.round(tacticsAtk),
    tacticsDef: Math.round(tacticsDef),
    stratAtk: Math.round(stratAtk),
    stratDef: Math.round(stratDef),
    critChance: Math.min(0.75, Number(critChance.toFixed(3))),
    power: 0,
  };

  result.power = Math.round(
    result.maxHp * 0.45 +
      (result.physAtk + result.tacticsAtk + result.stratAtk) * 1.35 +
      (result.physDef + result.tacticsDef + result.stratDef) * 0.95
  );
  return result;
}

export function computeTeamPower(save: SaveData): number {
  const form = FORMATIONS[save.formation.formationId];
  let total = 0;
  for (const slot of form.slots) {
    const genId = save.formation.slots[slot];
    if (!genId) continue;
    const owned = save.generals.find((g) => g.generalId === genId);
    if (!owned) continue;
    total += computeGeneralStats(save, owned).power;
  }
  return total;
}

export function buildPlayerBattleUnits(save: SaveData): BattleUnit[] {
  const form = FORMATIONS[save.formation.formationId];
  const units: BattleUnit[] = [];
  for (const slot of form.slots) {
    const genId = save.formation.slots[slot];
    if (!genId) continue;
    const owned = save.generals.find((g) => g.generalId === genId);
    if (!owned) continue;
    const def = GENERALS[owned.generalId];
    const stats = computeGeneralStats(save, owned);
    const startMorale = 50 + getFeastBonus(owned.feastLevel ?? 0).startMorale;
    units.push({
      uid: `p_${slot}_${owned.generalId}`,
      side: 'player',
      slot,
      generalId: owned.generalId,
      name: def.name,
      avatarChar: def.avatarChar,
      accentColor: def.accentColor,
      quality: owned.quality,
      level: owned.level,
      troopType: owned.troopType,
      awakened: owned.awakened,
      maxHp: stats.maxHp,
      hp: stats.maxHp,
      morale: startMorale,
      physAtk: stats.physAtk,
      physDef: stats.physDef,
      tacticsAtk: stats.tacticsAtk,
      tacticsDef: stats.tacticsDef,
      stratAtk: stats.stratAtk,
      stratDef: stats.stratDef,
      critChance: stats.critChance,
      skill: owned.awakened ? def.awakenedSkill : def.baseSkill,
      stunned: 0,
      atkBuffTurns: 0,
      defBuffTurns: 0,
      shieldTurns: 0,
      burnTurns: 0,
      burnDamage: 0,
      alive: true,
    });
  }
  return units.sort((a, b) => a.slot - b.slot);
}

export function buildEnemyBattleUnits(stage: StageDef): BattleUnit[] {
  return stage.enemies
    .map((e, idx) => {
      const def = GENERALS[e.generalId];
      const troopType = e.troopType ?? def.defaultTroop;
      const troop = TROOPS[troopType];
      const lvl = e.level;
      const scale = e.statScale ?? 1.0;
      const lvlScale = 1 + (lvl - 1) * 0.145;
      const awakenMod = e.awakened ? 1.18 : 1.0;

      const maxHp = Math.round((820 + def.leadership * 13 * lvlScale + lvl * 95) * troop.hpMod * scale * awakenMod);
      const physAtk = Math.round((def.leadership * 3.1 * lvlScale + lvl * 18) * troop.physAtkMod * scale * awakenMod);
      const physDef = Math.round((def.leadership * 2.0 * lvlScale + lvl * 12) * troop.physDefMod * scale * awakenMod);
      const tacticsAtk = Math.round((def.valor * 3.2 * lvlScale + lvl * 19) * troop.tacticsAtkMod * scale * awakenMod);
      const tacticsDef = Math.round((def.valor * 1.9 * lvlScale + lvl * 12) * troop.tacticsDefMod * scale * awakenMod);
      const stratAtk = Math.round((def.intellect * 3.2 * lvlScale + lvl * 19) * troop.stratAtkMod * scale * awakenMod);
      const stratDef = Math.round((def.intellect * 1.9 * lvlScale + lvl * 12) * troop.stratDefMod * scale * awakenMod);

      return {
        uid: `e_${idx}_${e.slot}_${e.generalId}`,
        side: 'enemy' as const,
        slot: e.slot,
        generalId: e.generalId,
        name: e.name ?? def.name,
        avatarChar: def.avatarChar,
        accentColor: def.accentColor,
        quality: e.awakened ? 'red' : def.baseQuality,
        level: lvl,
        troopType,
        awakened: Boolean(e.awakened),
        maxHp,
        hp: maxHp,
        morale: 50,
        physAtk,
        physDef,
        tacticsAtk,
        tacticsDef,
        stratAtk,
        stratDef,
        critChance: 0.08 + (e.awakened ? 0.05 : 0),
        skill: e.awakened ? def.awakenedSkill : def.baseSkill,
        stunned: 0,
        atkBuffTurns: 0,
        defBuffTurns: 0,
        shieldTurns: 0,
        burnTurns: 0,
        burnDamage: 0,
        alive: true,
      };
    })
    .sort((a, b) => a.slot - b.slot);
}

// ======================== UNLOCK & CAPTURE HELPERS ========================

export function isGeneralUnlocked(
  save: SaveData,
  def: GeneralDef
): { unlocked: boolean; reason?: string } {
  if (save.faction && def.faction !== 'neutral' && def.faction !== save.faction) {
    return { unlocked: false, reason: 'Tướng thuộc thế lực khác, không thể chiêu mộ.' };
  }
  if (save.sandboxMode) {
    return { unlocked: true };
  }
  if (save.generals.some((g) => g.generalId === def.id)) {
    return { unlocked: true };
  }
  if (save.unlockedGenerals?.includes(def.id)) {
    return { unlocked: true };
  }

  switch (def.unlockType) {
    case undefined:
    case 'starter':
      return { unlocked: true };

    case 'stage': {
      if (def.unlockStageId && Boolean(save.clearedStages[def.unlockStageId])) {
        return { unlocked: true };
      }
      return {
        unlocked: false,
        reason: def.unlockHint ?? 'Đánh bại & hàng phục trong Phó bản',
      };
    }

    case 'tower': {
      const targetFloor = def.unlockTowerFloor ?? 10;
      if (save.towerFloor >= targetFloor) {
        return { unlocked: true };
      }
      return {
        unlocked: false,
        reason: def.unlockHint ?? `Vượt Tháp Thí Luyện tầng ${targetFloor}`,
      };
    }

    case 'prestige': {
      const needPrestige = def.recruitCost.prestige ?? 0;
      if (save.resources.prestige >= needPrestige) {
        return { unlocked: true };
      }
      return {
        unlocked: false,
        reason:
          def.unlockHint ??
          `Chưa đủ Uy Danh để mở khóa (cần ${needPrestige.toLocaleString('vi-VN')} Uy Danh).`,
      };
    }

    default:
      return { unlocked: true };
  }
}

// ======================== GAME ACTIONS ========================

export interface ActionResponse {
  save: SaveData;
  message?: string;
  error?: string;
}

export type ActionResult = ActionResponse;

export function upgradeBuilding(save: SaveData, buildingId: BuildingId): ActionResponse {
  const def = BUILDINGS[buildingId];
  const currentLvl = save.buildings[buildingId];
  if (currentLvl >= def.maxLevel) {
    return { save, error: `${def.name} đã đạt cấp tối đa (${def.maxLevel}).` };
  }
  if (buildingId !== 'main_hall' && currentLvl >= save.buildings.main_hall) {
    return {
      save,
      error: `Cần nâng Phủ Thành Chủ lên cấp ${currentLvl + 1} trước khi nâng ${def.name}!`,
    };
  }
  const cost = getBuildingUpgradeCost(buildingId, currentLvl);
  if (save.resources.silver < cost) {
    return { save, error: `Không đủ Bạc! Cần ${cost.toLocaleString('vi-VN')} Bạc.` };
  }
  const next: SaveData = {
    ...save,
    resources: { ...save.resources, silver: save.resources.silver - cost },
    buildings: { ...save.buildings, [buildingId]: currentLvl + 1 },
  };
  return { save: next, message: `Đã nâng ${def.name} lên cấp ${currentLvl + 1}!` };
}

export function collectTax(save: SaveData): ActionResponse {
  const now = Date.now();
  const synced = syncCollectionCharges(save, now);
  const currentCharges = synced.taxCharges ?? MAX_COLLECTION_CHARGES;

  if (!synced.sandboxMode && currentCharges <= 0) {
    return {
      save: synced,
      error: 'Đã hết lượt! Chờ hồi lượt hoặc bật Sandbox.',
    };
  }

  const resLvl = synced.buildings.residence;
  const gain = 450 + resLvl * 280;
  const nextCharges = synced.sandboxMode ? currentCharges : currentCharges - 1;
  const nextLastTaxRegenAt = synced.sandboxMode
    ? synced.lastTaxRegenAt
    : currentCharges >= MAX_COLLECTION_CHARGES
      ? now
      : (synced.lastTaxRegenAt ?? now);

  const next: SaveData = {
    ...synced,
    resources: { ...synced.resources, silver: synced.resources.silver + gain },
    taxCharges: nextCharges,
    lastTaxRegenAt: nextLastTaxRegenAt,
  };
  return {
    save: next,
    message: synced.sandboxMode
      ? `Thu thuế nhanh nhận +${gain.toLocaleString('vi-VN')} Bạc!`
      : `Thu thuế nhận +${gain.toLocaleString('vi-VN')} Bạc! (Còn ${nextCharges}/${MAX_COLLECTION_CHARGES} lượt)`,
  };
}

export function harvestFood(save: SaveData): ActionResponse {
  const now = Date.now();
  const synced = syncCollectionCharges(save, now);
  const currentCharges = synced.foodCharges ?? MAX_COLLECTION_CHARGES;

  if (!synced.sandboxMode && currentCharges <= 0) {
    return {
      save: synced,
      error: 'Đã hết lượt! Chờ hồi lượt hoặc bật Sandbox.',
    };
  }

  const farmLvl = synced.buildings.farm;
  const foodGain = 400 + farmLvl * 240;
  const silverBonus = Math.round(foodGain * 0.4);
  const nextCharges = synced.sandboxMode ? currentCharges : currentCharges - 1;
  const nextLastFoodRegenAt = synced.sandboxMode
    ? synced.lastFoodRegenAt
    : currentCharges >= MAX_COLLECTION_CHARGES
      ? now
      : (synced.lastFoodRegenAt ?? now);

  const next: SaveData = {
    ...synced,
    resources: {
      ...synced.resources,
      food: synced.resources.food + foodGain,
      silver: synced.resources.silver + silverBonus,
    },
    foodCharges: nextCharges,
    lastFoodRegenAt: nextLastFoodRegenAt,
  };
  return {
    save: next,
    message: synced.sandboxMode
      ? `Thu hoạch nhận +${foodGain.toLocaleString('vi-VN')} Lương & +${silverBonus.toLocaleString('vi-VN')} Bạc!`
      : `Thu hoạch nhận +${foodGain.toLocaleString('vi-VN')} Lương & +${silverBonus.toLocaleString('vi-VN')} Bạc! (Còn ${nextCharges}/${MAX_COLLECTION_CHARGES} lượt)`,
  };
}

export function upgradeTech(save: SaveData, techId: TechId): ActionResponse {
  const def = TECHS[techId];
  const currentLvl = save.techs[techId] ?? 0;
  if (currentLvl >= def.maxLevel) {
    return { save, error: `${def.name} đã đạt cấp tối đa.` };
  }
  if (currentLvl >= save.buildings.academy) {
    return { save, error: `Cần nâng Học Viện lên cấp ${currentLvl + 1} để tiếp tục nghiên cứu!` };
  }
  const cost = getTechUpgradeCost(techId, currentLvl);
  if (save.resources.merit < cost) {
    return { save, error: `Không đủ Chiến Công! Cần ${cost.toLocaleString('vi-VN')} Chiến Công.` };
  }
  const next: SaveData = {
    ...save,
    resources: { ...save.resources, merit: save.resources.merit - cost },
    techs: { ...save.techs, [techId]: currentLvl + 1 },
  };
  return { save: next, message: `Nghiên cứu [${def.name}] đạt cấp ${currentLvl + 1}!` };
}

export function recruitGeneral(save: SaveData, generalId: string): ActionResponse {
  const def = GENERALS[generalId];
  if (!def) return { save, error: 'Không tìm thấy võ tướng.' };
  if (save.faction && def.faction !== 'neutral' && def.faction !== save.faction) {
    return { save, error: `${def.name} thuộc thế lực khác, không thể chiêu mộ.` };
  }
  if (save.generals.some((g) => g.generalId === generalId)) {
    return { save, error: `${def.name} đã gia nhập quân đội của bạn.` };
  }

  const unlockCheck = isGeneralUnlocked(save, def);
  if (!unlockCheck.unlocked) {
    return {
      save,
      error: unlockCheck.reason ?? `Chưa mở khóa võ tướng ${def.name}.`,
    };
  }

  const needPrestige = def.recruitCost.prestige ?? 0;
  const needSilver = def.recruitCost.silver ?? 0;

  if (!save.sandboxMode && save.resources.prestige < needPrestige) {
    return {
      save,
      error: `Chưa đủ Uy Danh để chiêu mộ ${def.name} (cần ${needPrestige.toLocaleString('vi-VN')} Uy Danh).`,
    };
  }
  if (save.resources.silver < needSilver) {
    return {
      save,
      error: `Không đủ Bạc để chiêu mộ ${def.name} (cần ${needSilver.toLocaleString('vi-VN')} Bạc).`,
    };
  }

  const newGen: OwnedGeneral = {
    generalId,
    level: Math.max(1, Math.min(save.buildings.main_hall, 5)),
    quality: def.baseQuality,
    awakened: false,
    troopType: def.defaultTroop,
    troopTier: 1,
    rebirthLevel: 0,
    feastLevel: 0,
    equipment: {},
  };

  const currentUnlocked = save.unlockedGenerals ?? [];
  const next: SaveData = {
    ...save,
    resources: { ...save.resources, silver: save.resources.silver - needSilver },
    generals: [...save.generals, newGen],
    unlockedGenerals: currentUnlocked.includes(generalId)
      ? currentUnlocked
      : [...currentUnlocked, generalId],
  };
  return { save: next, message: `Chiêu mộ thành công danh tướng ${def.name}!` };
}

export function getLevelUpCost(currentLevel: number): number {
  return Math.round(140 * Math.pow(1.16, currentLevel - 1));
}

export function levelUpGeneral(save: SaveData, generalId: string, times = 1): ActionResponse {
  const idx = save.generals.findIndex((g) => g.generalId === generalId);
  if (idx === -1) return { save, error: 'Không tìm thấy võ tướng.' };

  const maxLvl = save.buildings.main_hall * 2;
  let current = { ...save.generals[idx] };
  let merit = save.resources.merit;
  let gained = 0;

  for (let i = 0; i < times; i++) {
    if (current.level >= maxLvl) break;
    const cost = getLevelUpCost(current.level);
    if (merit < cost) break;
    merit -= cost;
    current.level += 1;
    gained++;
  }

  if (gained === 0) {
    if (current.level >= maxLvl) {
      return {
        save,
        error: `Đã đạt giới hạn cấp tướng (${maxLvl}). Hãy nâng Phủ Thành Chủ!`,
      };
    }
    return {
      save,
      error: `Không đủ Chiến Công! Cần ${getLevelUpCost(current.level).toLocaleString('vi-VN')} Chiến Công.`,
    };
  }

  const nextGenerals = [...save.generals];
  nextGenerals[idx] = current;

  return {
    save: {
      ...save,
      resources: { ...save.resources, merit },
      generals: nextGenerals,
    },
    message: `${GENERALS[generalId].name} đã thăng lên cấp ${current.level}!`,
  };
}

export function changeGeneralTroop(
  save: SaveData,
  generalId: string,
  troopType: TroopType
): ActionResponse {
  const idx = save.generals.findIndex((g) => g.generalId === generalId);
  if (idx === -1) return { save, error: 'Không tìm thấy võ tướng.' };
  const current = save.generals[idx];
  if (current.troopType === troopType) return { save };

  const cost = 200;
  if (save.resources.silver < cost) {
    return { save, error: `Cần ${cost} Bạc để chuyển binh chủng.` };
  }

  const nextGenerals = [...save.generals];
  nextGenerals[idx] = { ...current, troopType };

  return {
    save: {
      ...save,
      resources: { ...save.resources, silver: save.resources.silver - cost },
      generals: nextGenerals,
    },
    message: `${GENERALS[generalId].name} đã chuyển sang binh chủng ${TROOPS[troopType].name}!`,
  };
}

export function getAwakenCost(owned: OwnedGeneral): { silver: number; merit: number; minLevel: number } {
  const tierIdx = QUALITY_ORDER.indexOf(owned.quality);
  return {
    silver: 3000 + tierIdx * 1500,
    merit: 2000 + tierIdx * 1000,
    minLevel: 8,
  };
}

export function awakenGeneral(save: SaveData, generalId: string): ActionResponse {
  const idx = save.generals.findIndex((g) => g.generalId === generalId);
  if (idx === -1) return { save, error: 'Không tìm thấy võ tướng.' };
  const current = save.generals[idx];
  if (current.awakened) {
    return { save, error: `${GENERALS[generalId].name} đã Đốn Ngộ thành công trước đó.` };
  }
  const cost = getAwakenCost(current);
  if (current.level < cost.minLevel) {
    return { save, error: `Cần tướng đạt cấp ${cost.minLevel} để Đốn Ngộ!` };
  }
  if (save.resources.silver < cost.silver || save.resources.merit < cost.merit) {
    return {
      save,
      error: `Cần ${cost.silver.toLocaleString('vi-VN')} Bạc và ${cost.merit.toLocaleString('vi-VN')} Chiến Công để Đốn Ngộ.`,
    };
  }

  const curQIdx = QUALITY_ORDER.indexOf(current.quality);
  const nextQuality = QUALITY_ORDER[Math.min(QUALITY_ORDER.length - 1, curQIdx + 1)];

  const nextGenerals = [...save.generals];
  nextGenerals[idx] = {
    ...current,
    awakened: true,
    quality: nextQuality,
  };

  return {
    save: {
      ...save,
      resources: {
        ...save.resources,
        silver: save.resources.silver - cost.silver,
        merit: save.resources.merit - cost.merit,
      },
      generals: nextGenerals,
    },
    message: `⚡ ${GENERALS[generalId].name} Đốn Ngộ thành công! Thăng phẩm ${QUALITY_META[nextQuality].label} & thức tỉnh tuyệt kỹ [${GENERALS[generalId].awakenedSkill.name}]!`,
  };
}

// ======================== PHASE 3 ACTIONS ========================

export function upgradeTroopTier(save: SaveData, generalId: string): ActionResult {
  const idx = save.generals.findIndex((g) => g.generalId === generalId);
  if (idx === -1) return { save, error: 'Không tìm thấy võ tướng.' };

  const current = save.generals[idx];
  const currentTier = current.troopTier ?? 1;
  if (currentTier >= MAX_TROOP_TIER) {
    return {
      save,
      error: `${GENERALS[generalId].name} đã đạt bậc binh chủng tối đa (Bậc ${MAX_TROOP_TIER}).`,
    };
  }

  const cost = getTroopTierUpgradeCost(currentTier);
  if (save.buildings.main_hall < cost.reqMainHall) {
    return {
      save,
      error: `Cần nâng Phủ Thành Chủ lên cấp ${cost.reqMainHall} để thăng binh chủng Bậc ${currentTier + 1}!`,
    };
  }

  const deduction = checkAndDeductCost(save, { silver: cost.silver, merit: cost.merit });
  if (deduction.error || !deduction.resources) {
    return { save, error: deduction.error ?? 'Không đủ tài nguyên để nâng bậc binh chủng.' };
  }

  const nextTier = currentTier + 1;
  const nextGenerals = [...save.generals];
  nextGenerals[idx] = { ...current, troopTier: nextTier };
  const tierName = TROOP_TIER_NAMES[current.troopType]?.[nextTier - 1] ?? `Bậc ${nextTier}`;

  return {
    save: {
      ...save,
      resources: deduction.resources,
      generals: nextGenerals,
    },
    message: `🛡️ ${GENERALS[generalId].name} đã tiến giai binh chủng thành [${tierName}] (Bậc ${nextTier})!`,
  };
}

export function rebirthGeneral(save: SaveData, generalId: string): ActionResult {
  const idx = save.generals.findIndex((g) => g.generalId === generalId);
  if (idx === -1) return { save, error: 'Không tìm thấy võ tướng.' };

  const current = save.generals[idx];
  const currentRebirth = current.rebirthLevel ?? 0;
  if (currentRebirth >= MAX_REBIRTH_LEVEL) {
    return {
      save,
      error: `${GENERALS[generalId].name} đã đạt Chuyển Sinh tối đa (${MAX_REBIRTH_LEVEL} lần).`,
    };
  }

  const cost = getRebirthCost(currentRebirth);
  if (current.level < cost.minLevel) {
    return {
      save,
      error: `Cần ${GENERALS[generalId].name} đạt cấp ${cost.minLevel} để Chuyển Sinh lần ${currentRebirth + 1}!`,
    };
  }

  const deduction = checkAndDeductCost(save, { silver: cost.silver, merit: cost.merit });
  if (deduction.error || !deduction.resources) {
    return { save, error: deduction.error ?? 'Không đủ tài nguyên để Chuyển Sinh.' };
  }

  const nextRebirth = currentRebirth + 1;
  const nextGenerals = [...save.generals];
  nextGenerals[idx] = { ...current, rebirthLevel: nextRebirth };
  const bonus = getRebirthBonus(nextRebirth);

  return {
    save: {
      ...save,
      resources: deduction.resources,
      generals: nextGenerals,
    },
    message: `🔥 ${GENERALS[generalId].name} Chuyển Sinh lần ${nextRebirth} thành công! (+${bonus.statBonus} Thống/Dũng/Trí, +${bonus.hpPct}% Binh Lực)`,
  };
}

export function feastGeneral(save: SaveData, generalId: string): ActionResult {
  const idx = save.generals.findIndex((g) => g.generalId === generalId);
  if (idx === -1) return { save, error: 'Không tìm thấy võ tướng.' };

  const current = save.generals[idx];
  const currentFeast = current.feastLevel ?? 0;
  if (currentFeast >= MAX_FEAST_LEVEL) {
    return {
      save,
      error: `${GENERALS[generalId].name} đã đạt cấp Khao Thưởng tối đa (${MAX_FEAST_LEVEL}).`,
    };
  }

  const cost = getFeastCost(currentFeast);
  const deduction = checkAndDeductCost(save, { food: cost.food, silver: cost.silver });
  if (deduction.error || !deduction.resources) {
    return { save, error: deduction.error ?? 'Không đủ tài nguyên để Khao Thưởng.' };
  }

  const nextFeast = currentFeast + 1;
  const nextGenerals = [...save.generals];
  nextGenerals[idx] = { ...current, feastLevel: nextFeast };

  return {
    save: {
      ...save,
      resources: deduction.resources,
      generals: nextGenerals,
    },
    message: `🍖 Đã khao thưởng ${GENERALS[generalId].name} lên cấp ${nextFeast}!`,
  };
}

export function upgradeArmySeal(save: SaveData, sealId: ArmySealId): ActionResult {
  const seal = ARMY_SEALS.find((s) => s.id === sealId);
  if (!seal) return { save, error: 'Không tìm thấy Quân Ấn.' };

  const currentSeals = { ...createDefaultArmySeals(), ...(save.armySeals ?? {}) };
  const currentLevel = currentSeals[sealId] ?? 0;
  if (currentLevel >= seal.maxLevel) {
    return { save, error: `[${seal.name}] đã đạt cấp tối đa (${seal.maxLevel}).` };
  }

  const cost = resolveArmySealCost(currentLevel);
  const deduction = checkAndDeductCost(save, cost);
  if (deduction.error || !deduction.resources) {
    return { save, error: deduction.error ?? 'Không đủ tài nguyên để nâng Quân Ấn.' };
  }

  const nextLevel = currentLevel + 1;
  return {
    save: {
      ...save,
      resources: deduction.resources,
      armySeals: { ...currentSeals, [sealId]: nextLevel },
    },
    message: `🎖️ Nâng cấp [${seal.name}] lên cấp ${nextLevel} thành công!`,
  };
}

export function giftConfidant(save: SaveData, confidantId: string): ActionResult {
  const catalog = getConfidantCatalog();
  const meta = catalog.find((c) => c.id === confidantId);
  if (catalog.length > 0 && !meta) {
    return { save, error: 'Không tìm thấy Tri Kỷ.' };
  }

  const currentConfidants = { ...(save.confidants ?? {}) };
  const currentLevel = currentConfidants[confidantId] ?? 0;
  const maxLevel = meta?.maxLevel ?? toFiniteNumber(phase3Exports.MAX_CONFIDANT_LEVEL, 20);
  const displayName = meta?.name ?? confidantId;

  if (currentLevel >= maxLevel) {
    return { save, error: `Độ thân mật với [${displayName}] đã đạt tối đa (${maxLevel}).` };
  }

  const cost = resolveConfidantGiftCost(currentLevel, confidantId);
  const deduction = checkAndDeductCost(save, cost);
  if (deduction.error || !deduction.resources) {
    return { save, error: deduction.error ?? 'Không đủ tài nguyên để tặng quà Tri Kỷ.' };
  }

  const nextLevel = currentLevel + 1;
  return {
    save: {
      ...save,
      resources: deduction.resources,
      confidants: { ...currentConfidants, [confidantId]: nextLevel },
    },
    message: `💖 Tặng quà cho [${displayName}] thành công! Thân mật đạt cấp ${nextLevel}.`,
  };
}

export function reforgeEquipment(save: SaveData, equipmentUid: string): ActionResult {
  const idx = save.inventory.findIndex((i) => i.uid === equipmentUid);
  if (idx === -1) return { save, error: 'Không tìm thấy trang bị.' };

  const current = save.inventory[idx];
  const def = EQUIPMENTS[current.defId];
  if (!def) return { save, error: 'Dữ liệu trang bị không hợp lệ.' };

  const cost = resolveReforgeCost(def.quality, current.level);
  const deduction = checkAndDeductCost(save, cost);
  if (deduction.error || !deduction.resources) {
    return { save, error: deduction.error ?? 'Không đủ tài nguyên để Tẩy Luyện trang bị.' };
  }

  const rolled = resolveRolledSubstats(def.quality, def.slot);
  const nextItem: OwnedEquipment = {
    ...current,
    substats: rolled.substats,
  };
  if (rolled.reforgeGrade !== undefined) {
    (nextItem as unknown as Record<string, unknown>).reforgeGrade = rolled.reforgeGrade;
  }

  const nextInventory = [...save.inventory];
  nextInventory[idx] = nextItem;

  return {
    save: {
      ...save,
      resources: deduction.resources,
      inventory: nextInventory,
    },
    message: `✨ Tẩy luyện [${def.name}] thành công! Nhận ${rolled.substats.length} dòng thuộc tính phụ mới.`,
  };
}

export function getEnhanceCost(equip: OwnedEquipment): number {
  const def = EQUIPMENTS[equip.defId];
  const qualFactor = QUALITY_META[def.quality].multiplier;
  return Math.round(180 * qualFactor * Math.pow(1.22, equip.level - 1));
}

export function enhanceEquipment(save: SaveData, equipUid: string, times = 1): ActionResponse {
  const idx = save.inventory.findIndex((e) => e.uid === equipUid);
  if (idx === -1) return { save, error: 'Không tìm thấy trang bị.' };
  const maxLvl = save.buildings.smithy * 2;

  let current = { ...save.inventory[idx] };
  let silver = save.resources.silver;
  let gained = 0;

  for (let i = 0; i < times; i++) {
    if (current.level >= maxLvl) break;
    const cost = getEnhanceCost(current);
    if (silver < cost) break;
    silver -= cost;
    current.level += 1;
    gained++;
  }

  if (gained === 0) {
    if (current.level >= maxLvl) {
      return { save, error: `Đạt giới hạn cường hóa (${maxLvl}). Hãy nâng Lò Rèn!` };
    }
    return {
      save,
      error: `Không đủ Bạc! Cần ${getEnhanceCost(current).toLocaleString('vi-VN')} Bạc.`,
    };
  }

  const nextInv = [...save.inventory];
  nextInv[idx] = current;

  return {
    save: {
      ...save,
      resources: { ...save.resources, silver },
      inventory: nextInv,
    },
    message: `Cường hóa [${EQUIPMENTS[current.defId].name}] lên +${current.level}!`,
  };
}

export function getEquipmentOwner(save: SaveData, equipUid: string): string | null {
  for (const g of save.generals) {
    if (Object.values(g.equipment).includes(equipUid)) {
      return g.generalId;
    }
  }
  return null;
}

export function equipItem(save: SaveData, generalId: string, equipUid: string): ActionResponse {
  const eq = save.inventory.find((i) => i.uid === equipUid);
  if (!eq) return { save, error: 'Không tìm thấy trang bị.' };
  const def = EQUIPMENTS[eq.defId];

  // Unequip from any previous owner
  const nextGenerals = save.generals.map((g) => {
    const nextEq = { ...g.equipment };
    for (const [slot, uid] of Object.entries(nextEq)) {
      if (uid === equipUid) {
        delete nextEq[slot as EquipmentSlot];
      }
    }
    if (g.generalId === generalId) {
      nextEq[def.slot] = equipUid;
    }
    return { ...g, equipment: nextEq };
  });

  return {
    save: { ...save, generals: nextGenerals },
    message: `Đã trang bị [${def.name}] cho ${GENERALS[generalId].name}.`,
  };
}

export function unequipItem(save: SaveData, generalId: string, slot: EquipmentSlot): ActionResponse {
  const nextGenerals = save.generals.map((g) => {
    if (g.generalId !== generalId) return g;
    const nextEq = { ...g.equipment };
    delete nextEq[slot];
    return { ...g, equipment: nextEq };
  });
  return { save: { ...save, generals: nextGenerals } };
}

export function getEquipmentShopPrice(defId: string): number {
  const def = EQUIPMENTS[defId];
  if (!def) return 999999;
  const priceMap: Record<Quality, number> = {
    white: 450,
    blue: 1400,
    green: 3600,
    yellow: 7500,
    red: 15000,
    purple: 30000,
    orange: 60000,
  };
  return priceMap[def.quality];
}

export function buyShopEquipment(save: SaveData, defId: string): ActionResponse {
  const def = EQUIPMENTS[defId];
  if (!def) return { save, error: 'Trang bị không tồn tại.' };
  const price = getEquipmentShopPrice(defId);
  if (save.resources.silver < price) {
    return { save, error: `Cần ${price.toLocaleString('vi-VN')} Bạc để rèn [${def.name}].` };
  }
  const newItem: OwnedEquipment = { uid: createUid('eq'), defId, level: 1 };
  return {
    save: {
      ...save,
      resources: { ...save.resources, silver: save.resources.silver - price },
      inventory: [newItem, ...save.inventory],
    },
    message: `Rèn thành công [${def.name}] vào kho trang bị!`,
  };
}

export function setFormation(save: SaveData, formationId: FormationId): ActionResponse {
  const form = FORMATIONS[formationId];
  if (save.buildings.academy < form.unlockLevel) {
    return {
      save,
      error: `Cần Học Viện cấp ${form.unlockLevel} để mở khóa ${form.name}!`,
    };
  }
  if (save.formation.formationId === formationId) return { save };

  // Preserve currently deployed generals by mapping them in order to the new formation's valid slots
  const deployedIds = Object.values(save.formation.slots).filter(Boolean);
  const newSlots: Record<number, string> = {};
  deployedIds.forEach((genId, idx) => {
    if (idx < form.slots.length) {
      newSlots[form.slots[idx]] = genId;
    }
  });

  return {
    save: {
      ...save,
      formation: {
        formationId,
        slots: newSlots,
      },
    },
    message: `Đã chuyển sang [${form.name}]!`,
  };
}

export function assignGeneralToSlot(
  save: SaveData,
  slot: number,
  generalId: string | null
): ActionResponse {
  const form = FORMATIONS[save.formation.formationId];
  if (!form.slots.includes(slot)) {
    return { save, error: 'Ô này không nằm trong vị trí hợp lệ của trận pháp hiện tại.' };
  }

  const nextSlots: Record<number, string> = { ...save.formation.slots };

  if (generalId === null) {
    delete nextSlots[slot];
    return { save: { ...save, formation: { ...save.formation, slots: nextSlots } } };
  }

  // If generalId is already in another slot, swap them!
  const existingEntry = Object.entries(nextSlots).find(([, gId]) => gId === generalId);
  const occupantAtTarget = nextSlots[slot];

  if (existingEntry) {
    const prevSlot = Number(existingEntry[0]);
    if (prevSlot === slot) return { save };
    if (occupantAtTarget) {
      nextSlots[prevSlot] = occupantAtTarget;
    } else {
      delete nextSlots[prevSlot];
    }
  }
  nextSlots[slot] = generalId;

  const neutralCount = Object.values(nextSlots).filter(
    (gId) => GENERALS[gId]?.faction === 'neutral'
  ).length;
  if (neutralCount > 2) {
    return {
      save,
      error: 'Đội hình chỉ được phép ra trận tối đa 2 tướng Trung lập!',
    };
  }

  return {
    save: {
      ...save,
      formation: { ...save.formation, slots: nextSlots },
    },
  };
}

export interface BattleRewardSummary {
  silver: number;
  merit: number;
  prestige: number;
  gold: number;
  droppedEquipmentName?: string;
  capturedGeneralId?: string;
  arenaNewRank?: number;
  arenaRankUpGold?: number;
}

export function applyBattleOutcome(
  save: SaveData,
  stage: StageDef,
  result: BattleResult
): { save: SaveData; rewardSummary: BattleRewardSummary | null } {
  const baseUpdated: SaveData = {
    ...save,
    unlockedGenerals: save.unlockedGenerals ?? [],
    totalBattles: save.totalBattles + 1,
    totalWins: save.totalWins + (result.winner === 'player' ? 1 : 0),
  };

  if (result.winner !== 'player') {
    return { save: baseUpdated, rewardSummary: null };
  }

  const isArenaStage = stage.chapterId === 'arena';
  const arenaMatch = isArenaStage ? /^arena_r(\d+)$/.exec(stage.id) : null;
  const targetArenaRank = arenaMatch
    ? Number(arenaMatch[1])
    : isArenaStage
      ? Number(stage.id.replace('arena_r', ''))
      : NaN;
  const prevArenaRank = save.arenaRank ?? 21;
  const isArenaRecordBroken =
    isArenaStage && Number.isFinite(targetArenaRank) && targetArenaRank > 0 && targetArenaRank < prevArenaRank;

  const tavernBonus = 1 + save.buildings.tavern * 0.04;
  const isFirstClear =
    stage.chapterId === 'trial_tower'
      ? Number(stage.id.replace('tower_f', '')) > save.towerFloor
      : isArenaStage
        ? isArenaRecordBroken || !save.clearedStages[stage.id]
        : !save.clearedStages[stage.id];

  const firstClearMod = isFirstClear ? 1.25 : 1.0;
  let silver = Math.round(stage.reward.silver * firstClearMod);
  const merit = Math.round(stage.reward.merit * firstClearMod);
  let prestige = Math.round(stage.reward.prestige * tavernBonus * firstClearMod);
  let gold = isFirstClear ? stage.reward.gold ?? 0 : Math.round((stage.reward.gold ?? 0) * 0.25);

  let nextArenaRank = prevArenaRank;
  let arenaNewRank: number | undefined;
  let arenaRankUpGold: number | undefined;

  if (isArenaStage && Number.isFinite(targetArenaRank) && targetArenaRank > 0) {
    nextArenaRank = Math.min(prevArenaRank, targetArenaRank);
    if (nextArenaRank < prevArenaRank) {
      const rankReward = resolveArenaFirstRankReward(prevArenaRank, nextArenaRank);
      silver += rankReward.silver;
      prestige += rankReward.prestige;
      gold += rankReward.gold;
      arenaNewRank = nextArenaRank;
      arenaRankUpGold = rankReward.gold;
    }
  }

  let nextInventory = [...baseUpdated.inventory];
  let droppedEquipmentName: string | undefined;

  if (
    stage.reward.dropEquipmentIds &&
    stage.reward.dropEquipmentIds.length > 0 &&
    Math.random() < (stage.reward.dropChance ?? 0.5)
  ) {
    const pickedId =
      stage.reward.dropEquipmentIds[
        Math.floor(Math.random() * stage.reward.dropEquipmentIds.length)
      ];
    if (EQUIPMENTS[pickedId]) {
      nextInventory = [{ uid: createUid('eq'), defId: pickedId, level: 1 }, ...nextInventory];
      droppedEquipmentName = EQUIPMENTS[pickedId].name;
    }
  }

  let nextUnlockedGenerals = [...(baseUpdated.unlockedGenerals ?? [])];
  let capturedGeneralId: string | undefined;
  const capturableId = stage.reward.capturableGeneralId;

  if (
    capturableId &&
    GENERALS[capturableId] &&
    !nextUnlockedGenerals.includes(capturableId) &&
    !baseUpdated.generals.some((g) => g.generalId === capturableId)
  ) {
    const isBossStage =
      'isBoss' in stage && Boolean((stage as StageDef & { isBoss?: boolean }).isBoss);
    const captureChance = isFirstClear && isBossStage ? 1 : (stage.reward.captureChance ?? 0.85);
    if (Math.random() < captureChance) {
      nextUnlockedGenerals = [...nextUnlockedGenerals, capturableId];
      capturedGeneralId = capturableId;
    }
  }

  const nextCleared = { ...baseUpdated.clearedStages };
  let nextTowerFloor = baseUpdated.towerFloor;

  if (stage.chapterId === 'trial_tower') {
    const floorNum = Number(stage.id.replace('tower_f', ''));
    if (floorNum > nextTowerFloor) nextTowerFloor = floorNum;
  } else {
    nextCleared[stage.id] = Math.max(nextCleared[stage.id] ?? 0, result.stars);
  }

  const finalSave: SaveData = {
    ...baseUpdated,
    resources: {
      ...baseUpdated.resources,
      silver: baseUpdated.resources.silver + silver,
      merit: baseUpdated.resources.merit + merit,
      prestige: baseUpdated.resources.prestige + prestige,
      gold: baseUpdated.resources.gold + gold,
    },
    unlockedGenerals: nextUnlockedGenerals,
    inventory: nextInventory,
    clearedStages: nextCleared,
    towerFloor: nextTowerFloor,
    arenaRank: nextArenaRank,
  };

  return {
    save: finalSave,
    rewardSummary: {
      silver,
      merit,
      prestige,
      gold,
      droppedEquipmentName,
      capturedGeneralId,
      arenaNewRank,
      arenaRankUpGold,
    },
  };
}

export const applyBattleVictory = applyBattleOutcome;

export function sandboxGrantResources(save: SaveData): ActionResponse {
  return {
    save: {
      ...save,
      resources: {
        silver: save.resources.silver + 50000,
        food: save.resources.food + 30000,
        merit: save.resources.merit + 30000,
        prestige: save.resources.prestige + 4000,
        gold: save.resources.gold + 1000,
      },
    },
    message: 'Chế độ Sandbox: +50.000 Bạc, +30.000 Chiến Công, +4.000 Uy Danh, +1.000 Vàng!',
  };
}

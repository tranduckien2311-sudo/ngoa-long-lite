export type Faction = 'wei' | 'shu' | 'wu' | 'neutral';
export type PlayerFaction = 'wei' | 'shu' | 'wu';

export type Quality = 'white' | 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange';

export type TroopType =
  | 'infantry'
  | 'spear'
  | 'cavalry'
  | 'archer'
  | 'strategist'
  | 'drummer'
  | 'dancer'
  | 'healer';

export type DamageType = 'physical' | 'tactics' | 'strategy' | 'heal' | 'support';

export type TargetScope =
  | 'single'
  | 'line'       // Same column (front-to-back pierce)
  | 'row'        // Same row (horizontal sweep)
  | 'cross'      // Target + orthogonal neighbors
  | 'all'        // All enemies
  | 'self'       // Self buff/heal
  | 'ally_lowest'// Lowest HP% ally
  | 'all_allies';// All allies

export type EquipmentSlot =
  | 'weapon'
  | 'armor'
  | 'cloak'
  | 'shield'
  | 'horse'
  | 'book'
  | 'tally';

export type BuildingId =
  | 'main_hall'
  | 'residence'
  | 'farm'
  | 'barracks'
  | 'academy'
  | 'smithy'
  | 'tavern';

export type TechId =
  | 'phys_atk'
  | 'phys_def'
  | 'tactics_atk'
  | 'tactics_def'
  | 'strat_atk'
  | 'strat_def'
  | 'army_hp'
  | 'formation_mastery';

export type FormationId =
  | 'fish_scale'
  | 'arrow_head'
  | 'crane_wing'
  | 'square_circle'
  | 'chaos_sword'
  | 'long_snake';

export interface SkillDef {
  id: string;
  name: string;
  description: string;
  damageType: DamageType;
  scope: TargetScope;
  multiplier: number; // e.g. 1.85 for 185% damage or heal factor
  moraleChangeEnemy?: number; // negative to drain morale
  moraleChangeAllies?: number; // positive to boost allies morale
  moraleChangeSelf?: number; // e.g., regain morale after skill
  stunChance?: number; // 0..1
  atkBuffTurns?: number;
  defBuffTurns?: number;
  shieldTurns?: number; // damage reduction
  burnTurns?: number; // DoT
}

export interface GeneralDef {
  id: string;
  name: string;
  title: string;
  faction: Faction;
  baseQuality: Quality;
  avatarChar: string;
  accentColor: string;
  leadership: number; // Thống (Physical ATK/DEF + HP)
  valor: number;      // Dũng (Tactics ATK/DEF)
  intellect: number;  // Trí (Strategy ATK/DEF + Heal)
  defaultTroop: TroopType;
  availableTroops: TroopType[];
  baseSkill: SkillDef;
  awakenedSkill: SkillDef;
  recruitCost: {
    prestige?: number;
    silver?: number;
    stageRequired?: string; // Optional stage id prerequisite
  };
  bio: string;
  unlockType?: 'starter' | 'prestige' | 'stage' | 'tower';
  unlockStageId?: string;
  unlockTowerFloor?: number;
  unlockHint?: string;
}

export interface OwnedGeneral {
  generalId: string;
  level: number;
  quality: Quality;
  awakened: boolean;
  troopTier?: number; // 1..5
  rebirthLevel?: number; // 0..10
  feastLevel?: number; // 0..30 // Đốn Ngộ
  troopType: TroopType;
  equipment: Partial<Record<EquipmentSlot, string>>; // OwnedEquipment.uid
}

export interface TroopDef {
  id: TroopType;
  name: string;
  shortName: string;
  description: string;
  physAtkMod: number;
  physDefMod: number;
  tacticsAtkMod: number;
  tacticsDefMod: number;
  stratAtkMod: number;
  stratDefMod: number;
  hpMod: number;
  normalAction: 'attack' | 'drum' | 'dance' | 'heal';
  /** Multipliers against defender troop type (e.g. 1.25 advantage, 0.85 disadvantage) */
  counters: Partial<Record<TroopType, number>>;
}

export interface FormationDef {
  id: FormationId;
  name: string;
  description: string;
  /** 5 valid slot indices on 0..8 grid */
  slots: number[];
  bonusStat: 'physAtk' | 'tacticsAtk' | 'stratAtk' | 'physDef' | 'crit' | 'allDef';
  bonusLabel: string;
  bonusPerLevel: number; // percentage per academy/formation level
  unlockLevel: number;
}

export interface EquipmentDef {
  id: string;
  name: string;
  slot: EquipmentSlot;
  quality: Quality;
  baseValue: number;
  growthPerLevel: number;
  statLabel: string;
  description: string;
  imageId?: string;
}

export interface OwnedEquipment {
  uid: string;
  defId: string;
  level: number;
  substats?: EquipmentSubstat[];
}

export interface EnemySlotDef {
  slot: number; // 0..8
  generalId: string;
  name?: string;
  level: number;
  troopType?: TroopType;
  awakened?: boolean;
  statScale?: number; // fine-tune difficulty
  isBoss?: boolean;
}

export interface StageReward {
  silver: number;
  merit: number;    // Chiến công
  prestige: number; // Uy danh
  gold?: number;
  dropEquipmentIds?: string[];
  dropChance?: number; // 0..1
  capturableGeneralId?: string;
  captureChance?: number; // 0..1
  awakeningShardGeneralId?: string;
}

export interface StageDef {
  id: string;
  chapterId: string;
  name: string;
  bossName: string;
  description: string;
  storyLine?: string;
  recommendedPower: number;
  formationId: FormationId;
  enemies: EnemySlotDef[];
  reward: StageReward;
}

export interface CampaignDef {
  id: string;
  name: string;
  era: string;
  description: string;
  stages: StageDef[];
}

export interface BuildingDef {
  id: BuildingId;
  name: string;
  description: string;
  baseSilverCost: number;
  costMultiplier: number;
  maxLevel: number;
  effectText: (level: number) => string;
}

export interface TechDef {
  id: TechId;
  name: string;
  description: string;
  baseMeritCost: number;
  costMultiplier: number;
  maxLevel: number;
  bonusPerLevel: number;
  effectText: (level: number) => string;
}

export interface BattleUnit {
  uid: string;
  side: 'player' | 'enemy';
  slot: number; // 0..8 (row 0..2, col 0..2)
  generalId: string;
  name: string;
  avatarChar: string;
  accentColor: string;
  quality: Quality;
  level: number;
  troopType: TroopType;
  awakened: boolean;
  troopTier?: number; // 1..5
  rebirthLevel?: number; // 0..10
  feastLevel?: number; // 0..30
  maxHp: number;
  hp: number;
  morale: number; // starts 50, max 300
  physAtk: number;
  physDef: number;
  tacticsAtk: number;
  tacticsDef: number;
  stratAtk: number;
  stratDef: number;
  critChance: number;
  skill: SkillDef;
  stunned: number;
  atkBuffTurns: number;
  defBuffTurns: number;
  shieldTurns: number;
  burnTurns: number;
  burnDamage: number;
  alive: boolean;
}

export interface BattleEventEffect {
  targetUid: string;
  targetName: string;
  targetSide: 'player' | 'enemy';
  targetSlot: number;
  damage?: number;
  heal?: number;
  moraleDelta?: number;
  newHp: number;
  maxHp: number;
  newMorale: number;
  isCrit?: boolean;
  killed?: boolean;
  statusApplied?: string;
}

export interface BattleEvent {
  id: number;
  round: number;
  type: 'round_start' | 'action' | 'burn' | 'stun_skip' | 'battle_end';
  actorUid?: string;
  actorName?: string;
  actorSide?: 'player' | 'enemy';
  actorSlot?: number;
  actorNewMorale?: number;
  actionName?: string;
  isSkill?: boolean;
  damageType?: DamageType;
  effects: BattleEventEffect[];
  log: string;
}

export interface BattleResult {
  winner: 'player' | 'enemy';
  rounds: number;
  initialPlayerUnits: BattleUnit[];
  initialEnemyUnits: BattleUnit[];
  finalPlayerUnits: BattleUnit[];
  finalEnemyUnits: BattleUnit[];
  events: BattleEvent[];
  playerSurviving: number;
  playerTotal: number;
  stars: number; // 0..3
}

export interface Resources {
  silver: number;
  food: number;
  merit: number;    // Chiến công
  prestige: number; // Uy danh
  gold: number;     // Vàng
}

export interface ActiveFormation {
  formationId: FormationId;
  /** Map slot index (0..8) -> generalId */
  slots: Record<number, string>;
}

export interface SaveData {
  version: number;
  playerName: string;
  faction: PlayerFaction | null;
  resources: Resources;
  buildings: Record<BuildingId, number>;
  techs: Record<TechId, number>;
  generals: OwnedGeneral[];
  inventory: OwnedEquipment[];
  formation: ActiveFormation;
  clearedStages: Record<string, number>;
  unlockedGenerals?: string[];
  armySeals?: Record<ArmySealId, number>;
  confidants?: Record<string, number>;
  arenaRank?: number; // 21 = unranked, 20..1 // stageId -> stars (1..3)
  towerFloor: number; // highest cleared floor (0 = none cleared yet)
  sandboxMode: boolean;
  taxCharges?: number;
  foodCharges?: number;
  lastTaxRegenAt?: number;
  lastFoodRegenAt?: number;
  totalBattles: number;
  totalWins: number;
  lastSavedAt: number;
}

// ======================== PHASE 3 ENDGAME TYPES ========================
export type ArmySealId =
  | 'atk_seal'
  | 'def_seal'
  | 'hp_seal'
  | 'tactics_seal'
  | 'strat_seal'
  | 'crit_seal';

export type ReforgeGrade = 'D' | 'C' | 'B' | 'A' | 'S';

export interface EquipmentSubstat {
  stat: 'physAtkPct' | 'tacticsAtkPct' | 'stratAtkPct' | 'allDefPct' | 'hpPct' | 'critChance' | 'startMorale';
  label: string;
  value: number;
  grade: ReforgeGrade;
}

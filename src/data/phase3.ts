import type {
  ArmySealId,
  EquipmentSubstat,
  FormationId,
  Quality,
  ReforgeGrade,
  StageDef,
  TroopType,
} from '../types/game';

// ======================== 1. NÂNG BẬC BINH CHỦNG (1..5) ========================

export const MAX_TROOP_TIER = 5;

export const TROOP_TIER_NAMES: Record<TroopType, [string, string, string, string, string]> = {
  infantry: [
    'Bộ Binh',
    'Trọng Giáp Binh',
    'Hổ Vệ Quân',
    'Hãm Trận Doanh',
    'Thần Uy Cấm Quân',
  ],
  spear: [
    'Thương Binh',
    'Trường Thương Vệ',
    'Bạch Nhĩ Binh',
    'Thanh Long Thương',
    'Bá Vương Long Thương',
  ],
  cavalry: [
    'Kỵ Binh',
    'Khinh Kỵ Vệ',
    'Tây Lương Thiết Kỵ',
    'Hổ Báo Kỵ',
    'Xích Thố Thần Kỵ',
  ],
  archer: [
    'Cung Thủ',
    'Liên Nỏ Binh',
    'Bạch Mã Nghĩa Tòng',
    'Nguyên Nhung Nỏ',
    'Xạ Nhật Thần Cung',
  ],
  strategist: [
    'Mưu Sĩ',
    'Quân Sư',
    'Bát Quái Học Sĩ',
    'Kỳ Môn Độn Sĩ',
    'Thiên Cơ Quốc Sư',
  ],
  drummer: [
    'Chiến Cổ Thủ',
    'Trống Lệnh Quân',
    'Hiệu Giác Sư',
    'Chấn Thiên Cổ Sư',
    'Lôi Đình Chiến Cổ',
  ],
  dancer: [
    'Vũ Cơ',
    'Mị Ảnh Vũ Nương',
    'Nghê Thường Vũ Sư',
    'Khuynh Thành Vũ Đế',
    'Cửu Thiên Huyền Vũ',
  ],
  healer: [
    'Quân Y',
    'Hạnh Lâm Y Sư',
    'Thái Y Viện Sĩ',
    'Thánh Thủ Y Tiên',
    'Hoa Đà Tái Thế',
  ],
};

const TROOP_TIER_MULTIPLIERS: readonly [number, number, number, number, number] = [
  1.0,
  1.15,
  1.35,
  1.6,
  1.9,
];

export function getTroopTierMultiplier(tier: number): number {
  const clamped = Math.max(1, Math.min(MAX_TROOP_TIER, Math.floor(tier)));
  return TROOP_TIER_MULTIPLIERS[clamped - 1] ?? 1.0;
}

const TROOP_TIER_COSTS: ReadonlyArray<{ silver: number; merit: number; reqMainHall: number }> = [
  { silver: 6000, merit: 600, reqMainHall: 5 },
  { silver: 18000, merit: 1800, reqMainHall: 10 },
  { silver: 45000, merit: 4500, reqMainHall: 15 },
  { silver: 110000, merit: 10000, reqMainHall: 20 },
];

export function getTroopTierUpgradeCost(
  currentTier: number,
): { silver: number; merit: number; reqMainHall: number } {
  const tier = Math.max(1, Math.floor(currentTier));
  if (tier >= MAX_TROOP_TIER) {
    return { silver: 0, merit: 0, reqMainHall: 20 };
  }
  return TROOP_TIER_COSTS[tier - 1] ?? { silver: 110000, merit: 10000, reqMainHall: 20 };
}

// ======================== 2. CHUYỂN SINH TƯỚNG (0..10) ========================

export const MAX_REBIRTH_LEVEL = 10;

export function getRebirthCost(
  currentRebirth: number,
): { minLevel: number; silver: number; merit: number } {
  const r = Math.max(0, Math.min(MAX_REBIRTH_LEVEL, Math.floor(currentRebirth)));
  return {
    minLevel: 15 + r * 5,
    silver: Math.round((5000 + r * 5000 + r * r * 1500) / 100) * 100,
    merit: Math.round((600 + r * 600 + r * r * 200) / 50) * 50,
  };
}

export function getRebirthBonus(rebirthLevel: number): { statBonus: number; hpPct: number } {
  const lvl = Math.max(0, Math.min(MAX_REBIRTH_LEVEL, Math.floor(rebirthLevel)));
  return {
    statBonus: lvl * 6,
    hpPct: lvl * 8,
  };
}

// ======================== 3. BỒI DƯỠNG / YẾN TIỆC (0..30) ========================

export const MAX_FEAST_LEVEL = 30;

export function getFeastCost(currentFeast: number): { food: number; silver: number } {
  const lvl = Math.max(0, Math.min(MAX_FEAST_LEVEL, Math.floor(currentFeast)));
  return {
    food: Math.round((800 + lvl * 450 + lvl * lvl * 40) / 50) * 50,
    silver: Math.round((1200 + lvl * 700 + lvl * lvl * 60) / 50) * 50,
  };
}

export function getFeastBonus(
  feastLevel: number,
): { hpFlat: number; allAtkFlat: number; startMorale: number } {
  const lvl = Math.max(0, Math.min(MAX_FEAST_LEVEL, Math.floor(feastLevel)));
  return {
    hpFlat: lvl * 80,
    allAtkFlat: lvl * 12,
    startMorale: Math.floor(lvl / 5) * 3,
  };
}

// ======================== 4. QUÂN ẤN (6 ẤN, MAX 20) ========================

export interface ArmySealDef {
  id: ArmySealId;
  name: string;
  description: string;
  statLabel: string;
  maxLevel: number;
  baseBonus: number;
  isPercent?: boolean;
}

export const ARMY_SEALS: Array<ArmySealDef> = [
  {
    id: 'atk_seal',
    name: 'Phá Quân Ấn',
    description: 'Ấn tín tăng cường Vật Công cho toàn bộ võ tướng xuất trận.',
    statLabel: 'Vật Công',
    maxLevel: 20,
    baseBonus: 35,
  },
  {
    id: 'def_seal',
    name: 'Bất Động Ấn',
    description: 'Ấn tín củng cố giáp trụ, tăng Toàn Phòng Thủ cho ba quân.',
    statLabel: 'Toàn Thủ',
    maxLevel: 20,
    baseBonus: 25,
  },
  {
    id: 'hp_seal',
    name: 'Hổ Phù Binh Ấn',
    description: 'Hổ phù hiệu triệu tinh binh, gia tăng Binh Lực tối đa cho toàn đội.',
    statLabel: 'Binh Lực',
    maxLevel: 20,
    baseBonus: 200,
  },
  {
    id: 'tactics_seal',
    name: 'Chiến Thần Ấn',
    description: 'Ấn tín kích phát sát ý, tăng mạnh sát thương Chiến Pháp.',
    statLabel: 'Chiến Công',
    maxLevel: 20,
    baseBonus: 35,
  },
  {
    id: 'strat_seal',
    name: 'Thiên Cơ Ấn',
    description: 'Ấn tín khắc họa bát quái, tăng mạnh sát thương Mưu Lược.',
    statLabel: 'Mưu Công',
    maxLevel: 20,
    baseBonus: 35,
  },
  {
    id: 'crit_seal',
    name: 'Tuyệt Sát Ấn',
    description: 'Ấn tín sắc bén đoạt mệnh, tăng tỉ lệ Bạo Kích của toàn quân.',
    statLabel: 'Bạo Kích',
    maxLevel: 20,
    baseBonus: 1,
    isPercent: true,
  },
];

export function getArmySealBonus(id: ArmySealId, level: number): number {
  const seal = ARMY_SEALS.find((s) => s.id === id);
  if (!seal) return 0;
  const clamped = Math.max(0, Math.min(seal.maxLevel, Math.floor(level)));
  return Number((seal.baseBonus * clamped).toFixed(2));
}

export function getArmySealCost(level: number): { merit: number; prestige: number } {
  const lvl = Math.max(0, Math.floor(level));
  return {
    merit: Math.round((400 + lvl * 350 + lvl * lvl * 45) / 10) * 10,
    prestige: Math.round((200 + lvl * 180 + lvl * lvl * 25) / 10) * 10,
  };
}

// ======================== 5. TRI KỶ (6 VỊ) ========================

export type ConfidantBuffStat =
  | 'physAtkPct'
  | 'tacticsAtkPct'
  | 'stratAtkPct'
  | 'allDefPct'
  | 'hpPct'
  | 'healPct';

export interface ConfidantDef {
  id: string;
  name: string;
  title: string;
  generalAvatarId: string;
  buffStat: ConfidantBuffStat;
  buffLabel: string;
  perLevelPct: number;
  maxLevel: number;
  bio: string;
}

export const CONFIDANTS: Array<ConfidantDef> = [
  {
    id: 'diao_chan',
    name: 'Điêu Thuyền',
    title: 'Bế Nguyệt Mỹ Nhân',
    generalAvatarId: 'diao_chan',
    buffStat: 'tacticsAtkPct',
    buffLabel: 'Chiến Công',
    perLevelPct: 1.5,
    maxLevel: 20,
    bio: 'Tuyệt thế giai nhân múa kiếm dưới trăng, khích lệ chí khí tướng sĩ tăng mạnh Chiến Công.',
  },
  {
    id: 'da_qiao',
    name: 'Đại Kiều',
    title: 'Giang Đông Quốc Sắc',
    generalAvatarId: 'da_qiao',
    buffStat: 'hpPct',
    buffLabel: 'Binh Lực',
    perLevelPct: 1.5,
    maxLevel: 20,
    bio: 'Vẻ đẹp đoan trang xứ Giang Đông, hậu phương vững chắc giúp toàn quân tăng mạnh Binh Lực.',
  },
  {
    id: 'xiao_qiao',
    name: 'Tiểu Kiều',
    title: 'Khuynh Quốc Thiên Hương',
    generalAvatarId: 'xiao_qiao',
    buffStat: 'healPct',
    buffLabel: 'Hiệu Quả Trị Liệu',
    perLevelPct: 2,
    maxLevel: 20,
    bio: 'Tài hoa nhã nhặn, khúc đàn thanh tao xoa dịu thương tích và nâng cao hiệu quả hồi phục.',
  },
  {
    id: 'zhen_ji',
    name: 'Chân Cơ',
    title: 'Lạc Thần Tiên Tử',
    generalAvatarId: 'zhen_ji',
    buffStat: 'allDefPct',
    buffLabel: 'Toàn Thủ',
    perLevelPct: 1.5,
    maxLevel: 20,
    bio: 'Khí chất thanh cao như Lạc Thần giáng thế, che chở ba quân củng cố phòng tuyến kiên cố.',
  },
  {
    id: 'yue_ying',
    name: 'Hoàng Nguyệt Anh',
    title: 'Kỳ Nữ Cơ Quan',
    generalAvatarId: 'yue_ying',
    buffStat: 'stratAtkPct',
    buffLabel: 'Mưu Công',
    perLevelPct: 1.5,
    maxLevel: 20,
    bio: 'Bậc kỳ tài cơ quan thuật, cải tiến binh khí trận pháp giúp tăng mạnh sát thương Mưu Lược.',
  },
  {
    id: 'sun_quan',
    name: 'Tôn Quyền',
    title: 'Bích Nhãn Bá Chủ',
    generalAvatarId: 'sun_quan',
    buffStat: 'physAtkPct',
    buffLabel: 'Vật Công',
    perLevelPct: 1.5,
    maxLevel: 20,
    bio: 'Minh chủ Giang Đông kết giao tri kỷ, truyền thụ thao lược luyện quân giúp tăng mạnh Vật Công.',
  },
];

export function getConfidantCost(level: number): { silver: number; food: number } {
  const lvl = Math.max(0, Math.floor(level));
  return {
    silver: Math.round((2500 + lvl * 2000 + lvl * lvl * 250) / 50) * 50,
    food: Math.round((1500 + lvl * 1200 + lvl * lvl * 150) / 50) * 50,
  };
}

// ======================== 6. TẨY LUYỆN TRANG BỊ ========================

interface SubstatPoolEntry {
  stat: EquipmentSubstat['stat'];
  label: string;
  ranges: Record<ReforgeGrade, readonly [number, number]>;
}

const SUBSTAT_POOL: readonly SubstatPoolEntry[] = [
  {
    stat: 'physAtkPct',
    label: 'Vật Công',
    ranges: { D: [2, 3], C: [4, 5], B: [6, 8], A: [9, 11], S: [12, 15] },
  },
  {
    stat: 'tacticsAtkPct',
    label: 'Chiến Công',
    ranges: { D: [2, 3], C: [4, 5], B: [6, 8], A: [9, 11], S: [12, 15] },
  },
  {
    stat: 'stratAtkPct',
    label: 'Mưu Công',
    ranges: { D: [2, 3], C: [4, 5], B: [6, 8], A: [9, 11], S: [12, 15] },
  },
  {
    stat: 'allDefPct',
    label: 'Toàn Thủ',
    ranges: { D: [2, 3], C: [4, 5], B: [6, 7], A: [8, 10], S: [11, 14] },
  },
  {
    stat: 'hpPct',
    label: 'Binh Lực',
    ranges: { D: [3, 4], C: [5, 7], B: [8, 10], A: [11, 14], S: [15, 18] },
  },
  {
    stat: 'critChance',
    label: 'Bạo Kích',
    ranges: { D: [1, 2], C: [3, 4], B: [5, 6], A: [7, 8], S: [9, 12] },
  },
  {
    stat: 'startMorale',
    label: 'Sĩ Khí Đầu',
    ranges: { D: [3, 5], C: [6, 8], B: [9, 12], A: [13, 16], S: [18, 22] },
  },
];

function rollReforgeGrade(): ReforgeGrade {
  const roll = Math.random() * 100;
  if (roll < 30) return 'D';
  if (roll < 60) return 'C';
  if (roll < 82) return 'B';
  if (roll < 95) return 'A';
  return 'S';
}

function randomIntInclusive(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

export function rollEquipmentSubstats(quality: Quality): EquipmentSubstat[] {
  const count = quality === 'gold' || quality === 'red' ? 2 : 1;
  const available = [...SUBSTAT_POOL];
  const results: EquipmentSubstat[] = [];

  for (let i = 0; i < count && available.length > 0; i += 1) {
    const idx = Math.floor(Math.random() * available.length);
    const picked = available.splice(idx, 1)[0];
    if (!picked) break;

    const grade = rollReforgeGrade();
    const [minVal, maxVal] = picked.ranges[grade];
    results.push({
      stat: picked.stat,
      label: picked.label,
      value: randomIntInclusive(minVal, maxVal),
      grade,
    });
  }

  return results;
}

export function getReforgeCost(quality: Quality): { silver: number; gold: number } {
  switch (quality) {
    case 'white':
      return { silver: 1500, gold: 0 };
    case 'blue':
      return { silver: 3500, gold: 0 };
    case 'green':
      return { silver: 7500, gold: 10 };
    case 'gold':
      return { silver: 16000, gold: 25 };
    case 'red':
      return { silver: 35000, gold: 60 };
    default:
      return { silver: 8000, gold: 10 };
  }
}

// ======================== 7. ĐẤU TRƯỜNG XẾP HẠNG (HẠNG 20 -> 1) ========================

export interface ArenaRankDef {
  rank: number;
  title: string;
  bossGeneralId: string;
  bossName: string;
  recommendedPower: number;
  formationId: FormationId;
  firstReward: { silver: number; gold: number; prestige: number; merit: number };
  repeatReward: { silver: number; merit: number; prestige: number };
}

export const ARENA_RANKS: Array<ArenaRankDef> = [
  {
    rank: 20,
    title: 'Giang Đông Tân Tinh',
    bossGeneralId: 'da_qiao',
    bossName: 'Đại Kiều',
    recommendedPower: 12000,
    formationId: 'crane_wing',
    firstReward: { silver: 6000, gold: 40, prestige: 300, merit: 500 },
    repeatReward: { silver: 2000, merit: 200, prestige: 100 },
  },
  {
    rank: 19,
    title: 'Thanh Âm Du Dương',
    bossGeneralId: 'xiao_qiao',
    bossName: 'Tiểu Kiều',
    recommendedPower: 15000,
    formationId: 'fish_scale',
    firstReward: { silver: 7500, gold: 45, prestige: 360, merit: 600 },
    repeatReward: { silver: 2400, merit: 240, prestige: 120 },
  },
  {
    rank: 18,
    title: 'Lạc Thủy Tiên Tử',
    bossGeneralId: 'zhen_ji',
    bossName: 'Chân Cơ',
    recommendedPower: 18500,
    formationId: 'square_circle',
    firstReward: { silver: 9000, gold: 50, prestige: 420, merit: 720 },
    repeatReward: { silver: 2900, merit: 280, prestige: 140 },
  },
  {
    rank: 17,
    title: 'Cơ Quan Diệu Thủ',
    bossGeneralId: 'yue_ying',
    bossName: 'Hoàng Nguyệt Anh',
    recommendedPower: 22500,
    formationId: 'long_snake',
    firstReward: { silver: 11000, gold: 55, prestige: 500, merit: 850 },
    repeatReward: { silver: 3400, merit: 330, prestige: 165 },
  },
  {
    rank: 16,
    title: 'Bế Nguyệt Khuynh Thành',
    bossGeneralId: 'diao_chan',
    bossName: 'Điêu Thuyền',
    recommendedPower: 27000,
    formationId: 'crane_wing',
    firstReward: { silver: 13000, gold: 65, prestige: 580, merit: 1000 },
    repeatReward: { silver: 4000, merit: 380, prestige: 190 },
  },
  {
    rank: 15,
    title: 'Bách Bộ Xuyên Dương',
    bossGeneralId: 'huang_zhong',
    bossName: 'Hoàng Trung',
    recommendedPower: 32000,
    formationId: 'crane_wing',
    firstReward: { silver: 15500, gold: 75, prestige: 680, merit: 1150 },
    repeatReward: { silver: 4700, merit: 440, prestige: 220 },
  },
  {
    rank: 14,
    title: 'Cẩm Phàm Đấu Tướng',
    bossGeneralId: 'gan_ning',
    bossName: 'Cam Ninh',
    recommendedPower: 38000,
    formationId: 'arrow_head',
    firstReward: { silver: 18000, gold: 85, prestige: 780, merit: 1350 },
    repeatReward: { silver: 5500, merit: 510, prestige: 255 },
  },
  {
    rank: 13,
    title: 'Độc Nhãn Thương Lang',
    bossGeneralId: 'xiahou_dun',
    bossName: 'Hạ Hầu Đôn',
    recommendedPower: 45000,
    formationId: 'fish_scale',
    firstReward: { silver: 21500, gold: 95, prestige: 900, merit: 1550 },
    repeatReward: { silver: 6400, merit: 590, prestige: 295 },
  },
  {
    rank: 12,
    title: 'Cẩm Mã Siêu Phàm',
    bossGeneralId: 'ma_chao',
    bossName: 'Mã Siêu',
    recommendedPower: 53000,
    formationId: 'arrow_head',
    firstReward: { silver: 25500, gold: 110, prestige: 1050, merit: 1800 },
    repeatReward: { silver: 7500, merit: 680, prestige: 340 },
  },
  {
    rank: 11,
    title: 'Uy Chấn Tiêu Dao Tân',
    bossGeneralId: 'zhang_liao',
    bossName: 'Trương Liêu',
    recommendedPower: 62000,
    formationId: 'chaos_sword',
    firstReward: { silver: 30000, gold: 125, prestige: 1200, merit: 2100 },
    repeatReward: { silver: 8700, merit: 780, prestige: 390 },
  },
  {
    rank: 10,
    title: 'Vạn Nhân Địch',
    bossGeneralId: 'zhang_fei',
    bossName: 'Trương Phi',
    recommendedPower: 72000,
    formationId: 'arrow_head',
    firstReward: { silver: 36000, gold: 145, prestige: 1400, merit: 2450 },
    repeatReward: { silver: 10000, merit: 900, prestige: 450 },
  },
  {
    rank: 9,
    title: 'Nhân Đức Chi Chủ',
    bossGeneralId: 'liu_bei',
    bossName: 'Lưu Bị',
    recommendedPower: 84000,
    formationId: 'square_circle',
    firstReward: { silver: 43000, gold: 165, prestige: 1650, merit: 2850 },
    repeatReward: { silver: 11500, merit: 1050, prestige: 520 },
  },
  {
    rank: 8,
    title: 'Bích Nhãn Giang Đông',
    bossGeneralId: 'sun_quan',
    bossName: 'Tôn Quyền',
    recommendedPower: 97000,
    formationId: 'fish_scale',
    firstReward: { silver: 51000, gold: 190, prestige: 1900, merit: 3300 },
    repeatReward: { silver: 13200, merit: 1200, prestige: 600 },
  },
  {
    rank: 7,
    title: 'Đông Ngô Đại Đô Đốc',
    bossGeneralId: 'zhou_yu',
    bossName: 'Chu Du',
    recommendedPower: 112000,
    formationId: 'crane_wing',
    firstReward: { silver: 60000, gold: 220, prestige: 2200, merit: 3800 },
    repeatReward: { silver: 15200, merit: 1380, prestige: 690 },
  },
  {
    rank: 6,
    title: 'Lang Cố Quỷ Tài',
    bossGeneralId: 'sima_yi',
    bossName: 'Tư Mã Ý',
    recommendedPower: 129000,
    formationId: 'square_circle',
    firstReward: { silver: 72000, gold: 255, prestige: 2600, merit: 4400 },
    repeatReward: { silver: 17500, merit: 1600, prestige: 800 },
  },
  {
    rank: 5,
    title: 'Loạn Thế Gian Hùng',
    bossGeneralId: 'cao_cao',
    bossName: 'Tào Tháo',
    recommendedPower: 148000,
    formationId: 'fish_scale',
    firstReward: { silver: 86000, gold: 300, prestige: 3100, merit: 5200 },
    repeatReward: { silver: 20500, merit: 1850, prestige: 930 },
  },
  {
    rank: 4,
    title: 'Thường Sơn Triệu Tử Long',
    bossGeneralId: 'zhao_yun',
    bossName: 'Triệu Vân',
    recommendedPower: 170000,
    formationId: 'long_snake',
    firstReward: { silver: 105000, gold: 350, prestige: 3700, merit: 6200 },
    repeatReward: { silver: 24000, merit: 2150, prestige: 1080 },
  },
  {
    rank: 3,
    title: 'Võ Thánh Quan Công',
    bossGeneralId: 'guan_yu',
    bossName: 'Quan Vũ',
    recommendedPower: 195000,
    formationId: 'chaos_sword',
    firstReward: { silver: 128000, gold: 420, prestige: 4500, merit: 7400 },
    repeatReward: { silver: 28500, merit: 2500, prestige: 1260 },
  },
  {
    rank: 2,
    title: 'Ngọa Long Tiên Sinh',
    bossGeneralId: 'zhuge_liang',
    bossName: 'Gia Cát Lượng',
    recommendedPower: 225000,
    formationId: 'square_circle',
    firstReward: { silver: 158000, gold: 500, prestige: 5500, merit: 9000 },
    repeatReward: { silver: 34000, merit: 3000, prestige: 1500 },
  },
  {
    rank: 1,
    title: 'Thiên Hạ Đệ Nhất',
    bossGeneralId: 'lu_bu',
    bossName: 'Lữ Bố',
    recommendedPower: 265000,
    formationId: 'chaos_sword',
    firstReward: { silver: 220000, gold: 800, prestige: 8000, merit: 12000 },
    repeatReward: { silver: 45000, merit: 4000, prestige: 2000 },
  },
];

const ARENA_FORMATION_SLOTS: Record<FormationId, readonly [number, number, number, number, number]> = {
  fish_scale: [4, 1, 7, 3, 5],
  arrow_head: [4, 1, 2, 5, 8],
  crane_wing: [4, 0, 2, 6, 8],
  square_circle: [4, 1, 3, 5, 7],
  chaos_sword: [4, 0, 3, 5, 8],
  long_snake: [4, 3, 5, 1, 7],
};

const ARENA_COMPANION_POOL: readonly string[] = [
  'xiahou_dun',
  'gan_ning',
  'huang_zhong',
  'ma_chao',
  'zhang_liao',
  'zhang_fei',
  'zhou_yu',
  'sima_yi',
  'zhao_yun',
  'guan_yu',
  'zhuge_liang',
  'cao_cao',
  'liu_bei',
  'sun_quan',
  'diao_chan',
  'da_qiao',
  'xiao_qiao',
  'zhen_ji',
  'yue_ying',
];

export function generateArenaStage(rank: number): StageDef {
  const clampedRank = Math.max(1, Math.min(20, Math.floor(rank)));
  const entry =
    ARENA_RANKS.find((r) => r.rank === clampedRank) ??
    ARENA_RANKS[0]!;

  const tierIndex = 20 - clampedRank; // 0 (Rank 20) .. 19 (Rank 1)
  const enemyCount = clampedRank >= 16 ? 3 : clampedRank >= 10 ? 4 : 5;
  const baseLevel = 22 + tierIndex * 2;
  const bossLevel = baseLevel + 3;
  const slots = ARENA_FORMATION_SLOTS[entry.formationId];

  const companions = ARENA_COMPANION_POOL.filter((id) => id !== entry.bossGeneralId);
  const enemies: StageDef['enemies'] = [
    {
      slot: slots[0],
      generalId: entry.bossGeneralId,
      level: bossLevel,
    },
  ];

  for (let i = 1; i < enemyCount; i += 1) {
    const companionId =
      companions[(tierIndex * 3 + i * 5) % companions.length] ?? 'xiahou_dun';
    enemies.push({
      slot: slots[i] ?? i,
      generalId: companionId,
      level: baseLevel,
    });
  }

  return {
    id: `arena_r${clampedRank}`,
    chapterId: 'arena',
    name: `Hạng ${clampedRank} — ${entry.bossName} (${entry.title})`,
    bossName: entry.bossName,
    description: `Khiêu chiến ${entry.bossName} tranh đoạt vị trí Hạng ${clampedRank} — ${entry.title}.`,
    recommendedPower: entry.recommendedPower,
    formationId: entry.formationId,
    enemies,
    reward: {
      silver: entry.repeatReward.silver,
      merit: entry.repeatReward.merit,
      prestige: entry.repeatReward.prestige,
      gold: clampedRank <= 5 ? 30 : 10,
    },
  };
}

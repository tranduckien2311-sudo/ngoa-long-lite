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
  quality?: Quality;
  itemId?: string;
  favoriteItem?: string;
  source?: string;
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
  const count =
    quality === 'yellow' || quality === 'red' || quality === 'purple' || quality === 'orange'
      ? 2
      : 1;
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
      return { silver: 7500, gold: 5 };
    case 'yellow':
      return { silver: 12000, gold: 15 };
    case 'red':
      return { silver: 20000, gold: 30 };
    case 'purple':
      return { silver: 32000, gold: 50 };
    case 'orange':
      return { silver: 50000, gold: 80 };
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
  enemies: StageDef['enemies'];
  firstReward: {
    silver: number;
    gold: number;
    prestige: number;
    merit: number;
    food?: number;
    dropEquipmentIds?: string[];
  };
  repeatReward: {
    silver: number;
    gold?: number;
    merit: number;
    prestige: number;
    food?: number;
    dropEquipmentIds?: string[];
  };
}

export const ARENA_RANKS: Array<ArenaRankDef> = [
  {
    "rank": 20,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "pei_yuanshao",
    "bossName": "Bùi Nguyên Thiệu",
    "recommendedPower": 5000,
    "formationId": "fish_scale",
    "enemies": [
      {
        "slot": 0,
        "generalId": "pei_yuanshao",
        "level": 30,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "lu_zhi",
        "level": 30,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "gongsun_zan",
        "level": 30,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "hua_tuo",
        "level": 30,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 2500,
      "gold": 10,
      "merit": 50,
      "prestige": 100,
      "food": 1250,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 500,
      "gold": 0,
      "merit": 10,
      "prestige": 20,
      "food": 250,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 19,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "lu_zhi",
    "bossName": "Lư Thực",
    "recommendedPower": 8000,
    "formationId": "arrow_head",
    "enemies": [
      {
        "slot": 0,
        "generalId": "lu_zhi",
        "level": 35,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "pei_yuanshao",
        "level": 35,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "gongsun_zan",
        "level": 35,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "hua_tuo",
        "level": 35,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 4000,
      "gold": 20,
      "merit": 75,
      "prestige": 150,
      "food": 2000,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 800,
      "gold": 0,
      "merit": 12,
      "prestige": 25,
      "food": 400,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 18,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "gongsun_zan",
    "bossName": "Công Tôn Toản",
    "recommendedPower": 12000,
    "formationId": "crane_wing",
    "enemies": [
      {
        "slot": 0,
        "generalId": "gongsun_zan",
        "level": 40,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "lu_zhi",
        "level": 40,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "pei_yuanshao",
        "level": 40,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "hua_tuo",
        "level": 40,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 6000,
      "gold": 30,
      "merit": 100,
      "prestige": 200,
      "food": 3000,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 1200,
      "gold": 0,
      "merit": 15,
      "prestige": 30,
      "food": 600,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 17,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "hua_tuo",
    "bossName": "Hoa Đà",
    "recommendedPower": 18000,
    "formationId": "square_circle",
    "enemies": [
      {
        "slot": 0,
        "generalId": "gongsun_zan",
        "level": 45,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "lu_zhi",
        "level": 45,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "pei_yuanshao",
        "level": 45,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "hua_tuo",
        "level": 45,
        "troopType": "healer",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "zhang_jiao",
        "level": 45,
        "troopType": "strategist",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 9000,
      "gold": 40,
      "merit": 125,
      "prestige": 250,
      "food": 4500,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 1800,
      "gold": 0,
      "merit": 17,
      "prestige": 35,
      "food": 900,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 16,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "yuan_shao",
    "bossName": "Viên Thiệu",
    "recommendedPower": 26000,
    "formationId": "chaos_sword",
    "enemies": [
      {
        "slot": 0,
        "generalId": "yuan_shao",
        "level": 50,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "gongsun_zan",
        "level": 50,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "lu_zhi",
        "level": 50,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "hua_tuo",
        "level": 50,
        "troopType": "healer",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "zhang_jiao",
        "level": 50,
        "troopType": "strategist",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 13000,
      "gold": 50,
      "merit": 150,
      "prestige": 300,
      "food": 6500,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 2600,
      "gold": 0,
      "merit": 20,
      "prestige": 40,
      "food": 1300,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 15,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "zhang_jiao",
    "bossName": "Trương Giác",
    "recommendedPower": 36000,
    "formationId": "long_snake",
    "enemies": [
      {
        "slot": 0,
        "generalId": "yuan_shao",
        "level": 55,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "gongsun_zan",
        "level": 55,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "zhang_jiao",
        "level": 55,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 4,
        "generalId": "hua_tuo",
        "level": 55,
        "troopType": "healer",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "jia_xu",
        "level": 55,
        "troopType": "strategist",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 18000,
      "gold": 60,
      "merit": 175,
      "prestige": 350,
      "food": 9000,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 3600,
      "gold": 0,
      "merit": 22,
      "prestige": 45,
      "food": 1800,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 14,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "jia_xu",
    "bossName": "Giả Hủ",
    "recommendedPower": 48000,
    "formationId": "fish_scale",
    "enemies": [
      {
        "slot": 0,
        "generalId": "yuan_shao",
        "level": 60,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "gongsun_zan",
        "level": 60,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "zhang_jiao",
        "level": 60,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "jia_xu",
        "level": 60,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 4,
        "generalId": "hua_tuo",
        "level": 60,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 24000,
      "gold": 70,
      "merit": 200,
      "prestige": 400,
      "food": 12000,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 4800,
      "gold": 0,
      "merit": 25,
      "prestige": 50,
      "food": 2400,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 13,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "huang_zhong",
    "bossName": "Hoàng Trung",
    "recommendedPower": 62000,
    "formationId": "arrow_head",
    "enemies": [
      {
        "slot": 0,
        "generalId": "huang_zhong",
        "level": 65,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "yuan_shao",
        "level": 65,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "gongsun_zan",
        "level": 65,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 4,
        "generalId": "jia_xu",
        "level": 65,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "hua_tuo",
        "level": 65,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 31000,
      "gold": 80,
      "merit": 225,
      "prestige": 450,
      "food": 15500,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 6200,
      "gold": 0,
      "merit": 27,
      "prestige": 55,
      "food": 3100,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 12,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "jiang_wei",
    "bossName": "Khương Duy",
    "recommendedPower": 78000,
    "formationId": "crane_wing",
    "enemies": [
      {
        "slot": 0,
        "generalId": "huang_zhong",
        "level": 70,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "jiang_wei",
        "level": 70,
        "troopType": "spear",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "yuan_shao",
        "level": 70,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 4,
        "generalId": "jia_xu",
        "level": 70,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "hua_tuo",
        "level": 70,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 39000,
      "gold": 90,
      "merit": 250,
      "prestige": 500,
      "food": 19500,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 7800,
      "gold": 0,
      "merit": 30,
      "prestige": 60,
      "food": 3900,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 11,
    "title": "Võ Tướng Lôi Đài",
    "bossGeneralId": "taishi_ci",
    "bossName": "Thái Sử Từ",
    "recommendedPower": 96000,
    "formationId": "square_circle",
    "enemies": [
      {
        "slot": 0,
        "generalId": "taishi_ci",
        "level": 75,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 1,
        "generalId": "huang_zhong",
        "level": 75,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "jiang_wei",
        "level": 75,
        "troopType": "spear",
        "awakened": false
      },
      {
        "slot": 4,
        "generalId": "jia_xu",
        "level": 75,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "hua_tuo",
        "level": 75,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 48000,
      "gold": 100,
      "merit": 275,
      "prestige": 550,
      "food": 24000,
      "dropEquipmentIds": []
    },
    "repeatReward": {
      "silver": 9600,
      "gold": 0,
      "merit": 32,
      "prestige": 65,
      "food": 4800,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 10,
    "title": "Danh Tướng Lôi Đài",
    "bossGeneralId": "lu_meng",
    "bossName": "Lữ Mông",
    "recommendedPower": 118000,
    "formationId": "chaos_sword",
    "enemies": [
      {
        "slot": 0,
        "generalId": "lu_meng",
        "level": 80,
        "troopType": "infantry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "taishi_ci",
        "level": 80,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "huang_zhong",
        "level": 80,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "jia_xu",
        "level": 80,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 7,
        "generalId": "hua_tuo",
        "level": 80,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 59000,
      "gold": 110,
      "merit": 300,
      "prestige": 600,
      "food": 29500,
      "dropEquipmentIds": [
        "equip_weapon_red"
      ]
    },
    "repeatReward": {
      "silver": 11800,
      "gold": 0,
      "merit": 35,
      "prestige": 70,
      "food": 5900,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 9,
    "title": "Danh Tướng Lôi Đài",
    "bossGeneralId": "gan_ning",
    "bossName": "Cam Ninh",
    "recommendedPower": 142000,
    "formationId": "long_snake",
    "enemies": [
      {
        "slot": 0,
        "generalId": "gan_ning",
        "level": 85,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "lu_meng",
        "level": 85,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "taishi_ci",
        "level": 85,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "jia_xu",
        "level": 85,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 7,
        "generalId": "hua_tuo",
        "level": 85,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 71000,
      "gold": 120,
      "merit": 325,
      "prestige": 650,
      "food": 35500,
      "dropEquipmentIds": [
        "equip_armor_red"
      ]
    },
    "repeatReward": {
      "silver": 14200,
      "gold": 0,
      "merit": 37,
      "prestige": 75,
      "food": 7100,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 8,
    "title": "Danh Tướng Lôi Đài",
    "bossGeneralId": "xiahou_yuan",
    "bossName": "Hạ Hầu Uyên",
    "recommendedPower": 170000,
    "formationId": "fish_scale",
    "enemies": [
      {
        "slot": 0,
        "generalId": "xiahou_yuan",
        "level": 90,
        "troopType": "archer",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "gan_ning",
        "level": 90,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "lu_meng",
        "level": 90,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "jia_xu",
        "level": 90,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 7,
        "generalId": "hua_tuo",
        "level": 90,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 85000,
      "gold": 130,
      "merit": 350,
      "prestige": 700,
      "food": 42500,
      "dropEquipmentIds": [
        "equip_cloak_red"
      ]
    },
    "repeatReward": {
      "silver": 17000,
      "gold": 0,
      "merit": 40,
      "prestige": 80,
      "food": 8500,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 7,
    "title": "Danh Tướng Lôi Đài",
    "bossGeneralId": "xiahou_dun",
    "bossName": "Hạ Hầu Đôn",
    "recommendedPower": 200000,
    "formationId": "arrow_head",
    "enemies": [
      {
        "slot": 0,
        "generalId": "xiahou_dun",
        "level": 95,
        "troopType": "infantry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "xiahou_yuan",
        "level": 95,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "gan_ning",
        "level": 95,
        "troopType": "cavalry",
        "awakened": false
      },
      {
        "slot": 3,
        "generalId": "lu_meng",
        "level": 95,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 6,
        "generalId": "jia_xu",
        "level": 95,
        "troopType": "strategist",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 100000,
      "gold": 140,
      "merit": 375,
      "prestige": 750,
      "food": 50000,
      "dropEquipmentIds": [
        "equip_shield_red"
      ]
    },
    "repeatReward": {
      "silver": 20000,
      "gold": 0,
      "merit": 42,
      "prestige": 85,
      "food": 10000,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 6,
    "title": "Danh Tướng Lôi Đài",
    "bossGeneralId": "zhang_liao",
    "bossName": "Trương Liêu",
    "recommendedPower": 235000,
    "formationId": "crane_wing",
    "enemies": [
      {
        "slot": 0,
        "generalId": "zhang_liao",
        "level": 100,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "xiahou_dun",
        "level": 100,
        "troopType": "infantry",
        "awakened": false
      },
      {
        "slot": 2,
        "generalId": "xiahou_yuan",
        "level": 100,
        "troopType": "archer",
        "awakened": false
      },
      {
        "slot": 7,
        "generalId": "jia_xu",
        "level": 100,
        "troopType": "strategist",
        "awakened": false
      },
      {
        "slot": 8,
        "generalId": "hua_tuo",
        "level": 100,
        "troopType": "healer",
        "awakened": false
      }
    ],
    "firstReward": {
      "silver": 117500,
      "gold": 150,
      "merit": 400,
      "prestige": 800,
      "food": 58750,
      "dropEquipmentIds": [
        "equip_horse_red"
      ]
    },
    "repeatReward": {
      "silver": 23500,
      "gold": 0,
      "merit": 45,
      "prestige": 90,
      "food": 11750,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 5,
    "title": "Danh Tướng Lôi Đài",
    "bossGeneralId": "sun_ce",
    "bossName": "Tôn Sách",
    "recommendedPower": 275000,
    "formationId": "square_circle",
    "enemies": [
      {
        "slot": 0,
        "generalId": "sun_ce",
        "level": 105,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "zhang_liao",
        "level": 105,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 2,
        "generalId": "xiahou_dun",
        "level": 105,
        "troopType": "infantry",
        "awakened": true
      },
      {
        "slot": 6,
        "generalId": "guo_jia",
        "level": 105,
        "troopType": "strategist",
        "awakened": true
      },
      {
        "slot": 8,
        "generalId": "hua_tuo",
        "level": 105,
        "troopType": "healer",
        "awakened": true
      }
    ],
    "firstReward": {
      "silver": 137500,
      "gold": 160,
      "merit": 425,
      "prestige": 850,
      "food": 68750,
      "dropEquipmentIds": [
        "equip_weapon_purple"
      ]
    },
    "repeatReward": {
      "silver": 27500,
      "gold": 0,
      "merit": 47,
      "prestige": 95,
      "food": 13750,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 4,
    "title": "Danh Tướng Lôi Đài",
    "bossGeneralId": "lu_xun",
    "bossName": "Lục Tốn",
    "recommendedPower": 320000,
    "formationId": "chaos_sword",
    "enemies": [
      {
        "slot": 0,
        "generalId": "sun_ce",
        "level": 110,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "zhang_liao",
        "level": 110,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 3,
        "generalId": "lu_xun",
        "level": 110,
        "troopType": "strategist",
        "awakened": true
      },
      {
        "slot": 6,
        "generalId": "guo_jia",
        "level": 110,
        "troopType": "strategist",
        "awakened": true
      },
      {
        "slot": 8,
        "generalId": "hua_tuo",
        "level": 110,
        "troopType": "healer",
        "awakened": true
      }
    ],
    "firstReward": {
      "silver": 160000,
      "gold": 170,
      "merit": 450,
      "prestige": 900,
      "food": 80000,
      "dropEquipmentIds": [
        "equip_armor_purple"
      ]
    },
    "repeatReward": {
      "silver": 32000,
      "gold": 0,
      "merit": 50,
      "prestige": 100,
      "food": 16000,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 3,
    "title": "Tam Quốc Bá Chủ",
    "bossGeneralId": "zhou_yu",
    "bossName": "Chu Du",
    "recommendedPower": 370000,
    "formationId": "long_snake",
    "enemies": [
      {
        "slot": 0,
        "generalId": "sun_ce",
        "level": 115,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "zhang_liao",
        "level": 115,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 2,
        "generalId": "lu_xun",
        "level": 115,
        "troopType": "strategist",
        "awakened": true
      },
      {
        "slot": 3,
        "generalId": "zhou_yu",
        "level": 115,
        "troopType": "strategist",
        "awakened": true
      },
      {
        "slot": 6,
        "generalId": "guo_jia",
        "level": 115,
        "troopType": "strategist",
        "awakened": true
      }
    ],
    "firstReward": {
      "silver": 185000,
      "gold": 180,
      "merit": 475,
      "prestige": 950,
      "food": 92500,
      "dropEquipmentIds": [
        "equip_cloak_purple"
      ]
    },
    "repeatReward": {
      "silver": 37000,
      "gold": 0,
      "merit": 52,
      "prestige": 105,
      "food": 18500,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 2,
    "title": "Tam Quốc Bá Chủ",
    "bossGeneralId": "cao_cao",
    "bossName": "Tào Tháo",
    "recommendedPower": 430000,
    "formationId": "fish_scale",
    "enemies": [
      {
        "slot": 0,
        "generalId": "zhang_liao",
        "level": 120,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "xiahou_dun",
        "level": 120,
        "troopType": "infantry",
        "awakened": true
      },
      {
        "slot": 3,
        "generalId": "cao_cao",
        "level": 120,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 5,
        "generalId": "guo_jia",
        "level": 120,
        "troopType": "strategist",
        "awakened": true
      },
      {
        "slot": 7,
        "generalId": "hua_tuo",
        "level": 120,
        "troopType": "healer",
        "awakened": true
      }
    ],
    "firstReward": {
      "silver": 215000,
      "gold": 190,
      "merit": 500,
      "prestige": 1000,
      "food": 107500,
      "dropEquipmentIds": [
        "equip_shield_purple"
      ]
    },
    "repeatReward": {
      "silver": 43000,
      "gold": 0,
      "merit": 55,
      "prestige": 110,
      "food": 21500,
      "dropEquipmentIds": []
    }
  },
  {
    "rank": 1,
    "title": "Thiên Hạ Đệ Nhất",
    "bossGeneralId": "lu_bu",
    "bossName": "Lữ Bố",
    "recommendedPower": 500000,
    "formationId": "arrow_head",
    "enemies": [
      {
        "slot": 0,
        "generalId": "lu_bu",
        "level": 125,
        "troopType": "cavalry",
        "awakened": true
      },
      {
        "slot": 1,
        "generalId": "dian_wei",
        "level": 125,
        "troopType": "infantry",
        "awakened": true
      },
      {
        "slot": 2,
        "generalId": "xu_chu",
        "level": 125,
        "troopType": "infantry",
        "awakened": true
      },
      {
        "slot": 7,
        "generalId": "zhen_ji",
        "level": 125,
        "troopType": "dancer",
        "awakened": true
      },
      {
        "slot": 8,
        "generalId": "hua_tuo",
        "level": 125,
        "troopType": "healer",
        "awakened": true
      }
    ],
    "firstReward": {
      "silver": 250000,
      "gold": 200,
      "merit": 525,
      "prestige": 1050,
      "food": 125000,
      "dropEquipmentIds": [
        "equip_weapon_orange"
      ]
    },
    "repeatReward": {
      "silver": 50000,
      "gold": 0,
      "merit": 57,
      "prestige": 115,
      "food": 25000,
      "dropEquipmentIds": []
    }
  }
];

export function generateArenaStage(rank: number): StageDef {
  const clampedRank = Math.max(1, Math.min(20, Math.floor(rank)));
  const entry =
    ARENA_RANKS.find((r) => r.rank === clampedRank) ??
    ARENA_RANKS[0]!;

  return {
    id: `arena_r${clampedRank}`,
    chapterId: 'arena',
    name: `Hạng ${clampedRank} — ${entry.bossName} (${entry.title})`,
    bossName: entry.bossName,
    description: `Khiêu chiến ${entry.bossName} tranh đoạt vị trí Hạng ${clampedRank} — ${entry.title}.`,
    recommendedPower: entry.recommendedPower,
    formationId: entry.formationId,
    enemies: entry.enemies.map((e) => ({ ...e })),
    reward: {
      silver: entry.repeatReward.silver,
      merit: entry.repeatReward.merit,
      prestige: entry.repeatReward.prestige,
      gold: entry.repeatReward.gold ?? (clampedRank <= 5 ? 30 : 10),
      dropEquipmentIds: entry.firstReward.dropEquipmentIds?.length
        ? entry.firstReward.dropEquipmentIds
        : undefined,
      dropChance: entry.firstReward.dropEquipmentIds?.length ? 0.5 : undefined,
    },
  };
}

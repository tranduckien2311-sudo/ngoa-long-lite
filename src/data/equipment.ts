import { EquipmentDef, EquipmentSlot, Quality } from '../types/game';

export const EQUIPMENT_SLOT_LABELS: Record<EquipmentSlot, string> = {
  weapon: 'Vũ Khí',
  armor: 'Khôi Giáp',
  cloak: 'Phi Phong',
  shield: 'Thuẫn Bài',
  horse: 'Chiến Mã',
  book: 'Binh Thư',
  tally: 'Binh Phù',
};

export const EQUIPMENT_SLOT_STAT: Record<EquipmentSlot, string> = {
  weapon: 'Vật Công',
  armor: 'Vật Thủ',
  cloak: 'Chiến Thủ',
  shield: 'Mưu Thủ',
  horse: 'Chiến Công',
  book: 'Mưu Công',
  tally: 'Binh Lực (HP)',
};

export const QUALITY_META: Record<
  Quality,
  { label: string; textClass: string; borderClass: string; bgClass: string; badgeClass: string; multiplier: number }
> = {
  white: {
    label: 'Trắng',
    textClass: 'text-stone-200',
    borderClass: 'border-stone-500/60',
    bgClass: 'bg-stone-800/70',
    badgeClass: 'bg-stone-700 text-stone-200',
    multiplier: 1.0,
  },
  blue: {
    label: 'Lam',
    textClass: 'text-sky-300',
    borderClass: 'border-sky-500/60',
    bgClass: 'bg-sky-950/40',
    badgeClass: 'bg-sky-900/80 text-sky-200',
    multiplier: 1.12,
  },
  green: {
    label: 'Lục',
    textClass: 'text-emerald-300',
    borderClass: 'border-emerald-500/60',
    bgClass: 'bg-emerald-950/40',
    badgeClass: 'bg-emerald-900/80 text-emerald-200',
    multiplier: 1.25,
  },
  gold: {
    label: 'Vàng',
    textClass: 'text-amber-300',
    borderClass: 'border-amber-500/70',
    bgClass: 'bg-amber-950/40',
    badgeClass: 'bg-amber-900/80 text-amber-200',
    multiplier: 1.42,
  },
  red: {
    label: 'Đỏ',
    textClass: 'text-red-300',
    borderClass: 'border-red-500/80',
    bgClass: 'bg-red-950/45',
    badgeClass: 'bg-red-900/85 text-red-200',
    multiplier: 1.62,
  },
};

export const EQUIPMENTS: Record<string, EquipmentDef> = {
  // === WEAPONS (Vật Công) ===
  iron_blade: {
    id: 'iron_blade',
    name: 'Thiết Đao',
    slot: 'weapon',
    quality: 'white',
    baseValue: 45,
    growthPerLevel: 12,
    statLabel: 'Vật Công',
    description: 'Đao sắt rèn tiêu chuẩn của binh sĩ Tam Quốc.',
  },
  qinggang_sword: {
    id: 'qinggang_sword',
    name: 'Thanh Công Kiếm',
    slot: 'weapon',
    quality: 'blue',
    baseValue: 85,
    growthPerLevel: 20,
    statLabel: 'Vật Công',
    description: 'Bảo kiếm chém sắt như bùn, từng thuộc về Tào Tháo và Triệu Vân.',
  },
  green_dragon_blade: {
    id: 'green_dragon_blade',
    name: 'Thanh Long Yển Nguyệt Đao',
    slot: 'weapon',
    quality: 'gold',
    baseValue: 165,
    growthPerLevel: 34,
    statLabel: 'Vật Công',
    description: 'Thần binh nặng 82 cân của Võ Thánh Quan Vũ.',
  },
  sky_piercer: {
    id: 'sky_piercer',
    name: 'Phương Thiên Họa Kích',
    slot: 'weapon',
    quality: 'red',
    baseValue: 245,
    growthPerLevel: 48,
    statLabel: 'Vật Công',
    description: 'Vũ khí vô song thiên hạ của Chiến Thần Lữ Bố.',
  },

  // === ARMOR (Vật Thủ) ===
  leather_armor: {
    id: 'leather_armor',
    name: 'Bì Giáp',
    slot: 'armor',
    quality: 'white',
    baseValue: 35,
    growthPerLevel: 10,
    statLabel: 'Vật Thủ',
    description: 'Áo giáp da nhẹ giúp giảm sát thương đao kiếm.',
  },
  bright_silver_armor: {
    id: 'bright_silver_armor',
    name: 'Minh Quang Ngân Giáp',
    slot: 'armor',
    quality: 'green',
    baseValue: 105,
    growthPerLevel: 24,
    statLabel: 'Vật Thủ',
    description: 'Chiến giáp sáng bạc chuyên trang bị cho hổ tướng.',
  },
  xuanwu_armor: {
    id: 'xuanwu_armor',
    name: 'Huyền Vũ Thần Giáp',
    slot: 'armor',
    quality: 'red',
    baseValue: 210,
    growthPerLevel: 42,
    statLabel: 'Vật Thủ',
    description: 'Thần giáp bất khả xâm phạm, vững như bàn thạch.',
  },

  // === CLOAK (Chiến Thủ) ===
  cloth_cloak: {
    id: 'cloth_cloak',
    name: 'Chiến Bào Thô',
    slot: 'cloak',
    quality: 'white',
    baseValue: 32,
    growthPerLevel: 9,
    statLabel: 'Chiến Thủ',
    description: 'Áo choàng chống gió bụi và giảm lực xung kích.',
  },
  phoenix_cloak: {
    id: 'phoenix_cloak',
    name: 'Chu Tước Phi Phong',
    slot: 'cloak',
    quality: 'gold',
    baseValue: 145,
    growthPerLevel: 30,
    statLabel: 'Chiến Thủ',
    description: 'Phi phong đỏ thẫm rực lửa, hóa giải kình lực chiến pháp.',
  },

  // === SHIELD (Mưu Thủ) ===
  wood_shield: {
    id: 'wood_shield',
    name: 'Mộc Thuẫn',
    slot: 'shield',
    quality: 'blue',
    baseValue: 68,
    growthPerLevel: 16,
    statLabel: 'Mưu Thủ',
    description: 'Khiên gỗ khắc phù văn giúp kháng hỏa công và mưu kế.',
  },
  bagua_shield: {
    id: 'bagua_shield',
    name: 'Bát Quái Linh Thuẫn',
    slot: 'shield',
    quality: 'gold',
    baseValue: 150,
    growthPerLevel: 31,
    statLabel: 'Mưu Thủ',
    description: 'Khiên hộ thân theo trận đồ Bát Quái, kháng mưu lược cực cao.',
  },

  // === HORSE (Chiến Công) ===
  war_horse: {
    id: 'war_horse',
    name: 'Đại Uyển Mã',
    slot: 'horse',
    quality: 'blue',
    baseValue: 82,
    growthPerLevel: 19,
    statLabel: 'Chiến Công',
    description: 'Tuấn mã Tây Vực sức bền vượt trội trên sa trường.',
  },
  dilu_horse: {
    id: 'dilu_horse',
    name: 'Đích Lư Mã',
    slot: 'horse',
    quality: 'green',
    baseValue: 125,
    growthPerLevel: 26,
    statLabel: 'Chiến Công',
    description: 'Danh mã vượt suối Đàn Khê cứu chúa.',
  },
  red_hare: {
    id: 'red_hare',
    name: 'Xích Thố Mã',
    slot: 'horse',
    quality: 'red',
    baseValue: 255,
    growthPerLevel: 50,
    statLabel: 'Chiến Công',
    description: 'Nhân trung Lữ Bố, mã trung Xích Thố — ngày đi ngàn dặm.',
  },

  // === BOOK (Mưu Công) ===
  sunzi_scroll: {
    id: 'sunzi_scroll',
    name: 'Tôn Tử Binh Pháp',
    slot: 'book',
    quality: 'blue',
    baseValue: 84,
    growthPerLevel: 19,
    statLabel: 'Mưu Công',
    description: 'Binh thư kinh điển nâng cao uy lực mưu lược và trị liệu.',
  },
  taiping_book: {
    id: 'taiping_book',
    name: 'Thái Bình Yếu Thuật',
    slot: 'book',
    quality: 'green',
    baseValue: 130,
    growthPerLevel: 27,
    statLabel: 'Mưu Công',
    description: 'Kỳ thư hô phong hoán vũ của Nam Hoa Lão Tiên.',
  },
  wuhou_book: {
    id: 'wuhou_book',
    name: 'Binh Pháp 24 Thiên',
    slot: 'book',
    quality: 'red',
    baseValue: 250,
    growthPerLevel: 49,
    statLabel: 'Mưu Công',
    description: 'Tâm huyết cả đời của Ngọa Long Gia Cát Lượng.',
  },

  // === TALLY (HP / Binh Lực) ===
  bronze_tally: {
    id: 'bronze_tally',
    name: 'Đồng Hổ Phù',
    slot: 'tally',
    quality: 'white',
    baseValue: 320,
    growthPerLevel: 85,
    statLabel: 'Binh Lực (HP)',
    description: 'Binh phù bằng đồng giúp tăng quân số xuất chiến.',
  },
  jade_tally: {
    id: 'jade_tally',
    name: 'Bạch Ngọc Binh Phù',
    slot: 'tally',
    quality: 'green',
    baseValue: 750,
    growthPerLevel: 175,
    statLabel: 'Binh Lực (HP)',
    description: 'Binh phù ngọc quý lệnh cho tinh binh hội tụ.',
  },
  imperial_seal: {
    id: 'imperial_seal',
    name: 'Truyền Quốc Ngọc Tỷ',
    slot: 'tally',
    quality: 'red',
    baseValue: 1650,
    growthPerLevel: 340,
    statLabel: 'Binh Lực (HP)',
    description: 'Thụ mệnh vu thiên, ký thọ vĩnh xương — gia tăng binh lực tối thượng.',
  },
};

export const EQUIPMENT_LIST: EquipmentDef[] = Object.values(EQUIPMENTS);

export function getEquipmentValue(defId: string, level: number): number {
  const def = EQUIPMENTS[defId];
  if (!def) return 0;
  return Math.round(def.baseValue + (level - 1) * def.growthPerLevel);
}

import { BuildingDef, BuildingId, TechDef, TechId } from '../types/game';

export const BUILDINGS: Record<BuildingId, BuildingDef> = {
  main_hall: {
    id: 'main_hall',
    name: 'Phủ Thành Chủ',
    description: 'Trung tâm điều hành thành trì. Giới hạn cấp tối đa của các công trình khác và tướng.',
    baseSilverCost: 600,
    costMultiplier: 1.55,
    maxLevel: 60,
    effectText: (lvl) => `Giới hạn cấp công trình: ${lvl} | Giới hạn cấp tướng: ${lvl * 2}`,
  },
  residence: {
    id: 'residence',
    name: 'Nhà Dân',
    description: 'Nơi cư ngụ của bách tính, gia tăng lượng Bạc mỗi lần thu thuế.',
    baseSilverCost: 350,
    costMultiplier: 1.48,
    maxLevel: 60,
    effectText: (lvl) => `Thu thuế nhận +${(450 + lvl * 280).toLocaleString('vi-VN')} Bạc`,
  },
  farm: {
    id: 'farm',
    name: 'Nông Điền',
    description: 'Cung cấp lương thảo cho quân đội và quy đổi thêm Bạc khi thu hoạch.',
    baseSilverCost: 320,
    costMultiplier: 1.45,
    maxLevel: 60,
    effectText: (lvl) => `Thu hoạch nhận +${(400 + lvl * 240).toLocaleString('vi-VN')} Lương`,
  },
  barracks: {
    id: 'barracks',
    name: 'Doanh Trại',
    description: 'Huấn luyện tinh binh, tăng thêm Binh lực (HP) nền tảng cho toàn bộ võ tướng.',
    baseSilverCost: 480,
    costMultiplier: 1.5,
    maxLevel: 60,
    effectText: (lvl) => `Tăng +${lvl * 120} Binh lực nền tảng cho mọi tướng`,
  },
  academy: {
    id: 'academy',
    name: 'Học Viện',
    description: 'Nghiên cứu công nghệ quân sự và mở khóa trận pháp 9 ô cao cấp.',
    baseSilverCost: 520,
    costMultiplier: 1.52,
    maxLevel: 60,
    effectText: (lvl) => `Giới hạn cấp Công nghệ: ${lvl} | Mở khóa trận pháp bậc cao`,
  },
  smithy: {
    id: 'smithy',
    name: 'Lò Rèn',
    description: 'Cường hóa vũ khí, chiến mã, binh thư và giảm chi phí rèn đúc.',
    baseSilverCost: 450,
    costMultiplier: 1.5,
    maxLevel: 60,
    effectText: (lvl) => `Giới hạn cường hóa trang bị: Cấp ${lvl * 2}`,
  },
  tavern: {
    id: 'tavern',
    name: 'Quán Rượu',
    description: 'Chiêu mộ danh tướng thiên hạ và tăng thưởng Uy danh sau mỗi trận thắng.',
    baseSilverCost: 420,
    costMultiplier: 1.5,
    maxLevel: 60,
    effectText: (lvl) => `Thưởng Uy danh trận thắng +${lvl * 4}%`,
  },
};

export const BUILDING_LIST: BuildingDef[] = Object.values(BUILDINGS);

export const TECHS: Record<TechId, TechDef> = {
  phys_atk: {
    id: 'phys_atk',
    name: 'Cường Binh Luyện Đao',
    description: 'Tăng Vật Công cho toàn quân.',
    baseMeritCost: 220,
    costMultiplier: 1.42,
    maxLevel: 60,
    bonusPerLevel: 3,
    effectText: (lvl) => `Vật Công toàn quân +${lvl * 3}%`,
  },
  phys_def: {
    id: 'phys_def',
    name: 'Thiết Bích Hộ Giáp',
    description: 'Tăng Vật Thủ cho toàn quân.',
    baseMeritCost: 220,
    costMultiplier: 1.42,
    maxLevel: 60,
    bonusPerLevel: 3,
    effectText: (lvl) => `Vật Thủ toàn quân +${lvl * 3}%`,
  },
  tactics_atk: {
    id: 'tactics_atk',
    name: 'Chiến Pháp Xung Phong',
    description: 'Tăng Chiến Công cho toàn quân.',
    baseMeritCost: 240,
    costMultiplier: 1.44,
    maxLevel: 60,
    bonusPerLevel: 3,
    effectText: (lvl) => `Chiến Công toàn quân +${lvl * 3}%`,
  },
  tactics_def: {
    id: 'tactics_def',
    name: 'Hóa Giải Kình Lực',
    description: 'Tăng Chiến Thủ cho toàn quân.',
    baseMeritCost: 240,
    costMultiplier: 1.44,
    maxLevel: 60,
    bonusPerLevel: 3,
    effectText: (lvl) => `Chiến Thủ toàn quân +${lvl * 3}%`,
  },
  strat_atk: {
    id: 'strat_atk',
    name: 'Quỷ Cốc Mưu Lược',
    description: 'Tăng Mưu Công và lượng Hồi máu cho toàn quân.',
    baseMeritCost: 240,
    costMultiplier: 1.44,
    maxLevel: 60,
    bonusPerLevel: 3,
    effectText: (lvl) => `Mưu Công & Trị Liệu +${lvl * 3}%`,
  },
  strat_def: {
    id: 'strat_def',
    name: 'Bát Quái Hộ Tâm',
    description: 'Tăng Mưu Thủ cho toàn quân.',
    baseMeritCost: 240,
    costMultiplier: 1.44,
    maxLevel: 60,
    bonusPerLevel: 3,
    effectText: (lvl) => `Mưu Thủ toàn quân +${lvl * 3}%`,
  },
  army_hp: {
    id: 'army_hp',
    name: 'Quân Hậu Tráng Sĩ',
    description: 'Tăng tổng Binh lực (HP) cho toàn quân.',
    baseMeritCost: 260,
    costMultiplier: 1.45,
    maxLevel: 60,
    bonusPerLevel: 4,
    effectText: (lvl) => `Binh Lực (HP) toàn quân +${lvl * 4}%`,
  },
  formation_mastery: {
    id: 'formation_mastery',
    name: 'Trận Đồ Tinh Thông',
    description: 'Nâng cấp hiệu quả cộng hưởng của cả 6 Trận Pháp 9 ô.',
    baseMeritCost: 300,
    costMultiplier: 1.48,
    maxLevel: 40,
    bonusPerLevel: 1,
    effectText: (lvl) => `Hiệu ứng Trận Pháp bậc ${lvl + 1}`,
  },
};

export const TECH_LIST: TechDef[] = Object.values(TECHS);

export function getBuildingUpgradeCost(id: BuildingId, currentLevel: number): number {
  const def = BUILDINGS[id];
  return Math.round(def.baseSilverCost * Math.pow(def.costMultiplier, currentLevel - 1));
}

export function getTechUpgradeCost(id: TechId, currentLevel: number): number {
  const def = TECHS[id];
  return Math.round(def.baseMeritCost * Math.pow(def.costMultiplier, currentLevel));
}

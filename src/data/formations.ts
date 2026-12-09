import { FormationDef, FormationId } from '../types/game';

/**
 * 9-slot grid indexing per side:
 * Col 0 (0, 3, 6) = Tiền quân (Frontline)
 * Col 1 (1, 4, 7) = Trung quân (Midline)
 * Col 2 (2, 5, 8) = Hậu quân (Backline)
 * Row 0 (0, 1, 2) = Thượng lộ
 * Row 1 (3, 4, 5) = Trung lộ
 * Row 2 (6, 7, 8) = Hạ lộ
 */
export const FORMATIONS: Record<FormationId, FormationDef> = {
  fish_scale: {
    id: 'fish_scale',
    name: 'Ngư Lân Trận',
    description: 'Binh lực tập trung trung tâm như vảy cá, tăng mạnh Chiến công cho toàn quân.',
    slots: [3, 1, 4, 7, 5],
    bonusStat: 'tacticsAtk',
    bonusLabel: 'Chiến Công',
    bonusPerLevel: 2.5,
    unlockLevel: 1,
  },
  arrow_head: {
    id: 'arrow_head',
    name: 'Phong Thỉ Trận',
    description: 'Đội hình mũi tên nhọn phá trung lộ, tăng mạnh Mưu công cho toàn quân.',
    slots: [3, 1, 7, 2, 8],
    bonusStat: 'stratAtk',
    bonusLabel: 'Mưu Công',
    bonusPerLevel: 2.5,
    unlockLevel: 1,
  },
  crane_wing: {
    id: 'crane_wing',
    name: 'Hạc Dực Trận',
    description: 'Hai cánh tiền tuyến bọc sườn như cánh hạc, tăng tỉ lệ Bạo kích cho toàn quân.',
    slots: [0, 6, 1, 4, 7],
    bonusStat: 'crit',
    bonusLabel: 'Bạo Kích',
    bonusPerLevel: 1.5,
    unlockLevel: 1,
  },
  square_circle: {
    id: 'square_circle',
    name: 'Phương Viên Trận',
    description: 'Ba tướng đứng kín tiền tuyến như tường đồng vách sắt, tăng Vật thủ toàn quân.',
    slots: [0, 3, 6, 1, 7],
    bonusStat: 'physDef',
    bonusLabel: 'Vật Thủ',
    bonusPerLevel: 2.8,
    unlockLevel: 1,
  },
  chaos_sword: {
    id: 'chaos_sword',
    name: 'Loạn Kiếm Trận',
    description: 'Bố trí hình chữ X phân tán hỏa lực địch, tăng mạnh Vật công toàn quân.',
    slots: [0, 2, 4, 6, 8],
    bonusStat: 'physAtk',
    bonusLabel: 'Vật Công',
    bonusPerLevel: 2.5,
    unlockLevel: 2,
  },
  long_snake: {
    id: 'long_snake',
    name: 'Trường Xà Trận',
    description: 'Đội hình uốn lượn công thủ linh hoạt, tăng toàn diện 3 loại phòng thủ.',
    slots: [0, 1, 4, 7, 8],
    bonusStat: 'allDef',
    bonusLabel: 'Toàn Thủ',
    bonusPerLevel: 2.0,
    unlockLevel: 3,
  },
};

export const FORMATION_LIST: FormationDef[] = Object.values(FORMATIONS);

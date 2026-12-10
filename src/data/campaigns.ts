import { CampaignDef, EnemySlotDef, FormationId, StageDef } from '../types/game';
import { FORMATIONS } from './formations';
import { GENERAL_LIST } from './generals';
import { EXTRA_MUSE_CAMPAIGNS } from './campaignsExtra';

const BASE_CAMPAIGNS: CampaignDef[] = [
  {
    "id": "ch1_yellow_turban",
    "name": "Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa",
    "era": "Khởi nghĩa Hoàng Cân (184)",
    "description": "Trương Giác dựng cờ Thái Bình Đạo, khởi nghĩa Hoàng Cân. Người chơi dẫn quân dẹp loạn, mở đầu hành trình Tam Quốc.",
    "stages": [
      {
        "id": "ch1_s1",
        "chapterId": "ch1_yellow_turban",
        "name": "Tiền Quân Hoàng Cân",
        "bossName": "Quan Vũ",
        "description": "Tiền quân của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.1, lực chiến đề xuất 500",
        "recommendedPower": 500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 1,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.83
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 1,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 0.83
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 1,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 0.83
          }
        ],
        "reward": {
          "silver": 190,
          "merit": 17,
          "prestige": 0,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_white"
          ],
          "dropChance": 0.27
        }
      },
      {
        "id": "ch1_s2",
        "chapterId": "ch1_yellow_turban",
        "name": "Tả Quân Hoàng Cân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Tả quân của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.2, lực chiến đề xuất 800",
        "recommendedPower": 800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 2,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.86
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 2,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 0.86
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 2,
            "troopType": "healer",
            "awakened": false,
            "statScale": 0.86
          }
        ],
        "reward": {
          "silver": 260,
          "merit": 22,
          "prestige": 0,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_white"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch1_s3",
        "chapterId": "ch1_yellow_turban",
        "name": "Hữu Quân Hoàng Cân",
        "bossName": "Trương Phi",
        "description": "Hữu quân của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.2, lực chiến đề xuất 1.100",
        "recommendedPower": 1100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 2,
            "troopType": "spear",
            "awakened": false,
            "statScale": 0.86
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 2,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.86
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 2,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.86
          }
        ],
        "reward": {
          "silver": 260,
          "merit": 22,
          "prestige": 0,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_white"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch1_s4",
        "chapterId": "ch1_yellow_turban",
        "name": "Trung Quân Hoàng Cân",
        "bossName": "Lưu Bị",
        "description": "Trung quân của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.3, lực chiến đề xuất 1.500",
        "recommendedPower": 1500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 3,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 0.89
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 3,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.89
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 3,
            "troopType": "archer",
            "awakened": false,
            "statScale": 0.89
          }
        ],
        "reward": {
          "silver": 330,
          "merit": 27,
          "prestige": 0,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_white"
          ],
          "dropChance": 0.33
        }
      },
      {
        "id": "ch1_s5",
        "chapterId": "ch1_yellow_turban",
        "name": "Hậu Quân Hoàng Cân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Hậu quân của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.3, lực chiến đề xuất 1.900",
        "recommendedPower": 1900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 3,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 0.89
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 3,
            "troopType": "spear",
            "awakened": false,
            "statScale": 0.89
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 3,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.89
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 3,
            "troopType": "healer",
            "awakened": false,
            "statScale": 0.89
          }
        ],
        "reward": {
          "silver": 450,
          "merit": 52,
          "prestige": 3,
          "gold": 5,
          "dropEquipmentIds": [
            "equip_cloak_white"
          ],
          "dropChance": 0.35
        }
      },
      {
        "id": "ch1_s6",
        "chapterId": "ch1_yellow_turban",
        "name": "Tinh Anh I — Cừ Soái Hoàng Cân",
        "bossName": "Quan Vũ",
        "description": "Tinh Anh I của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.4, lực chiến đề xuất 2.400",
        "recommendedPower": 2400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 4,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.97
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 4,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 0.97
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 4,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 0.97
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 4,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.97
          }
        ],
        "reward": {
          "silver": 400,
          "merit": 32,
          "prestige": 1,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_white"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch1_s7",
        "chapterId": "ch1_yellow_turban",
        "name": "Tinh Anh II — Lôi Công Tướng Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Tinh Anh II của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.4, lực chiến đề xuất 2.900",
        "recommendedPower": 2900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 4,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.97
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 4,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 0.97
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 4,
            "troopType": "healer",
            "awakened": false,
            "statScale": 0.97
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 4,
            "troopType": "archer",
            "awakened": false,
            "statScale": 0.97
          }
        ],
        "reward": {
          "silver": 400,
          "merit": 32,
          "prestige": 1,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_white"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch1_s8",
        "chapterId": "ch1_yellow_turban",
        "name": "Tinh Anh III — Nhân Công Tướng Quân",
        "bossName": "Trương Phi",
        "description": "Tinh Anh III của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.5, lực chiến đề xuất 3.500",
        "recommendedPower": 3500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 5,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 5,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 5,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 5,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.0
          }
        ],
        "reward": {
          "silver": 470,
          "merit": 37,
          "prestige": 1,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_white"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch1_s9",
        "chapterId": "ch1_yellow_turban",
        "name": "Phó Tướng — Địa Công Tướng Quân",
        "bossName": "Lưu Bị",
        "description": "Phó tướng của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.5, lực chiến đề xuất 4.200",
        "recommendedPower": 4200,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 5,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 5,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 5,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 5,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.0
          }
        ],
        "reward": {
          "silver": 470,
          "merit": 37,
          "prestige": 1,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_white"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch1_s10",
        "chapterId": "ch1_yellow_turban",
        "name": "Boss — Trương Giác, Giáo Chủ Thái Bình Đạo",
        "bossName": "Trương Giác",
        "description": "Boss Thủ Lĩnh của Thế Lực Trương Giác — Hoàng Cân Khởi Nghĩa. Địch Lv.6, lực chiến đề xuất 4.800",
        "recommendedPower": 4800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 6,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.13
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 6,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.13
          },
          {
            "slot": 2,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 6,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.13
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 6,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.13
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 6,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.13
          }
        ],
        "reward": {
          "silver": 840,
          "merit": 102,
          "prestige": 10,
          "gold": 10,
          "dropEquipmentIds": [
            "equip_shield_white",
            "equip_talisman_white",
            "equip_cloak_white"
          ],
          "dropChance": 0.55,
          "capturableGeneralId": "zhang_jiao",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch2_dong_zhuo",
    "name": "Thế Lực Đổng Trác — Hổ Lao Quan",
    "era": "Đổng Trác loạn triều (190)",
    "description": "Mười tám lộ chư hầu hội minh đánh Đổng Trác. Hổ Lao Quan hiểm trở, Hoa Hùng trấn ải, Lữ Bố uy chấn thiên hạ.",
    "stages": [
      {
        "id": "ch2_s1",
        "chapterId": "ch2_dong_zhuo",
        "name": "Tiền Quân Tây Lương",
        "bossName": "Trương Liêu",
        "description": "Tiền quân của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.7, lực chiến đề xuất 5.500",
        "recommendedPower": 5500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 7,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.01
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 7,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.01
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 7,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.01
          }
        ],
        "reward": {
          "silver": 610,
          "merit": 47,
          "prestige": 2,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_white"
          ],
          "dropChance": 0.27
        }
      },
      {
        "id": "ch2_s2",
        "chapterId": "ch2_dong_zhuo",
        "name": "Tả Quân Tây Lương",
        "bossName": "Điển Vi",
        "description": "Tả quân của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.8, lực chiến đề xuất 6.300",
        "recommendedPower": 6300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 8,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.04
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 8,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.04
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 8,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.04
          }
        ],
        "reward": {
          "silver": 680,
          "merit": 52,
          "prestige": 3,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_white"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch2_s3",
        "chapterId": "ch2_dong_zhuo",
        "name": "Hữu Quân Tây Lương",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Hữu quân của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.8, lực chiến đề xuất 7.000",
        "recommendedPower": 7000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 8,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.04
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 8,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.04
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 8,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.04
          }
        ],
        "reward": {
          "silver": 680,
          "merit": 52,
          "prestige": 3,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_white"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch2_s4",
        "chapterId": "ch2_dong_zhuo",
        "name": "Trung Quân Tây Lương",
        "bossName": "Hứa Chử",
        "description": "Trung quân của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.9, lực chiến đề xuất 7.800",
        "recommendedPower": 7800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 9,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.07
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 9,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.07
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 9,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.07
          }
        ],
        "reward": {
          "silver": 750,
          "merit": 57,
          "prestige": 3,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_white"
          ],
          "dropChance": 0.33
        }
      },
      {
        "id": "ch2_s5",
        "chapterId": "ch2_dong_zhuo",
        "name": "Hậu Quân Tây Lương",
        "bossName": "Lữ Bố",
        "description": "Hậu quân của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.9, lực chiến đề xuất 8.700",
        "recommendedPower": 8700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 9,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.07
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 9,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.07
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 9,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.07
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 9,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.07
          }
        ],
        "reward": {
          "silver": 870,
          "merit": 82,
          "prestige": 6,
          "gold": 5,
          "dropEquipmentIds": [
            "equip_book_white"
          ],
          "dropChance": 0.35
        }
      },
      {
        "id": "ch2_s6",
        "chapterId": "ch2_dong_zhuo",
        "name": "Tinh Anh I — Phi Hùng Quân",
        "bossName": "Trương Liêu",
        "description": "Tinh Anh I của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.10, lực chiến đề xuất 9.500",
        "recommendedPower": 9500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 10,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 10,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 10,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 10,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.15
          }
        ],
        "reward": {
          "silver": 820,
          "merit": 62,
          "prestige": 4,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_blue"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch2_s7",
        "chapterId": "ch2_dong_zhuo",
        "name": "Tinh Anh II — Hổ Báo Kỵ",
        "bossName": "Điển Vi",
        "description": "Tinh Anh II của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.10, lực chiến đề xuất 10.400",
        "recommendedPower": 10400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 10,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 10,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 10,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 10,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.15
          }
        ],
        "reward": {
          "silver": 820,
          "merit": 62,
          "prestige": 4,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_blue"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch2_s8",
        "chapterId": "ch2_dong_zhuo",
        "name": "Tinh Anh III — Tây Lương Thiết Kỵ",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Tinh Anh III của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.11, lực chiến đề xuất 11.300",
        "recommendedPower": 11300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 11,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 11,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 11,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 11,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.18
          }
        ],
        "reward": {
          "silver": 890,
          "merit": 67,
          "prestige": 4,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_blue"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch2_s9",
        "chapterId": "ch2_dong_zhuo",
        "name": "Phó Tướng — Hoa Hùng Trấn Ải",
        "bossName": "Hứa Chử",
        "description": "Phó tướng của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.11, lực chiến đề xuất 12.300",
        "recommendedPower": 12300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 11,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 11,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 11,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 11,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.18
          }
        ],
        "reward": {
          "silver": 890,
          "merit": 67,
          "prestige": 4,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_blue"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch2_s10",
        "chapterId": "ch2_dong_zhuo",
        "name": "Boss — Đổng Trác / Hoa Hùng, Hổ Lao Quan",
        "bossName": "Đổng Trác / Hoa Hùng",
        "description": "Boss Thủ Lĩnh của Thế Lực Đổng Trác — Hổ Lao Quan. Địch Lv.12, lực chiến đề xuất 13.300",
        "recommendedPower": 13300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 12,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.31
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 12,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.31
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 12,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.31
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 12,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.31
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 12,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.31
          }
        ],
        "reward": {
          "silver": 1260,
          "merit": 132,
          "prestige": 13,
          "gold": 10,
          "dropEquipmentIds": [
            "equip_talisman_blue",
            "equip_cloak_blue",
            "equip_book_white"
          ],
          "dropChance": 0.55,
          "capturableGeneralId": "pei_yuanshao",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch3_gongsun_zan",
    "name": "Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng",
    "era": "Chư hầu cát cứ (191–193)",
    "description": "Công Tôn Toản hùng cứ U Châu với Bạch Mã Nghĩa Tòng. Triệu Vân còn là thiếu niên tướng dưới trướng, tài năng đã lộ.",
    "stages": [
      {
        "id": "ch3_s1",
        "chapterId": "ch3_gongsun_zan",
        "name": "Tiền Quân Bạch Mã",
        "bossName": "Viên Thiệu",
        "description": "Tiền quân của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.13, lực chiến đề xuất 14.300",
        "recommendedPower": 14300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 13,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.19
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 13,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.19
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 13,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.19
          }
        ],
        "reward": {
          "silver": 1030,
          "merit": 77,
          "prestige": 5,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_blue"
          ],
          "dropChance": 0.27
        }
      },
      {
        "id": "ch3_s2",
        "chapterId": "ch3_gongsun_zan",
        "name": "Tả Quân Bạch Mã",
        "bossName": "Trương Phi",
        "description": "Tả quân của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.14, lực chiến đề xuất 15.300",
        "recommendedPower": 15300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 14,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 14,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 14,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.22
          }
        ],
        "reward": {
          "silver": 1100,
          "merit": 82,
          "prestige": 6,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_blue"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch3_s3",
        "chapterId": "ch3_gongsun_zan",
        "name": "Hữu Quân Bạch Mã",
        "bossName": "Công Tôn Toản",
        "description": "Hữu quân của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.14, lực chiến đề xuất 16.400",
        "recommendedPower": 16400,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 14,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 14,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 14,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.22
          }
        ],
        "reward": {
          "silver": 1100,
          "merit": 82,
          "prestige": 6,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_blue"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch3_s4",
        "chapterId": "ch3_gongsun_zan",
        "name": "Trung Quân Bạch Mã",
        "bossName": "Viên Thiệu",
        "description": "Trung quân của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.15, lực chiến đề xuất 17.500",
        "recommendedPower": 17500,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 15,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 15,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 15,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.25
          }
        ],
        "reward": {
          "silver": 1170,
          "merit": 87,
          "prestige": 6,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_green"
          ],
          "dropChance": 0.33
        }
      },
      {
        "id": "ch3_s5",
        "chapterId": "ch3_gongsun_zan",
        "name": "Hậu Quân Bạch Mã",
        "bossName": "Trương Phi",
        "description": "Hậu quân của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.15, lực chiến đề xuất 18.600",
        "recommendedPower": 18600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 15,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 15,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 15,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 15,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.25
          }
        ],
        "reward": {
          "silver": 1290,
          "merit": 112,
          "prestige": 9,
          "gold": 5,
          "dropEquipmentIds": [
            "equip_armor_green"
          ],
          "dropChance": 0.35
        }
      },
      {
        "id": "ch3_s6",
        "chapterId": "ch3_gongsun_zan",
        "name": "Tinh Anh I — Bạch Mã Nghĩa Tòng",
        "bossName": "Công Tôn Toản",
        "description": "Tinh Anh I của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.16, lực chiến đề xuất 19.700",
        "recommendedPower": 19700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 16,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 16,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 16,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 16,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33
          }
        ],
        "reward": {
          "silver": 1240,
          "merit": 92,
          "prestige": 7,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_green"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch3_s7",
        "chapterId": "ch3_gongsun_zan",
        "name": "Tinh Anh II — U Châu Đột Kỵ",
        "bossName": "Viên Thiệu",
        "description": "Tinh Anh II của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.16, lực chiến đề xuất 20.900",
        "recommendedPower": 20900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 16,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 16,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 16,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 16,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.33
          }
        ],
        "reward": {
          "silver": 1240,
          "merit": 92,
          "prestige": 7,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_green"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch3_s8",
        "chapterId": "ch3_gongsun_zan",
        "name": "Tinh Anh III — Giới Kiều Tiền Phong",
        "bossName": "Trương Phi",
        "description": "Tinh Anh III của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.17, lực chiến đề xuất 22.100",
        "recommendedPower": 22100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 17,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 17,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 17,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 17,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.36
          }
        ],
        "reward": {
          "silver": 1310,
          "merit": 97,
          "prestige": 7,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_green"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch3_s9",
        "chapterId": "ch3_gongsun_zan",
        "name": "Phó Tướng — Nghiêm Cương",
        "bossName": "Công Tôn Toản",
        "description": "Phó tướng của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.17, lực chiến đề xuất 23.300",
        "recommendedPower": 23300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 17,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 17,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 17,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 17,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.36
          }
        ],
        "reward": {
          "silver": 1310,
          "merit": 97,
          "prestige": 7,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_green"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch3_s10",
        "chapterId": "ch3_gongsun_zan",
        "name": "Boss — Công Tôn Toản, Bạch Mã Tướng Quân",
        "bossName": "Công Tôn Toản",
        "description": "Boss Thủ Lĩnh của Thế Lực Công Tôn Toản — Bạch Mã Nghĩa Tòng. Địch Lv.18, lực chiến đề xuất 24.600",
        "recommendedPower": 24600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 18,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 18,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 18,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 18,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 18,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.49
          }
        ],
        "reward": {
          "silver": 1680,
          "merit": 162,
          "prestige": 16,
          "gold": 10,
          "dropEquipmentIds": [
            "equip_cloak_green",
            "equip_book_green",
            "equip_armor_blue"
          ],
          "dropChance": 0.55,
          "capturableGeneralId": "gongsun_zan",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch4_yan_baihu",
    "name": "Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt",
    "era": "Tôn Sách bình Giang Đông (194–196)",
    "description": "Nghiêm Bạch Hổ cát cứ Ngô Quận, hiệu xưng Đông Ngô Đức Vương. Tôn Sách dẫn quân độ Giang, quyết dẹp hào cường Giang Đông.",
    "stages": [
      {
        "id": "ch4_s1",
        "chapterId": "ch4_yan_baihu",
        "name": "Tiền Quân Ngô Quận",
        "bossName": "Tôn Quyền",
        "description": "Tiền quân của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.19, lực chiến đề xuất 25.800",
        "recommendedPower": 25800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 19,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.37
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 19,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.37
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 19,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.37
          }
        ],
        "reward": {
          "silver": 1450,
          "merit": 107,
          "prestige": 8,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_blue"
          ],
          "dropChance": 0.27
        }
      },
      {
        "id": "ch4_s2",
        "chapterId": "ch4_yan_baihu",
        "name": "Tả Quân Ngô Quận",
        "bossName": "Cam Ninh",
        "description": "Tả quân của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.20, lực chiến đề xuất 27.100",
        "recommendedPower": 27100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 20,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 20,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4
          },
          {
            "slot": 4,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 20,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.4
          }
        ],
        "reward": {
          "silver": 1520,
          "merit": 112,
          "prestige": 9,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_blue"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch4_s3",
        "chapterId": "ch4_yan_baihu",
        "name": "Hữu Quân Ngô Quận",
        "bossName": "Tôn Quyền",
        "description": "Hữu quân của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.20, lực chiến đề xuất 28.400",
        "recommendedPower": 28400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 20,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.4
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 20,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.4
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 20,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.4
          }
        ],
        "reward": {
          "silver": 1520,
          "merit": 112,
          "prestige": 9,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_blue"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch4_s4",
        "chapterId": "ch4_yan_baihu",
        "name": "Trung Quân Ngô Quận",
        "bossName": "Cam Ninh",
        "description": "Trung quân của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.21, lực chiến đề xuất 29.700",
        "recommendedPower": 29700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 21,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 21,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 4,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 21,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.43
          }
        ],
        "reward": {
          "silver": 1590,
          "merit": 117,
          "prestige": 9,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_green"
          ],
          "dropChance": 0.33
        }
      },
      {
        "id": "ch4_s5",
        "chapterId": "ch4_yan_baihu",
        "name": "Hậu Quân Ngô Quận",
        "bossName": "Tôn Quyền",
        "description": "Hậu quân của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.21, lực chiến đề xuất 31.100",
        "recommendedPower": 31100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 21,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 21,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 21,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 21,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43
          }
        ],
        "reward": {
          "silver": 1710,
          "merit": 142,
          "prestige": 12,
          "gold": 5,
          "dropEquipmentIds": [
            "equip_horse_green"
          ],
          "dropChance": 0.35
        }
      },
      {
        "id": "ch4_s6",
        "chapterId": "ch4_yan_baihu",
        "name": "Tinh Anh I — Sơn Việt Dũng Sĩ",
        "bossName": "Cam Ninh",
        "description": "Tinh Anh I của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.22, lực chiến đề xuất 32.500",
        "recommendedPower": 32500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 22,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 22,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 4,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 22,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 22,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.51
          }
        ],
        "reward": {
          "silver": 1660,
          "merit": 122,
          "prestige": 10,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_green"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch4_s7",
        "chapterId": "ch4_yan_baihu",
        "name": "Tinh Anh II — Ngô Quận Tử Sĩ",
        "bossName": "Tôn Quyền",
        "description": "Tinh Anh II của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.22, lực chiến đề xuất 33.900",
        "recommendedPower": 33900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 22,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 22,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 22,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 22,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.51
          }
        ],
        "reward": {
          "silver": 1660,
          "merit": 122,
          "prestige": 10,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_green"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch4_s8",
        "chapterId": "ch4_yan_baihu",
        "name": "Tinh Anh III — Hào Cường Giang Đông",
        "bossName": "Cam Ninh",
        "description": "Tinh Anh III của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.23, lực chiến đề xuất 35.300",
        "recommendedPower": 35300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 23,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 23,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 4,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 23,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 23,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.54
          }
        ],
        "reward": {
          "silver": 1730,
          "merit": 127,
          "prestige": 10,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_green"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch4_s9",
        "chapterId": "ch4_yan_baihu",
        "name": "Phó Tướng — Nghiêm Dư",
        "bossName": "Tôn Quyền",
        "description": "Phó tướng của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.23, lực chiến đề xuất 36.800",
        "recommendedPower": 36800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 23,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 23,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 23,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 23,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.54
          }
        ],
        "reward": {
          "silver": 1730,
          "merit": 127,
          "prestige": 10,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_green"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch4_s10",
        "chapterId": "ch4_yan_baihu",
        "name": "Boss — Nghiêm Bạch Hổ, Đông Ngô Đức Vương",
        "bossName": "Nghiêm Bạch Hổ",
        "description": "Boss Thủ Lĩnh của Thế Lực Nghiêm Bạch Hổ — Giang Đông Hào Kiệt. Địch Lv.24, lực chiến đề xuất 38.200",
        "recommendedPower": 38200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 24,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 24,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67
          },
          {
            "slot": 2,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 24,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.67
          },
          {
            "slot": 4,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 24,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.67
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 24,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.67
          }
        ],
        "reward": {
          "silver": 2100,
          "merit": 192,
          "prestige": 19,
          "gold": 10,
          "dropEquipmentIds": [
            "equip_book_green",
            "equip_armor_green",
            "equip_horse_blue"
          ],
          "dropChance": 0.55,
          "capturableGeneralId": "da_qiao",
          "captureChance": 0.17
        }
      }
    ]
  },
  {
    "id": "ch5_zhang_lu",
    "name": "Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ",
    "era": "Trương Lỗ cứ Hán Trung (197–200)",
    "description": "Trương Lỗ lấy Ngũ Đấu Mễ Đạo trị Hán Trung, ải Dương Bình hiểm trở. Hoàng Nguyệt Anh ẩn cư vùng này, tài trí hơn người.",
    "stages": [
      {
        "id": "ch5_s1",
        "chapterId": "ch5_zhang_lu",
        "name": "Tiền Quân Hán Trung",
        "bossName": "Lưu Bị",
        "description": "Tiền quân của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.25, lực chiến đề xuất 39.700",
        "recommendedPower": 39700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 25,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.55
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 25,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.55
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 25,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55
          }
        ],
        "reward": {
          "silver": 1870,
          "merit": 137,
          "prestige": 11,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_green"
          ],
          "dropChance": 0.27
        }
      },
      {
        "id": "ch5_s2",
        "chapterId": "ch5_zhang_lu",
        "name": "Tả Quân Hán Trung",
        "bossName": "Quan Vũ",
        "description": "Tả quân của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.25, lực chiến đề xuất 41.200",
        "recommendedPower": 41200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 25,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 25,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55
          },
          {
            "slot": 4,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 25,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55
          }
        ],
        "reward": {
          "silver": 1870,
          "merit": 137,
          "prestige": 11,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_green"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch5_s3",
        "chapterId": "ch5_zhang_lu",
        "name": "Hữu Quân Hán Trung",
        "bossName": "Triệu Vân",
        "description": "Hữu quân của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.26, lực chiến đề xuất 42.800",
        "recommendedPower": 42800,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 26,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 26,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 26,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.58
          }
        ],
        "reward": {
          "silver": 1940,
          "merit": 142,
          "prestige": 12,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_green"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch5_s4",
        "chapterId": "ch5_zhang_lu",
        "name": "Trung Quân Hán Trung",
        "bossName": "Trương Phi",
        "description": "Trung quân của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.26, lực chiến đề xuất 44.300",
        "recommendedPower": 44300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 26,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 26,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 4,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 26,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.58
          }
        ],
        "reward": {
          "silver": 1940,
          "merit": 142,
          "prestige": 12,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_green"
          ],
          "dropChance": 0.33
        }
      },
      {
        "id": "ch5_s5",
        "chapterId": "ch5_zhang_lu",
        "name": "Hậu Quân Hán Trung",
        "bossName": "Mã Siêu",
        "description": "Hậu quân của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.27, lực chiến đề xuất 45.900",
        "recommendedPower": 45900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 27,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 27,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61
          },
          {
            "slot": 7,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61
          }
        ],
        "reward": {
          "silver": 2130,
          "merit": 172,
          "prestige": 15,
          "gold": 5,
          "dropEquipmentIds": [
            "equip_weapon_green"
          ],
          "dropChance": 0.35
        }
      },
      {
        "id": "ch5_s6",
        "chapterId": "ch5_zhang_lu",
        "name": "Tinh Anh I — Ngũ Đấu Mễ Đạo Binh",
        "bossName": "Lưu Bị",
        "description": "Tinh Anh I của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.27, lực chiến đề xuất 47.500",
        "recommendedPower": 47500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 27,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.66
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 27,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.66
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.66
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 27,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.66
          }
        ],
        "reward": {
          "silver": 2010,
          "merit": 147,
          "prestige": 12,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch5_s7",
        "chapterId": "ch5_zhang_lu",
        "name": "Tinh Anh II — Quỷ Tốt Đạo Binh",
        "bossName": "Quan Vũ",
        "description": "Tinh Anh II của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.28, lực chiến đề xuất 49.100",
        "recommendedPower": 49100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 28,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 28,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 4,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 28,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 28,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69
          }
        ],
        "reward": {
          "silver": 2080,
          "merit": 152,
          "prestige": 13,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch5_s8",
        "chapterId": "ch5_zhang_lu",
        "name": "Tinh Anh III — Dương Bình Thủ Quân",
        "bossName": "Triệu Vân",
        "description": "Tinh Anh III của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.28, lực chiến đề xuất 50.700",
        "recommendedPower": 50700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 28,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 28,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 28,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 28,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69
          }
        ],
        "reward": {
          "silver": 2080,
          "merit": 152,
          "prestige": 13,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch5_s9",
        "chapterId": "ch5_zhang_lu",
        "name": "Phó Tướng — Trương Vệ",
        "bossName": "Trương Phi",
        "description": "Phó tướng của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.29, lực chiến đề xuất 52.400",
        "recommendedPower": 52400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 29,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.72
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 29,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.72
          },
          {
            "slot": 4,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72
          }
        ],
        "reward": {
          "silver": 2150,
          "merit": 157,
          "prestige": 13,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_yellow"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch5_s10",
        "chapterId": "ch5_zhang_lu",
        "name": "Boss — Trương Lỗ, Hán Trung Thái Thú",
        "bossName": "Trương Lỗ",
        "description": "Boss Thủ Lĩnh của Thế Lực Trương Lỗ — Hán Trung Sơ Kỳ. Địch Lv.29, lực chiến đề xuất 54.100",
        "recommendedPower": 54100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 29,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.82
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 29,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.82
          },
          {
            "slot": 2,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 29,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.82
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.82
          },
          {
            "slot": 7,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.82
          }
        ],
        "reward": {
          "silver": 2450,
          "merit": 217,
          "prestige": 21,
          "gold": 10,
          "dropEquipmentIds": [
            "equip_armor_yellow",
            "equip_horse_yellow",
            "equip_weapon_green"
          ],
          "dropChance": 0.55,
          "capturableGeneralId": "yue_ying",
          "captureChance": 0.17
        }
      }
    ]
  },
  {
    "id": "ch6_yuan_shu",
    "name": "Thế Lực Viên Thuật — Hoài Nam Xưng Đế",
    "era": "Viên Thuật xưng đế (197–199)",
    "description": "Viên Thuật được ngọc tỷ, xưng đế ở Thọ Xuân, xa xỉ vô độ. Các lộ chư hầu cùng kéo quân đánh Hoài Nam.",
    "stages": [
      {
        "id": "ch6_s1",
        "chapterId": "ch6_yuan_shu",
        "name": "Tiền Quân Hoài Nam",
        "bossName": "Hứa Chử",
        "description": "Tiền quân của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.30, lực chiến đề xuất 55.800",
        "recommendedPower": 55800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 30,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.7
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 30,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.7
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 30,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.7
          }
        ],
        "reward": {
          "silver": 2220,
          "merit": 162,
          "prestige": 14,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_green"
          ],
          "dropChance": 0.27
        }
      },
      {
        "id": "ch6_s2",
        "chapterId": "ch6_yuan_shu",
        "name": "Tả Quân Hoài Nam",
        "bossName": "Viên Thiệu",
        "description": "Tả quân của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.31, lực chiến đề xuất 57.500",
        "recommendedPower": 57500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 31,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 31,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.73
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 31,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.73
          }
        ],
        "reward": {
          "silver": 2290,
          "merit": 167,
          "prestige": 14,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_green"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch6_s3",
        "chapterId": "ch6_yuan_shu",
        "name": "Hữu Quân Hoài Nam",
        "bossName": "Hứa Chử",
        "description": "Hữu quân của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.31, lực chiến đề xuất 59.300",
        "recommendedPower": 59300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 31,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 31,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 31,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.73
          }
        ],
        "reward": {
          "silver": 2290,
          "merit": 167,
          "prestige": 14,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_green"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch6_s4",
        "chapterId": "ch6_yuan_shu",
        "name": "Trung Quân Hoài Nam",
        "bossName": "Viên Thiệu",
        "description": "Trung quân của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.32, lực chiến đề xuất 61.000",
        "recommendedPower": 61000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 32,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.76
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 32,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.76
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 32,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.76
          }
        ],
        "reward": {
          "silver": 2360,
          "merit": 172,
          "prestige": 15,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_green"
          ],
          "dropChance": 0.33
        }
      },
      {
        "id": "ch6_s5",
        "chapterId": "ch6_yuan_shu",
        "name": "Hậu Quân Hoài Nam",
        "bossName": "Hứa Chử",
        "description": "Hậu quân của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.32, lực chiến đề xuất 62.800",
        "recommendedPower": 62800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 32,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.76
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 32,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.76
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 32,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76
          },
          {
            "slot": 7,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 32,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76
          }
        ],
        "reward": {
          "silver": 2480,
          "merit": 197,
          "prestige": 18,
          "gold": 5,
          "dropEquipmentIds": [
            "equip_shield_green"
          ],
          "dropChance": 0.35
        }
      },
      {
        "id": "ch6_s6",
        "chapterId": "ch6_yuan_shu",
        "name": "Tinh Anh I — Thọ Xuân Cấm Quân",
        "bossName": "Viên Thiệu",
        "description": "Tinh Anh I của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.33, lực chiến đề xuất 64.600",
        "recommendedPower": 64600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 33,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.84
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 33,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.84
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 33,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.84
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 33,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.84
          }
        ],
        "reward": {
          "silver": 2430,
          "merit": 177,
          "prestige": 15,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch6_s7",
        "chapterId": "ch6_yuan_shu",
        "name": "Tinh Anh II — Hoài Nam Thiết Kỵ",
        "bossName": "Hứa Chử",
        "description": "Tinh Anh II của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.33, lực chiến đề xuất 66.400",
        "recommendedPower": 66400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 33,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.84
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 33,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.84
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 33,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.84
          },
          {
            "slot": 7,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 33,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.84
          }
        ],
        "reward": {
          "silver": 2430,
          "merit": 177,
          "prestige": 15,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch6_s8",
        "chapterId": "ch6_yuan_shu",
        "name": "Tinh Anh III — Ngọc Tỷ Thủ Vệ",
        "bossName": "Viên Thiệu",
        "description": "Tinh Anh III của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.34, lực chiến đề xuất 68.300",
        "recommendedPower": 68300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 34,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.87
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 34,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 34,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.87
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 34,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.87
          }
        ],
        "reward": {
          "silver": 2500,
          "merit": 182,
          "prestige": 16,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_yellow"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch6_s9",
        "chapterId": "ch6_yuan_shu",
        "name": "Phó Tướng — Kỷ Linh",
        "bossName": "Hứa Chử",
        "description": "Phó tướng của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.34, lực chiến đề xuất 70.200",
        "recommendedPower": 70200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 34,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.87
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 34,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.87
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 34,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.87
          },
          {
            "slot": 7,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 34,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.87
          }
        ],
        "reward": {
          "silver": 2500,
          "merit": 182,
          "prestige": 16,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_yellow"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch6_s10",
        "chapterId": "ch6_yuan_shu",
        "name": "Boss — Viên Thuật, Hoài Nam Hoàng Đế",
        "bossName": "Viên Thuật",
        "description": "Boss Thủ Lĩnh của Thế Lực Viên Thuật — Hoài Nam Xưng Đế. Địch Lv.35, lực chiến đề xuất 72.100",
        "recommendedPower": 72100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 35,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.0
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 35,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.0
          },
          {
            "slot": 2,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 35,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.0
          },
          {
            "slot": 4,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 35,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 2.0
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 35,
            "troopType": "archer",
            "awakened": false,
            "statScale": 2.0
          }
        ],
        "reward": {
          "silver": 2870,
          "merit": 247,
          "prestige": 24,
          "gold": 10,
          "dropEquipmentIds": [
            "equip_horse_yellow",
            "equip_weapon_yellow",
            "equip_shield_green"
          ],
          "dropChance": 0.55,
          "capturableGeneralId": "zhen_ji",
          "captureChance": 0.18
        }
      }
    ]
  },
  {
    "id": "ch7_liu_biao",
    "name": "Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt",
    "era": "Lưu Biểu trấn Kinh Châu (200–201)",
    "description": "Lưu Biểu trấn Kinh Châu, Thái Mạo nắm binh quyền, Giả Hủ bày mưu. Đây là cửa ngõ vào Kinh Châu, thử thách cuối của giai đoạn đầu game.",
    "stages": [
      {
        "id": "ch7_s1",
        "chapterId": "ch7_liu_biao",
        "name": "Tiền Quân Kinh Châu",
        "bossName": "Lữ Mông",
        "description": "Tiền quân của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.36, lực chiến đề xuất 74.000",
        "recommendedPower": 74000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 36,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.88
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 36,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.88
          },
          {
            "slot": 4,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 36,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.88
          }
        ],
        "reward": {
          "silver": 2640,
          "merit": 192,
          "prestige": 17,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_green"
          ],
          "dropChance": 0.27
        }
      },
      {
        "id": "ch7_s2",
        "chapterId": "ch7_liu_biao",
        "name": "Tả Quân Kinh Châu",
        "bossName": "Trương Phi",
        "description": "Tả quân của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.36, lực chiến đề xuất 75.900",
        "recommendedPower": 75900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 36,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.88
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 36,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.88
          },
          {
            "slot": 4,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 36,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.88
          }
        ],
        "reward": {
          "silver": 2640,
          "merit": 192,
          "prestige": 17,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_green"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch7_s3",
        "chapterId": "ch7_liu_biao",
        "name": "Hữu Quân Kinh Châu",
        "bossName": "Lưu Bị",
        "description": "Hữu quân của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.37, lực chiến đề xuất 77.900",
        "recommendedPower": 77900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 37,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91
          },
          {
            "slot": 1,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 37,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.91
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 37,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.91
          }
        ],
        "reward": {
          "silver": 2710,
          "merit": 197,
          "prestige": 17,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_green"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch7_s4",
        "chapterId": "ch7_liu_biao",
        "name": "Trung Quân Kinh Châu",
        "bossName": "Lữ Mông",
        "description": "Trung quân của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.37, lực chiến đề xuất 79.800",
        "recommendedPower": 79800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 37,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 37,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 37,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.91
          }
        ],
        "reward": {
          "silver": 2710,
          "merit": 197,
          "prestige": 17,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_green"
          ],
          "dropChance": 0.33
        }
      },
      {
        "id": "ch7_s5",
        "chapterId": "ch7_liu_biao",
        "name": "Hậu Quân Kinh Châu",
        "bossName": "Trương Phi",
        "description": "Hậu quân của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.38, lực chiến đề xuất 81.800",
        "recommendedPower": 81800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 38,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.94
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.94
          },
          {
            "slot": 4,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 38,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.94
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 38,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.94
          }
        ],
        "reward": {
          "silver": 2900,
          "merit": 227,
          "prestige": 21,
          "gold": 5,
          "dropEquipmentIds": [
            "equip_talisman_green"
          ],
          "dropChance": 0.35
        }
      },
      {
        "id": "ch7_s6",
        "chapterId": "ch7_liu_biao",
        "name": "Tinh Anh I — Kinh Châu Thủy Quân",
        "bossName": "Lưu Bị",
        "description": "Tinh Anh I của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.38, lực chiến đề xuất 83.900",
        "recommendedPower": 83900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 38,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.99
          },
          {
            "slot": 1,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.99
          },
          {
            "slot": 4,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 38,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.99
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 38,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.99
          }
        ],
        "reward": {
          "silver": 2780,
          "merit": 202,
          "prestige": 18,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch7_s7",
        "chapterId": "ch7_liu_biao",
        "name": "Tinh Anh II — Tương Dương Thủ Quân",
        "bossName": "Lữ Mông",
        "description": "Tinh Anh II của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.39, lực chiến đề xuất 85.900",
        "recommendedPower": 85900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 39,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.02
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 39,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.02
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 39,
            "troopType": "archer",
            "awakened": false,
            "statScale": 2.02
          },
          {
            "slot": 7,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 39,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.02
          }
        ],
        "reward": {
          "silver": 2850,
          "merit": 207,
          "prestige": 18,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_yellow"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch7_s8",
        "chapterId": "ch7_liu_biao",
        "name": "Tinh Anh III — Thái Thị Tử Sĩ",
        "bossName": "Trương Phi",
        "description": "Tinh Anh III của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.39, lực chiến đề xuất 88.000",
        "recommendedPower": 88000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 39,
            "troopType": "spear",
            "awakened": false,
            "statScale": 2.02
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 39,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.02
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 39,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.02
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 39,
            "troopType": "archer",
            "awakened": false,
            "statScale": 2.02
          }
        ],
        "reward": {
          "silver": 2850,
          "merit": 207,
          "prestige": 18,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_yellow"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch7_s9",
        "chapterId": "ch7_liu_biao",
        "name": "Phó Tướng — Thái Mạo",
        "bossName": "Lưu Bị",
        "description": "Phó tướng của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.40, lực chiến đề xuất 90.000",
        "recommendedPower": 90000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 40,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.05
          },
          {
            "slot": 1,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 40,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.05
          },
          {
            "slot": 4,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 40,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 2.05
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.05
          }
        ],
        "reward": {
          "silver": 2920,
          "merit": 212,
          "prestige": 19,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_yellow"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch7_s10",
        "chapterId": "ch7_liu_biao",
        "name": "Boss — Lưu Biểu / Thái Mạo, Kinh Châu Chi Chủ",
        "bossName": "Lưu Biểu / Thái Mạo",
        "description": "Boss Thủ Lĩnh của Thế Lực Lưu Biểu — Kinh Châu Hào Kiệt. Địch Lv.40, lực chiến đề xuất 92.200",
        "recommendedPower": 92200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 40,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.15
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 40,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.15
          },
          {
            "slot": 2,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 40,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.15
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.15
          },
          {
            "slot": 7,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.15
          }
        ],
        "reward": {
          "silver": 3220,
          "merit": 272,
          "prestige": 27,
          "gold": 10,
          "dropEquipmentIds": [
            "equip_weapon_yellow",
            "equip_shield_yellow",
            "equip_talisman_yellow"
          ],
          "dropChance": 0.55,
          "capturableGeneralId": "jia_xu",
          "captureChance": 0.19
        }
      }
    ]
  }
];

export const CAMPAIGNS: CampaignDef[] = [
  ...BASE_CAMPAIGNS,
  ...EXTRA_MUSE_CAMPAIGNS,
];

export const ALL_STAGES: StageDef[] = CAMPAIGNS.flatMap((c) => c.stages);

export function getStageById(stageId: string): StageDef | undefined {
  return ALL_STAGES.find((s) => s.id === stageId);
}

/**
 * Dynamically generates infinite Trial Tower (Tháp Thí Luyện) stages.
 * Deterministic per floor so players can study and counter the enemy formation!
 */
export function generateTowerStage(floor: number): StageDef {
  const formationIds = Object.keys(FORMATIONS) as FormationId[];
  const formationId = formationIds[(floor - 1) % formationIds.length];
  const formSlots = FORMATIONS[formationId].slots;

  const unitCount = floor <= 2 ? 3 : floor <= 5 ? 4 : 5;
  const enemyLevel = Math.max(2, Math.round(floor * 2.2));
  const awakened = floor >= 10;
  const statScale = Number((0.72 + floor * 0.045).toFixed(2));
  const isBossFloor = floor % 5 === 0;

  const enemies: EnemySlotDef[] = [];
  for (let i = 0; i < unitCount; i++) {
    const pickIdx = (floor * 7 + i * 5) % GENERAL_LIST.length;
    const gen = GENERAL_LIST[pickIdx];
    enemies.push({
      slot: formSlots[i],
      generalId: gen.id,
      level: isBossFloor && i === 0 ? enemyLevel + 2 : enemyLevel,
      troopType: gen.defaultTroop,
      awakened: awakened || (isBossFloor && i === 0 && floor >= 5),
      statScale: isBossFloor && i === 0 ? statScale * 1.1 : statScale,
    });
  }

  const boss = enemies[0];
  const bossDef = GENERAL_LIST.find((g) => g.id === boss.generalId);

  const dropPool =
    floor < 10
      ? ['equip_weapon_blue', 'equip_armor_blue', 'equip_horse_blue', 'equip_book_blue']
      : floor < 25
      ? ['equip_weapon_green', 'equip_armor_green', 'equip_shield_green', 'equip_talisman_green']
      : floor < 45
      ? ['equip_weapon_yellow', 'equip_armor_yellow', 'equip_cloak_yellow', 'equip_horse_yellow']
      : floor < 65
      ? ['equip_weapon_red', 'equip_armor_red', 'equip_shield_red', 'equip_talisman_red']
      : floor < 85
      ? ['equip_weapon_purple', 'equip_armor_purple', 'equip_cloak_purple', 'equip_horse_purple']
      : ['equip_weapon_orange', 'equip_armor_orange', 'equip_cloak_orange', 'equip_talisman_orange'];

  return {
    id: `tower_f${floor}`,
    chapterId: 'trial_tower',
    name: `Tháp Thí Luyện — Tầng ${floor}${isBossFloor ? ' (Thủ Lĩnh)' : ''}`,
    bossName: bossDef?.name ?? 'Thủ Vệ Tháp',
    description: isBossFloor
      ? `Tầng Thủ Lĩnh! Vượt qua để nhận rương thưởng lớn cùng cơ hội rơi trang bị cao cấp.`
      : `Tầng thí luyện thứ ${floor}. Nghiên cứu trận hình địch để khắc chế!`,
    recommendedPower: Math.round(2500 * Math.pow(1.16, floor - 1)),
    formationId,
    enemies,
    reward: {
      silver: Math.round(1100 * Math.pow(1.12, floor - 1)) * (isBossFloor ? 2 : 1),
      merit: Math.round(700 * Math.pow(1.12, floor - 1)) * (isBossFloor ? 2 : 1),
      prestige: Math.round(180 * Math.pow(1.1, floor - 1)) * (isBossFloor ? 2 : 1),
      gold: isBossFloor ? 40 + floor * 2 : 10,
      dropEquipmentIds: dropPool,
      dropChance: isBossFloor ? 0.9 : 0.35,
    },
  };
}

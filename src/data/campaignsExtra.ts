import { CampaignDef } from '../types/game';

export const EXTRA_MUSE_CAMPAIGNS: CampaignDef[] = [
  {
    "id": "ch8_liu_zhang",
    "name": "Map 8: Thế Lực Lưu Chương (Ích Châu)",
    "era": "Ích Châu tranh đoạt",
    "description": "Tiến vào Ích Châu hiểm trở, phá các cửa ải của Lưu Chương và đối đầu Trương Nhiệm tại thành đô.",
    "stages": [
      {
        "id": "ch8_s1",
        "chapterId": "ch8_liu_zhang",
        "name": "Cửa Kiếm Các — Tiền Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Tiền Quân của Thế Lực Lưu Chương (Ích Châu) tại Cửa Kiếm Các; địch cấp khoảng Lv.41, cần phá trận fish_scale.",
        "recommendedPower": 94300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 41,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 41,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.01
          },
          {
            "slot": 8,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 41,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.02
          },
          {
            "slot": 4,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 41,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.03
          }
        ],
        "reward": {
          "silver": 8000,
          "merit": 120,
          "prestige": 30,
          "dropEquipmentIds": [
            "equip_horse_yellow"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch8_s2",
        "chapterId": "ch8_liu_zhang",
        "name": "Tả Doanh Ba Quận — Tả Quân",
        "bossName": "Giả Hủ",
        "description": "Tả Quân của Thế Lực Lưu Chương (Ích Châu) tại Tả Doanh Ba Quận; địch cấp khoảng Lv.42, cần phá trận arrow.",
        "recommendedPower": 96400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 42,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.04
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 42,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.05
          },
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 42,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.06
          },
          {
            "slot": 5,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 42,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.07
          }
        ],
        "reward": {
          "silver": 9400,
          "merit": 142,
          "prestige": 36,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch8_s3",
        "chapterId": "ch8_liu_zhang",
        "name": "Hữu Doanh Tử Đồng — Hữu Quân",
        "bossName": "Hoàng Trung",
        "description": "Hữu Quân của Thế Lực Lưu Chương (Ích Châu) tại Hữu Doanh Tử Đồng; địch cấp khoảng Lv.42, cần phá trận crane_wing.",
        "recommendedPower": 98600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 42,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.09
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 42,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.1
          },
          {
            "slot": 7,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 42,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.11
          },
          {
            "slot": 3,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 42,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.12
          }
        ],
        "reward": {
          "silver": 10900,
          "merit": 164,
          "prestige": 42,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch8_s4",
        "chapterId": "ch8_liu_zhang",
        "name": "Trung Quân Miên Trúc",
        "bossName": "Trương Phi",
        "description": "Trung Quân của Thế Lực Lưu Chương (Ích Châu) tại Trung Quân Miên Trúc; địch cấp khoảng Lv.43, cần phá trận square.",
        "recommendedPower": 100800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 43,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.14
          },
          {
            "slot": 2,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 43,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 8,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 43,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.16
          },
          {
            "slot": 4,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 43,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.17
          }
        ],
        "reward": {
          "silver": 12300,
          "merit": 186,
          "prestige": 48,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch8_s5",
        "chapterId": "ch8_liu_zhang",
        "name": "Hậu Quân Lạc Thành",
        "bossName": "Lưu Bị",
        "description": "Hậu Quân của Thế Lực Lưu Chương (Ích Châu) tại Hậu Quân Lạc Thành; địch cấp khoảng Lv.44, cần phá trận chaos_sword.",
        "recommendedPower": 103000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 44,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 3,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 44,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.19
          },
          {
            "slot": 0,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 44,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.2
          },
          {
            "slot": 5,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 44,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.21
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 44,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.22
          }
        ],
        "reward": {
          "silver": 13800,
          "merit": 208,
          "prestige": 54,
          "gold": 20,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch8_s6",
        "chapterId": "ch8_liu_zhang",
        "name": "Tinh Anh Phù Thành",
        "bossName": "Khương Duy",
        "description": "Tinh Anh của Thế Lực Lưu Chương (Ích Châu) tại Tinh Anh Phù Thành; địch cấp khoảng Lv.44, cần phá trận long_snake.",
        "recommendedPower": 105300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 45,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.33
          },
          {
            "slot": 1,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.24
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 44,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 44,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.26
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 44,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.27
          }
        ],
        "reward": {
          "silver": 15200,
          "merit": 230,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_book_yellow"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch8_s7",
        "chapterId": "ch8_liu_zhang",
        "name": "Tinh Anh Giang Châu",
        "bossName": "Hoàng Nguyệt Anh",
        "description": "Tinh Anh của Thế Lực Lưu Chương (Ích Châu) tại Tinh Anh Giang Châu; địch cấp khoảng Lv.45, cần phá trận fish_scale.",
        "recommendedPower": 107600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 46,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.37
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 45,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.28
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 45,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.29
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 45,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.3
          },
          {
            "slot": 6,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 45,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.31
          }
        ],
        "reward": {
          "silver": 16600,
          "merit": 252,
          "prestige": 66,
          "dropEquipmentIds": [
            "equip_armor_yellow"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch8_s8",
        "chapterId": "ch8_liu_zhang",
        "name": "Tinh Anh Thành Đô Ngoại",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Thế Lực Lưu Chương (Ích Châu) tại Tinh Anh Thành Đô Ngoại; địch cấp khoảng Lv.46, cần phá trận arrow.",
        "recommendedPower": 109900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 47,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.42
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 46,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.32
          },
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 46,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 46,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.34
          },
          {
            "slot": 7,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 46,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.35
          }
        ],
        "reward": {
          "silver": 18100,
          "merit": 274,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_horse_yellow"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch8_s9",
        "chapterId": "ch8_liu_zhang",
        "name": "Phó Tướng Trương Nhiệm",
        "bossName": "Trương Nhiệm",
        "description": "Phó Tướng của Thế Lực Lưu Chương (Ích Châu) tại Phó Tướng Trương Nhiệm; địch cấp khoảng Lv.46, cần phá trận crane_wing.",
        "recommendedPower": 112200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 47,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.46
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 46,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.37
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 46,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.38
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 46,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.39
          },
          {
            "slot": 5,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 46,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4
          }
        ],
        "reward": {
          "silver": 19500,
          "merit": 296,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch8_s10",
        "chapterId": "ch8_liu_zhang",
        "name": "Thủ Lĩnh Lưu Chương — Boss Thủ Lĩnh",
        "bossName": "Lưu Chương / Trương Nhiệm",
        "description": "Boss Thủ Lĩnh của Thế Lực Lưu Chương (Ích Châu) tại Thủ Lĩnh Lưu Chương; địch cấp khoảng Lv.47, cần phá trận square.",
        "recommendedPower": 114500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 47,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.58
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 47,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 47,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 47,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 47,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.45
          }
        ],
        "reward": {
          "silver": 21000,
          "merit": 318,
          "prestige": 84,
          "gold": 70,
          "dropEquipmentIds": [
            "equip_shield_yellow",
            "equip_horse_yellow",
            "equip_book_red"
          ],
          "dropChance": 0.45,
          "capturableGeneralId": "huang_zhong",
          "captureChance": 0.25
        }
      }
    ]
  },
  {
    "id": "ch9_ma_teng",
    "name": "Map 9: Thế Lực Mã Đằng (Tây Lương Thiết Kỵ)",
    "era": "Tây Lương thiết kỵ",
    "description": "Đối đầu thiết kỵ Tây Lương trên thảo nguyên, bẻ gãy xung phong của Mã Đằng và Mã Siêu.",
    "stages": [
      {
        "id": "ch9_s1",
        "chapterId": "ch9_ma_teng",
        "name": "Tiền Quân Lương Châu",
        "bossName": "Mã Siêu",
        "description": "Tiền Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tiền Quân Lương Châu; địch cấp khoảng Lv.48, cần phá trận arrow.",
        "recommendedPower": 116900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 48,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.08
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 48,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.09
          },
          {
            "slot": 0,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 48,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.1
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 48,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.11
          }
        ],
        "reward": {
          "silver": 11500,
          "merit": 165,
          "prestige": 42,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch9_s2",
        "chapterId": "ch9_ma_teng",
        "name": "Tả Kỵ Võ Uy — Tả Quân",
        "bossName": "Công Tôn Toản",
        "description": "Tả Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tả Kỵ Võ Uy; địch cấp khoảng Lv.49, cần phá trận crane_wing.",
        "recommendedPower": 119300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.12
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 49,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.14
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 49,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.15
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.16
          }
        ],
        "reward": {
          "silver": 13600,
          "merit": 187,
          "prestige": 48,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch9_s3",
        "chapterId": "ch9_ma_teng",
        "name": "Hữu Kỵ Trương Dịch — Hữu Quân",
        "bossName": "Triệu Vân",
        "description": "Hữu Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Hữu Kỵ Trương Dịch; địch cấp khoảng Lv.49, cần phá trận square.",
        "recommendedPower": 121700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 49,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.17
          },
          {
            "slot": 2,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 49,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.19
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 49,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.2
          }
        ],
        "reward": {
          "silver": 15600,
          "merit": 209,
          "prestige": 54,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch9_s4",
        "chapterId": "ch9_ma_teng",
        "name": "Trung Quân Đôn Hoàng",
        "bossName": "Hạ Hầu Uyên",
        "description": "Trung Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Trung Quân Đôn Hoàng; địch cấp khoảng Lv.50, cần phá trận chaos_sword.",
        "recommendedPower": 124100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 50,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 50,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.23
          },
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 50,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.24
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 50,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.25
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 231,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch9_s5",
        "chapterId": "ch9_ma_teng",
        "name": "Hậu Quân Kim Thành",
        "bossName": "Trương Liêu",
        "description": "Hậu Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Hậu Quân Kim Thành; địch cấp khoảng Lv.51, cần phá trận long_snake.",
        "recommendedPower": 126600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.26
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 51,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.27
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 51,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.28
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 51,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.29
          },
          {
            "slot": 5,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.3
          }
        ],
        "reward": {
          "silver": 19800,
          "merit": 253,
          "prestige": 66,
          "gold": 30,
          "dropEquipmentIds": [
            "equip_book_yellow"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch9_s6",
        "chapterId": "ch9_ma_teng",
        "name": "Tinh Anh Thiết Kỵ I",
        "bossName": "Giả Hủ",
        "description": "Tinh Anh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tinh Anh Thiết Kỵ I; địch cấp khoảng Lv.51, cần phá trận fish_scale.",
        "recommendedPower": 129100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 52,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.41
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 51,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.32
          },
          {
            "slot": 8,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 51,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 4,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.34
          },
          {
            "slot": 6,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.35
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 275,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch9_s7",
        "chapterId": "ch9_ma_teng",
        "name": "Tinh Anh Thiết Kỵ II",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Tinh Anh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tinh Anh Thiết Kỵ II; địch cấp khoảng Lv.52, cần phá trận arrow.",
        "recommendedPower": 131600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 53,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.45
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 52,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 52,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.37
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 52,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.38
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 52,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.39
          }
        ],
        "reward": {
          "silver": 23900,
          "merit": 297,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch9_s8",
        "chapterId": "ch9_ma_teng",
        "name": "Tinh Anh Thiết Kỵ III",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tinh Anh Thiết Kỵ III; địch cấp khoảng Lv.53, cần phá trận crane_wing.",
        "recommendedPower": 134200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 54,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.5
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.41
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.42
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 53,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 53,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.44
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 319,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch9_s9",
        "chapterId": "ch9_ma_teng",
        "name": "Phó Tướng Mã Siêu",
        "bossName": "Mã Siêu",
        "description": "Phó Tướng của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Phó Tướng Mã Siêu; địch cấp khoảng Lv.53, cần phá trận square.",
        "recommendedPower": 136800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 54,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.45
          },
          {
            "slot": 8,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 53,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.46
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 53,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.47
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.48
          }
        ],
        "reward": {
          "silver": 28100,
          "merit": 341,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch9_s10",
        "chapterId": "ch9_ma_teng",
        "name": "Thủ Lĩnh Mã Đằng — Boss Thủ Lĩnh",
        "bossName": "Mã Đằng / Mã Siêu",
        "description": "Boss Thủ Lĩnh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Thủ Lĩnh Mã Đằng; địch cấp khoảng Lv.54, cần phá trận chaos_sword.",
        "recommendedPower": 139400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 54,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.67
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 54,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.5
          },
          {
            "slot": 0,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 54,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 54,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.52
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 54,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53
          }
        ],
        "reward": {
          "silver": 30100,
          "merit": 363,
          "prestige": 96,
          "gold": 80,
          "dropEquipmentIds": [
            "equip_talisman_red",
            "equip_weapon_red",
            "equip_armor_yellow"
          ],
          "dropChance": 0.45,
          "capturableGeneralId": "ma_chao",
          "captureChance": 0.27
        }
      }
    ]
  },
  {
    "id": "ch10_han_xuan",
    "name": "Map 10: Thế Lực Hàn Huyền (Kinh Nam Tứ Quận)",
    "era": "Kinh Nam tứ quận",
    "description": "Chinh phục Kinh Nam tứ quận, vượt Trường Sa, Quế Dương, Linh Lăng và Vũ Lăng.",
    "stages": [
      {
        "id": "ch10_s1",
        "chapterId": "ch10_han_xuan",
        "name": "Tiền Quân Trường Sa",
        "bossName": "Hạ Hầu Uyên",
        "description": "Tiền Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tiền Quân Trường Sa; địch cấp khoảng Lv.55, cần phá trận crane_wing.",
        "recommendedPower": 142000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 55,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.16
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 55,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.17
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 55,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.18
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 55,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.19
          }
        ],
        "reward": {
          "silver": 15000,
          "merit": 210,
          "prestige": 54,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch10_s2",
        "chapterId": "ch10_han_xuan",
        "name": "Tả Quân Quế Dương",
        "bossName": "Hoàng Trung",
        "description": "Tả Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tả Quân Quế Dương; địch cấp khoảng Lv.56, cần phá trận square.",
        "recommendedPower": 144700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 56,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.2
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 56,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.21
          },
          {
            "slot": 8,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 56,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 4,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 56,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.23
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 232,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch10_s3",
        "chapterId": "ch10_han_xuan",
        "name": "Hữu Quân Linh Lăng",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Hữu Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Hữu Quân Linh Lăng; địch cấp khoảng Lv.56, cần phá trận chaos_sword.",
        "recommendedPower": 147400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 56,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 56,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.26
          },
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 56,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.27
          },
          {
            "slot": 5,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 56,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.28
          }
        ],
        "reward": {
          "silver": 20400,
          "merit": 254,
          "prestige": 66,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch10_s4",
        "chapterId": "ch10_han_xuan",
        "name": "Trung Quân Vũ Lăng",
        "bossName": "Giả Hủ",
        "description": "Trung Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Trung Quân Vũ Lăng; địch cấp khoảng Lv.57, cần phá trận long_snake.",
        "recommendedPower": 150100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 57,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.29
          },
          {
            "slot": 1,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 57,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.3
          },
          {
            "slot": 7,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 57,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.31
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 57,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.32
          }
        ],
        "reward": {
          "silver": 23100,
          "merit": 276,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch10_s5",
        "chapterId": "ch10_han_xuan",
        "name": "Hậu Quân Tương Giang",
        "bossName": "Cam Ninh",
        "description": "Hậu Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Hậu Quân Tương Giang; địch cấp khoảng Lv.58, cần phá trận fish_scale.",
        "recommendedPower": 152800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 58,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.34
          },
          {
            "slot": 2,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 58,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.35
          },
          {
            "slot": 8,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 58,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 4,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 58,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.37
          },
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 58,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.38
          }
        ],
        "reward": {
          "silver": 25800,
          "merit": 298,
          "prestige": 78,
          "gold": 40,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch10_s6",
        "chapterId": "ch10_han_xuan",
        "name": "Tinh Anh Kinh Nam I",
        "bossName": "Lữ Mông",
        "description": "Tinh Anh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tinh Anh Kinh Nam I; địch cấp khoảng Lv.58, cần phá trận arrow.",
        "recommendedPower": 155600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 59,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.48
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 58,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.39
          },
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 58,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.4
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 58,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.41
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 58,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.42
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 320,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch10_s7",
        "chapterId": "ch10_han_xuan",
        "name": "Tinh Anh Kinh Nam II",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tinh Anh Kinh Nam II; địch cấp khoảng Lv.59, cần phá trận crane_wing.",
        "recommendedPower": 158500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 60,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.53
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 59,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 59,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.45
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 59,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.46
          },
          {
            "slot": 5,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 59,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.47
          }
        ],
        "reward": {
          "silver": 31200,
          "merit": 342,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch10_s8",
        "chapterId": "ch10_han_xuan",
        "name": "Tinh Anh Kinh Nam III",
        "bossName": "Trương Phi",
        "description": "Tinh Anh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tinh Anh Kinh Nam III; địch cấp khoảng Lv.60, cần phá trận square.",
        "recommendedPower": 161300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 61,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.57
          },
          {
            "slot": 2,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 60,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.48
          },
          {
            "slot": 8,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 60,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 4,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 60,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.5
          },
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 60,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 364,
          "prestige": 96,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch10_s9",
        "chapterId": "ch10_han_xuan",
        "name": "Phó Tướng Ngụy Diên",
        "bossName": "Ngụy Diên",
        "description": "Phó Tướng của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Phó Tướng Ngụy Diên; địch cấp khoảng Lv.60, cần phá trận chaos_sword.",
        "recommendedPower": 164200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 61,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.62
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 60,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.53
          },
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 60,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 60,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 60,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.56
          }
        ],
        "reward": {
          "silver": 36600,
          "merit": 386,
          "prestige": 102,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch10_s10",
        "chapterId": "ch10_han_xuan",
        "name": "Thủ Lĩnh Hàn Huyền — Boss Thủ Lĩnh",
        "bossName": "Hàn Huyền / Ngụy Diên",
        "description": "Boss Thủ Lĩnh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Thủ Lĩnh Hàn Huyền; địch cấp khoảng Lv.61, cần phá trận long_snake.",
        "recommendedPower": 167100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 61,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.74
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 61,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.57
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 61,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 61,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.59
          },
          {
            "slot": 5,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 61,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.6
          }
        ],
        "reward": {
          "silver": 39300,
          "merit": 408,
          "prestige": 108,
          "gold": 90,
          "dropEquipmentIds": [
            "equip_cloak_red",
            "equip_shield_red",
            "equip_horse_red"
          ],
          "dropChance": 0.45,
          "capturableGeneralId": "xiahou_yuan",
          "captureChance": 0.29
        }
      }
    ]
  },
  {
    "id": "ch11_yuan_shao",
    "name": "Map 11: Đại Chiến Quan Độ (Viên Thiệu)",
    "era": "Quan Độ đại chiến",
    "description": "Đại chiến Quan Độ: phá kho lương Ô Sào, đối đầu đại quân Viên Thiệu cùng Nhan Lương, Văn Xú.",
    "stages": [
      {
        "id": "ch11_s1",
        "chapterId": "ch11_yuan_shao",
        "name": "Tiền Quân Bạch Mã",
        "bossName": "Viên Thiệu",
        "description": "Tiền Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Tiền Quân Bạch Mã; địch cấp khoảng Lv.62, cần phá trận square.",
        "recommendedPower": 170100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 62,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.24
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.26
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 62,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.27
          }
        ],
        "reward": {
          "silver": 18500,
          "merit": 255,
          "prestige": 66,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch11_s2",
        "chapterId": "ch11_yuan_shao",
        "name": "Tả Quân Diên Tân",
        "bossName": "Trương Liêu",
        "description": "Tả Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Tả Quân Diên Tân; địch cấp khoảng Lv.63, cần phá trận chaos_sword.",
        "recommendedPower": 173100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.28
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29
          },
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.3
          },
          {
            "slot": 5,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.31
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 277,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch11_s3",
        "chapterId": "ch11_yuan_shao",
        "name": "Hữu Quân Quan Độ",
        "bossName": "Hạ Hầu Đôn",
        "description": "Hữu Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Hữu Quân Quan Độ; địch cấp khoảng Lv.63, cần phá trận long_snake.",
        "recommendedPower": 176100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.34
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.35
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36
          }
        ],
        "reward": {
          "silver": 25200,
          "merit": 299,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s4",
        "chapterId": "ch11_yuan_shao",
        "name": "Trung Quân Ô Sào",
        "bossName": "Quách Gia",
        "description": "Trung Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Trung Quân Ô Sào; địch cấp khoảng Lv.64, cần phá trận fish_scale.",
        "recommendedPower": 179200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 64,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.38
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 64,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.39
          },
          {
            "slot": 8,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 64,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 64,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.41
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 321,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s5",
        "chapterId": "ch11_yuan_shao",
        "name": "Hậu Quân Hà Bắc",
        "bossName": "Chân Cơ",
        "description": "Hậu Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Hậu Quân Hà Bắc; địch cấp khoảng Lv.65, cần phá trận arrow.",
        "recommendedPower": 182300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 65,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.42
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 65,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.45
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.46
          }
        ],
        "reward": {
          "silver": 31800,
          "merit": 343,
          "prestige": 90,
          "gold": 50,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s6",
        "chapterId": "ch11_yuan_shao",
        "name": "Tinh Anh Hà Bắc I",
        "bossName": "Công Tôn Toản",
        "description": "Tinh Anh của Đại Chiến Quan Độ (Viên Thiệu) tại Tinh Anh Hà Bắc I; địch cấp khoảng Lv.65, cần phá trận crane_wing.",
        "recommendedPower": 185400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 66,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.56
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.47
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.48
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 65,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.5
          }
        ],
        "reward": {
          "silver": 35200,
          "merit": 365,
          "prestige": 96,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch11_s7",
        "chapterId": "ch11_yuan_shao",
        "name": "Tinh Anh Hà Bắc II",
        "bossName": "Lư Thực",
        "description": "Tinh Anh của Đại Chiến Quan Độ (Viên Thiệu) tại Tinh Anh Hà Bắc II; địch cấp khoảng Lv.66, cần phá trận square.",
        "recommendedPower": 188600,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 67,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.61
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 66,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.52
          },
          {
            "slot": 8,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 66,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.53
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 66,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 66,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55
          }
        ],
        "reward": {
          "silver": 38500,
          "merit": 387,
          "prestige": 102,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s8",
        "chapterId": "ch11_yuan_shao",
        "name": "Tinh Anh Hà Bắc III",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Tinh Anh của Đại Chiến Quan Độ (Viên Thiệu) tại Tinh Anh Hà Bắc III; địch cấp khoảng Lv.67, cần phá trận chaos_sword.",
        "recommendedPower": 191800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 68,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.66
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 67,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.56
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 67,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.59
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 409,
          "prestige": 108,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s9",
        "chapterId": "ch11_yuan_shao",
        "name": "Phó Tướng Nhan Lương / Văn Xú",
        "bossName": "Nhan Lương / Văn Xú",
        "description": "Phó Tướng của Đại Chiến Quan Độ (Viên Thiệu) tại Phó Tướng Nhan Lương / Văn Xú; địch cấp khoảng Lv.67, cần phá trận long_snake.",
        "recommendedPower": 195100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.7
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 67,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.63
          },
          {
            "slot": 5,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 67,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.64
          }
        ],
        "reward": {
          "silver": 45100,
          "merit": 431,
          "prestige": 114,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch11_s10",
        "chapterId": "ch11_yuan_shao",
        "name": "Thủ Lĩnh Viên Thiệu — Boss Thủ Lĩnh",
        "bossName": "Viên Thiệu / Nhan Lương / Văn Xú",
        "description": "Boss Thủ Lĩnh của Đại Chiến Quan Độ (Viên Thiệu) tại Thủ Lĩnh Viên Thiệu; địch cấp khoảng Lv.68, cần phá trận fish_scale.",
        "recommendedPower": 198400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.82
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 68,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.68
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 68,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.69
          }
        ],
        "reward": {
          "silver": 48500,
          "merit": 453,
          "prestige": 120,
          "gold": 100,
          "dropEquipmentIds": [
            "equip_book_red",
            "equip_talisman_red",
            "equip_weapon_red"
          ],
          "dropChance": 0.45,
          "capturableGeneralId": "yuan_shao",
          "captureChance": 0.31
        }
      }
    ]
  },
  {
    "id": "ch12_lu_bu",
    "name": "Map 12: Hạ Bì — Chiến Thần Lữ Bố",
    "era": "Hạ Bì quyết chiến",
    "description": "Vây thành Hạ Bì, phá mưu Trần Cung và thách đấu Chiến Thần Lữ Bố.",
    "stages": [
      {
        "id": "ch12_s1",
        "chapterId": "ch12_lu_bu",
        "name": "Tiền Quân Bành Thành",
        "bossName": "Lữ Bố",
        "description": "Tiền Quân của Hạ Bì — Chiến Thần Lữ Bố tại Tiền Quân Bành Thành; địch cấp khoảng Lv.69, cần phá trận chaos_sword.",
        "recommendedPower": 201800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 69,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.32
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 69,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 69,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.34
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 69,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.35
          }
        ],
        "reward": {
          "silver": 22000,
          "merit": 300,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch12_s2",
        "chapterId": "ch12_lu_bu",
        "name": "Tả Quân Hạ Bì Tây",
        "bossName": "Điêu Thuyền",
        "description": "Tả Quân của Hạ Bì — Chiến Thần Lữ Bố tại Tả Quân Hạ Bì Tây; địch cấp khoảng Lv.70, cần phá trận long_snake.",
        "recommendedPower": 205200,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 70,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.36
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 70,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.38
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.39
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.4
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 322,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch12_s3",
        "chapterId": "ch12_lu_bu",
        "name": "Hữu Quân Hạ Bì Đông",
        "bossName": "Trương Liêu",
        "description": "Hữu Quân của Hạ Bì — Chiến Thần Lữ Bố tại Hữu Quân Hạ Bì Đông; địch cấp khoảng Lv.70, cần phá trận fish_scale.",
        "recommendedPower": 208700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 70,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.41
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.42
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.43
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 70,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.44
          }
        ],
        "reward": {
          "silver": 29900,
          "merit": 344,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s4",
        "chapterId": "ch12_lu_bu",
        "name": "Trung Quân Tứ Thủy",
        "bossName": "Giả Hủ",
        "description": "Trung Quân của Hạ Bì — Chiến Thần Lữ Bố tại Trung Quân Tứ Thủy; địch cấp khoảng Lv.71, cần phá trận arrow.",
        "recommendedPower": 212200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 71,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.46
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 71,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.47
          },
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 71,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.48
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 71,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 366,
          "prestige": 96,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s5",
        "chapterId": "ch12_lu_bu",
        "name": "Hậu Quân Bạch Môn Lâu",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Hậu Quân của Hạ Bì — Chiến Thần Lữ Bố tại Hậu Quân Bạch Môn Lâu; địch cấp khoảng Lv.72, cần phá trận crane_wing.",
        "recommendedPower": 215700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 72,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.5
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 72,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.52
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53
          },
          {
            "slot": 5,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54
          }
        ],
        "reward": {
          "silver": 37800,
          "merit": 388,
          "prestige": 102,
          "gold": 60,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s6",
        "chapterId": "ch12_lu_bu",
        "name": "Tinh Anh Tịnh Châu I",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Hạ Bì — Chiến Thần Lữ Bố tại Tinh Anh Tịnh Châu I; địch cấp khoảng Lv.72, cần phá trận square.",
        "recommendedPower": 219300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 73,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.65
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.56
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57
          },
          {
            "slot": 6,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 72,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.58
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 410,
          "prestige": 108,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch12_s7",
        "chapterId": "ch12_lu_bu",
        "name": "Tinh Anh Tịnh Châu II",
        "bossName": "Công Tôn Toản",
        "description": "Tinh Anh của Hạ Bì — Chiến Thần Lữ Bố tại Tinh Anh Tịnh Châu II; địch cấp khoảng Lv.73, cần phá trận chaos_sword.",
        "recommendedPower": 223000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 74,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.69
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.6
          },
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61
          },
          {
            "slot": 5,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 73,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.62
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.63
          }
        ],
        "reward": {
          "silver": 45800,
          "merit": 432,
          "prestige": 114,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s8",
        "chapterId": "ch12_lu_bu",
        "name": "Tinh Anh Tịnh Châu III",
        "bossName": "Hạ Hầu Đôn",
        "description": "Tinh Anh của Hạ Bì — Chiến Thần Lữ Bố tại Tinh Anh Tịnh Châu III; địch cấp khoảng Lv.74, cần phá trận long_snake.",
        "recommendedPower": 226700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 75,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.74
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.65
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.66
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68
          }
        ],
        "reward": {
          "silver": 49700,
          "merit": 454,
          "prestige": 120,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s9",
        "chapterId": "ch12_lu_bu",
        "name": "Phó Tướng Trần Cung",
        "bossName": "Trần Cung",
        "description": "Phó Tướng của Hạ Bì — Chiến Thần Lữ Bố tại Phó Tướng Trần Cung; địch cấp khoảng Lv.74, cần phá trận fish_scale.",
        "recommendedPower": 230400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 75,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.78
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.7
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.71
          },
          {
            "slot": 6,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.72
          }
        ],
        "reward": {
          "silver": 53700,
          "merit": 476,
          "prestige": 126,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch12_s10",
        "chapterId": "ch12_lu_bu",
        "name": "Thủ Lĩnh Lữ Bố — Boss Thủ Lĩnh",
        "bossName": "Lữ Bố / Trần Cung",
        "description": "Boss Thủ Lĩnh của Hạ Bì — Chiến Thần Lữ Bố tại Thủ Lĩnh Lữ Bố; địch cấp khoảng Lv.75, cần phá trận arrow.",
        "recommendedPower": 234300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 75,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.91
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 75,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 75,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.75
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 75,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 75,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.77
          }
        ],
        "reward": {
          "silver": 57600,
          "merit": 498,
          "prestige": 132,
          "gold": 110,
          "dropEquipmentIds": [
            "equip_armor_red",
            "equip_cloak_red",
            "equip_shield_purple"
          ],
          "dropChance": 0.45,
          "capturableGeneralId": "lu_bu",
          "captureChance": 0.33
        }
      }
    ]
  },
  {
    "id": "ch13_xinye",
    "name": "Map 13: Hỏa Thiêu Tân Dã & Bác Vọng Pha",
    "era": "Tân Dã hỏa công",
    "description": "Hỏa thiêu Tân Dã và phục kích Bác Vọng Pha trước đại quân Hạ Hầu Đôn, Tào Nhân.",
    "stages": [
      {
        "id": "ch13_s1",
        "chapterId": "ch13_xinye",
        "name": "Tiền Quân Tân Dã",
        "bossName": "Hạ Hầu Đôn",
        "description": "Tiền Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tiền Quân Tân Dã; địch cấp khoảng Lv.76, cần phá trận long_snake.",
        "recommendedPower": 238100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 76,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 76,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.41
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 76,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.42
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 76,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43
          }
        ],
        "reward": {
          "silver": 25500,
          "merit": 345,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch13_s2",
        "chapterId": "ch13_xinye",
        "name": "Tả Quân Bác Vọng Pha",
        "bossName": "Hứa Chử",
        "description": "Tả Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tả Quân Bác Vọng Pha; địch cấp khoảng Lv.77, cần phá trận fish_scale.",
        "recommendedPower": 242100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 77,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.45
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.46
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.47
          }
        ],
        "reward": {
          "silver": 30100,
          "merit": 367,
          "prestige": 96,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch13_s3",
        "chapterId": "ch13_xinye",
        "name": "Hữu Quân Dục Thủy",
        "bossName": "Tào Tháo",
        "description": "Hữu Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Hữu Quân Dục Thủy; địch cấp khoảng Lv.77, cần phá trận arrow.",
        "recommendedPower": 246100,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.5
          },
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.51
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 77,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.52
          }
        ],
        "reward": {
          "silver": 34700,
          "merit": 389,
          "prestige": 102,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s4",
        "chapterId": "ch13_xinye",
        "name": "Trung Quân Phàn Thành",
        "bossName": "Quách Gia",
        "description": "Trung Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Trung Quân Phàn Thành; địch cấp khoảng Lv.78, cần phá trận crane_wing.",
        "recommendedPower": 250200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 78,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.53
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 78,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 78,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 78,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.56
          }
        ],
        "reward": {
          "silver": 39300,
          "merit": 411,
          "prestige": 108,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s5",
        "chapterId": "ch13_xinye",
        "name": "Hậu Quân Trường Bản",
        "bossName": "Hạ Hầu Uyên",
        "description": "Hậu Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Hậu Quân Trường Bản; địch cấp khoảng Lv.79, cần phá trận square.",
        "recommendedPower": 254300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 79,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59
          },
          {
            "slot": 8,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.6
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62
          }
        ],
        "reward": {
          "silver": 43900,
          "merit": 433,
          "prestige": 114,
          "gold": 70,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s6",
        "chapterId": "ch13_xinye",
        "name": "Tinh Anh Hổ Báo Kỵ I",
        "bossName": "Trương Liêu",
        "description": "Tinh Anh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tinh Anh Hổ Báo Kỵ I; địch cấp khoảng Lv.79, cần phá trận chaos_sword.",
        "recommendedPower": 258500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 80,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.73
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.64
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.65
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.67
          }
        ],
        "reward": {
          "silver": 48400,
          "merit": 455,
          "prestige": 120,
          "dropEquipmentIds": [
            "equip_talisman_purple"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch13_s7",
        "chapterId": "ch13_xinye",
        "name": "Tinh Anh Hổ Báo Kỵ II",
        "bossName": "Điển Vi",
        "description": "Tinh Anh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tinh Anh Hổ Báo Kỵ II; địch cấp khoảng Lv.80, cần phá trận long_snake.",
        "recommendedPower": 262800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 81,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.77
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 80,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 80,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 80,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.7
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 80,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.71
          }
        ],
        "reward": {
          "silver": 53000,
          "merit": 477,
          "prestige": 126,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s8",
        "chapterId": "ch13_xinye",
        "name": "Tinh Anh Hổ Báo Kỵ III",
        "bossName": "Tư Mã Ý",
        "description": "Tinh Anh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tinh Anh Hổ Báo Kỵ III; địch cấp khoảng Lv.81, cần phá trận fish_scale.",
        "recommendedPower": 267100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 82,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.81
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 81,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.72
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 81,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.75
          }
        ],
        "reward": {
          "silver": 57600,
          "merit": 499,
          "prestige": 132,
          "dropEquipmentIds": [
            "equip_book_purple"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s9",
        "chapterId": "ch13_xinye",
        "name": "Phó Tướng Tào Nhân",
        "bossName": "Tào Nhân",
        "description": "Phó Tướng của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Phó Tướng Tào Nhân; địch cấp khoảng Lv.81, cần phá trận arrow.",
        "recommendedPower": 271500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 82,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.86
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.77
          },
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.78
          },
          {
            "slot": 5,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.79
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 81,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.8
          }
        ],
        "reward": {
          "silver": 62200,
          "merit": 521,
          "prestige": 138,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch13_s10",
        "chapterId": "ch13_xinye",
        "name": "Thủ Lĩnh Hạ Hầu Đôn — Boss Thủ Lĩnh",
        "bossName": "Hạ Hầu Đôn / Tào Nhân",
        "description": "Boss Thủ Lĩnh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Thủ Lĩnh Hạ Hầu Đôn; địch cấp khoảng Lv.82, cần phá trận crane_wing.",
        "recommendedPower": 276000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 82,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.98
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 82,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.81
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 82,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 82,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.83
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 82,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.84
          }
        ],
        "reward": {
          "silver": 66800,
          "merit": 543,
          "prestige": 144,
          "gold": 120,
          "dropEquipmentIds": [
            "equip_horse_purple",
            "equip_book_purple",
            "equip_talisman_red"
          ],
          "dropChance": 0.45,
          "capturableGeneralId": "xu_chu",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch14_chibi",
    "name": "Map 14: Đại Chiến Xích Bích (Thủy Chiến)",
    "era": "Xích Bích thủy chiến",
    "description": "Thủy chiến Xích Bích trên Trường Giang, hỏa công phá thủy quân Tào Tháo.",
    "stages": [
      {
        "id": "ch14_s1",
        "chapterId": "ch14_chibi",
        "name": "Tiền Quân Ô Lâm",
        "bossName": "Tào Tháo",
        "description": "Tiền Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Tiền Quân Ô Lâm; địch cấp khoảng Lv.83, cần phá trận fish_scale.",
        "recommendedPower": 280600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 83,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.48
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.49
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.5
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 83,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51
          }
        ],
        "reward": {
          "silver": 29000,
          "merit": 390,
          "prestige": 102,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch14_s2",
        "chapterId": "ch14_chibi",
        "name": "Tả Quân Xích Bích Tây",
        "bossName": "Điển Vi",
        "description": "Tả Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Tả Quân Xích Bích Tây; địch cấp khoảng Lv.84, cần phá trận arrow.",
        "recommendedPower": 285300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 84,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.52
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 84,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.53
          },
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55
          }
        ],
        "reward": {
          "silver": 34200,
          "merit": 412,
          "prestige": 108,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch14_s3",
        "chapterId": "ch14_chibi",
        "name": "Hữu Quân Xích Bích Đông",
        "bossName": "Hứa Chử",
        "description": "Hữu Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Hữu Quân Xích Bích Đông; địch cấp khoảng Lv.85, cần phá trận crane_wing.",
        "recommendedPower": 290000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 85,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.57
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.6
          }
        ],
        "reward": {
          "silver": 39400,
          "merit": 434,
          "prestige": 114,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s4",
        "chapterId": "ch14_chibi",
        "name": "Trung Quân Trường Giang",
        "bossName": "Hạ Hầu Đôn",
        "description": "Trung Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Trung Quân Trường Giang; địch cấp khoảng Lv.85, cần phá trận square.",
        "recommendedPower": 294800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.64
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.65
          }
        ],
        "reward": {
          "silver": 44700,
          "merit": 456,
          "prestige": 120,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s5",
        "chapterId": "ch14_chibi",
        "name": "Hậu Quân Hoa Dung Đạo",
        "bossName": "Trương Liêu",
        "description": "Hậu Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Hậu Quân Hoa Dung Đạo; địch cấp khoảng Lv.86, cần phá trận chaos_sword.",
        "recommendedPower": 299800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 86,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.67
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68
          },
          {
            "slot": 5,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.7
          }
        ],
        "reward": {
          "silver": 49900,
          "merit": 478,
          "prestige": 126,
          "gold": 80,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s6",
        "chapterId": "ch14_chibi",
        "name": "Tinh Anh Thủy Quân I",
        "bossName": "Quách Gia",
        "description": "Tinh Anh của Đại Chiến Xích Bích (Thủy Chiến) tại Tinh Anh Thủy Quân I; địch cấp khoảng Lv.87, cần phá trận long_snake.",
        "recommendedPower": 304800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 88,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.81
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 87,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.72
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 87,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.73
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 87,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.74
          },
          {
            "slot": 5,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 87,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.75
          }
        ],
        "reward": {
          "silver": 55100,
          "merit": 500,
          "prestige": 132,
          "dropEquipmentIds": [
            "equip_cloak_purple"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch14_s7",
        "chapterId": "ch14_chibi",
        "name": "Tinh Anh Thủy Quân II",
        "bossName": "Tư Mã Ý",
        "description": "Tinh Anh của Đại Chiến Xích Bích (Thủy Chiến) tại Tinh Anh Thủy Quân II; địch cấp khoảng Lv.88, cần phá trận fish_scale.",
        "recommendedPower": 309900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 89,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.85
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 88,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.76
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.77
          },
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.78
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.79
          }
        ],
        "reward": {
          "silver": 60300,
          "merit": 522,
          "prestige": 138,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s8",
        "chapterId": "ch14_chibi",
        "name": "Tinh Anh Thủy Quân III",
        "bossName": "Chân Cơ",
        "description": "Tinh Anh của Đại Chiến Xích Bích (Thủy Chiến) tại Tinh Anh Thủy Quân III; địch cấp khoảng Lv.88, cần phá trận arrow.",
        "recommendedPower": 315100,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 89,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.9
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.8
          },
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.81
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.82
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 88,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.83
          }
        ],
        "reward": {
          "silver": 65500,
          "merit": 544,
          "prestige": 144,
          "dropEquipmentIds": [
            "equip_armor_purple"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s9",
        "chapterId": "ch14_chibi",
        "name": "Phó Tướng Thủy Quân Đô Đốc",
        "bossName": "Thủy Quân Đô Đốc",
        "description": "Phó Tướng của Đại Chiến Xích Bích (Thủy Chiến) tại Phó Tướng Thủy Quân Đô Đốc; địch cấp khoảng Lv.89, cần phá trận crane_wing.",
        "recommendedPower": 320400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.94
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.85
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.86
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 89,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87
          },
          {
            "slot": 5,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.88
          }
        ],
        "reward": {
          "silver": 70800,
          "merit": 566,
          "prestige": 150,
          "dropEquipmentIds": [
            "equip_horse_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch14_s10",
        "chapterId": "ch14_chibi",
        "name": "Thủ Lĩnh Tào Tháo Thủy Quân — Boss Thủ Lĩnh",
        "bossName": "Tào Tháo Thủy Quân",
        "description": "Boss Thủ Lĩnh của Đại Chiến Xích Bích (Thủy Chiến) tại Thủ Lĩnh Tào Tháo Thủy Quân; địch cấp khoảng Lv.90, cần phá trận square.",
        "recommendedPower": 325900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.06
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.9
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 90,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.92
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 90,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.93
          }
        ],
        "reward": {
          "silver": 76000,
          "merit": 588,
          "prestige": 156,
          "gold": 130,
          "dropEquipmentIds": [
            "equip_weapon_purple",
            "equip_armor_purple",
            "equip_cloak_purple"
          ],
          "dropChance": 0.45,
          "capturableGeneralId": "dian_wei",
          "captureChance": 0.37
        }
      }
    ]
  },
  {
    "id": "ch15_hefei",
    "name": "Map 15: Uy Chấn Tiêu Dao — Hợp Phì",
    "era": "Hợp Phì tiêu dao",
    "description": "Uy chấn Tiêu Dao Tân, đối đầu Trương Liêu và Thái Sử Từ tại Hợp Phì.",
    "stages": [
      {
        "id": "ch15_s1",
        "chapterId": "ch15_hefei",
        "name": "Tiên Phong Hợp Phì",
        "bossName": "Trương Liêu",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 1/10. Địch Lv.91, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 331400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 91,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 91,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 91,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 91,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 91,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.0
          }
        ],
        "reward": {
          "silver": 93900,
          "merit": 2402,
          "prestige": 969,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s2",
        "chapterId": "ch15_hefei",
        "name": "Đường Cùng Tiêu Dao",
        "bossName": "Hứa Chử",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 2/10. Địch Lv.92, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 337000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 92,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.022
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 92,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.022
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 92,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.022
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 92,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.022
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 92,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.022
          }
        ],
        "reward": {
          "silver": 94800,
          "merit": 2424,
          "prestige": 978,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s3",
        "chapterId": "ch15_hefei",
        "name": "Kỵ Binh Thiết Giáp",
        "bossName": "Chân Cơ",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 3/10. Địch Lv.93, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 342800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 93,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.044
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 93,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.044
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 93,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.044
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 93,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.044
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 93,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.044
          }
        ],
        "reward": {
          "silver": 95700,
          "merit": 2446,
          "prestige": 987,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s4",
        "chapterId": "ch15_hefei",
        "name": "Phục Binh Rừng Sâu",
        "bossName": "Hoa Đà",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 4/10. Địch Lv.94, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 348700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 94,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.066
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 94,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.066
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 94,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.066
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 94,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.066
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 94,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.066
          }
        ],
        "reward": {
          "silver": 96600,
          "merit": 2468,
          "prestige": 996,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s5",
        "chapterId": "ch15_hefei",
        "name": "Trận Tiền Đấu Tướng",
        "bossName": "Trương Liêu",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 5/10. Địch Lv.95, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 354700,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 95,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.088
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 95,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.088
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 95,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.088
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 95,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.088
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 95,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.088
          }
        ],
        "reward": {
          "silver": 97500,
          "merit": 2490,
          "prestige": 1005,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s6",
        "chapterId": "ch15_hefei",
        "name": "Lửa Đốt Doanh Trại",
        "bossName": "Hứa Chử",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 6/10. Địch Lv.96, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 360900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 96,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.11
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 96,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.11
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 96,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.11
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 96,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.11
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 96,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.11
          }
        ],
        "reward": {
          "silver": 98400,
          "merit": 2512,
          "prestige": 1014,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s7",
        "chapterId": "ch15_hefei",
        "name": "Vây Hãm Thành Trì",
        "bossName": "Chân Cơ",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 7/10. Địch Lv.97, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 367100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 97,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.132
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 97,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.132
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 97,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.132
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 97,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.132
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 97,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.132
          }
        ],
        "reward": {
          "silver": 99300,
          "merit": 2534,
          "prestige": 1023,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s8",
        "chapterId": "ch15_hefei",
        "name": "Quyết Chiến Cầu Gỗ",
        "bossName": "Hoa Đà",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 8/10. Địch Lv.98, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 373600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 98,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.154
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 98,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.154
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 98,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.154
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 98,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.154
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 98,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.154
          }
        ],
        "reward": {
          "silver": 100200,
          "merit": 2556,
          "prestige": 1032,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s9",
        "chapterId": "ch15_hefei",
        "name": "Đêm Đột Kích",
        "bossName": "Trương Liêu",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 9/10. Địch Lv.99, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 380100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 99,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.176
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 99,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.176
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 99,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.176
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 99,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.176
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 99,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.176
          }
        ],
        "reward": {
          "silver": 101100,
          "merit": 2578,
          "prestige": 1041,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s10",
        "chapterId": "ch15_hefei",
        "name": "Uy Chấn Tiêu Dao — Quyết Chiến",
        "bossName": "Trương Liêu / Thái Sử Từ",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 10/10. Địch Lv.100, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 386800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 100,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.348
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 100,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.348
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 100,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.348
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 100,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.348
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 100,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.348
          }
        ],
        "reward": {
          "silver": 117000,
          "merit": 3200,
          "prestige": 1350,
          "gold": 30,
          "dropEquipmentIds": [
            "equip_book_red",
            "equip_horse_purple"
          ],
          "dropChance": 0.35,
          "capturableGeneralId": "taishi_ci",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch16_hanzhong",
    "name": "Map 16: Định Quân Sơn — Hán Trung",
    "era": "Hán Trung định quân",
    "description": "Tranh đoạt Hán Trung, phá thế Định Quân Sơn của Hạ Hầu Uyên và Hoàng Trung.",
    "stages": [
      {
        "id": "ch16_s1",
        "chapterId": "ch16_hanzhong",
        "name": "Đường Lên Định Quân",
        "bossName": "Hoàng Trung",
        "description": "Định Quân Sơn — Hán Trung — Ải 1/10. Địch Lv.101, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 393700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 101,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 101,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 101,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 101,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 101,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.22
          }
        ],
        "reward": {
          "silver": 102900,
          "merit": 2622,
          "prestige": 1059,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s2",
        "chapterId": "ch16_hanzhong",
        "name": "Phục Kích Hẻm Núi",
        "bossName": "Mã Siêu",
        "description": "Định Quân Sơn — Hán Trung — Ải 2/10. Địch Lv.102, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 400700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 102,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.242
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 102,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.242
          },
          {
            "slot": 3,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 102,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.242
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 102,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.242
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 102,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.242
          }
        ],
        "reward": {
          "silver": 103800,
          "merit": 2644,
          "prestige": 1068,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s3",
        "chapterId": "ch16_hanzhong",
        "name": "Trận Chiến Sườn Đồi",
        "bossName": "Tào Tháo",
        "description": "Định Quân Sơn — Hán Trung — Ải 3/10. Địch Lv.103, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 407900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 103,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.264
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 103,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.264
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 103,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.264
          },
          {
            "slot": 6,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 103,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.264
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 103,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.264
          }
        ],
        "reward": {
          "silver": 104700,
          "merit": 2666,
          "prestige": 1077,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s4",
        "chapterId": "ch16_hanzhong",
        "name": "Doanh Trại Hạ Hầu",
        "bossName": "Lữ Mông",
        "description": "Định Quân Sơn — Hán Trung — Ải 4/10. Địch Lv.105, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 415300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 105,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.308
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 105,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.308
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 105,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.308
          },
          {
            "slot": 6,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 105,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.308
          },
          {
            "slot": 7,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 105,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.308
          }
        ],
        "reward": {
          "silver": 106500,
          "merit": 2710,
          "prestige": 1095,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s5",
        "chapterId": "ch16_hanzhong",
        "name": "Tên Bắn Định Quân",
        "bossName": "Hoàng Trung",
        "description": "Định Quân Sơn — Hán Trung — Ải 5/10. Địch Lv.106, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 422900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 106,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 106,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 106,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 106,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 106,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.33
          }
        ],
        "reward": {
          "silver": 107400,
          "merit": 2732,
          "prestige": 1104,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s6",
        "chapterId": "ch16_hanzhong",
        "name": "Đêm Tập Kích",
        "bossName": "Mã Siêu",
        "description": "Định Quân Sơn — Hán Trung — Ải 6/10. Địch Lv.107, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 430600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 107,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.352
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 107,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.352
          },
          {
            "slot": 3,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 107,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.352
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 107,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.352
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 107,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.352
          }
        ],
        "reward": {
          "silver": 108300,
          "merit": 2754,
          "prestige": 1113,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s7",
        "chapterId": "ch16_hanzhong",
        "name": "Vây Cánh Quân Tào",
        "bossName": "Tào Tháo",
        "description": "Định Quân Sơn — Hán Trung — Ải 7/10. Địch Lv.108, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 438500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 108,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.374
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 108,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.374
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 108,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.374
          },
          {
            "slot": 6,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 108,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.374
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 108,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.374
          }
        ],
        "reward": {
          "silver": 109200,
          "merit": 2776,
          "prestige": 1122,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s8",
        "chapterId": "ch16_hanzhong",
        "name": "Chém Tướng Đoạt Cờ",
        "bossName": "Lữ Mông",
        "description": "Định Quân Sơn — Hán Trung — Ải 8/10. Địch Lv.110, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 446600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 110,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.418
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 110,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.418
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 110,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.418
          },
          {
            "slot": 6,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 110,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.418
          },
          {
            "slot": 7,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 110,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.418
          }
        ],
        "reward": {
          "silver": 111000,
          "merit": 2820,
          "prestige": 1140,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s9",
        "chapterId": "ch16_hanzhong",
        "name": "Trận Địa Hán Trung",
        "bossName": "Hoàng Trung",
        "description": "Định Quân Sơn — Hán Trung — Ải 9/10. Địch Lv.111, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 454900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 111,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 111,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 111,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 111,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.44
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 111,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.44
          }
        ],
        "reward": {
          "silver": 111900,
          "merit": 2842,
          "prestige": 1149,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s10",
        "chapterId": "ch16_hanzhong",
        "name": "Định Quân Sơn — Quyết Chiến",
        "bossName": "Hạ Hầu Uyên / Hoàng Trung",
        "description": "Định Quân Sơn — Hán Trung — Ải 10/10. Địch Lv.112, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 463500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 112,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.612
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 112,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.612
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 112,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.612
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 112,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.612
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 112,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.612
          }
        ],
        "reward": {
          "silver": 127800,
          "merit": 3464,
          "prestige": 1458,
          "gold": 30,
          "dropEquipmentIds": [
            "equip_shield_purple",
            "equip_shield_red"
          ],
          "dropChance": 0.35,
          "capturableGeneralId": "lu_meng",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch17_nanman",
    "name": "Map 17: Thất Cầm Mạnh Hoạch (Nam Man)",
    "era": "Nam Man thất cầm",
    "description": "Nam chinh Thất Cầm Mạnh Hoạch, vượt rừng sâu và đối đầu Chúc Dung.",
    "stages": [
      {
        "id": "ch17_s1",
        "chapterId": "ch17_nanman",
        "name": "Rừng Sâu Nam Man",
        "bossName": "Trương Phi",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 1/10. Địch Lv.113, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 472200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 113,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.484
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 113,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.484
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 113,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.484
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 113,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.484
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 113,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.484
          }
        ],
        "reward": {
          "silver": 113700,
          "merit": 2886,
          "prestige": 1167,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s2",
        "chapterId": "ch17_nanman",
        "name": "Voi Chiến Xung Phong",
        "bossName": "Gia Cát Lượng",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 2/10. Địch Lv.114, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 481200,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 114,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.506
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 114,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.506
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 114,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.506
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 114,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.506
          },
          {
            "slot": 7,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 114,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.506
          }
        ],
        "reward": {
          "silver": 114600,
          "merit": 2908,
          "prestige": 1176,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s3",
        "chapterId": "ch17_nanman",
        "name": "Độc Vụ Rừng Thiêng",
        "bossName": "Lữ Bố",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 3/10. Địch Lv.115, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 490400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 115,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.528
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 115,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.528
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 115,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.528
          },
          {
            "slot": 6,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 115,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.528
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 115,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.528
          }
        ],
        "reward": {
          "silver": 115500,
          "merit": 2930,
          "prestige": 1185,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s4",
        "chapterId": "ch17_nanman",
        "name": "Trận Chiến Sông Lô",
        "bossName": "Hoàng Nguyệt Anh",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 4/10. Địch Lv.117, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 499900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 117,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.572
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 117,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.572
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 117,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.572
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 117,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.572
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 117,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.572
          }
        ],
        "reward": {
          "silver": 117300,
          "merit": 2974,
          "prestige": 1203,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s5",
        "chapterId": "ch17_nanman",
        "name": "Phục Binh Man Tộc",
        "bossName": "Trương Phi",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 5/10. Địch Lv.118, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 509600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 118,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.594
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 118,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.594
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 118,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.594
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 118,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.594
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 118,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.594
          }
        ],
        "reward": {
          "silver": 118200,
          "merit": 2996,
          "prestige": 1212,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s6",
        "chapterId": "ch17_nanman",
        "name": "Lửa Thiêu Rừng Rậm",
        "bossName": "Gia Cát Lượng",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 6/10. Địch Lv.119, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 519600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 119,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.616
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 119,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.616
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 119,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.616
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 119,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.616
          },
          {
            "slot": 7,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 119,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.616
          }
        ],
        "reward": {
          "silver": 119100,
          "merit": 3018,
          "prestige": 1221,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s7",
        "chapterId": "ch17_nanman",
        "name": "Bẫy Đá Núi Cao",
        "bossName": "Lữ Bố",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 7/10. Địch Lv.120, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 529800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 120,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.638
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 120,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.638
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 120,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.638
          },
          {
            "slot": 6,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 120,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.638
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 120,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.638
          }
        ],
        "reward": {
          "silver": 120000,
          "merit": 3040,
          "prestige": 1230,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s8",
        "chapterId": "ch17_nanman",
        "name": "Đêm Trăng Man Hoang",
        "bossName": "Hoàng Nguyệt Anh",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 8/10. Địch Lv.122, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 540400,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 122,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.682
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 122,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.682
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 122,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.682
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 122,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.682
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 122,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.682
          }
        ],
        "reward": {
          "silver": 121800,
          "merit": 3084,
          "prestige": 1248,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s9",
        "chapterId": "ch17_nanman",
        "name": "Sáu Lần Bắt Thả",
        "bossName": "Trương Phi",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 9/10. Địch Lv.123, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 551200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 123,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.704
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 123,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.704
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 123,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.704
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 123,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.704
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 123,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.704
          }
        ],
        "reward": {
          "silver": 122700,
          "merit": 3106,
          "prestige": 1257,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s10",
        "chapterId": "ch17_nanman",
        "name": "Thất Cầm Mạnh Hoạch — Quyết Chiến",
        "bossName": "Mạnh Hoạch / Chúc Dung",
        "description": "Thất Cầm Mạnh Hoạch (Nam Man) — Ải 10/10. Địch Lv.124, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 562300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 124,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.876
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 124,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.876
          },
          {
            "slot": 3,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 124,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.876
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 124,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.876
          },
          {
            "slot": 7,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 124,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.876
          }
        ],
        "reward": {
          "silver": 138600,
          "merit": 3728,
          "prestige": 1566,
          "gold": 30,
          "dropEquipmentIds": [
            "equip_shield_purple",
            "equip_shield_orange"
          ],
          "dropChance": 0.35,
          "capturableGeneralId": "sun_ce",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch18_yiling",
    "name": "Map 18: Hỏa Thiêu Liên Doanh — Di Lăng",
    "era": "Di Lăng hỏa công",
    "description": "Hỏa thiêu liên doanh Di Lăng, phá mưu hỏa công của Lục Tốn và Chu Du.",
    "stages": [
      {
        "id": "ch18_s1",
        "chapterId": "ch18_yiling",
        "name": "Liên Doanh Dài Trăm Dặm",
        "bossName": "Cam Ninh",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 1/10. Địch Lv.125, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 573800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 125,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.748
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 125,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.748
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 125,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.748
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 125,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.748
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 125,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.748
          }
        ],
        "reward": {
          "silver": 124500,
          "merit": 3150,
          "prestige": 1275,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s2",
        "chapterId": "ch18_yiling",
        "name": "Đốt Trại Tiên Phong",
        "bossName": "Tôn Quyền",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 2/10. Địch Lv.126, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 585500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 126,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.77
          },
          {
            "slot": 1,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 126,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.77
          },
          {
            "slot": 3,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 126,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.77
          },
          {
            "slot": 6,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 126,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.77
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 126,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.77
          }
        ],
        "reward": {
          "silver": 125400,
          "merit": 3172,
          "prestige": 1284,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s3",
        "chapterId": "ch18_yiling",
        "name": "Lửa Lan Rừng Núi",
        "bossName": "Lưu Bị",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 3/10. Địch Lv.127, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 597700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 127,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.792
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 127,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.792
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 127,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.792
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 127,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.792
          },
          {
            "slot": 7,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 127,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.792
          }
        ],
        "reward": {
          "silver": 126300,
          "merit": 3194,
          "prestige": 1293,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s4",
        "chapterId": "ch18_yiling",
        "name": "Đường Lui Bị Chặn",
        "bossName": "Lục Tốn",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 4/10. Địch Lv.129, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 610100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 129,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.836
          },
          {
            "slot": 1,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 129,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.836
          },
          {
            "slot": 3,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 129,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.836
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 129,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.836
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 129,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.836
          }
        ],
        "reward": {
          "silver": 128100,
          "merit": 3238,
          "prestige": 1311,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s5",
        "chapterId": "ch18_yiling",
        "name": "Trận Chiến Sông Di",
        "bossName": "Cam Ninh",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 5/10. Địch Lv.130, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 622900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 130,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.858
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 130,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.858
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 130,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.858
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 130,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.858
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 130,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.858
          }
        ],
        "reward": {
          "silver": 129000,
          "merit": 3260,
          "prestige": 1320,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s6",
        "chapterId": "ch18_yiling",
        "name": "Đêm Lửa Di Lăng",
        "bossName": "Tôn Quyền",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 6/10. Địch Lv.131, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 636100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 131,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.88
          },
          {
            "slot": 1,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 131,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.88
          },
          {
            "slot": 3,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 131,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.88
          },
          {
            "slot": 6,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 131,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.88
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 131,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.88
          }
        ],
        "reward": {
          "silver": 129900,
          "merit": 3282,
          "prestige": 1329,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s7",
        "chapterId": "ch18_yiling",
        "name": "Kỵ Binh Truy Kích",
        "bossName": "Lưu Bị",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 7/10. Địch Lv.132, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 649700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 132,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.902
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 132,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.902
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 132,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.902
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 132,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.902
          },
          {
            "slot": 7,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 132,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.902
          }
        ],
        "reward": {
          "silver": 130800,
          "merit": 3304,
          "prestige": 1338,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s8",
        "chapterId": "ch18_yiling",
        "name": "Trận Đồ Hỏa Công",
        "bossName": "Lục Tốn",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 8/10. Địch Lv.134, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 663700,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 134,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.946
          },
          {
            "slot": 1,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 134,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.946
          },
          {
            "slot": 3,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 134,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.946
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 134,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.946
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 134,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.946
          }
        ],
        "reward": {
          "silver": 132600,
          "merit": 3348,
          "prestige": 1356,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s9",
        "chapterId": "ch18_yiling",
        "name": "Vây Hãm Doanh Lớn",
        "bossName": "Cam Ninh",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 9/10. Địch Lv.135, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 678100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 135,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.968
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 135,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.968
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 135,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.968
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 135,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.968
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 135,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.968
          }
        ],
        "reward": {
          "silver": 133500,
          "merit": 3370,
          "prestige": 1365,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch18_s10",
        "chapterId": "ch18_yiling",
        "name": "Hỏa Thiêu Liên Doanh — Quyết Chiến",
        "bossName": "Lục Tốn / Chu Du",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 10/10. Địch Lv.136, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 692900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 136,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.14
          },
          {
            "slot": 1,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 136,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.14
          },
          {
            "slot": 3,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 136,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.14
          },
          {
            "slot": 6,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 136,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.14
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 136,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.14
          }
        ],
        "reward": {
          "silver": 149400,
          "merit": 3992,
          "prestige": 1674,
          "gold": 30,
          "dropEquipmentIds": [
            "equip_cloak_orange",
            "equip_armor_purple"
          ],
          "dropChance": 0.35,
          "capturableGeneralId": "lu_xun",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch19_qishan",
    "name": "Map 19: Lục Xuất Kỳ Sơn (Bắc Phạt)",
    "era": "Kỳ Sơn bắc phạt",
    "description": "Lục xuất Kỳ Sơn Bắc phạt, đấu trí Tư Mã Ý cùng Gia Cát Lượng.",
    "stages": [
      {
        "id": "ch19_s1",
        "chapterId": "ch19_qishan",
        "name": "Ra Quân Kỳ Sơn",
        "bossName": "Mã Siêu",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 1/10. Địch Lv.137, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 708200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 137,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.012
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 137,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.012
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 137,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.012
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 137,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.012
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 137,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.012
          }
        ],
        "reward": {
          "silver": 135300,
          "merit": 3414,
          "prestige": 1383,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s2",
        "chapterId": "ch19_qishan",
        "name": "Đường Núi Hiểm Trở",
        "bossName": "Quách Gia",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 2/10. Địch Lv.138, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 724000,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 138,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.034
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 138,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.034
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 138,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.034
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 138,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.034
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 138,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.034
          }
        ],
        "reward": {
          "silver": 136200,
          "merit": 3436,
          "prestige": 1392,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s3",
        "chapterId": "ch19_qishan",
        "name": "Trận Chiến Vị Thủy",
        "bossName": "Tào Tháo",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 3/10. Địch Lv.139, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 740300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 139,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.056
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 139,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.056
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 139,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.056
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 139,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.056
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 139,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.056
          }
        ],
        "reward": {
          "silver": 137100,
          "merit": 3458,
          "prestige": 1401,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s4",
        "chapterId": "ch19_qishan",
        "name": "Doanh Trại Tư Mã",
        "bossName": "Gia Cát Lượng",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 4/10. Địch Lv.141, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 757000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 141,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.1
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 141,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.1
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 141,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.1
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 141,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.1
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 141,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.1
          }
        ],
        "reward": {
          "silver": 138900,
          "merit": 3502,
          "prestige": 1419,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s5",
        "chapterId": "ch19_qishan",
        "name": "Mưu Kế Thượng Phương",
        "bossName": "Mã Siêu",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 5/10. Địch Lv.142, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 774300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 142,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.122
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 142,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.122
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 142,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.122
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 142,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.122
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 142,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.122
          }
        ],
        "reward": {
          "silver": 139800,
          "merit": 3524,
          "prestige": 1428,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s6",
        "chapterId": "ch19_qishan",
        "name": "Đêm Tập Kích Kỳ Sơn",
        "bossName": "Quách Gia",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 6/10. Địch Lv.143, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 792100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 143,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.144
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 143,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.144
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 143,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.144
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 143,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.144
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 143,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.144
          }
        ],
        "reward": {
          "silver": 140700,
          "merit": 3546,
          "prestige": 1437,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s7",
        "chapterId": "ch19_qishan",
        "name": "Vây Hãm Trường An",
        "bossName": "Tào Tháo",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 7/10. Địch Lv.144, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 810500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 144,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.166
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 144,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.166
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 144,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.166
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 144,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.166
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 144,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.166
          }
        ],
        "reward": {
          "silver": 141600,
          "merit": 3568,
          "prestige": 1446,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s8",
        "chapterId": "ch19_qishan",
        "name": "Trận Đồ Bát Quái",
        "bossName": "Gia Cát Lượng",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 8/10. Địch Lv.146, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 829400,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 146,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.21
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 146,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.21
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 146,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.21
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 146,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.21
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 146,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.21
          }
        ],
        "reward": {
          "silver": 143400,
          "merit": 3612,
          "prestige": 1464,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s9",
        "chapterId": "ch19_qishan",
        "name": "Quyết Đấu Ngũ Trượng",
        "bossName": "Mã Siêu",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 9/10. Địch Lv.147, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 849000,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 147,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.232
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 147,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.232
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 147,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.232
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 147,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.232
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 147,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.232
          }
        ],
        "reward": {
          "silver": 144300,
          "merit": 3634,
          "prestige": 1473,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch19_s10",
        "chapterId": "ch19_qishan",
        "name": "Lục Xuất Kỳ Sơn — Quyết Chiến",
        "bossName": "Tư Mã Ý / Gia Cát Lượng",
        "description": "Lục Xuất Kỳ Sơn (Bắc Phạt) — Ải 10/10. Địch Lv.148, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 869200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 148,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.404
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 148,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.404
          }
        ],
        "reward": {
          "silver": 160200,
          "merit": 4256,
          "prestige": 1782,
          "gold": 30,
          "dropEquipmentIds": [
            "equip_book_orange",
            "equip_talisman_orange"
          ],
          "dropChance": 0.35,
          "capturableGeneralId": "sima_yi",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch20_finale",
    "name": "Map 20: Chung Cục Tam Quốc — Thiên Hạ Quy Nhất",
    "era": "Chung cục thống nhất",
    "description": "Chung cục Tam Quốc, quyết chiến Khương Duy, Đặng Ngải và Chung Hội để thiên hạ quy nhất.",
    "stages": [
      {
        "id": "ch20_s1",
        "chapterId": "ch20_finale",
        "name": "Tam Quốc Hội Quân",
        "bossName": "Tôn Quyền",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 1/10. Địch Lv.149, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 890000,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 149,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.276
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 149,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.276
          },
          {
            "slot": 3,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 149,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.276
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 149,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.276
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 149,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.276
          }
        ],
        "reward": {
          "silver": 146100,
          "merit": 3678,
          "prestige": 1491,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s2",
        "chapterId": "ch20_finale",
        "name": "Trận Chiến Cuối Cùng",
        "bossName": "Trương Phi",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 2/10. Địch Lv.150, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 911600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 150,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.298
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 150,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.298
          },
          {
            "slot": 3,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 150,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.298
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 150,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.298
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 150,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.298
          }
        ],
        "reward": {
          "silver": 147000,
          "merit": 3700,
          "prestige": 1500,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s3",
        "chapterId": "ch20_finale",
        "name": "Cờ Hiệu Thiên Hạ",
        "bossName": "Lục Tốn",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 3/10. Địch Lv.151, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 933800,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 151,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.32
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 151,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.32
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 151,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.32
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 151,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.32
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 151,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.32
          }
        ],
        "reward": {
          "silver": 147900,
          "merit": 3722,
          "prestige": 1509,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s4",
        "chapterId": "ch20_finale",
        "name": "Quyết Đấu Lạc Dương",
        "bossName": "Gia Cát Lượng",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 4/10. Địch Lv.153, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 956700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 153,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.364
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 153,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.364
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 153,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.364
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 153,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.364
          },
          {
            "slot": 7,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 153,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.364
          }
        ],
        "reward": {
          "silver": 149700,
          "merit": 3766,
          "prestige": 1527,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s5",
        "chapterId": "ch20_finale",
        "name": "Đường Về Thục Hán",
        "bossName": "Tôn Quyền",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 5/10. Địch Lv.154, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 980400,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 154,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.386
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 154,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.386
          },
          {
            "slot": 3,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 154,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.386
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 154,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.386
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 154,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.386
          }
        ],
        "reward": {
          "silver": 150600,
          "merit": 3788,
          "prestige": 1536,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s6",
        "chapterId": "ch20_finale",
        "name": "Trận Địa Chung Cục",
        "bossName": "Trương Phi",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 6/10. Địch Lv.155, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 1004900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 155,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.408
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 155,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.408
          },
          {
            "slot": 3,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 155,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.408
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 155,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.408
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 155,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.408
          }
        ],
        "reward": {
          "silver": 151500,
          "merit": 3810,
          "prestige": 1545,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s7",
        "chapterId": "ch20_finale",
        "name": "Vây Hãm Thành Đô",
        "bossName": "Lục Tốn",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 7/10. Địch Lv.156, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 1030200,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 156,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.43
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 156,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.43
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 156,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.43
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 156,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.43
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 156,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.43
          }
        ],
        "reward": {
          "silver": 152400,
          "merit": 3832,
          "prestige": 1554,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s8",
        "chapterId": "ch20_finale",
        "name": "Đêm Trước Thống Nhất",
        "bossName": "Gia Cát Lượng",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 8/10. Địch Lv.158, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 1056300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 158,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.474
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 158,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.474
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 158,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.474
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 158,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.474
          },
          {
            "slot": 7,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 158,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.474
          }
        ],
        "reward": {
          "silver": 154200,
          "merit": 3876,
          "prestige": 1572,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s9",
        "chapterId": "ch20_finale",
        "name": "Long Tranh Hổ Đấu",
        "bossName": "Tôn Quyền",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 9/10. Địch Lv.159, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 1083300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 159,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.496
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 159,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.496
          },
          {
            "slot": 3,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 159,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.496
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 159,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.496
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 159,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.496
          }
        ],
        "reward": {
          "silver": 155100,
          "merit": 3898,
          "prestige": 1581,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_orange"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch20_s10",
        "chapterId": "ch20_finale",
        "name": "Thiên Hạ Quy Nhất — Chung Cục",
        "bossName": "Khương Duy / Đặng Ngải / Chung Hội",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 10/10. Địch Lv.160, đội hình 5 tướng có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 1111200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 160,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.668
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 160,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.668
          },
          {
            "slot": 3,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 160,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.668
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 160,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.668
          },
          {
            "slot": 7,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 160,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.668
          }
        ],
        "reward": {
          "silver": 171000,
          "merit": 4520,
          "prestige": 1890,
          "gold": 30,
          "dropEquipmentIds": [
            "equip_cloak_orange",
            "equip_shield_orange"
          ],
          "dropChance": 0.35,
          "capturableGeneralId": "jiang_wei",
          "captureChance": 0.15
        }
      }
    ]
  }
];

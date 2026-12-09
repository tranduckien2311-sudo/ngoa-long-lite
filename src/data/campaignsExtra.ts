import { CampaignDef } from '../types/game';

// Auto-assembled from Muse-3 (Map 8-14) & Muse-4 (Map 15-20) — 130 classic Ngọa Long stages
export const EXTRA_MUSE_CAMPAIGNS: CampaignDef[] = [
  {
    "id": "ch11_ext_zhang",
    "name": "Chương 11: Thế Lực Lưu Chương (Ích Châu)",
    "era": "Ích Châu tranh đoạt",
    "description": "Tiến vào Ích Châu hiểm trở, phá các cửa ải của Lưu Chương và đối đầu Trương Nhiệm tại thành đô.",
    "stages": [
      {
        "id": "ch11_s1",
        "chapterId": "ch11_ext_zhang",
        "name": "Cửa Kiếm Các — Tiền Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Tiền Quân của Thế Lực Lưu Chương (Ích Châu) tại Cửa Kiếm Các; địch cấp khoảng Lv.41, cần phá trận fish_scale.",
        "recommendedPower": 14000,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 41,
            "troopType": "infantry",
            "statScale": 1.0
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 41,
            "troopType": "strategist",
            "statScale": 1.01
          },
          {
            "slot": 8,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 41,
            "troopType": "archer",
            "statScale": 1.02
          },
          {
            "slot": 4,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 41,
            "troopType": "spear",
            "statScale": 1.03
          }
        ],
        "reward": {
          "silver": 8000,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "qinggang_sword"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch11_s2",
        "chapterId": "ch11_ext_zhang",
        "name": "Tả Doanh Ba Quận — Tả Quân",
        "bossName": "Giả Hủ",
        "description": "Tả Quân của Thế Lực Lưu Chương (Ích Châu) tại Tả Doanh Ba Quận; địch cấp khoảng Lv.42, cần phá trận arrow.",
        "recommendedPower": 15200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 42,
            "troopType": "strategist",
            "statScale": 1.04
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 42,
            "troopType": "archer",
            "statScale": 1.05
          },
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 42,
            "troopType": "spear",
            "statScale": 1.06
          },
          {
            "slot": 5,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 42,
            "troopType": "infantry",
            "statScale": 1.07
          }
        ],
        "reward": {
          "silver": 9400,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "bright_silver_armor"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch11_s3",
        "chapterId": "ch11_ext_zhang",
        "name": "Hữu Doanh Tử Đồng — Hữu Quân",
        "bossName": "Hoàng Trung",
        "description": "Hữu Quân của Thế Lực Lưu Chương (Ích Châu) tại Hữu Doanh Tử Đồng; địch cấp khoảng Lv.42, cần phá trận crane_wing.",
        "recommendedPower": 15800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 42,
            "troopType": "archer",
            "statScale": 1.09
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 42,
            "troopType": "spear",
            "statScale": 1.1
          },
          {
            "slot": 7,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 42,
            "troopType": "infantry",
            "statScale": 1.11
          },
          {
            "slot": 3,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 42,
            "troopType": "spear",
            "statScale": 1.12
          }
        ],
        "reward": {
          "silver": 10900,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s4",
        "chapterId": "ch11_ext_zhang",
        "name": "Trung Quân Miên Trúc",
        "bossName": "Trương Phi",
        "description": "Trung Quân của Thế Lực Lưu Chương (Ích Châu) tại Trung Quân Miên Trúc; địch cấp khoảng Lv.43, cần phá trận square.",
        "recommendedPower": 17100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 43,
            "troopType": "spear",
            "statScale": 1.14
          },
          {
            "slot": 2,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 43,
            "troopType": "infantry",
            "statScale": 1.15
          },
          {
            "slot": 8,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 43,
            "troopType": "spear",
            "statScale": 1.16
          },
          {
            "slot": 4,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 43,
            "troopType": "strategist",
            "statScale": 1.17
          }
        ],
        "reward": {
          "silver": 12300,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "qinggang_sword"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s5",
        "chapterId": "ch11_ext_zhang",
        "name": "Hậu Quân Lạc Thành",
        "bossName": "Lưu Bị",
        "description": "Hậu Quân của Thế Lực Lưu Chương (Ích Châu) tại Hậu Quân Lạc Thành; địch cấp khoảng Lv.44, cần phá trận chaos_sword.",
        "recommendedPower": 18500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 44,
            "troopType": "infantry",
            "statScale": 1.18
          },
          {
            "slot": 3,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 44,
            "troopType": "spear",
            "statScale": 1.19
          },
          {
            "slot": 0,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 44,
            "troopType": "strategist",
            "statScale": 1.2
          },
          {
            "slot": 5,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 44,
            "troopType": "healer",
            "statScale": 1.21
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 44,
            "troopType": "infantry",
            "statScale": 1.22
          }
        ],
        "reward": {
          "silver": 13800,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "bright_silver_armor"
          ],
          "dropChance": 0.2,
          "gold": 20
        }
      },
      {
        "id": "ch11_s6",
        "chapterId": "ch11_ext_zhang",
        "name": "Tinh Anh Phù Thành",
        "bossName": "Khương Duy",
        "description": "Tinh Anh của Thế Lực Lưu Chương (Ích Châu) tại Tinh Anh Phù Thành; địch cấp khoảng Lv.44, cần phá trận long_snake.",
        "recommendedPower": 19200,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 45,
            "troopType": "spear",
            "statScale": 1.33,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 44,
            "troopType": "strategist",
            "statScale": 1.24
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 44,
            "troopType": "healer",
            "statScale": 1.25
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 44,
            "troopType": "infantry",
            "statScale": 1.26
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 44,
            "troopType": "strategist",
            "statScale": 1.27
          }
        ],
        "reward": {
          "silver": 15200,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch11_s7",
        "chapterId": "ch11_ext_zhang",
        "name": "Tinh Anh Giang Châu",
        "bossName": "Hoàng Nguyệt Anh",
        "description": "Tinh Anh của Thế Lực Lưu Chương (Ích Châu) tại Tinh Anh Giang Châu; địch cấp khoảng Lv.45, cần phá trận fish_scale.",
        "recommendedPower": 20700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yue_ying",
            "name": "Hoàng Nguyệt Anh",
            "level": 46,
            "troopType": "strategist",
            "statScale": 1.37,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 45,
            "troopType": "healer",
            "statScale": 1.28
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 45,
            "troopType": "infantry",
            "statScale": 1.29
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 45,
            "troopType": "strategist",
            "statScale": 1.3
          },
          {
            "slot": 6,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 45,
            "troopType": "archer",
            "statScale": 1.31
          }
        ],
        "reward": {
          "silver": 16600,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "qinggang_sword"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s8",
        "chapterId": "ch11_ext_zhang",
        "name": "Tinh Anh Thành Đô Ngoại",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Thế Lực Lưu Chương (Ích Châu) tại Tinh Anh Thành Đô Ngoại; địch cấp khoảng Lv.46, cần phá trận arrow.",
        "recommendedPower": 22300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 47,
            "troopType": "healer",
            "statScale": 1.42,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 46,
            "troopType": "infantry",
            "statScale": 1.32
          },
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 46,
            "troopType": "strategist",
            "statScale": 1.33
          },
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 46,
            "troopType": "archer",
            "statScale": 1.34
          },
          {
            "slot": 7,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 46,
            "troopType": "spear",
            "statScale": 1.35
          }
        ],
        "reward": {
          "silver": 18100,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "bright_silver_armor"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s9",
        "chapterId": "ch11_ext_zhang",
        "name": "Phó Tướng Trương Nhiệm",
        "bossName": "Trương Nhiệm",
        "description": "Phó Tướng của Thế Lực Lưu Chương (Ích Châu) tại Phó Tướng Trương Nhiệm; địch cấp khoảng Lv.46, cần phá trận crane_wing.",
        "recommendedPower": 23000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 47,
            "troopType": "infantry",
            "statScale": 1.46
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 46,
            "troopType": "strategist",
            "statScale": 1.37
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 46,
            "troopType": "archer",
            "statScale": 1.38
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 46,
            "troopType": "spear",
            "statScale": 1.39
          },
          {
            "slot": 5,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 46,
            "troopType": "infantry",
            "statScale": 1.4
          }
        ],
        "reward": {
          "silver": 19500,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch11_s10",
        "chapterId": "ch11_ext_zhang",
        "name": "Thủ Lĩnh Lưu Chương — Boss Thủ Lĩnh",
        "bossName": "Lưu Chương / Trương Nhiệm",
        "description": "Boss Thủ Lĩnh của Thế Lực Lưu Chương (Ích Châu) tại Thủ Lĩnh Lưu Chương; địch cấp khoảng Lv.47, cần phá trận square.",
        "recommendedPower": 24800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 47,
            "troopType": "archer",
            "statScale": 1.58,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 47,
            "troopType": "strategist",
            "statScale": 1.42
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 47,
            "troopType": "infantry",
            "statScale": 1.43
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 47,
            "troopType": "spear",
            "statScale": 1.44
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 47,
            "troopType": "healer",
            "statScale": 1.45
          }
        ],
        "reward": {
          "silver": 21000,
          "merit": 318,
          "prestige": 100,
          "dropEquipmentIds": [
            "qinggang_sword",
            "bright_silver_armor",
            "phoenix_cloak"
          ],
          "dropChance": 0.45,
          "gold": 70,
          "capturableGeneralId": "huang_zhong",
          "captureChance": 0.25
        }
      }
    ]
  },
  {
    "id": "ch12_ext_teng",
    "name": "Chương 12: Thế Lực Mã Đằng (Tây Lương Thiết Kỵ)",
    "era": "Tây Lương thiết kỵ",
    "description": "Đối đầu thiết kỵ Tây Lương trên thảo nguyên, bẻ gãy xung phong của Mã Đằng và Mã Siêu.",
    "stages": [
      {
        "id": "ch12_s1",
        "chapterId": "ch12_ext_teng",
        "name": "Tiền Quân Lương Châu",
        "bossName": "Mã Siêu",
        "description": "Tiền Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tiền Quân Lương Châu; địch cấp khoảng Lv.48, cần phá trận arrow.",
        "recommendedPower": 19100,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 48,
            "troopType": "cavalry",
            "statScale": 1.08
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 48,
            "troopType": "cavalry",
            "statScale": 1.09
          },
          {
            "slot": 0,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 48,
            "troopType": "spear",
            "statScale": 1.1
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 48,
            "troopType": "archer",
            "statScale": 1.11
          }
        ],
        "reward": {
          "silver": 11500,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "war_horse"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch12_s2",
        "chapterId": "ch12_ext_teng",
        "name": "Tả Kỵ Võ Uy — Tả Quân",
        "bossName": "Công Tôn Toản",
        "description": "Tả Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tả Kỵ Võ Uy; địch cấp khoảng Lv.49, cần phá trận crane_wing.",
        "recommendedPower": 20700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 49,
            "troopType": "cavalry",
            "statScale": 1.12
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 49,
            "troopType": "spear",
            "statScale": 1.14
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 49,
            "troopType": "archer",
            "statScale": 1.15
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 49,
            "troopType": "cavalry",
            "statScale": 1.16
          }
        ],
        "reward": {
          "silver": 13600,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "wood_shield"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch12_s3",
        "chapterId": "ch12_ext_teng",
        "name": "Hữu Kỵ Trương Dịch — Hữu Quân",
        "bossName": "Triệu Vân",
        "description": "Hữu Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Hữu Kỵ Trương Dịch; địch cấp khoảng Lv.49, cần phá trận square.",
        "recommendedPower": 21500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 49,
            "troopType": "spear",
            "statScale": 1.17
          },
          {
            "slot": 2,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 49,
            "troopType": "archer",
            "statScale": 1.18
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 49,
            "troopType": "cavalry",
            "statScale": 1.19
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 49,
            "troopType": "strategist",
            "statScale": 1.2
          }
        ],
        "reward": {
          "silver": 15600,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "qinggang_sword"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s4",
        "chapterId": "ch12_ext_teng",
        "name": "Trung Quân Đôn Hoàng",
        "bossName": "Hạ Hầu Uyên",
        "description": "Trung Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Trung Quân Đôn Hoàng; địch cấp khoảng Lv.50, cần phá trận chaos_sword.",
        "recommendedPower": 23300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 50,
            "troopType": "archer",
            "statScale": 1.22
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 50,
            "troopType": "cavalry",
            "statScale": 1.23
          },
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 50,
            "troopType": "strategist",
            "statScale": 1.24
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 50,
            "troopType": "infantry",
            "statScale": 1.25
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "war_horse"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s5",
        "chapterId": "ch12_ext_teng",
        "name": "Hậu Quân Kim Thành",
        "bossName": "Trương Liêu",
        "description": "Hậu Quân của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Hậu Quân Kim Thành; địch cấp khoảng Lv.51, cần phá trận long_snake.",
        "recommendedPower": 25200,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 51,
            "troopType": "cavalry",
            "statScale": 1.26
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 51,
            "troopType": "strategist",
            "statScale": 1.27
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 51,
            "troopType": "infantry",
            "statScale": 1.28
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 51,
            "troopType": "healer",
            "statScale": 1.29
          },
          {
            "slot": 5,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 51,
            "troopType": "cavalry",
            "statScale": 1.3
          }
        ],
        "reward": {
          "silver": 19800,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "wood_shield"
          ],
          "dropChance": 0.2,
          "gold": 30
        }
      },
      {
        "id": "ch12_s6",
        "chapterId": "ch12_ext_teng",
        "name": "Tinh Anh Thiết Kỵ I",
        "bossName": "Giả Hủ",
        "description": "Tinh Anh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tinh Anh Thiết Kỵ I; địch cấp khoảng Lv.51, cần phá trận fish_scale.",
        "recommendedPower": 26100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 52,
            "troopType": "strategist",
            "statScale": 1.41,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 51,
            "troopType": "infantry",
            "statScale": 1.32
          },
          {
            "slot": 8,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 51,
            "troopType": "healer",
            "statScale": 1.33
          },
          {
            "slot": 4,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 51,
            "troopType": "cavalry",
            "statScale": 1.34
          },
          {
            "slot": 6,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 51,
            "troopType": "cavalry",
            "statScale": 1.35
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "qinggang_sword"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch12_s7",
        "chapterId": "ch12_ext_teng",
        "name": "Tinh Anh Thiết Kỵ II",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Tinh Anh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tinh Anh Thiết Kỵ II; địch cấp khoảng Lv.52, cần phá trận arrow.",
        "recommendedPower": 28200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 53,
            "troopType": "infantry",
            "statScale": 1.45,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 52,
            "troopType": "healer",
            "statScale": 1.36
          },
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 52,
            "troopType": "cavalry",
            "statScale": 1.37
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 52,
            "troopType": "cavalry",
            "statScale": 1.38
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 52,
            "troopType": "spear",
            "statScale": 1.39
          }
        ],
        "reward": {
          "silver": 23900,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "war_horse"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s8",
        "chapterId": "ch12_ext_teng",
        "name": "Tinh Anh Thiết Kỵ III",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Tinh Anh Thiết Kỵ III; địch cấp khoảng Lv.53, cần phá trận crane_wing.",
        "recommendedPower": 30400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 54,
            "troopType": "healer",
            "statScale": 1.5,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 53,
            "troopType": "cavalry",
            "statScale": 1.41
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 53,
            "troopType": "cavalry",
            "statScale": 1.42
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 53,
            "troopType": "spear",
            "statScale": 1.43
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 53,
            "troopType": "archer",
            "statScale": 1.44
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 319,
          "prestige": 100,
          "dropEquipmentIds": [
            "wood_shield"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s9",
        "chapterId": "ch12_ext_teng",
        "name": "Phó Tướng Mã Siêu",
        "bossName": "Mã Siêu",
        "description": "Phó Tướng của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Phó Tướng Mã Siêu; địch cấp khoảng Lv.53, cần phá trận square.",
        "recommendedPower": 31300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 54,
            "troopType": "cavalry",
            "statScale": 1.54
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 53,
            "troopType": "cavalry",
            "statScale": 1.45
          },
          {
            "slot": 8,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 53,
            "troopType": "spear",
            "statScale": 1.46
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 53,
            "troopType": "archer",
            "statScale": 1.47
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 53,
            "troopType": "cavalry",
            "statScale": 1.48
          }
        ],
        "reward": {
          "silver": 28100,
          "merit": 341,
          "prestige": 100,
          "dropEquipmentIds": [
            "qinggang_sword"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch12_s10",
        "chapterId": "ch12_ext_teng",
        "name": "Thủ Lĩnh Mã Đằng — Boss Thủ Lĩnh",
        "bossName": "Mã Đằng / Mã Siêu",
        "description": "Boss Thủ Lĩnh của Thế Lực Mã Đằng (Tây Lương Thiết Kỵ) tại Thủ Lĩnh Mã Đằng; địch cấp khoảng Lv.54, cần phá trận chaos_sword.",
        "recommendedPower": 33700,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 54,
            "troopType": "cavalry",
            "statScale": 1.67,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 54,
            "troopType": "cavalry",
            "statScale": 1.5
          },
          {
            "slot": 0,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 54,
            "troopType": "spear",
            "statScale": 1.51
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 54,
            "troopType": "archer",
            "statScale": 1.52
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 54,
            "troopType": "cavalry",
            "statScale": 1.53
          }
        ],
        "reward": {
          "silver": 30100,
          "merit": 363,
          "prestige": 100,
          "dropEquipmentIds": [
            "war_horse",
            "wood_shield",
            "qinggang_sword"
          ],
          "dropChance": 0.45,
          "gold": 80,
          "capturableGeneralId": "ma_chao",
          "captureChance": 0.27
        }
      }
    ]
  },
  {
    "id": "ch13_ext_xuan",
    "name": "Chương 13: Thế Lực Hàn Huyền (Kinh Nam Tứ Quận)",
    "era": "Kinh Nam tứ quận",
    "description": "Chinh phục Kinh Nam tứ quận, vượt Trường Sa, Quế Dương, Linh Lăng và Vũ Lăng.",
    "stages": [
      {
        "id": "ch13_s1",
        "chapterId": "ch13_ext_xuan",
        "name": "Tiền Quân Trường Sa",
        "bossName": "Hạ Hầu Uyên",
        "description": "Tiền Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tiền Quân Trường Sa; địch cấp khoảng Lv.55, cần phá trận crane_wing.",
        "recommendedPower": 25900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 55,
            "troopType": "archer",
            "statScale": 1.16
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 55,
            "troopType": "archer",
            "statScale": 1.17
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 55,
            "troopType": "infantry",
            "statScale": 1.18
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 55,
            "troopType": "strategist",
            "statScale": 1.19
          }
        ],
        "reward": {
          "silver": 15000,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "sunzi_scroll"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch13_s2",
        "chapterId": "ch13_ext_xuan",
        "name": "Tả Quân Quế Dương",
        "bossName": "Hoàng Trung",
        "description": "Tả Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tả Quân Quế Dương; địch cấp khoảng Lv.56, cần phá trận square.",
        "recommendedPower": 28200,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 56,
            "troopType": "archer",
            "statScale": 1.2
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 56,
            "troopType": "infantry",
            "statScale": 1.21
          },
          {
            "slot": 8,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 56,
            "troopType": "strategist",
            "statScale": 1.22
          },
          {
            "slot": 4,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 56,
            "troopType": "infantry",
            "statScale": 1.23
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch13_s3",
        "chapterId": "ch13_ext_xuan",
        "name": "Hữu Quân Linh Lăng",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Hữu Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Hữu Quân Linh Lăng; địch cấp khoảng Lv.56, cần phá trận chaos_sword.",
        "recommendedPower": 29300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 56,
            "troopType": "infantry",
            "statScale": 1.25
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 56,
            "troopType": "strategist",
            "statScale": 1.26
          },
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 56,
            "troopType": "infantry",
            "statScale": 1.27
          },
          {
            "slot": 5,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 56,
            "troopType": "infantry",
            "statScale": 1.28
          }
        ],
        "reward": {
          "silver": 20400,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "bright_silver_armor"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s4",
        "chapterId": "ch13_ext_xuan",
        "name": "Trung Quân Vũ Lăng",
        "bossName": "Giả Hủ",
        "description": "Trung Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Trung Quân Vũ Lăng; địch cấp khoảng Lv.57, cần phá trận long_snake.",
        "recommendedPower": 31700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 57,
            "troopType": "strategist",
            "statScale": 1.29
          },
          {
            "slot": 1,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 57,
            "troopType": "infantry",
            "statScale": 1.3
          },
          {
            "slot": 7,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 57,
            "troopType": "infantry",
            "statScale": 1.31
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 57,
            "troopType": "healer",
            "statScale": 1.32
          }
        ],
        "reward": {
          "silver": 23100,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "sunzi_scroll"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s5",
        "chapterId": "ch13_ext_xuan",
        "name": "Hậu Quân Tương Giang",
        "bossName": "Cam Ninh",
        "description": "Hậu Quân của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Hậu Quân Tương Giang; địch cấp khoảng Lv.58, cần phá trận fish_scale.",
        "recommendedPower": 34300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 58,
            "troopType": "infantry",
            "statScale": 1.34
          },
          {
            "slot": 2,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 58,
            "troopType": "infantry",
            "statScale": 1.35
          },
          {
            "slot": 8,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 58,
            "troopType": "healer",
            "statScale": 1.36
          },
          {
            "slot": 4,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 58,
            "troopType": "spear",
            "statScale": 1.37
          },
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 58,
            "troopType": "archer",
            "statScale": 1.38
          }
        ],
        "reward": {
          "silver": 25800,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.2,
          "gold": 40
        }
      },
      {
        "id": "ch13_s6",
        "chapterId": "ch13_ext_xuan",
        "name": "Tinh Anh Kinh Nam I",
        "bossName": "Lữ Mông",
        "description": "Tinh Anh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tinh Anh Kinh Nam I; địch cấp khoảng Lv.58, cần phá trận arrow.",
        "recommendedPower": 35500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 59,
            "troopType": "infantry",
            "statScale": 1.48,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 58,
            "troopType": "healer",
            "statScale": 1.39
          },
          {
            "slot": 0,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 58,
            "troopType": "spear",
            "statScale": 1.4
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 58,
            "troopType": "archer",
            "statScale": 1.41
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 58,
            "troopType": "archer",
            "statScale": 1.42
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 320,
          "prestige": 100,
          "dropEquipmentIds": [
            "bright_silver_armor"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch13_s7",
        "chapterId": "ch13_ext_xuan",
        "name": "Tinh Anh Kinh Nam II",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tinh Anh Kinh Nam II; địch cấp khoảng Lv.59, cần phá trận crane_wing.",
        "recommendedPower": 38300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 60,
            "troopType": "healer",
            "statScale": 1.53,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 59,
            "troopType": "spear",
            "statScale": 1.44
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 59,
            "troopType": "archer",
            "statScale": 1.45
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 59,
            "troopType": "archer",
            "statScale": 1.46
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 59,
            "troopType": "infantry",
            "statScale": 1.47
          }
        ],
        "reward": {
          "silver": 31200,
          "merit": 342,
          "prestige": 100,
          "dropEquipmentIds": [
            "sunzi_scroll"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s8",
        "chapterId": "ch13_ext_xuan",
        "name": "Tinh Anh Kinh Nam III",
        "bossName": "Trương Phi",
        "description": "Tinh Anh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Tinh Anh Kinh Nam III; địch cấp khoảng Lv.60, cần phá trận square.",
        "recommendedPower": 41400,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 61,
            "troopType": "spear",
            "statScale": 1.57,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 60,
            "troopType": "archer",
            "statScale": 1.48
          },
          {
            "slot": 8,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 60,
            "troopType": "archer",
            "statScale": 1.49
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 60,
            "troopType": "infantry",
            "statScale": 1.5
          },
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 60,
            "troopType": "strategist",
            "statScale": 1.51
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 364,
          "prestige": 100,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s9",
        "chapterId": "ch13_ext_xuan",
        "name": "Phó Tướng Ngụy Diên",
        "bossName": "Ngụy Diên",
        "description": "Phó Tướng của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Phó Tướng Ngụy Diên; địch cấp khoảng Lv.60, cần phá trận chaos_sword.",
        "recommendedPower": 42600,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 61,
            "troopType": "archer",
            "statScale": 1.62
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 60,
            "troopType": "archer",
            "statScale": 1.53
          },
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 60,
            "troopType": "infantry",
            "statScale": 1.54
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 60,
            "troopType": "strategist",
            "statScale": 1.55
          },
          {
            "slot": 7,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 60,
            "troopType": "infantry",
            "statScale": 1.56
          }
        ],
        "reward": {
          "silver": 36600,
          "merit": 386,
          "prestige": 102,
          "dropEquipmentIds": [
            "bright_silver_armor"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch13_s10",
        "chapterId": "ch13_ext_xuan",
        "name": "Thủ Lĩnh Hàn Huyền — Boss Thủ Lĩnh",
        "bossName": "Hàn Huyền / Ngụy Diên",
        "description": "Boss Thủ Lĩnh của Thế Lực Hàn Huyền (Kinh Nam Tứ Quận) tại Thủ Lĩnh Hàn Huyền; địch cấp khoảng Lv.61, cần phá trận long_snake.",
        "recommendedPower": 45900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 61,
            "troopType": "archer",
            "statScale": 1.74,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 61,
            "troopType": "archer",
            "statScale": 1.57
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 61,
            "troopType": "infantry",
            "statScale": 1.58
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 61,
            "troopType": "strategist",
            "statScale": 1.59
          },
          {
            "slot": 5,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 61,
            "troopType": "infantry",
            "statScale": 1.6
          }
        ],
        "reward": {
          "silver": 39300,
          "merit": 408,
          "prestige": 108,
          "dropEquipmentIds": [
            "sunzi_scroll",
            "phoenix_cloak",
            "bright_silver_armor"
          ],
          "dropChance": 0.45,
          "gold": 90,
          "capturableGeneralId": "xiahou_yuan",
          "captureChance": 0.29
        }
      }
    ]
  },
  {
    "id": "ch14_ext_shao",
    "name": "Chương 14: Đại Chiến Quan Độ (Viên Thiệu)",
    "era": "Quan Độ đại chiến",
    "description": "Đại chiến Quan Độ: phá kho lương Ô Sào, đối đầu đại quân Viên Thiệu cùng Nhan Lương, Văn Xú.",
    "stages": [
      {
        "id": "ch14_s1",
        "chapterId": "ch14_ext_shao",
        "name": "Tiền Quân Bạch Mã",
        "bossName": "Viên Thiệu",
        "description": "Tiền Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Tiền Quân Bạch Mã; địch cấp khoảng Lv.62, cần phá trận square.",
        "recommendedPower": 35300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 62,
            "troopType": "strategist",
            "statScale": 1.24
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 62,
            "troopType": "cavalry",
            "statScale": 1.25
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 62,
            "troopType": "cavalry",
            "statScale": 1.26
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 62,
            "troopType": "strategist",
            "statScale": 1.27
          }
        ],
        "reward": {
          "silver": 18500,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "jade_tally"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch14_s2",
        "chapterId": "ch14_ext_shao",
        "name": "Tả Quân Diên Tân",
        "bossName": "Trương Liêu",
        "description": "Tả Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Tả Quân Diên Tân; địch cấp khoảng Lv.63, cần phá trận chaos_sword.",
        "recommendedPower": 38300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 63,
            "troopType": "cavalry",
            "statScale": 1.28
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 63,
            "troopType": "cavalry",
            "statScale": 1.29
          },
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "statScale": 1.3
          },
          {
            "slot": 5,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "statScale": 1.31
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "sunzi_scroll"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch14_s3",
        "chapterId": "ch14_ext_shao",
        "name": "Hữu Quân Quan Độ",
        "bossName": "Hạ Hầu Đôn",
        "description": "Hữu Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Hữu Quân Quan Độ; địch cấp khoảng Lv.63, cần phá trận long_snake.",
        "recommendedPower": 39800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 63,
            "troopType": "cavalry",
            "statScale": 1.33
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "statScale": 1.34
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "statScale": 1.35
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 63,
            "troopType": "cavalry",
            "statScale": 1.36
          }
        ],
        "reward": {
          "silver": 25200,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "war_horse"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s4",
        "chapterId": "ch14_ext_shao",
        "name": "Trung Quân Ô Sào",
        "bossName": "Quách Gia",
        "description": "Trung Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Trung Quân Ô Sào; địch cấp khoảng Lv.64, cần phá trận fish_scale.",
        "recommendedPower": 43200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 64,
            "troopType": "strategist",
            "statScale": 1.38
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 64,
            "troopType": "dancer",
            "statScale": 1.39
          },
          {
            "slot": 8,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 64,
            "troopType": "cavalry",
            "statScale": 1.4
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 64,
            "troopType": "strategist",
            "statScale": 1.41
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 321,
          "prestige": 100,
          "dropEquipmentIds": [
            "jade_tally"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s5",
        "chapterId": "ch14_ext_shao",
        "name": "Hậu Quân Hà Bắc",
        "bossName": "Chân Cơ",
        "description": "Hậu Quân của Đại Chiến Quan Độ (Viên Thiệu) tại Hậu Quân Hà Bắc; địch cấp khoảng Lv.65, cần phá trận arrow.",
        "recommendedPower": 46700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 65,
            "troopType": "dancer",
            "statScale": 1.42
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 65,
            "troopType": "cavalry",
            "statScale": 1.43
          },
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "strategist",
            "statScale": 1.44
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "infantry",
            "statScale": 1.45
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "strategist",
            "statScale": 1.46
          }
        ],
        "reward": {
          "silver": 31800,
          "merit": 343,
          "prestige": 100,
          "dropEquipmentIds": [
            "sunzi_scroll"
          ],
          "dropChance": 0.2,
          "gold": 50
        }
      },
      {
        "id": "ch14_s6",
        "chapterId": "ch14_ext_shao",
        "name": "Tinh Anh Hà Bắc I",
        "bossName": "Công Tôn Toản",
        "description": "Tinh Anh của Đại Chiến Quan Độ (Viên Thiệu) tại Tinh Anh Hà Bắc I; địch cấp khoảng Lv.65, cần phá trận crane_wing.",
        "recommendedPower": 48300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 66,
            "troopType": "cavalry",
            "statScale": 1.56,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "strategist",
            "statScale": 1.47
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "infantry",
            "statScale": 1.48
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "strategist",
            "statScale": 1.49
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 65,
            "troopType": "cavalry",
            "statScale": 1.5
          }
        ],
        "reward": {
          "silver": 35200,
          "merit": 365,
          "prestige": 100,
          "dropEquipmentIds": [
            "war_horse"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch14_s7",
        "chapterId": "ch14_ext_shao",
        "name": "Tinh Anh Hà Bắc II",
        "bossName": "Lư Thực",
        "description": "Tinh Anh của Đại Chiến Quan Độ (Viên Thiệu) tại Tinh Anh Hà Bắc II; địch cấp khoảng Lv.66, cần phá trận square.",
        "recommendedPower": 52200,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 67,
            "troopType": "strategist",
            "statScale": 1.61,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 66,
            "troopType": "infantry",
            "statScale": 1.52
          },
          {
            "slot": 8,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 66,
            "troopType": "strategist",
            "statScale": 1.53
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 66,
            "troopType": "cavalry",
            "statScale": 1.54
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 66,
            "troopType": "cavalry",
            "statScale": 1.55
          }
        ],
        "reward": {
          "silver": 38500,
          "merit": 387,
          "prestige": 102,
          "dropEquipmentIds": [
            "jade_tally"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s8",
        "chapterId": "ch14_ext_shao",
        "name": "Tinh Anh Hà Bắc III",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Tinh Anh của Đại Chiến Quan Độ (Viên Thiệu) tại Tinh Anh Hà Bắc III; địch cấp khoảng Lv.67, cần phá trận chaos_sword.",
        "recommendedPower": 56300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 68,
            "troopType": "infantry",
            "statScale": 1.66,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 67,
            "troopType": "strategist",
            "statScale": 1.56
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "statScale": 1.57
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "statScale": 1.58
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 67,
            "troopType": "strategist",
            "statScale": 1.59
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 409,
          "prestige": 108,
          "dropEquipmentIds": [
            "sunzi_scroll"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s9",
        "chapterId": "ch14_ext_shao",
        "name": "Phó Tướng Nhan Lương / Văn Xú",
        "bossName": "Nhan Lương / Văn Xú",
        "description": "Phó Tướng của Đại Chiến Quan Độ (Viên Thiệu) tại Phó Tướng Nhan Lương / Văn Xú; địch cấp khoảng Lv.67, cần phá trận long_snake.",
        "recommendedPower": 58000,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "strategist",
            "statScale": 1.7
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "statScale": 1.61
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "statScale": 1.62
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 67,
            "troopType": "strategist",
            "statScale": 1.63
          },
          {
            "slot": 5,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 67,
            "troopType": "dancer",
            "statScale": 1.64
          }
        ],
        "reward": {
          "silver": 45100,
          "merit": 431,
          "prestige": 114,
          "dropEquipmentIds": [
            "war_horse"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch14_s10",
        "chapterId": "ch14_ext_shao",
        "name": "Thủ Lĩnh Viên Thiệu — Boss Thủ Lĩnh",
        "bossName": "Viên Thiệu / Nhan Lương / Văn Xú",
        "description": "Boss Thủ Lĩnh của Đại Chiến Quan Độ (Viên Thiệu) tại Thủ Lĩnh Viên Thiệu; địch cấp khoảng Lv.68, cần phá trận fish_scale.",
        "recommendedPower": 62500,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "strategist",
            "statScale": 1.82,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 68,
            "troopType": "cavalry",
            "statScale": 1.66
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 68,
            "troopType": "cavalry",
            "statScale": 1.67
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 68,
            "troopType": "strategist",
            "statScale": 1.68
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 68,
            "troopType": "dancer",
            "statScale": 1.69
          }
        ],
        "reward": {
          "silver": 48500,
          "merit": 453,
          "prestige": 120,
          "dropEquipmentIds": [
            "jade_tally",
            "sunzi_scroll",
            "war_horse"
          ],
          "dropChance": 0.45,
          "gold": 100,
          "capturableGeneralId": "yuan_shao",
          "captureChance": 0.31
        }
      }
    ]
  },
  {
    "id": "ch15_ext_bu",
    "name": "Chương 15: Hạ Bì — Chiến Thần Lữ Bố",
    "era": "Hạ Bì quyết chiến",
    "description": "Vây thành Hạ Bì, phá mưu Trần Cung và thách đấu Chiến Thần Lữ Bố.",
    "stages": [
      {
        "id": "ch15_s1",
        "chapterId": "ch15_ext_bu",
        "name": "Tiền Quân Bành Thành",
        "bossName": "Lữ Bố",
        "description": "Tiền Quân của Hạ Bì — Chiến Thần Lữ Bố tại Tiền Quân Bành Thành; địch cấp khoảng Lv.69, cần phá trận chaos_sword.",
        "recommendedPower": 48000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 69,
            "troopType": "cavalry",
            "statScale": 1.32
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 69,
            "troopType": "dancer",
            "statScale": 1.33
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 69,
            "troopType": "cavalry",
            "statScale": 1.34
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 69,
            "troopType": "strategist",
            "statScale": 1.35
          }
        ],
        "reward": {
          "silver": 22000,
          "merit": 300,
          "prestige": 100,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch15_s2",
        "chapterId": "ch15_ext_bu",
        "name": "Tả Quân Hạ Bì Tây",
        "bossName": "Điêu Thuyền",
        "description": "Tả Quân của Hạ Bì — Chiến Thần Lữ Bố tại Tả Quân Hạ Bì Tây; địch cấp khoảng Lv.70, cần phá trận long_snake.",
        "recommendedPower": 52200,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 70,
            "troopType": "dancer",
            "statScale": 1.36
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 70,
            "troopType": "cavalry",
            "statScale": 1.38
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "statScale": 1.39
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "infantry",
            "statScale": 1.4
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 322,
          "prestige": 100,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch15_s3",
        "chapterId": "ch15_ext_bu",
        "name": "Hữu Quân Hạ Bì Đông",
        "bossName": "Trương Liêu",
        "description": "Hữu Quân của Hạ Bì — Chiến Thần Lữ Bố tại Hữu Quân Hạ Bì Đông; địch cấp khoảng Lv.70, cần phá trận fish_scale.",
        "recommendedPower": 54200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 70,
            "troopType": "cavalry",
            "statScale": 1.41
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "statScale": 1.42
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "infantry",
            "statScale": 1.43
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 70,
            "troopType": "healer",
            "statScale": 1.44
          }
        ],
        "reward": {
          "silver": 29900,
          "merit": 344,
          "prestige": 100,
          "dropEquipmentIds": [
            "xuanwu_armor"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch15_s4",
        "chapterId": "ch15_ext_bu",
        "name": "Trung Quân Tứ Thủy",
        "bossName": "Giả Hủ",
        "description": "Trung Quân của Hạ Bì — Chiến Thần Lữ Bố tại Trung Quân Tứ Thủy; địch cấp khoảng Lv.71, cần phá trận arrow.",
        "recommendedPower": 58700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 71,
            "troopType": "strategist",
            "statScale": 1.46
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 71,
            "troopType": "infantry",
            "statScale": 1.47
          },
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 71,
            "troopType": "healer",
            "statScale": 1.48
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 71,
            "troopType": "cavalry",
            "statScale": 1.49
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 366,
          "prestige": 100,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch15_s5",
        "chapterId": "ch15_ext_bu",
        "name": "Hậu Quân Bạch Môn Lâu",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Hậu Quân của Hạ Bì — Chiến Thần Lữ Bố tại Hậu Quân Bạch Môn Lâu; địch cấp khoảng Lv.72, cần phá trận crane_wing.",
        "recommendedPower": 63600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 72,
            "troopType": "infantry",
            "statScale": 1.5
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 72,
            "troopType": "healer",
            "statScale": 1.51
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "statScale": 1.52
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "statScale": 1.53
          },
          {
            "slot": 5,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "statScale": 1.54
          }
        ],
        "reward": {
          "silver": 37800,
          "merit": 388,
          "prestige": 102,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.2,
          "gold": 60
        }
      },
      {
        "id": "ch15_s6",
        "chapterId": "ch15_ext_bu",
        "name": "Tinh Anh Tịnh Châu I",
        "bossName": "Hoa Đà",
        "description": "Tinh Anh của Hạ Bì — Chiến Thần Lữ Bố tại Tinh Anh Tịnh Châu I; địch cấp khoảng Lv.72, cần phá trận square.",
        "recommendedPower": 65800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 73,
            "troopType": "healer",
            "statScale": 1.65,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "statScale": 1.55
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "statScale": 1.56
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "statScale": 1.57
          },
          {
            "slot": 6,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 72,
            "troopType": "dancer",
            "statScale": 1.58
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 410,
          "prestige": 108,
          "dropEquipmentIds": [
            "xuanwu_armor"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch15_s7",
        "chapterId": "ch15_ext_bu",
        "name": "Tinh Anh Tịnh Châu II",
        "bossName": "Công Tôn Toản",
        "description": "Tinh Anh của Hạ Bì — Chiến Thần Lữ Bố tại Tinh Anh Tịnh Châu II; địch cấp khoảng Lv.73, cần phá trận chaos_sword.",
        "recommendedPower": 71000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 74,
            "troopType": "cavalry",
            "statScale": 1.69,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 73,
            "troopType": "cavalry",
            "statScale": 1.6
          },
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 73,
            "troopType": "cavalry",
            "statScale": 1.61
          },
          {
            "slot": 5,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 73,
            "troopType": "dancer",
            "statScale": 1.62
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 73,
            "troopType": "cavalry",
            "statScale": 1.63
          }
        ],
        "reward": {
          "silver": 45800,
          "merit": 432,
          "prestige": 114,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch15_s8",
        "chapterId": "ch15_ext_bu",
        "name": "Tinh Anh Tịnh Châu III",
        "bossName": "Hạ Hầu Đôn",
        "description": "Tinh Anh của Hạ Bì — Chiến Thần Lữ Bố tại Tinh Anh Tịnh Châu III; địch cấp khoảng Lv.74, cần phá trận long_snake.",
        "recommendedPower": 76600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 75,
            "troopType": "cavalry",
            "statScale": 1.74,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 74,
            "troopType": "cavalry",
            "statScale": 1.65
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "dancer",
            "statScale": 1.66
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "statScale": 1.67
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "statScale": 1.68
          }
        ],
        "reward": {
          "silver": 49700,
          "merit": 454,
          "prestige": 120,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch15_s9",
        "chapterId": "ch15_ext_bu",
        "name": "Phó Tướng Trần Cung",
        "bossName": "Trần Cung",
        "description": "Phó Tướng của Hạ Bì — Chiến Thần Lữ Bố tại Phó Tướng Trần Cung; địch cấp khoảng Lv.74, cần phá trận fish_scale.",
        "recommendedPower": 79000,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 75,
            "troopType": "cavalry",
            "statScale": 1.78
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "dancer",
            "statScale": 1.69
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "statScale": 1.7
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "statScale": 1.71
          },
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 74,
            "troopType": "infantry",
            "statScale": 1.72
          }
        ],
        "reward": {
          "silver": 53700,
          "merit": 476,
          "prestige": 126,
          "dropEquipmentIds": [
            "xuanwu_armor"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch15_s10",
        "chapterId": "ch15_ext_bu",
        "name": "Thủ Lĩnh Lữ Bố — Boss Thủ Lĩnh",
        "bossName": "Lữ Bố / Trần Cung",
        "description": "Boss Thủ Lĩnh của Hạ Bì — Chiến Thần Lữ Bố tại Thủ Lĩnh Lữ Bố; địch cấp khoảng Lv.75, cần phá trận arrow.",
        "recommendedPower": 85000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 75,
            "troopType": "cavalry",
            "statScale": 1.91,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 75,
            "troopType": "dancer",
            "statScale": 1.74
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 75,
            "troopType": "cavalry",
            "statScale": 1.75
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 75,
            "troopType": "strategist",
            "statScale": 1.76
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 75,
            "troopType": "infantry",
            "statScale": 1.77
          }
        ],
        "reward": {
          "silver": 57600,
          "merit": 498,
          "prestige": 132,
          "dropEquipmentIds": [
            "green_dragon_blade",
            "red_hare",
            "xuanwu_armor"
          ],
          "dropChance": 0.45,
          "gold": 110,
          "capturableGeneralId": "lu_bu",
          "captureChance": 0.33
        }
      }
    ]
  },
  {
    "id": "ch16_ext_xinye",
    "name": "Chương 16: Hỏa Thiêu Tân Dã & Bác Vọng Pha",
    "era": "Tân Dã hỏa công",
    "description": "Hỏa thiêu Tân Dã và phục kích Bác Vọng Pha trước đại quân Hạ Hầu Đôn, Tào Nhân.",
    "stages": [
      {
        "id": "ch16_s1",
        "chapterId": "ch16_ext_xinye",
        "name": "Tiền Quân Tân Dã",
        "bossName": "Hạ Hầu Đôn",
        "description": "Tiền Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tiền Quân Tân Dã; địch cấp khoảng Lv.76, cần phá trận long_snake.",
        "recommendedPower": 65300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 76,
            "troopType": "cavalry",
            "statScale": 1.4
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 76,
            "troopType": "infantry",
            "statScale": 1.41
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 76,
            "troopType": "strategist",
            "statScale": 1.42
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 76,
            "troopType": "strategist",
            "statScale": 1.43
          }
        ],
        "reward": {
          "silver": 25500,
          "merit": 345,
          "prestige": 100,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch16_s2",
        "chapterId": "ch16_ext_xinye",
        "name": "Tả Quân Bác Vọng Pha",
        "bossName": "Hứa Chử",
        "description": "Tả Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tả Quân Bác Vọng Pha; địch cấp khoảng Lv.77, cần phá trận fish_scale.",
        "recommendedPower": 71000,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 77,
            "troopType": "infantry",
            "statScale": 1.44
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "strategist",
            "statScale": 1.45
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "statScale": 1.46
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "statScale": 1.47
          }
        ],
        "reward": {
          "silver": 30100,
          "merit": 367,
          "prestige": 100,
          "dropEquipmentIds": [
            "bagua_shield"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch16_s3",
        "chapterId": "ch16_ext_xinye",
        "name": "Hữu Quân Dục Thủy",
        "bossName": "Tào Tháo",
        "description": "Hữu Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Hữu Quân Dục Thủy; địch cấp khoảng Lv.77, cần phá trận arrow.",
        "recommendedPower": 73700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "strategist",
            "statScale": 1.49
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "statScale": 1.5
          },
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "statScale": 1.51
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 77,
            "troopType": "cavalry",
            "statScale": 1.52
          }
        ],
        "reward": {
          "silver": 34700,
          "merit": 389,
          "prestige": 102,
          "dropEquipmentIds": [
            "jade_tally"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch16_s4",
        "chapterId": "ch16_ext_xinye",
        "name": "Trung Quân Phàn Thành",
        "bossName": "Quách Gia",
        "description": "Trung Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Trung Quân Phàn Thành; địch cấp khoảng Lv.78, cần phá trận crane_wing.",
        "recommendedPower": 79900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 78,
            "troopType": "strategist",
            "statScale": 1.53
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 78,
            "troopType": "archer",
            "statScale": 1.54
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 78,
            "troopType": "cavalry",
            "statScale": 1.55
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 78,
            "troopType": "infantry",
            "statScale": 1.56
          }
        ],
        "reward": {
          "silver": 39300,
          "merit": 411,
          "prestige": 108,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch16_s5",
        "chapterId": "ch16_ext_xinye",
        "name": "Hậu Quân Trường Bản",
        "bossName": "Hạ Hầu Uyên",
        "description": "Hậu Quân của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Hậu Quân Trường Bản; địch cấp khoảng Lv.79, cần phá trận square.",
        "recommendedPower": 86500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 79,
            "troopType": "archer",
            "statScale": 1.58
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 79,
            "troopType": "cavalry",
            "statScale": 1.59
          },
          {
            "slot": 8,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "statScale": 1.6
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "strategist",
            "statScale": 1.61
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "statScale": 1.62
          }
        ],
        "reward": {
          "silver": 43900,
          "merit": 433,
          "prestige": 114,
          "dropEquipmentIds": [
            "bagua_shield"
          ],
          "dropChance": 0.2,
          "gold": 70
        }
      },
      {
        "id": "ch16_s6",
        "chapterId": "ch16_ext_xinye",
        "name": "Tinh Anh Hổ Báo Kỵ I",
        "bossName": "Trương Liêu",
        "description": "Tinh Anh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tinh Anh Hổ Báo Kỵ I; địch cấp khoảng Lv.79, cần phá trận chaos_sword.",
        "recommendedPower": 89500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 80,
            "troopType": "cavalry",
            "statScale": 1.73,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "statScale": 1.64
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "strategist",
            "statScale": 1.65
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "statScale": 1.66
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 79,
            "troopType": "infantry",
            "statScale": 1.67
          }
        ],
        "reward": {
          "silver": 48400,
          "merit": 455,
          "prestige": 120,
          "dropEquipmentIds": [
            "jade_tally"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch16_s7",
        "chapterId": "ch16_ext_xinye",
        "name": "Tinh Anh Hổ Báo Kỵ II",
        "bossName": "Điển Vi",
        "description": "Tinh Anh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tinh Anh Hổ Báo Kỵ II; địch cấp khoảng Lv.80, cần phá trận long_snake.",
        "recommendedPower": 96600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 81,
            "troopType": "infantry",
            "statScale": 1.77,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 80,
            "troopType": "strategist",
            "statScale": 1.68
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 80,
            "troopType": "cavalry",
            "statScale": 1.69
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 80,
            "troopType": "infantry",
            "statScale": 1.7
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 80,
            "troopType": "strategist",
            "statScale": 1.71
          }
        ],
        "reward": {
          "silver": 53000,
          "merit": 477,
          "prestige": 126,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch16_s8",
        "chapterId": "ch16_ext_xinye",
        "name": "Tinh Anh Hổ Báo Kỵ III",
        "bossName": "Tư Mã Ý",
        "description": "Tinh Anh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Tinh Anh Hổ Báo Kỵ III; địch cấp khoảng Lv.81, cần phá trận fish_scale.",
        "recommendedPower": 104200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 82,
            "troopType": "strategist",
            "statScale": 1.81,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 81,
            "troopType": "cavalry",
            "statScale": 1.72
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "statScale": 1.73
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "strategist",
            "statScale": 1.74
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 81,
            "troopType": "strategist",
            "statScale": 1.75
          }
        ],
        "reward": {
          "silver": 57600,
          "merit": 499,
          "prestige": 132,
          "dropEquipmentIds": [
            "bagua_shield"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch16_s9",
        "chapterId": "ch16_ext_xinye",
        "name": "Phó Tướng Tào Nhân",
        "bossName": "Tào Nhân",
        "description": "Phó Tướng của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Phó Tướng Tào Nhân; địch cấp khoảng Lv.81, cần phá trận arrow.",
        "recommendedPower": 107500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 82,
            "troopType": "cavalry",
            "statScale": 1.86
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "statScale": 1.77
          },
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "strategist",
            "statScale": 1.78
          },
          {
            "slot": 5,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 81,
            "troopType": "strategist",
            "statScale": 1.79
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 81,
            "troopType": "archer",
            "statScale": 1.8
          }
        ],
        "reward": {
          "silver": 62200,
          "merit": 521,
          "prestige": 138,
          "dropEquipmentIds": [
            "jade_tally"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch16_s10",
        "chapterId": "ch16_ext_xinye",
        "name": "Thủ Lĩnh Hạ Hầu Đôn — Boss Thủ Lĩnh",
        "bossName": "Hạ Hầu Đôn / Tào Nhân",
        "description": "Boss Thủ Lĩnh của Hỏa Thiêu Tân Dã & Bác Vọng Pha tại Thủ Lĩnh Hạ Hầu Đôn; địch cấp khoảng Lv.82, cần phá trận crane_wing.",
        "recommendedPower": 115700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 82,
            "troopType": "infantry",
            "statScale": 1.98,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 82,
            "troopType": "cavalry",
            "statScale": 1.81
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 82,
            "troopType": "strategist",
            "statScale": 1.82
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 82,
            "troopType": "strategist",
            "statScale": 1.83
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 82,
            "troopType": "archer",
            "statScale": 1.84
          }
        ],
        "reward": {
          "silver": 66800,
          "merit": 543,
          "prestige": 144,
          "dropEquipmentIds": [
            "phoenix_cloak",
            "bagua_shield",
            "jade_tally"
          ],
          "dropChance": 0.45,
          "gold": 120,
          "capturableGeneralId": "xu_chu",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch17_ext_chibi",
    "name": "Chương 17: Đại Chiến Xích Bích (Thủy Chiến)",
    "era": "Xích Bích thủy chiến",
    "description": "Thủy chiến Xích Bích trên Trường Giang, hỏa công phá thủy quân Tào Tháo.",
    "stages": [
      {
        "id": "ch17_s1",
        "chapterId": "ch17_ext_chibi",
        "name": "Tiền Quân Ô Lâm",
        "bossName": "Tào Tháo",
        "description": "Tiền Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Tiền Quân Ô Lâm; địch cấp khoảng Lv.83, cần phá trận fish_scale.",
        "recommendedPower": 88900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 83,
            "troopType": "strategist",
            "statScale": 1.48
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 83,
            "troopType": "infantry",
            "statScale": 1.49
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 83,
            "troopType": "infantry",
            "statScale": 1.5
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 83,
            "troopType": "cavalry",
            "statScale": 1.51
          }
        ],
        "reward": {
          "silver": 29000,
          "merit": 390,
          "prestige": 102,
          "dropEquipmentIds": [
            "imperial_seal"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch17_s2",
        "chapterId": "ch17_ext_chibi",
        "name": "Tả Quân Xích Bích Tây",
        "bossName": "Điển Vi",
        "description": "Tả Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Tả Quân Xích Bích Tây; địch cấp khoảng Lv.84, cần phá trận arrow.",
        "recommendedPower": 96600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 84,
            "troopType": "infantry",
            "statScale": 1.52
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 84,
            "troopType": "infantry",
            "statScale": 1.53
          },
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 84,
            "troopType": "cavalry",
            "statScale": 1.54
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 84,
            "troopType": "cavalry",
            "statScale": 1.55
          }
        ],
        "reward": {
          "silver": 34200,
          "merit": 412,
          "prestige": 108,
          "dropEquipmentIds": [
            "taiping_book"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch17_s3",
        "chapterId": "ch17_ext_chibi",
        "name": "Hữu Quân Xích Bích Đông",
        "bossName": "Hứa Chử",
        "description": "Hữu Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Hữu Quân Xích Bích Đông; địch cấp khoảng Lv.85, cần phá trận crane_wing.",
        "recommendedPower": 104900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 85,
            "troopType": "infantry",
            "statScale": 1.57
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 85,
            "troopType": "cavalry",
            "statScale": 1.58
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "statScale": 1.59
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "statScale": 1.6
          }
        ],
        "reward": {
          "silver": 39400,
          "merit": 434,
          "prestige": 114,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch17_s4",
        "chapterId": "ch17_ext_chibi",
        "name": "Trung Quân Trường Giang",
        "bossName": "Hạ Hầu Đôn",
        "description": "Trung Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Trung Quân Trường Giang; địch cấp khoảng Lv.85, cần phá trận square.",
        "recommendedPower": 108800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 85,
            "troopType": "cavalry",
            "statScale": 1.61
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "statScale": 1.62
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "statScale": 1.64
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 85,
            "troopType": "strategist",
            "statScale": 1.65
          }
        ],
        "reward": {
          "silver": 44700,
          "merit": 456,
          "prestige": 120,
          "dropEquipmentIds": [
            "imperial_seal"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch17_s5",
        "chapterId": "ch17_ext_chibi",
        "name": "Hậu Quân Hoa Dung Đạo",
        "bossName": "Trương Liêu",
        "description": "Hậu Quân của Đại Chiến Xích Bích (Thủy Chiến) tại Hậu Quân Hoa Dung Đạo; địch cấp khoảng Lv.86, cần phá trận chaos_sword.",
        "recommendedPower": 117700,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 86,
            "troopType": "cavalry",
            "statScale": 1.66
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 86,
            "troopType": "strategist",
            "statScale": 1.67
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 86,
            "troopType": "strategist",
            "statScale": 1.68
          },
          {
            "slot": 5,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 86,
            "troopType": "dancer",
            "statScale": 1.69
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 86,
            "troopType": "strategist",
            "statScale": 1.7
          }
        ],
        "reward": {
          "silver": 49900,
          "merit": 478,
          "prestige": 126,
          "dropEquipmentIds": [
            "taiping_book"
          ],
          "dropChance": 0.2,
          "gold": 80
        }
      },
      {
        "id": "ch17_s6",
        "chapterId": "ch17_ext_chibi",
        "name": "Tinh Anh Thủy Quân I",
        "bossName": "Quách Gia",
        "description": "Tinh Anh của Đại Chiến Xích Bích (Thủy Chiến) tại Tinh Anh Thủy Quân I; địch cấp khoảng Lv.87, cần phá trận long_snake.",
        "recommendedPower": 127300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 88,
            "troopType": "strategist",
            "statScale": 1.81,
            "awakened": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 87,
            "troopType": "strategist",
            "statScale": 1.72
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 87,
            "troopType": "dancer",
            "statScale": 1.73
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 87,
            "troopType": "strategist",
            "statScale": 1.74
          },
          {
            "slot": 5,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 87,
            "troopType": "infantry",
            "statScale": 1.75
          }
        ],
        "reward": {
          "silver": 55100,
          "merit": 500,
          "prestige": 132,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch17_s7",
        "chapterId": "ch17_ext_chibi",
        "name": "Tinh Anh Thủy Quân II",
        "bossName": "Tư Mã Ý",
        "description": "Tinh Anh của Đại Chiến Xích Bích (Thủy Chiến) tại Tinh Anh Thủy Quân II; địch cấp khoảng Lv.88, cần phá trận fish_scale.",
        "recommendedPower": 137400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 89,
            "troopType": "strategist",
            "statScale": 1.85,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 88,
            "troopType": "dancer",
            "statScale": 1.76
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "strategist",
            "statScale": 1.77
          },
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "statScale": 1.78
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "statScale": 1.79
          }
        ],
        "reward": {
          "silver": 60300,
          "merit": 522,
          "prestige": 138,
          "dropEquipmentIds": [
            "imperial_seal"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch17_s8",
        "chapterId": "ch17_ext_chibi",
        "name": "Tinh Anh Thủy Quân III",
        "bossName": "Chân Cơ",
        "description": "Tinh Anh của Đại Chiến Xích Bích (Thủy Chiến) tại Tinh Anh Thủy Quân III; địch cấp khoảng Lv.88, cần phá trận arrow.",
        "recommendedPower": 141800,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 89,
            "troopType": "dancer",
            "statScale": 1.9,
            "awakened": true
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "strategist",
            "statScale": 1.8
          },
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "statScale": 1.81
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "statScale": 1.82
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 88,
            "troopType": "cavalry",
            "statScale": 1.83
          }
        ],
        "reward": {
          "silver": 65500,
          "merit": 544,
          "prestige": 144,
          "dropEquipmentIds": [
            "taiping_book"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch17_s9",
        "chapterId": "ch17_ext_chibi",
        "name": "Phó Tướng Thủy Quân Đô Đốc",
        "bossName": "Thủy Quân Đô Đốc",
        "description": "Phó Tướng của Đại Chiến Xích Bích (Thủy Chiến) tại Phó Tướng Thủy Quân Đô Đốc; địch cấp khoảng Lv.89, cần phá trận crane_wing.",
        "recommendedPower": 152900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "strategist",
            "statScale": 1.94
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 89,
            "troopType": "infantry",
            "statScale": 1.85
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 89,
            "troopType": "infantry",
            "statScale": 1.86
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 89,
            "troopType": "cavalry",
            "statScale": 1.87
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 89,
            "troopType": "cavalry",
            "statScale": 1.88
          }
        ],
        "reward": {
          "silver": 70800,
          "merit": 566,
          "prestige": 150,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch17_s10",
        "chapterId": "ch17_ext_chibi",
        "name": "Thủ Lĩnh Tào Tháo Thủy Quân — Boss Thủ Lĩnh",
        "bossName": "Tào Tháo Thủy Quân",
        "description": "Boss Thủ Lĩnh của Đại Chiến Xích Bích (Thủy Chiến) tại Thủ Lĩnh Tào Tháo Thủy Quân; địch cấp khoảng Lv.90, cần phá trận square.",
        "recommendedPower": 164600,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "strategist",
            "statScale": 2.06,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 90,
            "troopType": "infantry",
            "statScale": 1.9
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 90,
            "troopType": "infantry",
            "statScale": 1.91
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 90,
            "troopType": "cavalry",
            "statScale": 1.92
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 90,
            "troopType": "cavalry",
            "statScale": 1.93
          }
        ],
        "reward": {
          "silver": 76000,
          "merit": 588,
          "prestige": 156,
          "dropEquipmentIds": [
            "imperial_seal",
            "taiping_book",
            "green_dragon_blade"
          ],
          "dropChance": 0.45,
          "gold": 130,
          "capturableGeneralId": "dian_wei",
          "captureChance": 0.37
        }
      }
    ]
  },
  {
    "id": "ch18_ext_extra",
    "name": "Chương 18: Uy Chấn Tiêu Dao — Hợp Phì",
    "era": "Tam Quốc",
    "description": "",
    "stages": [
      {
        "id": "ch18_s1",
        "chapterId": "ch18_ext_extra",
        "name": "Tiền đồn Hợp Phì",
        "bossName": "Tào Tháo",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 1: Tiền đồn Hợp Phì. Địch Lv.91, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 20380,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 91,
            "troopType": "drummer",
            "statScale": 1.02
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 91,
            "troopType": "healer",
            "statScale": 1.02
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 91,
            "troopType": "cavalry",
            "statScale": 1.02
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 91,
            "troopType": "strategist",
            "statScale": 1.02
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 91,
            "troopType": "strategist",
            "statScale": 1.02
          }
        ],
        "reward": {
          "silver": 6660,
          "merit": 1665,
          "prestige": 878,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch18_s2",
        "chapterId": "ch18_ext_extra",
        "name": "Cầu Tiêu Dao",
        "bossName": "Hạ Hầu Đôn",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 2: Cầu Tiêu Dao. Địch Lv.92, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 20560,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 92,
            "troopType": "drummer",
            "statScale": 1.04
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 92,
            "troopType": "dancer",
            "statScale": 1.04
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 92,
            "troopType": "cavalry",
            "statScale": 1.04
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 92,
            "troopType": "strategist",
            "statScale": 1.04
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 92,
            "troopType": "strategist",
            "statScale": 1.04
          }
        ],
        "reward": {
          "silver": 6720,
          "merit": 1680,
          "prestige": 886,
          "dropEquipmentIds": [
            "xuanwu_armor",
            "bagua_shield"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch18_s3",
        "chapterId": "ch18_ext_extra",
        "name": "Doanh trại Trương Liêu",
        "bossName": "Trương Liêu",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 3: Doanh trại Trương Liêu. Địch Lv.93, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 20740,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 93,
            "troopType": "drummer",
            "statScale": 1.06
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 93,
            "troopType": "healer",
            "statScale": 1.06
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 93,
            "troopType": "cavalry",
            "statScale": 1.06
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 93,
            "troopType": "strategist",
            "statScale": 1.06
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 93,
            "troopType": "strategist",
            "statScale": 1.06
          }
        ],
        "reward": {
          "silver": 6780,
          "merit": 1695,
          "prestige": 894,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch18_s4",
        "chapterId": "ch18_ext_extra",
        "name": "Phục binh Tiêu Dao Tân",
        "bossName": "Quách Gia",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 4: Phục binh Tiêu Dao Tân. Địch Lv.94, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 20920,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 94,
            "troopType": "drummer",
            "statScale": 1.08
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 94,
            "troopType": "dancer",
            "statScale": 1.08
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 94,
            "troopType": "cavalry",
            "statScale": 1.08
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 94,
            "troopType": "strategist",
            "statScale": 1.08
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 94,
            "troopType": "strategist",
            "statScale": 1.08
          }
        ],
        "reward": {
          "silver": 6840,
          "merit": 1710,
          "prestige": 902,
          "dropEquipmentIds": [
            "bagua_shield",
            "taiping_book"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch18_s5",
        "chapterId": "ch18_ext_extra",
        "name": "Hỏa công bờ sông",
        "bossName": "Hứa Chử",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 5: Hỏa công bờ sông. Địch Lv.95, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 21100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 95,
            "troopType": "drummer",
            "statScale": 1.1
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 95,
            "troopType": "healer",
            "statScale": 1.1
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 95,
            "troopType": "cavalry",
            "statScale": 1.1
          },
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 95,
            "troopType": "strategist",
            "statScale": 1.1
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 95,
            "troopType": "strategist",
            "statScale": 1.1
          }
        ],
        "reward": {
          "silver": 6900,
          "merit": 1725,
          "prestige": 910,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch18_s6",
        "chapterId": "ch18_ext_extra",
        "name": "Trận địa cung thủ",
        "bossName": "Thái Sử Từ",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 6: Trận địa cung thủ. Địch Lv.96, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 21280,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 96,
            "troopType": "drummer",
            "statScale": 1.12
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 96,
            "troopType": "dancer",
            "statScale": 1.12
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 96,
            "troopType": "cavalry",
            "statScale": 1.12
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 96,
            "troopType": "strategist",
            "statScale": 1.12
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 96,
            "troopType": "strategist",
            "statScale": 1.12
          }
        ],
        "reward": {
          "silver": 6960,
          "merit": 1740,
          "prestige": 918,
          "dropEquipmentIds": [
            "taiping_book",
            "green_dragon_blade"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch18_s7",
        "chapterId": "ch18_ext_extra",
        "name": "Cửa ải Hợp Phì",
        "bossName": "Chân Cơ",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 7: Cửa ải Hợp Phì. Địch Lv.97, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 21460,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 97,
            "troopType": "drummer",
            "statScale": 1.14
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 97,
            "troopType": "healer",
            "statScale": 1.14
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 97,
            "troopType": "cavalry",
            "statScale": 1.14
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 97,
            "troopType": "strategist",
            "statScale": 1.14
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 97,
            "troopType": "strategist",
            "statScale": 1.14
          }
        ],
        "reward": {
          "silver": 7020,
          "merit": 1755,
          "prestige": 926,
          "dropEquipmentIds": [
            "imperial_seal"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch18_s8",
        "chapterId": "ch18_ext_extra",
        "name": "Doanh trung quân",
        "bossName": "Điển Vi",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 8: Doanh trung quân. Địch Lv.98, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 21640,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 98,
            "troopType": "drummer",
            "statScale": 1.16
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 98,
            "troopType": "dancer",
            "statScale": 1.16
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 98,
            "troopType": "cavalry",
            "statScale": 1.16
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 98,
            "troopType": "strategist",
            "statScale": 1.16
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 98,
            "troopType": "strategist",
            "statScale": 1.16
          }
        ],
        "reward": {
          "silver": 7080,
          "merit": 1770,
          "prestige": 934,
          "dropEquipmentIds": [
            "green_dragon_blade",
            "phoenix_cloak"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch18_s9",
        "chapterId": "ch18_ext_extra",
        "name": "Trận quyết chiến Tiêu Dao",
        "bossName": "Hạ Hầu Uyên",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 9: Trận quyết chiến Tiêu Dao. Địch Lv.99, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 21820,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 99,
            "troopType": "drummer",
            "statScale": 1.18
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 99,
            "troopType": "healer",
            "statScale": 1.18
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 99,
            "troopType": "cavalry",
            "statScale": 1.18
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 99,
            "troopType": "strategist",
            "statScale": 1.18
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 99,
            "troopType": "strategist",
            "statScale": 1.18
          }
        ],
        "reward": {
          "silver": 7140,
          "merit": 1785,
          "prestige": 942,
          "dropEquipmentIds": [
            "xuanwu_armor"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch18_s10",
        "chapterId": "ch18_ext_extra",
        "name": "Uy Chấn Tiêu Dao — Trương Liêu",
        "bossName": "Trương Liêu",
        "description": "Uy Chấn Tiêu Dao — Hợp Phì — Ải 10: Uy Chấn Tiêu Dao — Trương Liêu. Địch Lv.100, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 22000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 100,
            "troopType": "drummer",
            "statScale": 1.2
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 100,
            "troopType": "dancer",
            "statScale": 1.2
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 100,
            "troopType": "cavalry",
            "statScale": 1.2
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 100,
            "troopType": "strategist",
            "statScale": 1.2
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 100,
            "troopType": "strategist",
            "statScale": 1.2
          }
        ],
        "reward": {
          "silver": 7200,
          "merit": 1800,
          "prestige": 950,
          "dropEquipmentIds": [
            "phoenix_cloak",
            "red_hare"
          ],
          "dropChance": 0.45,
          "gold": 20,
          "capturableGeneralId": "taishi_ci",
          "captureChance": 0.12
        }
      }
    ]
  },
  {
    "id": "ch19_ext_extra",
    "name": "Chương 19: Định Quân Sơn — Hán Trung",
    "era": "Tam Quốc",
    "description": "",
    "stages": [
      {
        "id": "ch19_s1",
        "chapterId": "ch19_ext_extra",
        "name": "Đường lên Định Quân",
        "bossName": "Hạ Hầu Uyên",
        "description": "Định Quân Sơn — Hán Trung — Ải 1: Đường lên Định Quân. Địch Lv.101, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 22180,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 101,
            "troopType": "drummer",
            "statScale": 1.22
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 101,
            "troopType": "healer",
            "statScale": 1.22
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 101,
            "troopType": "strategist",
            "statScale": 1.22
          },
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 101,
            "troopType": "strategist",
            "statScale": 1.22
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 101,
            "troopType": "cavalry",
            "statScale": 1.22
          }
        ],
        "reward": {
          "silver": 7260,
          "merit": 1815,
          "prestige": 958,
          "dropEquipmentIds": [
            "xuanwu_armor"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch19_s2",
        "chapterId": "ch19_ext_extra",
        "name": "Doanh trại Hạ Hầu Uyên",
        "bossName": "Trương Liêu",
        "description": "Định Quân Sơn — Hán Trung — Ải 2: Doanh trại Hạ Hầu Uyên. Địch Lv.102, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 22360,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 102,
            "troopType": "drummer",
            "statScale": 1.24
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 102,
            "troopType": "dancer",
            "statScale": 1.24
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 102,
            "troopType": "strategist",
            "statScale": 1.24
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 102,
            "troopType": "strategist",
            "statScale": 1.24
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 102,
            "troopType": "cavalry",
            "statScale": 1.24
          }
        ],
        "reward": {
          "silver": 7320,
          "merit": 1830,
          "prestige": 966,
          "dropEquipmentIds": [
            "phoenix_cloak",
            "red_hare"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch19_s3",
        "chapterId": "ch19_ext_extra",
        "name": "Trận địa núi Định Quân",
        "bossName": "Tào Tháo",
        "description": "Định Quân Sơn — Hán Trung — Ải 3: Trận địa núi Định Quân. Địch Lv.103, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 22540,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 103,
            "troopType": "drummer",
            "statScale": 1.26
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 103,
            "troopType": "healer",
            "statScale": 1.26
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 103,
            "troopType": "strategist",
            "statScale": 1.26
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 103,
            "troopType": "strategist",
            "statScale": 1.26
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 103,
            "troopType": "cavalry",
            "statScale": 1.26
          }
        ],
        "reward": {
          "silver": 7380,
          "merit": 1845,
          "prestige": 974,
          "dropEquipmentIds": [
            "bagua_shield"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch19_s4",
        "chapterId": "ch19_ext_extra",
        "name": "Phục binh Hán Thủy",
        "bossName": "Quách Gia",
        "description": "Định Quân Sơn — Hán Trung — Ải 4: Phục binh Hán Thủy. Địch Lv.105, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 22900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 105,
            "troopType": "drummer",
            "statScale": 1.3
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 105,
            "troopType": "dancer",
            "statScale": 1.3
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 105,
            "troopType": "strategist",
            "statScale": 1.3
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 105,
            "troopType": "strategist",
            "statScale": 1.3
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 105,
            "troopType": "cavalry",
            "statScale": 1.3
          }
        ],
        "reward": {
          "silver": 7500,
          "merit": 1875,
          "prestige": 990,
          "dropEquipmentIds": [
            "red_hare",
            "imperial_seal"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch19_s5",
        "chapterId": "ch19_ext_extra",
        "name": "Cầu phao Hán Trung",
        "bossName": "Hoàng Trung",
        "description": "Định Quân Sơn — Hán Trung — Ải 5: Cầu phao Hán Trung. Địch Lv.106, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 23080,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 106,
            "troopType": "drummer",
            "statScale": 1.32
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 106,
            "troopType": "healer",
            "statScale": 1.32
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 106,
            "troopType": "strategist",
            "statScale": 1.32
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 106,
            "troopType": "strategist",
            "statScale": 1.32
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 106,
            "troopType": "cavalry",
            "statScale": 1.32
          }
        ],
        "reward": {
          "silver": 7560,
          "merit": 1890,
          "prestige": 998,
          "dropEquipmentIds": [
            "taiping_book"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch19_s6",
        "chapterId": "ch19_ext_extra",
        "name": "Trận cung thủ Định Quân",
        "bossName": "Lữ Mông",
        "description": "Định Quân Sơn — Hán Trung — Ải 6: Trận cung thủ Định Quân. Địch Lv.107, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 23260,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 107,
            "troopType": "drummer",
            "statScale": 1.34
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 107,
            "troopType": "dancer",
            "statScale": 1.34
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 107,
            "troopType": "strategist",
            "statScale": 1.34
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 107,
            "troopType": "strategist",
            "statScale": 1.34
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 107,
            "troopType": "cavalry",
            "statScale": 1.34
          }
        ],
        "reward": {
          "silver": 7620,
          "merit": 1905,
          "prestige": 1006,
          "dropEquipmentIds": [
            "imperial_seal",
            "xuanwu_armor"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch19_s7",
        "chapterId": "ch19_ext_extra",
        "name": "Cửa ải Hán Trung",
        "bossName": "Hứa Chử",
        "description": "Định Quân Sơn — Hán Trung — Ải 7: Cửa ải Hán Trung. Địch Lv.108, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 23440,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 108,
            "troopType": "drummer",
            "statScale": 1.36
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 108,
            "troopType": "healer",
            "statScale": 1.36
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 108,
            "troopType": "strategist",
            "statScale": 1.36
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 108,
            "troopType": "strategist",
            "statScale": 1.36
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 108,
            "troopType": "cavalry",
            "statScale": 1.36
          }
        ],
        "reward": {
          "silver": 7680,
          "merit": 1920,
          "prestige": 1014,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch19_s8",
        "chapterId": "ch19_ext_extra",
        "name": "Doanh trung quân Hán Trung",
        "bossName": "Chân Cơ",
        "description": "Định Quân Sơn — Hán Trung — Ải 8: Doanh trung quân Hán Trung. Địch Lv.110, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 23800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 110,
            "troopType": "drummer",
            "statScale": 1.4
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 110,
            "troopType": "dancer",
            "statScale": 1.4
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 110,
            "troopType": "strategist",
            "statScale": 1.4
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 110,
            "troopType": "strategist",
            "statScale": 1.4
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 110,
            "troopType": "cavalry",
            "statScale": 1.4
          }
        ],
        "reward": {
          "silver": 7800,
          "merit": 1950,
          "prestige": 1030,
          "dropEquipmentIds": [
            "xuanwu_armor",
            "bagua_shield"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch19_s9",
        "chapterId": "ch19_ext_extra",
        "name": "Trận quyết chiến Định Quân",
        "bossName": "Điển Vi",
        "description": "Định Quân Sơn — Hán Trung — Ải 9: Trận quyết chiến Định Quân. Địch Lv.111, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 23980,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 111,
            "troopType": "drummer",
            "statScale": 1.42
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 111,
            "troopType": "healer",
            "statScale": 1.42
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 111,
            "troopType": "strategist",
            "statScale": 1.42
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 111,
            "troopType": "strategist",
            "statScale": 1.42
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 111,
            "troopType": "cavalry",
            "statScale": 1.42
          }
        ],
        "reward": {
          "silver": 7860,
          "merit": 1965,
          "prestige": 1038,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch19_s10",
        "chapterId": "ch19_ext_extra",
        "name": "Định Quân Sơn — Hạ Hầu Uyên",
        "bossName": "Hạ Hầu Uyên",
        "description": "Định Quân Sơn — Hán Trung — Ải 10: Định Quân Sơn — Hạ Hầu Uyên. Địch Lv.112, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 24160,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 112,
            "troopType": "drummer",
            "statScale": 1.44
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 112,
            "troopType": "dancer",
            "statScale": 1.44
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 112,
            "troopType": "archer",
            "statScale": 1.44
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 112,
            "troopType": "strategist",
            "statScale": 1.44
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 112,
            "troopType": "cavalry",
            "statScale": 1.44
          }
        ],
        "reward": {
          "silver": 7920,
          "merit": 1980,
          "prestige": 1046,
          "dropEquipmentIds": [
            "bagua_shield",
            "taiping_book"
          ],
          "dropChance": 0.45,
          "gold": 20,
          "capturableGeneralId": "lu_meng",
          "captureChance": 0.12
        }
      }
    ]
  },
  {
    "id": "ch20_ext_extra",
    "name": "Chương 20: Thất Cầm Mạnh Hoạch — Nam Man",
    "era": "Tam Quốc",
    "description": "",
    "stages": [
      {
        "id": "ch20_s1",
        "chapterId": "ch20_ext_extra",
        "name": "Rừng chướng khí Nam Man",
        "bossName": "Trương Liêu",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 1: Rừng chướng khí Nam Man. Địch Lv.113, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 24340,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 113,
            "troopType": "drummer",
            "statScale": 1.46
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 113,
            "troopType": "healer",
            "statScale": 1.46
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 113,
            "troopType": "spear",
            "statScale": 1.46
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 113,
            "troopType": "strategist",
            "statScale": 1.46
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 113,
            "troopType": "cavalry",
            "statScale": 1.46
          }
        ],
        "reward": {
          "silver": 7980,
          "merit": 1995,
          "prestige": 1054,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch20_s2",
        "chapterId": "ch20_ext_extra",
        "name": "Doanh trại Mạnh Hoạch",
        "bossName": "Mã Siêu",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 2: Doanh trại Mạnh Hoạch. Địch Lv.114, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 24520,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 114,
            "troopType": "drummer",
            "statScale": 1.48
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 114,
            "troopType": "dancer",
            "statScale": 1.48
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 114,
            "troopType": "spear",
            "statScale": 1.48
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 114,
            "troopType": "strategist",
            "statScale": 1.48
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 114,
            "troopType": "cavalry",
            "statScale": 1.48
          }
        ],
        "reward": {
          "silver": 8040,
          "merit": 2010,
          "prestige": 1062,
          "dropEquipmentIds": [
            "bagua_shield",
            "taiping_book"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch20_s3",
        "chapterId": "ch20_ext_extra",
        "name": "Trận voi chiến",
        "bossName": "Triệu Vân",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 3: Trận voi chiến. Địch Lv.115, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 24700,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 115,
            "troopType": "drummer",
            "statScale": 1.5
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 115,
            "troopType": "healer",
            "statScale": 1.5
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 115,
            "troopType": "spear",
            "statScale": 1.5
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 115,
            "troopType": "strategist",
            "statScale": 1.5
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 115,
            "troopType": "cavalry",
            "statScale": 1.5
          }
        ],
        "reward": {
          "silver": 8100,
          "merit": 2025,
          "prestige": 1070,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch20_s4",
        "chapterId": "ch20_ext_extra",
        "name": "Đầm lầy Nam Trung",
        "bossName": "Tôn Sách",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 4: Đầm lầy Nam Trung. Địch Lv.117, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 25060,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 117,
            "troopType": "drummer",
            "statScale": 1.54
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 117,
            "troopType": "dancer",
            "statScale": 1.54
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 117,
            "troopType": "spear",
            "statScale": 1.54
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 117,
            "troopType": "strategist",
            "statScale": 1.54
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 117,
            "troopType": "cavalry",
            "statScale": 1.54
          }
        ],
        "reward": {
          "silver": 8220,
          "merit": 2055,
          "prestige": 1086,
          "dropEquipmentIds": [
            "taiping_book",
            "green_dragon_blade"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch20_s5",
        "chapterId": "ch20_ext_extra",
        "name": "Trận hỏa công Nam Man",
        "bossName": "Lữ Mông",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 5: Trận hỏa công Nam Man. Địch Lv.118, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 25240,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 118,
            "troopType": "drummer",
            "statScale": 1.56
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 118,
            "troopType": "healer",
            "statScale": 1.56
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 118,
            "troopType": "spear",
            "statScale": 1.56
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 118,
            "troopType": "strategist",
            "statScale": 1.56
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 118,
            "troopType": "cavalry",
            "statScale": 1.56
          }
        ],
        "reward": {
          "silver": 8280,
          "merit": 2070,
          "prestige": 1094,
          "dropEquipmentIds": [
            "imperial_seal"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch20_s6",
        "chapterId": "ch20_ext_extra",
        "name": "Động Chúc Dung",
        "bossName": "Cam Ninh",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 6: Động Chúc Dung. Địch Lv.119, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 25420,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 119,
            "troopType": "drummer",
            "statScale": 1.58
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 119,
            "troopType": "dancer",
            "statScale": 1.58
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 119,
            "troopType": "spear",
            "statScale": 1.58
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 119,
            "troopType": "strategist",
            "statScale": 1.58
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 119,
            "troopType": "cavalry",
            "statScale": 1.58
          }
        ],
        "reward": {
          "silver": 8340,
          "merit": 2085,
          "prestige": 1102,
          "dropEquipmentIds": [
            "green_dragon_blade",
            "phoenix_cloak"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch20_s7",
        "chapterId": "ch20_ext_extra",
        "name": "Cửa ải Nam Man",
        "bossName": "Hoa Đà",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 7: Cửa ải Nam Man. Địch Lv.120, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 25600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 120,
            "troopType": "drummer",
            "statScale": 1.6,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 120,
            "troopType": "healer",
            "statScale": 1.6,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 120,
            "troopType": "spear",
            "statScale": 1.6,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 120,
            "troopType": "strategist",
            "statScale": 1.6,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 120,
            "troopType": "cavalry",
            "statScale": 1.6,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8400,
          "merit": 2100,
          "prestige": 1110,
          "dropEquipmentIds": [
            "xuanwu_armor"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch20_s8",
        "chapterId": "ch20_ext_extra",
        "name": "Doanh trung quân Mạnh Hoạch",
        "bossName": "Chân Cơ",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 8: Doanh trung quân Mạnh Hoạch. Địch Lv.122, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 25960,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 122,
            "troopType": "drummer",
            "statScale": 1.64,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 122,
            "troopType": "dancer",
            "statScale": 1.64,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 122,
            "troopType": "spear",
            "statScale": 1.64,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 122,
            "troopType": "strategist",
            "statScale": 1.64,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 122,
            "troopType": "cavalry",
            "statScale": 1.64,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8520,
          "merit": 2130,
          "prestige": 1126,
          "dropEquipmentIds": [
            "phoenix_cloak",
            "red_hare"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch20_s9",
        "chapterId": "ch20_ext_extra",
        "name": "Trận quyết chiến Thất Cầm",
        "bossName": "Điêu Thuyền",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 9: Trận quyết chiến Thất Cầm. Địch Lv.123, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 26140,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 123,
            "troopType": "drummer",
            "statScale": 1.66,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 123,
            "troopType": "healer",
            "statScale": 1.66,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 123,
            "troopType": "spear",
            "statScale": 1.66,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 123,
            "troopType": "strategist",
            "statScale": 1.66,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 123,
            "troopType": "cavalry",
            "statScale": 1.66,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8580,
          "merit": 2145,
          "prestige": 1134,
          "dropEquipmentIds": [
            "bagua_shield"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch20_s10",
        "chapterId": "ch20_ext_extra",
        "name": "Thất Cầm Mạnh Hoạch — Chúc Dung",
        "bossName": "Mạnh Hoạch",
        "description": "Thất Cầm Mạnh Hoạch — Nam Man — Ải 10: Thất Cầm Mạnh Hoạch — Chúc Dung. Địch Lv.124, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 26320,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 124,
            "troopType": "drummer",
            "statScale": 1.68,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 124,
            "troopType": "dancer",
            "statScale": 1.68,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 124,
            "troopType": "cavalry",
            "statScale": 1.68,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 124,
            "troopType": "strategist",
            "statScale": 1.68,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 124,
            "troopType": "cavalry",
            "statScale": 1.68,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8640,
          "merit": 2160,
          "prestige": 1142,
          "dropEquipmentIds": [
            "red_hare",
            "imperial_seal"
          ],
          "dropChance": 0.45,
          "gold": 20,
          "capturableGeneralId": "sun_ce",
          "captureChance": 0.12
        }
      }
    ]
  },
  {
    "id": "ch21_ext_extra",
    "name": "Chương 21: Hỏa Thiêu Liên Doanh — Di Lăng",
    "era": "Tam Quốc",
    "description": "",
    "stages": [
      {
        "id": "ch21_s1",
        "chapterId": "ch21_ext_extra",
        "name": "Bờ sông Di Lăng",
        "bossName": "Lục Tốn",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 1: Bờ sông Di Lăng. Địch Lv.125, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 26500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 125,
            "troopType": "drummer",
            "statScale": 1.7,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 125,
            "troopType": "healer",
            "statScale": 1.7,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 125,
            "troopType": "infantry",
            "statScale": 1.7,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 125,
            "troopType": "strategist",
            "statScale": 1.7,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 125,
            "troopType": "strategist",
            "statScale": 1.7,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8700,
          "merit": 2175,
          "prestige": 1150,
          "dropEquipmentIds": [
            "bagua_shield"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch21_s2",
        "chapterId": "ch21_ext_extra",
        "name": "Liên doanh bảy trăm dặm",
        "bossName": "Chu Du",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 2: Liên doanh bảy trăm dặm. Địch Lv.126, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 26680,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 126,
            "troopType": "drummer",
            "statScale": 1.72,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 126,
            "troopType": "dancer",
            "statScale": 1.72,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 126,
            "troopType": "infantry",
            "statScale": 1.72,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 126,
            "troopType": "strategist",
            "statScale": 1.72,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 126,
            "troopType": "strategist",
            "statScale": 1.72,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8760,
          "merit": 2190,
          "prestige": 1158,
          "dropEquipmentIds": [
            "red_hare",
            "imperial_seal"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch21_s3",
        "chapterId": "ch21_ext_extra",
        "name": "Trận hỏa công Di Lăng",
        "bossName": "Tôn Quyền",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 3: Trận hỏa công Di Lăng. Địch Lv.127, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 26860,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 127,
            "troopType": "drummer",
            "statScale": 1.74,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 127,
            "troopType": "healer",
            "statScale": 1.74,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 127,
            "troopType": "infantry",
            "statScale": 1.74,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 127,
            "troopType": "strategist",
            "statScale": 1.74,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 127,
            "troopType": "strategist",
            "statScale": 1.74,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8820,
          "merit": 2205,
          "prestige": 1166,
          "dropEquipmentIds": [
            "taiping_book"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch21_s4",
        "chapterId": "ch21_ext_extra",
        "name": "Doanh trại Lục Tốn",
        "bossName": "Cam Ninh",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 4: Doanh trại Lục Tốn. Địch Lv.129, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 27220,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 129,
            "troopType": "drummer",
            "statScale": 1.78,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 129,
            "troopType": "dancer",
            "statScale": 1.78,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 129,
            "troopType": "infantry",
            "statScale": 1.78,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 129,
            "troopType": "strategist",
            "statScale": 1.78,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 129,
            "troopType": "strategist",
            "statScale": 1.78,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 8940,
          "merit": 2235,
          "prestige": 1182,
          "dropEquipmentIds": [
            "imperial_seal",
            "xuanwu_armor"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch21_s5",
        "chapterId": "ch21_ext_extra",
        "name": "Phục binh rừng Di Lăng",
        "bossName": "Lữ Mông",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 5: Phục binh rừng Di Lăng. Địch Lv.130, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 27400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 130,
            "troopType": "drummer",
            "statScale": 1.8,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 130,
            "troopType": "healer",
            "statScale": 1.8,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 130,
            "troopType": "infantry",
            "statScale": 1.8,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 130,
            "troopType": "strategist",
            "statScale": 1.8,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 130,
            "troopType": "strategist",
            "statScale": 1.8,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9000,
          "merit": 2250,
          "prestige": 1190,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch21_s6",
        "chapterId": "ch21_ext_extra",
        "name": "Trận địa cung thủ Ngô",
        "bossName": "Tôn Sách",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 6: Trận địa cung thủ Ngô. Địch Lv.131, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 27580,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 131,
            "troopType": "drummer",
            "statScale": 1.82,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 131,
            "troopType": "dancer",
            "statScale": 1.82,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 131,
            "troopType": "infantry",
            "statScale": 1.82,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 131,
            "troopType": "strategist",
            "statScale": 1.82,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 131,
            "troopType": "strategist",
            "statScale": 1.82,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9060,
          "merit": 2265,
          "prestige": 1198,
          "dropEquipmentIds": [
            "xuanwu_armor",
            "bagua_shield"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch21_s7",
        "chapterId": "ch21_ext_extra",
        "name": "Cửa ải Di Lăng",
        "bossName": "Thái Sử Từ",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 7: Cửa ải Di Lăng. Địch Lv.132, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 27760,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 132,
            "troopType": "drummer",
            "statScale": 1.84,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 132,
            "troopType": "healer",
            "statScale": 1.84,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 132,
            "troopType": "infantry",
            "statScale": 1.84,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 132,
            "troopType": "strategist",
            "statScale": 1.84,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 132,
            "troopType": "strategist",
            "statScale": 1.84,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9120,
          "merit": 2280,
          "prestige": 1206,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch21_s8",
        "chapterId": "ch21_ext_extra",
        "name": "Doanh trung quân Đông Ngô",
        "bossName": "Tiểu Kiều",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 8: Doanh trung quân Đông Ngô. Địch Lv.134, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 28120,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 134,
            "troopType": "drummer",
            "statScale": 1.88,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 134,
            "troopType": "dancer",
            "statScale": 1.88,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 134,
            "troopType": "infantry",
            "statScale": 1.88,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 134,
            "troopType": "strategist",
            "statScale": 1.88,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 134,
            "troopType": "strategist",
            "statScale": 1.88,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9240,
          "merit": 2310,
          "prestige": 1222,
          "dropEquipmentIds": [
            "bagua_shield",
            "taiping_book"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch21_s9",
        "chapterId": "ch21_ext_extra",
        "name": "Trận quyết chiến Di Lăng",
        "bossName": "Đại Kiều",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 9: Trận quyết chiến Di Lăng. Địch Lv.135, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 28300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 135,
            "troopType": "drummer",
            "statScale": 1.9,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 135,
            "troopType": "healer",
            "statScale": 1.9,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 135,
            "troopType": "infantry",
            "statScale": 1.9,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 135,
            "troopType": "strategist",
            "statScale": 1.9,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 135,
            "troopType": "strategist",
            "statScale": 1.9,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9300,
          "merit": 2325,
          "prestige": 1230,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch21_s10",
        "chapterId": "ch21_ext_extra",
        "name": "Hỏa Thiêu Liên Doanh — Lục Tốn",
        "bossName": "Lục Tốn",
        "description": "Hỏa Thiêu Liên Doanh — Di Lăng — Ải 10: Hỏa Thiêu Liên Doanh — Lục Tốn. Địch Lv.136, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 28480,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 136,
            "troopType": "drummer",
            "statScale": 1.92,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 136,
            "troopType": "dancer",
            "statScale": 1.92,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 136,
            "troopType": "strategist",
            "statScale": 1.92,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 136,
            "troopType": "strategist",
            "statScale": 1.92,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 136,
            "troopType": "strategist",
            "statScale": 1.92,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9360,
          "merit": 2340,
          "prestige": 1238,
          "dropEquipmentIds": [
            "taiping_book",
            "green_dragon_blade"
          ],
          "dropChance": 0.45,
          "gold": 20,
          "capturableGeneralId": "lu_xun",
          "captureChance": 0.12
        }
      }
    ]
  },
  {
    "id": "ch22_ext_extra",
    "name": "Chương 22: Lục Xuất Kỳ Sơn — Bắc Phạt",
    "era": "Tam Quốc",
    "description": "",
    "stages": [
      {
        "id": "ch22_s1",
        "chapterId": "ch22_ext_extra",
        "name": "Đường lên Kỳ Sơn",
        "bossName": "Tư Mã Ý",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 1: Đường lên Kỳ Sơn. Địch Lv.137, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 28660,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 137,
            "troopType": "drummer",
            "statScale": 1.94,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 137,
            "troopType": "healer",
            "statScale": 1.94,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 137,
            "troopType": "strategist",
            "statScale": 1.94,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 137,
            "troopType": "strategist",
            "statScale": 1.94,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 137,
            "troopType": "strategist",
            "statScale": 1.94,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9420,
          "merit": 2355,
          "prestige": 1246,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch22_s2",
        "chapterId": "ch22_ext_extra",
        "name": "Doanh trại Tư Mã Ý",
        "bossName": "Gia Cát Lượng",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 2: Doanh trại Tư Mã Ý. Địch Lv.138, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 28840,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 138,
            "troopType": "drummer",
            "statScale": 1.96,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 138,
            "troopType": "dancer",
            "statScale": 1.96,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 138,
            "troopType": "strategist",
            "statScale": 1.96,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 138,
            "troopType": "strategist",
            "statScale": 1.96,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 138,
            "troopType": "strategist",
            "statScale": 1.96,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9480,
          "merit": 2370,
          "prestige": 1254,
          "dropEquipmentIds": [
            "taiping_book",
            "green_dragon_blade"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch22_s3",
        "chapterId": "ch22_ext_extra",
        "name": "Trận địa Kỳ Sơn",
        "bossName": "Khương Duy",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 3: Trận địa Kỳ Sơn. Địch Lv.139, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 29020,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 139,
            "troopType": "drummer",
            "statScale": 1.98,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 139,
            "troopType": "healer",
            "statScale": 1.98,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 139,
            "troopType": "strategist",
            "statScale": 1.98,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 139,
            "troopType": "strategist",
            "statScale": 1.98,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 139,
            "troopType": "strategist",
            "statScale": 1.98,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9540,
          "merit": 2385,
          "prestige": 1262,
          "dropEquipmentIds": [
            "imperial_seal"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch22_s4",
        "chapterId": "ch22_ext_extra",
        "name": "Phục binh Vị Thủy",
        "bossName": "Tào Tháo",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 4: Phục binh Vị Thủy. Địch Lv.141, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 29380,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 141,
            "troopType": "drummer",
            "statScale": 2.02,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 141,
            "troopType": "dancer",
            "statScale": 2.02,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 141,
            "troopType": "strategist",
            "statScale": 2.02,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 141,
            "troopType": "strategist",
            "statScale": 2.02,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 141,
            "troopType": "strategist",
            "statScale": 2.02,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9660,
          "merit": 2415,
          "prestige": 1278,
          "dropEquipmentIds": [
            "green_dragon_blade",
            "phoenix_cloak"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch22_s5",
        "chapterId": "ch22_ext_extra",
        "name": "Trận mưu kế Kỳ Sơn",
        "bossName": "Quách Gia",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 5: Trận mưu kế Kỳ Sơn. Địch Lv.142, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 29560,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 142,
            "troopType": "drummer",
            "statScale": 2.04,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 142,
            "troopType": "healer",
            "statScale": 2.04,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 142,
            "troopType": "strategist",
            "statScale": 2.04,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 142,
            "troopType": "strategist",
            "statScale": 2.04,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 142,
            "troopType": "strategist",
            "statScale": 2.04,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9720,
          "merit": 2430,
          "prestige": 1286,
          "dropEquipmentIds": [
            "xuanwu_armor"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch22_s6",
        "chapterId": "ch22_ext_extra",
        "name": "Cửa ải Thượng Phương Cốc",
        "bossName": "Giả Hủ",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 6: Cửa ải Thượng Phương Cốc. Địch Lv.143, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 29740,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 143,
            "troopType": "drummer",
            "statScale": 2.06,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 143,
            "troopType": "dancer",
            "statScale": 2.06,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 143,
            "troopType": "strategist",
            "statScale": 2.06,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 143,
            "troopType": "strategist",
            "statScale": 2.06,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 143,
            "troopType": "strategist",
            "statScale": 2.06,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9780,
          "merit": 2445,
          "prestige": 1294,
          "dropEquipmentIds": [
            "phoenix_cloak",
            "red_hare"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch22_s7",
        "chapterId": "ch22_ext_extra",
        "name": "Doanh trung quân Ngụy",
        "bossName": "Trương Liêu",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 7: Doanh trung quân Ngụy. Địch Lv.144, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 29920,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 144,
            "troopType": "drummer",
            "statScale": 2.08,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 144,
            "troopType": "healer",
            "statScale": 2.08,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 144,
            "troopType": "strategist",
            "statScale": 2.08,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 144,
            "troopType": "strategist",
            "statScale": 2.08,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 144,
            "troopType": "strategist",
            "statScale": 2.08,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9840,
          "merit": 2460,
          "prestige": 1302,
          "dropEquipmentIds": [
            "bagua_shield"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch22_s8",
        "chapterId": "ch22_ext_extra",
        "name": "Trận địa mai phục",
        "bossName": "Điển Vi",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 8: Trận địa mai phục. Địch Lv.146, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 30280,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 146,
            "troopType": "drummer",
            "statScale": 2.12,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 146,
            "troopType": "dancer",
            "statScale": 2.12,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 146,
            "troopType": "strategist",
            "statScale": 2.12,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 146,
            "troopType": "strategist",
            "statScale": 2.12,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 146,
            "troopType": "strategist",
            "statScale": 2.12,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 9960,
          "merit": 2490,
          "prestige": 1318,
          "dropEquipmentIds": [
            "red_hare",
            "imperial_seal"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch22_s9",
        "chapterId": "ch22_ext_extra",
        "name": "Trận quyết chiến Kỳ Sơn",
        "bossName": "Hoàng Nguyệt Anh",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 9: Trận quyết chiến Kỳ Sơn. Địch Lv.147, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 30460,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 147,
            "troopType": "drummer",
            "statScale": 2.14,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 147,
            "troopType": "healer",
            "statScale": 2.14,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 147,
            "troopType": "strategist",
            "statScale": 2.14,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 147,
            "troopType": "strategist",
            "statScale": 2.14,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 147,
            "troopType": "strategist",
            "statScale": 2.14,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10020,
          "merit": 2505,
          "prestige": 1326,
          "dropEquipmentIds": [
            "taiping_book"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch22_s10",
        "chapterId": "ch22_ext_extra",
        "name": "Lục Xuất Kỳ Sơn — Tư Mã Ý",
        "bossName": "Tư Mã Ý",
        "description": "Lục Xuất Kỳ Sơn — Bắc Phạt — Ải 10: Lục Xuất Kỳ Sơn — Tư Mã Ý. Địch Lv.148, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 30640,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 148,
            "troopType": "drummer",
            "statScale": 2.16,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 148,
            "troopType": "dancer",
            "statScale": 2.16,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 148,
            "troopType": "strategist",
            "statScale": 2.16,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 148,
            "troopType": "strategist",
            "statScale": 2.16,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 148,
            "troopType": "strategist",
            "statScale": 2.16,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10080,
          "merit": 2520,
          "prestige": 1334,
          "dropEquipmentIds": [
            "imperial_seal",
            "xuanwu_armor"
          ],
          "dropChance": 0.45,
          "gold": 20,
          "capturableGeneralId": "sima_yi",
          "captureChance": 0.12
        }
      }
    ]
  },
  {
    "id": "ch23_ext_extra",
    "name": "Chương 23: Chung Cục Tam Quốc — Thiên Hạ Quy Nhất",
    "era": "Tam Quốc",
    "description": "",
    "stages": [
      {
        "id": "ch23_s1",
        "chapterId": "ch23_ext_extra",
        "name": "Cửa ải Kiếm Các",
        "bossName": "Khương Duy",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 1: Cửa ải Kiếm Các. Địch Lv.149, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 30820,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 149,
            "troopType": "drummer",
            "statScale": 2.18,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 149,
            "troopType": "healer",
            "statScale": 2.18,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 149,
            "troopType": "spear",
            "statScale": 2.18,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 149,
            "troopType": "strategist",
            "statScale": 2.18,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 149,
            "troopType": "strategist",
            "statScale": 2.18,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10140,
          "merit": 2535,
          "prestige": 1342,
          "dropEquipmentIds": [
            "taiping_book"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch23_s2",
        "chapterId": "ch23_ext_extra",
        "name": "Doanh trại Khương Duy",
        "bossName": "Gia Cát Lượng",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 2: Doanh trại Khương Duy. Địch Lv.150, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 31000,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 150,
            "troopType": "drummer",
            "statScale": 2.2,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 150,
            "troopType": "dancer",
            "statScale": 2.2,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 150,
            "troopType": "spear",
            "statScale": 2.2,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 150,
            "troopType": "strategist",
            "statScale": 2.2,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 150,
            "troopType": "strategist",
            "statScale": 2.2,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10200,
          "merit": 2550,
          "prestige": 1350,
          "dropEquipmentIds": [
            "imperial_seal",
            "xuanwu_armor"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch23_s3",
        "chapterId": "ch23_ext_extra",
        "name": "Trận địa Miên Trúc",
        "bossName": "Triệu Vân",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 3: Trận địa Miên Trúc. Địch Lv.151, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 31180,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 151,
            "troopType": "drummer",
            "statScale": 2.22,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 151,
            "troopType": "healer",
            "statScale": 2.22,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 151,
            "troopType": "spear",
            "statScale": 2.22,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 151,
            "troopType": "strategist",
            "statScale": 2.22,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 151,
            "troopType": "strategist",
            "statScale": 2.22,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10260,
          "merit": 2565,
          "prestige": 1358,
          "dropEquipmentIds": [
            "green_dragon_blade"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch23_s4",
        "chapterId": "ch23_ext_extra",
        "name": "Phục binh Đặng Ngải",
        "bossName": "Tư Mã Ý",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 4: Phục binh Đặng Ngải. Địch Lv.153, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 31540,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 153,
            "troopType": "drummer",
            "statScale": 2.26,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 153,
            "troopType": "dancer",
            "statScale": 2.26,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 153,
            "troopType": "spear",
            "statScale": 2.26,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 153,
            "troopType": "strategist",
            "statScale": 2.26,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 153,
            "troopType": "strategist",
            "statScale": 2.26,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10380,
          "merit": 2595,
          "prestige": 1374,
          "dropEquipmentIds": [
            "xuanwu_armor",
            "bagua_shield"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch23_s5",
        "chapterId": "ch23_ext_extra",
        "name": "Đường mòn Âm Bình",
        "bossName": "Trương Liêu",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 5: Đường mòn Âm Bình. Địch Lv.154, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 31720,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 154,
            "troopType": "drummer",
            "statScale": 2.28,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 154,
            "troopType": "healer",
            "statScale": 2.28,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 154,
            "troopType": "spear",
            "statScale": 2.28,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 154,
            "troopType": "strategist",
            "statScale": 2.28,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 154,
            "troopType": "strategist",
            "statScale": 2.28,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10440,
          "merit": 2610,
          "prestige": 1382,
          "dropEquipmentIds": [
            "phoenix_cloak"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch23_s6",
        "chapterId": "ch23_ext_extra",
        "name": "Trận quyết chiến Thành Đô",
        "bossName": "Tào Tháo",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 6: Trận quyết chiến Thành Đô. Địch Lv.155, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 31900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 155,
            "troopType": "drummer",
            "statScale": 2.3,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 155,
            "troopType": "dancer",
            "statScale": 2.3,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 155,
            "troopType": "spear",
            "statScale": 2.3,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 155,
            "troopType": "strategist",
            "statScale": 2.3,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 155,
            "troopType": "strategist",
            "statScale": 2.3,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10500,
          "merit": 2625,
          "prestige": 1390,
          "dropEquipmentIds": [
            "bagua_shield",
            "taiping_book"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch23_s7",
        "chapterId": "ch23_ext_extra",
        "name": "Cửa ải Lạc Dương",
        "bossName": "Quách Gia",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 7: Cửa ải Lạc Dương. Địch Lv.156, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 32080,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 156,
            "troopType": "drummer",
            "statScale": 2.32,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 156,
            "troopType": "healer",
            "statScale": 2.32,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 156,
            "troopType": "spear",
            "statScale": 2.32,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 156,
            "troopType": "strategist",
            "statScale": 2.32,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 156,
            "troopType": "strategist",
            "statScale": 2.32,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10560,
          "merit": 2640,
          "prestige": 1398,
          "dropEquipmentIds": [
            "red_hare"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch23_s8",
        "chapterId": "ch23_ext_extra",
        "name": "Doanh trung quân Tấn",
        "bossName": "Hoàng Nguyệt Anh",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 8: Doanh trung quân Tấn. Địch Lv.158, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 32440,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 158,
            "troopType": "drummer",
            "statScale": 2.36,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 158,
            "troopType": "dancer",
            "statScale": 2.36,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 158,
            "troopType": "spear",
            "statScale": 2.36,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 158,
            "troopType": "strategist",
            "statScale": 2.36,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 158,
            "troopType": "strategist",
            "statScale": 2.36,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10680,
          "merit": 2670,
          "prestige": 1414,
          "dropEquipmentIds": [
            "taiping_book",
            "green_dragon_blade"
          ],
          "dropChance": 0.25
        }
      },
      {
        "id": "ch23_s9",
        "chapterId": "ch23_ext_extra",
        "name": "Trận quyết chiến Thiên Hạ",
        "bossName": "Mã Siêu",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 9: Trận quyết chiến Thiên Hạ. Địch Lv.159, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 32620,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 159,
            "troopType": "drummer",
            "statScale": 2.38,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 159,
            "troopType": "healer",
            "statScale": 2.38,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 159,
            "troopType": "spear",
            "statScale": 2.38,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 159,
            "troopType": "strategist",
            "statScale": 2.38,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 159,
            "troopType": "strategist",
            "statScale": 2.38,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10740,
          "merit": 2685,
          "prestige": 1422,
          "dropEquipmentIds": [
            "imperial_seal"
          ],
          "dropChance": 0.25,
          "gold": 5
        }
      },
      {
        "id": "ch23_s10",
        "chapterId": "ch23_ext_extra",
        "name": "Thiên Hạ Quy Nhất — Khương Duy",
        "bossName": "Khương Duy",
        "description": "Chung Cục Tam Quốc — Thiên Hạ Quy Nhất — Ải 10: Thiên Hạ Quy Nhất — Khương Duy. Địch Lv.160, đội hình có Trống quân, Vũ nữ/Y sư và Mưu sĩ đấu trí.",
        "recommendedPower": 32800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 160,
            "troopType": "drummer",
            "statScale": 2.4,
            "awakened": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 160,
            "troopType": "dancer",
            "statScale": 2.4,
            "awakened": true
          },
          {
            "slot": 4,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 160,
            "troopType": "strategist",
            "statScale": 2.4,
            "awakened": true
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 160,
            "troopType": "strategist",
            "statScale": 2.4,
            "awakened": true
          },
          {
            "slot": 8,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 160,
            "troopType": "strategist",
            "statScale": 2.4,
            "awakened": true
          }
        ],
        "reward": {
          "silver": 10800,
          "merit": 2700,
          "prestige": 1430,
          "dropEquipmentIds": [
            "green_dragon_blade",
            "phoenix_cloak"
          ],
          "dropChance": 0.45,
          "gold": 20,
          "capturableGeneralId": "jiang_wei",
          "captureChance": 0.12
        }
      }
    ]
  }
];

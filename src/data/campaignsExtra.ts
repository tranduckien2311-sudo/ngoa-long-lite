import { CampaignDef } from '../types/game';

export const SHU_CAMPAIGNS: CampaignDef[] = [
  {
    "id": "ch1",
    "name": "Đào Viên Kết Nghĩa",
    "era": "Khởi nghĩa Hoàng Cân (184)",
    "description": "Lưu Bị, Quan Vũ, Trương Phi kết nghĩa vườn đào, mộ hương dũng dẹp Hoàng Cân, phò Hán thất giữa loạn thế.",
    "stages": [
      {
        "id": "ch1_s1",
        "chapterId": "ch1",
        "name": "Trác Quận — Tiền Quân",
        "bossName": "Trương Giác",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Trác Quận, quân Thục mở màn giao tranh, đối đầu Trương Giác.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Trác Quận, quân Thục mở màn giao tranh, đối đầu Trương Giác.",
        "recommendedPower": 500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 1,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.83,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 1,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.83,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 1,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.83,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Đào Viên — Tả Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Đào Viên, quân Thục chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Đào Viên, quân Thục chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 2,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 2,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 2,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "U Châu — Hữu Quân",
        "bossName": "Công Tôn Toản",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại U Châu, quân Thục phá thế bao vây, đối đầu Công Tôn Toản.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại U Châu, quân Thục phá thế bao vây, đối đầu Công Tôn Toản.",
        "recommendedPower": 1100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 2,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 2,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 2,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Thanh Châu — Trung Quân",
        "bossName": "Lư Thực",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Thanh Châu, quân Thục giữ vững trận địa, đối đầu Lư Thực.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Thanh Châu, quân Thục giữ vững trận địa, đối đầu Lư Thực.",
        "recommendedPower": 1500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 3,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Quảng Tông — Phục Binh",
        "bossName": "Viên Thiệu",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Quảng Tông, quân Thục phục kích bất ngờ, đối đầu Viên Thiệu.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Quảng Tông, quân Thục phục kích bất ngờ, đối đầu Viên Thiệu.",
        "recommendedPower": 1900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 3,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Trác Quận — Truy Kích",
        "bossName": "Trương Giác",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Trác Quận, quân Thục truy kích tàn quân, đối đầu Trương Giác.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Trác Quận, quân Thục truy kích tàn quân, đối đầu Trương Giác.",
        "recommendedPower": 2400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 4,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 4,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Đào Viên — Phá Trận",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Đào Viên, quân Thục phá trận địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Đào Viên, quân Thục phá trận địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 2900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 4,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "U Châu — Thủ Doanh",
        "bossName": "Công Tôn Toản",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại U Châu, quân Thục thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại U Châu, quân Thục thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "recommendedPower": 3500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 5,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 5,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Thanh Châu — Quyết Chiến",
        "bossName": "Lư Thực",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Thanh Châu, quân Thục quyết chiến một trận, đối đầu Lư Thực.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Thanh Châu, quân Thục quyết chiến một trận, đối đầu Lư Thực.",
        "recommendedPower": 4200,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 5,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Boss — Trương Giác tại Quảng Tông",
        "bossName": "Trương Giác",
        "description": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Quảng Tông, quân Thục đối đầu thủ lĩnh địch, đối đầu Trương Giác.",
        "storyLine": "Ba huynh đệ Lưu Quan Trương mộ binh dẹp Hoàng Cân. Tại Quảng Tông, quân Thục đối đầu thủ lĩnh địch, đối đầu Trương Giác.",
        "recommendedPower": 4800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 6,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 6,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 6,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 6,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 6,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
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
          "capturableGeneralId": "gongsun_zan",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch2",
    "name": "Hổ Lao Quan",
    "era": "Liên minh phạt Đổng Trác (190)",
    "description": "Lưu Bị theo Công Tôn Toản hội minh; Quan Trương chiến Lữ Bố trước Hổ Lao Quan.",
    "stages": [
      {
        "id": "ch2_s1",
        "chapterId": "ch2",
        "name": "Hổ Lao Quan — Tiền Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Thục mở màn giao tranh, đối đầu Giả Hủ.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Thục mở màn giao tranh, đối đầu Giả Hủ.",
        "recommendedPower": 5500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 7,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 7,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 7,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Lạc Dương — Tả Quân",
        "bossName": "Điêu Thuyền",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Lạc Dương, quân Thục chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Lạc Dương, quân Thục chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "recommendedPower": 6300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 8,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 8,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 8,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Toan Tảo — Hữu Quân",
        "bossName": "Hoa Đà",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Toan Tảo, quân Thục phá thế bao vây, đối đầu Hoa Đà.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Toan Tảo, quân Thục phá thế bao vây, đối đầu Hoa Đà.",
        "recommendedPower": 7000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 8,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 8,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 8,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Huỳnh Dương — Trung Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Huỳnh Dương, quân Thục giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Huỳnh Dương, quân Thục giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 7800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 9,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 9,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 9,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Thành Cao — Phục Binh",
        "bossName": "Lữ Bố",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Thành Cao, quân Thục phục kích bất ngờ, đối đầu Lữ Bố.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Thành Cao, quân Thục phục kích bất ngờ, đối đầu Lữ Bố.",
        "recommendedPower": 8700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 9,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 9,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 9,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 9,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Hổ Lao Quan — Truy Kích",
        "bossName": "Giả Hủ",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Thục truy kích tàn quân, đối đầu Giả Hủ.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Thục truy kích tàn quân, đối đầu Giả Hủ.",
        "recommendedPower": 9500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 10,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 10,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 10,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 10,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Lạc Dương — Phá Trận",
        "bossName": "Điêu Thuyền",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Lạc Dương, quân Thục phá trận địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Lạc Dương, quân Thục phá trận địch, đối đầu Điêu Thuyền.",
        "recommendedPower": 10400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 10,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 10,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 10,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 10,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Toan Tảo — Thủ Doanh",
        "bossName": "Hoa Đà",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Toan Tảo, quân Thục thủ vững doanh trại, đối đầu Hoa Đà.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Toan Tảo, quân Thục thủ vững doanh trại, đối đầu Hoa Đà.",
        "recommendedPower": 11300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 11,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 11,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 11,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 11,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Huỳnh Dương — Quyết Chiến",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Huỳnh Dương, quân Thục quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Huỳnh Dương, quân Thục quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 12300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 11,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 11,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 11,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 11,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Boss — Lữ Bố tại Thành Cao",
        "bossName": "Lữ Bố",
        "description": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Thành Cao, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Lưu Bị trong liên minh chư hầu đối đầu Lữ Bố ở Hổ Lao Quan. Tại Thành Cao, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "recommendedPower": 13300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 12,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 12,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 12,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 12,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 12,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": true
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
          "capturableGeneralId": "jian_yong",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch3",
    "name": "Từ Châu Cứu Viện",
    "era": "Cứu Khổng Dung, nương nhờ Đào Khiêm",
    "description": "Lưu Bị cứu viện Từ Châu, giải vây cho Khổng Dung và Đào Khiêm trước quân Tào và tàn quân Hoàng Cân.",
    "stages": [
      {
        "id": "ch3_s1",
        "chapterId": "ch3",
        "name": "Từ Châu — Tiền Quân",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Từ Châu, quân Thục mở màn giao tranh, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Từ Châu, quân Thục mở màn giao tranh, đối đầu Tào Nhân.",
        "recommendedPower": 14300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 13,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 13,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 13,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Tiểu Bái — Tả Quân",
        "bossName": "Trương Giác",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Tiểu Bái, quân Thục chặn đứng cánh quân địch, đối đầu Trương Giác.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Tiểu Bái, quân Thục chặn đứng cánh quân địch, đối đầu Trương Giác.",
        "recommendedPower": 15300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 14,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 14,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 14,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Bành Thành — Hữu Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Bành Thành, quân Thục phá thế bao vây, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Bành Thành, quân Thục phá thế bao vây, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 16400,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 14,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 14,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 14,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Đông Hải — Trung Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Đông Hải, quân Thục giữ vững trận địa, đối đầu Tào Tháo.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Đông Hải, quân Thục giữ vững trận địa, đối đầu Tào Tháo.",
        "recommendedPower": 17500,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 15,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 15,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Hạ Bì — Phục Binh",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Hạ Bì, quân Thục phục kích bất ngờ, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Hạ Bì, quân Thục phục kích bất ngờ, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 18600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 15,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 15,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Từ Châu — Truy Kích",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Từ Châu, quân Thục truy kích tàn quân, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Từ Châu, quân Thục truy kích tàn quân, đối đầu Tào Nhân.",
        "recommendedPower": 19700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 16,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 16,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 16,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Tiểu Bái — Phá Trận",
        "bossName": "Trương Giác",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Tiểu Bái, quân Thục phá trận địch, đối đầu Trương Giác.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Tiểu Bái, quân Thục phá trận địch, đối đầu Trương Giác.",
        "recommendedPower": 20900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 16,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 16,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Bành Thành — Thủ Doanh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Bành Thành, quân Thục thủ vững doanh trại, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Bành Thành, quân Thục thủ vững doanh trại, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 22100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 17,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 17,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Đông Hải — Quyết Chiến",
        "bossName": "Tào Tháo",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Đông Hải, quân Thục quyết chiến một trận, đối đầu Tào Tháo.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Đông Hải, quân Thục quyết chiến một trận, đối đầu Tào Tháo.",
        "recommendedPower": 23300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 17,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 17,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Boss — Hạ Hầu Đôn tại Hạ Bì",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Hạ Bì, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Lưu Bị cứu viện Từ Châu, chặn quân Tào nam tiến. Tại Hạ Bì, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 24600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 18,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 18,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 18,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 18,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 18,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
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
          "capturableGeneralId": "huang_zhong",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch4",
    "name": "Tiểu Bái Tranh Hùng",
    "era": "Tranh Từ Châu với Lữ Bố",
    "description": "Lữ Bố chiếm Từ Châu, Lưu Bị lui giữ Tiểu Bái, nhiều lần giao tranh giành lại đất dung thân.",
    "stages": [
      {
        "id": "ch4_s1",
        "chapterId": "ch4",
        "name": "Tiểu Bái — Tiền Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Tiểu Bái, quân Thục mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Tiểu Bái, quân Thục mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 25800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 19,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 19,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 19,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Từ Châu — Tả Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Từ Châu, quân Thục chặn đứng cánh quân địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Từ Châu, quân Thục chặn đứng cánh quân địch, đối đầu Công Tôn Toản.",
        "recommendedPower": 27100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 20,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 20,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 20,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Hạ Bì — Hữu Quân",
        "bossName": "Lữ Bố",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Hạ Bì, quân Thục phá thế bao vây, đối đầu Lữ Bố.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Hạ Bì, quân Thục phá thế bao vây, đối đầu Lữ Bố.",
        "recommendedPower": 28400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 20,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 20,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 20,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Bành Thành — Trung Quân",
        "bossName": "Điêu Thuyền",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Bành Thành, quân Thục giữ vững trận địa, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Bành Thành, quân Thục giữ vững trận địa, đối đầu Điêu Thuyền.",
        "recommendedPower": 29700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 21,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 21,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 21,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Quảng Lăng — Phục Binh",
        "bossName": "Giả Hủ",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Quảng Lăng, quân Thục phục kích bất ngờ, đối đầu Giả Hủ.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Quảng Lăng, quân Thục phục kích bất ngờ, đối đầu Giả Hủ.",
        "recommendedPower": 31100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 21,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 21,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 21,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 21,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Tiểu Bái — Truy Kích",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Tiểu Bái, quân Thục truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Tiểu Bái, quân Thục truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 32500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 22,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 22,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 22,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 22,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Từ Châu — Phá Trận",
        "bossName": "Công Tôn Toản",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Từ Châu, quân Thục phá trận địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Từ Châu, quân Thục phá trận địch, đối đầu Công Tôn Toản.",
        "recommendedPower": 33900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 22,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 22,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 22,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 22,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Hạ Bì — Thủ Doanh",
        "bossName": "Lữ Bố",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Hạ Bì, quân Thục thủ vững doanh trại, đối đầu Lữ Bố.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Hạ Bì, quân Thục thủ vững doanh trại, đối đầu Lữ Bố.",
        "recommendedPower": 35300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 23,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 23,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 23,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Bành Thành — Quyết Chiến",
        "bossName": "Điêu Thuyền",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Bành Thành, quân Thục quyết chiến một trận, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Bành Thành, quân Thục quyết chiến một trận, đối đầu Điêu Thuyền.",
        "recommendedPower": 36800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 23,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 23,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 23,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Boss — Lữ Bố tại Quảng Lăng",
        "bossName": "Lữ Bố",
        "description": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Quảng Lăng, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Lưu Bị giữ Tiểu Bái, tranh hùng với Lữ Bố ở Từ Châu. Tại Quảng Lăng, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "recommendedPower": 38200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 24,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 24,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 24,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 24,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 24,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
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
          "capturableGeneralId": "jiang_wei",
          "captureChance": 0.17
        }
      }
    ]
  },
  {
    "id": "ch5",
    "name": "Tân Dã Nương Nhờ",
    "era": "Theo Lưu Biểu, chờ thời",
    "description": "Lưu Bị nương nhờ Lưu Biểu ở Tân Dã, chiêu hiền đãi sĩ, chống quân Tào và thế lực Kinh Châu bài xích.",
    "stages": [
      {
        "id": "ch5_s1",
        "chapterId": "ch5",
        "name": "Tân Dã — Tiền Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tân Dã, quân Thục mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tân Dã, quân Thục mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 39700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 25,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 25,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 25,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Tương Dương — Tả Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tương Dương, quân Thục chặn đứng cánh quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tương Dương, quân Thục chặn đứng cánh quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 41200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 25,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 25,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 25,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Giang Hạ — Hữu Quân",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Giang Hạ, quân Thục phá thế bao vây, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Giang Hạ, quân Thục phá thế bao vây, đối đầu Tào Nhân.",
        "recommendedPower": 42800,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 26,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 26,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 26,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Nam Dương — Trung Quân",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Nam Dương, quân Thục giữ vững trận địa, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Nam Dương, quân Thục giữ vững trận địa, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 44300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 26,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 26,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 26,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Phàn Thành — Phục Binh",
        "bossName": "Giả Hủ",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Phàn Thành, quân Thục phục kích bất ngờ, đối đầu Giả Hủ.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Phàn Thành, quân Thục phục kích bất ngờ, đối đầu Giả Hủ.",
        "recommendedPower": 45900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 27,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 27,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 27,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Tân Dã — Truy Kích",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tân Dã, quân Thục truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tân Dã, quân Thục truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 47500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 27,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 27,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 27,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Tương Dương — Phá Trận",
        "bossName": "Tào Tháo",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tương Dương, quân Thục phá trận địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Tương Dương, quân Thục phá trận địch, đối đầu Tào Tháo.",
        "recommendedPower": 49100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 28,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 28,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 28,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 28,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Giang Hạ — Thủ Doanh",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Giang Hạ, quân Thục thủ vững doanh trại, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Giang Hạ, quân Thục thủ vững doanh trại, đối đầu Tào Nhân.",
        "recommendedPower": 50700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 28,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 28,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 28,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 28,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Nam Dương — Quyết Chiến",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Nam Dương, quân Thục quyết chiến một trận, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Nam Dương, quân Thục quyết chiến một trận, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 52400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 29,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Boss — Tào Nhân tại Phàn Thành",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Phàn Thành, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị trấn giữ Tân Dã, chờ thời cơ giữa Kinh Châu. Tại Phàn Thành, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Nhân.",
        "recommendedPower": 54100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 29,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 29,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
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
          "capturableGeneralId": "lu_zhi",
          "captureChance": 0.17
        }
      }
    ]
  },
  {
    "id": "ch6",
    "name": "Bác Vọng Pha",
    "era": "Gia Cát Lượng trận đầu (202)",
    "description": "Gia Cát Lượng bày mưu hỏa thiêu Bác Vọng Pha, phá tiền quân Hạ Hầu Đôn của Tào Tháo.",
    "stages": [
      {
        "id": "ch6_s1",
        "chapterId": "ch6",
        "name": "Bác Vọng Pha — Tiền Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Bác Vọng Pha, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Bác Vọng Pha, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 55800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 30,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 30,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 30,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Tân Dã — Tả Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Tân Dã, quân Thục chặn đứng cánh quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Tân Dã, quân Thục chặn đứng cánh quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 57500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 31,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 31,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 31,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Diệp Huyện — Hữu Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Diệp Huyện, quân Thục phá thế bao vây, đối đầu Hứa Chử.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Diệp Huyện, quân Thục phá thế bao vây, đối đầu Hứa Chử.",
        "recommendedPower": 59300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 31,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 31,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 31,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Nam Dương — Trung Quân",
        "bossName": "Điển Vi",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Nam Dương, quân Thục giữ vững trận địa, đối đầu Điển Vi.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Nam Dương, quân Thục giữ vững trận địa, đối đầu Điển Vi.",
        "recommendedPower": 61000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 32,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 32,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 32,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Dự Sơn — Phục Binh",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Dự Sơn, quân Thục phục kích bất ngờ, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Dự Sơn, quân Thục phục kích bất ngờ, đối đầu Tào Nhân.",
        "recommendedPower": 62800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 32,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 32,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 32,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 32,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Bác Vọng Pha — Truy Kích",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Bác Vọng Pha, quân Thục truy kích tàn quân, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Bác Vọng Pha, quân Thục truy kích tàn quân, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 64600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 33,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 33,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 33,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Tân Dã — Phá Trận",
        "bossName": "Tào Tháo",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Tân Dã, quân Thục phá trận địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Tân Dã, quân Thục phá trận địch, đối đầu Tào Tháo.",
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
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 33,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 33,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Diệp Huyện — Thủ Doanh",
        "bossName": "Hứa Chử",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Diệp Huyện, quân Thục thủ vững doanh trại, đối đầu Hứa Chử.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Diệp Huyện, quân Thục thủ vững doanh trại, đối đầu Hứa Chử.",
        "recommendedPower": 68300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 34,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 34,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 34,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 34,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Nam Dương — Quyết Chiến",
        "bossName": "Điển Vi",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Nam Dương, quân Thục quyết chiến một trận, đối đầu Điển Vi.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Nam Dương, quân Thục quyết chiến một trận, đối đầu Điển Vi.",
        "recommendedPower": 70200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 34,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 34,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 34,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 34,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Boss — Hạ Hầu Đôn tại Dự Sơn",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Dự Sơn, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Lưu Bị phục kích hỏa thiêu tiền quân Tào ở Bác Vọng Pha. Tại Dự Sơn, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 72100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 35,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 35,
            "troopType": "spear",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 35,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 35,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 35,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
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
          "capturableGeneralId": "zhang_fei",
          "captureChance": 0.18
        }
      }
    ]
  },
  {
    "id": "ch7",
    "name": "Trường Bản Pha",
    "era": "Triệu Vân cứu A Đẩu (208)",
    "description": "Quân Tào truy kích ở Trường Bản; Triệu Vân đơn thương độc mã cứu A Đẩu, Trương Phi đoạn hậu ở cầu Trường Bản.",
    "stages": [
      {
        "id": "ch7_s1",
        "chapterId": "ch7",
        "name": "Trường Bản Pha — Tiền Quân",
        "bossName": "Trương Liêu",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Trường Bản Pha, quân Thục mở màn giao tranh, đối đầu Trương Liêu.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Trường Bản Pha, quân Thục mở màn giao tranh, đối đầu Trương Liêu.",
        "recommendedPower": 74000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 36,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 36,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 36,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Đương Dương — Tả Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Đương Dương, quân Thục chặn đứng cánh quân địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Đương Dương, quân Thục chặn đứng cánh quân địch, đối đầu Hứa Chử.",
        "recommendedPower": 75900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 36,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 36,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 36,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Hán Tân — Hữu Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Hán Tân, quân Thục phá thế bao vây, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Hán Tân, quân Thục phá thế bao vây, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 77900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 37,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 37,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 37,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Giang Lăng — Trung Quân",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Giang Lăng, quân Thục giữ vững trận địa, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Giang Lăng, quân Thục giữ vững trận địa, đối đầu Tào Nhân.",
        "recommendedPower": 79800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 37,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 37,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 37,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Mạch Thành — Phục Binh",
        "bossName": "Tào Tháo",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Mạch Thành, quân Thục phục kích bất ngờ, đối đầu Tào Tháo.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Mạch Thành, quân Thục phục kích bất ngờ, đối đầu Tào Tháo.",
        "recommendedPower": 81800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 38,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Trường Bản Pha — Truy Kích",
        "bossName": "Trương Liêu",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Trường Bản Pha, quân Thục truy kích tàn quân, đối đầu Trương Liêu.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Trường Bản Pha, quân Thục truy kích tàn quân, đối đầu Trương Liêu.",
        "recommendedPower": 83900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 38,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Đương Dương — Phá Trận",
        "bossName": "Hứa Chử",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Đương Dương, quân Thục phá trận địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Đương Dương, quân Thục phá trận địch, đối đầu Hứa Chử.",
        "recommendedPower": 85900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 39,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 39,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 39,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Hán Tân — Thủ Doanh",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Hán Tân, quân Thục thủ vững doanh trại, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Hán Tân, quân Thục thủ vững doanh trại, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 88000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 39,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 39,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 39,
            "troopType": "spear",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Giang Lăng — Quyết Chiến",
        "bossName": "Tào Nhân",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Giang Lăng, quân Thục quyết chiến một trận, đối đầu Tào Nhân.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Giang Lăng, quân Thục quyết chiến một trận, đối đầu Tào Nhân.",
        "recommendedPower": 90000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 40,
            "troopType": "spear",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 40,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 40,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Boss — Trương Liêu tại Mạch Thành",
        "bossName": "Trương Liêu",
        "description": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Mạch Thành, quân Thục đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Lưu Bị bị quân Tào truy kích ở Trường Bản, phải đoạn hậu rút lui. Tại Mạch Thành, quân Thục đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
        "recommendedPower": 92200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 40,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 40,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 40,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 40,
            "troopType": "spear",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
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
          "capturableGeneralId": "hua_tuo",
          "captureChance": 0.19
        }
      }
    ]
  },
  {
    "id": "ch8",
    "name": "Sài Tang Liên Minh",
    "era": "Liên Tôn kháng Tào (208)",
    "description": "Gia Cát Lượng sang Sài Tang thuyết Tôn Quyền liên minh; quân Thục phá tiền trạm thủy quân Tào trên Trường Giang.",
    "stages": [
      {
        "id": "ch8_s1",
        "chapterId": "ch8",
        "name": "Sài Tang — Tiền Quân",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Sài Tang, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Sài Tang, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 94300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 41,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 41,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 41,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.02,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 41,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.03,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 8000,
          "merit": 120,
          "prestige": 30,
          "dropEquipmentIds": [
            "equip_horse_yellow"
          ],
          "dropChance": 0.18,
          "gold": 0
        }
      },
      {
        "id": "ch8_s2",
        "chapterId": "ch8",
        "name": "Giang Hạ — Tả Quân",
        "bossName": "Tào Nhân",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Giang Hạ, quân Thục chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Giang Hạ, quân Thục chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 96400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 42,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 42,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.05,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 42,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.06,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 42,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 9400,
          "merit": 142,
          "prestige": 36,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.19,
          "gold": 0
        }
      },
      {
        "id": "ch8_s3",
        "chapterId": "ch8",
        "name": "Hán Khẩu — Hữu Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Hán Khẩu, quân Thục phá thế bao vây, đối đầu Giả Hủ.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Hán Khẩu, quân Thục phá thế bao vây, đối đầu Giả Hủ.",
        "recommendedPower": 98600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 42,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.09,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 42,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.1,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 42,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 42,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.12,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 10900,
          "merit": 164,
          "prestige": 42,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch8_s4",
        "chapterId": "ch8",
        "name": "Ba Khâu — Trung Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Ba Khâu, quân Thục giữ vững trận địa, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Ba Khâu, quân Thục giữ vững trận địa, đối đầu Tào Tháo.",
        "recommendedPower": 100800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 43,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.14,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 43,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 43,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 43,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 12300,
          "merit": 186,
          "prestige": 48,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch8_s5",
        "chapterId": "ch8",
        "name": "Trường Giang — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Trường Giang, quân Thục phục kích bất ngờ, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Trường Giang, quân Thục phục kích bất ngờ, đối đầu Trương Liêu.",
        "recommendedPower": 103000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 44,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 44,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 44,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.21,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 44,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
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
        "chapterId": "ch8",
        "name": "Sài Tang — Truy Kích",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Sài Tang, quân Thục truy kích tàn quân, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Sài Tang, quân Thục truy kích tàn quân, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 105300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 45,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 44,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 44,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 44,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 15200,
          "merit": 230,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_book_yellow"
          ],
          "dropChance": 0.31,
          "gold": 0
        }
      },
      {
        "id": "ch8_s7",
        "chapterId": "ch8",
        "name": "Giang Hạ — Phá Trận",
        "bossName": "Tào Nhân",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Giang Hạ, quân Thục phá trận địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Giang Hạ, quân Thục phá trận địch, đối đầu Tào Nhân.",
        "recommendedPower": 107600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 46,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.37,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 45,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 45,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 45,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 45,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 16600,
          "merit": 252,
          "prestige": 66,
          "dropEquipmentIds": [
            "equip_armor_yellow"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch8_s8",
        "chapterId": "ch8",
        "name": "Hán Khẩu — Thủ Doanh",
        "bossName": "Giả Hủ",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Hán Khẩu, quân Thục thủ vững doanh trại, đối đầu Giả Hủ.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Hán Khẩu, quân Thục thủ vững doanh trại, đối đầu Giả Hủ.",
        "recommendedPower": 109900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 47,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 46,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 46,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 46,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 46,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 18100,
          "merit": 274,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_horse_yellow"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch8_s9",
        "chapterId": "ch8",
        "name": "Ba Khâu — Quyết Chiến",
        "bossName": "Tào Tháo",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Ba Khâu, quân Thục quyết chiến một trận, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Ba Khâu, quân Thục quyết chiến một trận, đối đầu Tào Tháo.",
        "recommendedPower": 112200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 47,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 46,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 46,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 46,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 46,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 19500,
          "merit": 296,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.22,
          "gold": 0
        }
      },
      {
        "id": "ch8_s10",
        "chapterId": "ch8",
        "name": "Boss — Tào Tháo tại Trường Giang",
        "bossName": "Tào Tháo",
        "description": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Trường Giang, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục liên minh với Đông Ngô ở Sài Tang, kháng Tào. Tại Trường Giang, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "recommendedPower": 114500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 47,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 47,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 47,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 47,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 47,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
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
          "capturableGeneralId": "zhang_jiao",
          "captureChance": 0.25
        }
      }
    ]
  },
  {
    "id": "ch9",
    "name": "Xích Bích",
    "era": "Đại chiến Xích Bích (208) — phía liên quân",
    "description": "Liên quân Tôn–Lưu hỏa thiêu thủy trại Tào Tháo ở Xích Bích; Gia Cát Lượng mượn gió đông, quân Thục truy kích tàn quân Tào.",
    "stages": [
      {
        "id": "ch9_s1",
        "chapterId": "ch9",
        "name": "Xích Bích — Tiền Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Xích Bích, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Xích Bích, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 116900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 48,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.08,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 48,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.09,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 48,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.1,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 48,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 11500,
          "merit": 165,
          "prestige": 42,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.18,
          "gold": 0
        }
      },
      {
        "id": "ch9_s2",
        "chapterId": "ch9",
        "name": "Ô Lâm — Tả Quân",
        "bossName": "Tào Nhân",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Ô Lâm, quân Thục chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Ô Lâm, quân Thục chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 119300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.12,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 49,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.14,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 49,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 13600,
          "merit": 187,
          "prestige": 48,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.19,
          "gold": 0
        }
      },
      {
        "id": "ch9_s3",
        "chapterId": "ch9",
        "name": "Hoa Dung Đạo — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Hoa Dung Đạo, quân Thục phá thế bao vây, đối đầu Tào Tháo.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Hoa Dung Đạo, quân Thục phá thế bao vây, đối đầu Tào Tháo.",
        "recommendedPower": 121700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 49,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 49,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 15600,
          "merit": 209,
          "prestige": 54,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch9_s4",
        "chapterId": "ch9",
        "name": "Giang Lăng — Trung Quân",
        "bossName": "Trương Liêu",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Giang Lăng, quân Thục giữ vững trận địa, đối đầu Trương Liêu.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Giang Lăng, quân Thục giữ vững trận địa, đối đầu Trương Liêu.",
        "recommendedPower": 124100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 50,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 50,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.23,
            "isBoss": true
          },
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 50,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 50,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 231,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch9_s5",
        "chapterId": "ch9",
        "name": "Nam Quận — Phục Binh",
        "bossName": "Hứa Chử",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Nam Quận, quân Thục phục kích bất ngờ, đối đầu Hứa Chử.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Nam Quận, quân Thục phục kích bất ngờ, đối đầu Hứa Chử.",
        "recommendedPower": 126600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 51,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 51,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 51,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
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
        "chapterId": "ch9",
        "name": "Xích Bích — Truy Kích",
        "bossName": "Hạ Hầu Đôn",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Xích Bích, quân Thục truy kích tàn quân, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Xích Bích, quân Thục truy kích tàn quân, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 129100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 52,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 51,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 51,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 275,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.31,
          "gold": 0
        }
      },
      {
        "id": "ch9_s7",
        "chapterId": "ch9",
        "name": "Ô Lâm — Phá Trận",
        "bossName": "Tào Nhân",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Ô Lâm, quân Thục phá trận địch, đối đầu Tào Nhân.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Ô Lâm, quân Thục phá trận địch, đối đầu Tào Nhân.",
        "recommendedPower": 131600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 53,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 52,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 52,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 52,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 52,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 23900,
          "merit": 297,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch9_s8",
        "chapterId": "ch9",
        "name": "Hoa Dung Đạo — Thủ Doanh",
        "bossName": "Tào Tháo",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Hoa Dung Đạo, quân Thục thủ vững doanh trại, đối đầu Tào Tháo.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Hoa Dung Đạo, quân Thục thủ vững doanh trại, đối đầu Tào Tháo.",
        "recommendedPower": 134200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 54,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 53,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 53,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 53,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 319,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch9_s9",
        "chapterId": "ch9",
        "name": "Giang Lăng — Quyết Chiến",
        "bossName": "Trương Liêu",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Giang Lăng, quân Thục quyết chiến một trận, đối đầu Trương Liêu.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Giang Lăng, quân Thục quyết chiến một trận, đối đầu Trương Liêu.",
        "recommendedPower": 136800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 54,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 53,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 53,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 28100,
          "merit": 341,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.22,
          "gold": 0
        }
      },
      {
        "id": "ch9_s10",
        "chapterId": "ch9",
        "name": "Boss — Tào Tháo tại Nam Quận",
        "bossName": "Tào Tháo",
        "description": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Nam Quận, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "storyLine": "Liên quân Tôn–Lưu hỏa công thủy trại Tào ở Xích Bích. Tại Nam Quận, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "recommendedPower": 139400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 54,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 54,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 54,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 54,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 54,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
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
          "capturableGeneralId": "fa_zheng",
          "captureChance": 0.27
        }
      }
    ]
  },
  {
    "id": "ch10",
    "name": "Ích Châu",
    "era": "Thu Lưu Chương (211–214)",
    "description": "Lưu Bị vào Ích Châu, phá quân Lưu Chương và Trương Nhiệm, thu Thành Đô lập căn cứ Tây Thục.",
    "stages": [
      {
        "id": "ch10_s1",
        "chapterId": "ch10",
        "name": "Gia Manh Quan — Tiền Quân",
        "bossName": "Lư Thực",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Gia Manh Quan, quân Thục mở màn giao tranh, đối đầu Lư Thực.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Gia Manh Quan, quân Thục mở màn giao tranh, đối đầu Lư Thực.",
        "recommendedPower": 142000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 55,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 55,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 55,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 55,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 15000,
          "merit": 210,
          "prestige": 54,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.18,
          "gold": 0
        }
      },
      {
        "id": "ch10_s2",
        "chapterId": "ch10",
        "name": "Lạc Thành — Tả Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Lạc Thành, quân Thục chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Lạc Thành, quân Thục chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "recommendedPower": 144700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 56,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 56,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.21,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 56,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 56,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.23,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 232,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.19,
          "gold": 0
        }
      },
      {
        "id": "ch10_s3",
        "chapterId": "ch10",
        "name": "Miên Trúc — Hữu Quân",
        "bossName": "Trương Giác",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Miên Trúc, quân Thục phá thế bao vây, đối đầu Trương Giác.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Miên Trúc, quân Thục phá thế bao vây, đối đầu Trương Giác.",
        "recommendedPower": 147400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 56,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 56,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 56,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 20400,
          "merit": 254,
          "prestige": 66,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch10_s4",
        "chapterId": "ch10",
        "name": "Thành Đô — Trung Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Thành Đô, quân Thục giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Thành Đô, quân Thục giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 150100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 57,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 57,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 57,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 57,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 23100,
          "merit": 276,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch10_s5",
        "chapterId": "ch10",
        "name": "Kiếm Các — Phục Binh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Kiếm Các, quân Thục phục kích bất ngờ, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Kiếm Các, quân Thục phục kích bất ngờ, đối đầu Công Tôn Toản.",
        "recommendedPower": 152800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 58,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 58,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 58,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 58,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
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
        "chapterId": "ch10",
        "name": "Gia Manh Quan — Truy Kích",
        "bossName": "Lư Thực",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Gia Manh Quan, quân Thục truy kích tàn quân, đối đầu Lư Thực.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Gia Manh Quan, quân Thục truy kích tàn quân, đối đầu Lư Thực.",
        "recommendedPower": 155600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 59,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 58,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 58,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 58,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 320,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.31,
          "gold": 0
        }
      },
      {
        "id": "ch10_s7",
        "chapterId": "ch10",
        "name": "Lạc Thành — Phá Trận",
        "bossName": "Giả Hủ",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Lạc Thành, quân Thục phá trận địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Lạc Thành, quân Thục phá trận địch, đối đầu Giả Hủ.",
        "recommendedPower": 158500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 60,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 59,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 59,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 59,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 59,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 31200,
          "merit": 342,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch10_s8",
        "chapterId": "ch10",
        "name": "Miên Trúc — Thủ Doanh",
        "bossName": "Trương Giác",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Miên Trúc, quân Thục thủ vững doanh trại, đối đầu Trương Giác.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Miên Trúc, quân Thục thủ vững doanh trại, đối đầu Trương Giác.",
        "recommendedPower": 161300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 61,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.57,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 60,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 60,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 60,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 364,
          "prestige": 96,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch10_s9",
        "chapterId": "ch10",
        "name": "Thành Đô — Quyết Chiến",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Thành Đô, quân Thục quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Thành Đô, quân Thục quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 164200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 61,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 60,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 60,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 60,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 60,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 36600,
          "merit": 386,
          "prestige": 102,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.22,
          "gold": 0
        }
      },
      {
        "id": "ch10_s10",
        "chapterId": "ch10",
        "name": "Boss — Giả Hủ tại Kiếm Các",
        "bossName": "Giả Hủ",
        "description": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Kiếm Các, quân Thục đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Lưu Bị tiến vào Ích Châu, đối đầu quân Lưu Chương. Tại Kiếm Các, quân Thục đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "recommendedPower": 167100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 61,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.74,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 61,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 61,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 61,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 61,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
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
          "capturableGeneralId": "yuan_shao",
          "captureChance": 0.29
        }
      }
    ]
  },
  {
    "id": "ch11",
    "name": "Tá Viên Kháng Tào",
    "era": "Quan Độ đại chiến (200) — phía Lưu Bị",
    "description": "Lưu Bị tạm theo Viên Thiệu, mượn binh kháng Tào, sau bại trận rút về Kinh Châu.",
    "stages": [
      {
        "id": "ch11_s1",
        "chapterId": "ch11",
        "name": "Quan Độ — Tiền Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Quan Độ, quân Thục mở màn giao tranh, đối đầu Viên Thiệu.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Quan Độ, quân Thục mở màn giao tranh, đối đầu Viên Thiệu.",
        "recommendedPower": 170100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 62,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 62,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 18500,
          "merit": 255,
          "prestige": 66,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch11_s2",
        "chapterId": "ch11",
        "name": "Ô Sào — Tả Quân",
        "bossName": "Trương Liêu",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Ô Sào, quân Thục chặn đứng cánh quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Ô Sào, quân Thục chặn đứng cánh quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.28,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 277,
          "prestige": 72,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch11_s3",
        "chapterId": "ch11",
        "name": "Bạch Mã — Hữu Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Bạch Mã, quân Thục đánh tan tiền quân địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Bạch Mã, quân Thục đánh tan tiền quân địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 25200,
          "merit": 299,
          "prestige": 78,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s4",
        "chapterId": "ch11",
        "name": "Diên Tân — Trung Quân",
        "bossName": "Quách Gia",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Diên Tân, quân Thục phá vòng vây địch, đối đầu Quách Gia.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Diên Tân, quân Thục phá vòng vây địch, đối đầu Quách Gia.",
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
            "statScale": 1.38,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 64,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 64,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 64,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 321,
          "prestige": 84,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s5",
        "chapterId": "ch11",
        "name": "Lê Dương — Phục Binh",
        "bossName": "Chân Cơ",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Lê Dương, quân Thục truy kích tàn quân địch, đối đầu Chân Cơ.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Lê Dương, quân Thục truy kích tàn quân địch, đối đầu Chân Cơ.",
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
            "statScale": 1.42,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 65,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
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
        "chapterId": "ch11",
        "name": "Dương Vũ — Truy Kích",
        "bossName": "Công Tôn Toản",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Dương Vũ, quân Thục giữ vững trận địa, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Dương Vũ, quân Thục giữ vững trận địa, đối đầu Công Tôn Toản.",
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
            "statScale": 1.56,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 65,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 35200,
          "merit": 365,
          "prestige": 96,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch11_s7",
        "chapterId": "ch11",
        "name": "Hoài Huyện — Phá Trận",
        "bossName": "Lư Thực",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Hoài Huyện, quân Thục phản công cánh quân địch, đối đầu Lư Thực.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Hoài Huyện, quân Thục phản công cánh quân địch, đối đầu Lư Thực.",
        "recommendedPower": 188600,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 67,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.61,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 66,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 66,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 66,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 66,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 38500,
          "merit": 387,
          "prestige": 102,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s8",
        "chapterId": "ch11",
        "name": "Triều Ca — Thủ Doanh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Triều Ca, quân Thục vây hãm doanh trại địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Triều Ca, quân Thục vây hãm doanh trại địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 191800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 68,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.66,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 67,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 67,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 409,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s9",
        "chapterId": "ch11",
        "name": "Cấp Huyện — Quyết Chiến",
        "bossName": "Viên Thiệu",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Cấp Huyện, quân Thục đánh úp hậu quân địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Cấp Huyện, quân Thục đánh úp hậu quân địch, đối đầu Viên Thiệu.",
        "recommendedPower": 195100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 67,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.63,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 67,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 45100,
          "merit": 431,
          "prestige": 114,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch11_s10",
        "chapterId": "ch11",
        "name": "Boss — Viên Thiệu tại Tân Hương",
        "bossName": "Viên Thiệu",
        "description": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Tân Hương, quân Thục đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Thục tạm theo Viên Thiệu, mượn binh kháng Tào ở Quan Độ. Tại Tân Hương, quân Thục đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "recommendedPower": 198400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.82,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 68,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 68,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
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
          "capturableGeneralId": "ma_chao",
          "captureChance": 0.31
        }
      }
    ]
  },
  {
    "id": "ch12",
    "name": "Trợ Tào Phá Lữ Bố",
    "era": "Hạ Bì quyết chiến (198–199) — phía Lưu Bị",
    "description": "Lưu Bị hợp binh Tào Tháo vây Hạ Bì, Lữ Bố cùng đường.",
    "stages": [
      {
        "id": "ch12_s1",
        "chapterId": "ch12",
        "name": "Hạ Bì — Tiền Quân",
        "bossName": "Lữ Bố",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Hạ Bì, quân Thục mở màn giao tranh, đối đầu Lữ Bố.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Hạ Bì, quân Thục mở màn giao tranh, đối đầu Lữ Bố.",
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
            "statScale": 1.32,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 69,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 69,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 69,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 22000,
          "merit": 300,
          "prestige": 78,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch12_s2",
        "chapterId": "ch12",
        "name": "Từ Châu — Tả Quân",
        "bossName": "Điêu Thuyền",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Từ Châu, quân Thục chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Từ Châu, quân Thục chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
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
            "statScale": 1.36,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 70,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 322,
          "prestige": 84,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch12_s3",
        "chapterId": "ch12",
        "name": "Bành Thành — Hữu Quân",
        "bossName": "Trương Liêu",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Bành Thành, quân Thục đánh tan tiền quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Bành Thành, quân Thục đánh tan tiền quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.41,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 70,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 29900,
          "merit": 344,
          "prestige": 90,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s4",
        "chapterId": "ch12",
        "name": "Tiểu Bái — Trung Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Tiểu Bái, quân Thục phá vòng vây địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Tiểu Bái, quân Thục phá vòng vây địch, đối đầu Giả Hủ.",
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
            "statScale": 1.46,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 71,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 71,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 71,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 366,
          "prestige": 96,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s5",
        "chapterId": "ch12",
        "name": "Quảng Lăng — Phục Binh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Quảng Lăng, quân Thục truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Quảng Lăng, quân Thục truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 215700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 72,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 72,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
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
        "chapterId": "ch12",
        "name": "Hạ Thái — Truy Kích",
        "bossName": "Hoa Đà",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Hạ Thái, quân Thục giữ vững trận địa, đối đầu Hoa Đà.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Hạ Thái, quân Thục giữ vững trận địa, đối đầu Hoa Đà.",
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
            "statScale": 1.65,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 72,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 410,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch12_s7",
        "chapterId": "ch12",
        "name": "Tứ Thủy — Phá Trận",
        "bossName": "Công Tôn Toản",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Tứ Thủy, quân Thục phản công cánh quân địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Tứ Thủy, quân Thục phản công cánh quân địch, đối đầu Công Tôn Toản.",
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
            "statScale": 1.69,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 73,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.63,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 45800,
          "merit": 432,
          "prestige": 114,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s8",
        "chapterId": "ch12",
        "name": "Phì Thủy — Thủ Doanh",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Phì Thủy, quân Thục vây hãm doanh trại địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Phì Thủy, quân Thục vây hãm doanh trại địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.74,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.65,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 49700,
          "merit": 454,
          "prestige": 120,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s9",
        "chapterId": "ch12",
        "name": "Đang Đồ — Quyết Chiến",
        "bossName": "Lữ Bố",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Đang Đồ, quân Thục đánh úp hậu quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Đang Đồ, quân Thục đánh úp hậu quân địch, đối đầu Lữ Bố.",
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
            "statScale": 1.78,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.71,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 53700,
          "merit": 476,
          "prestige": 126,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch12_s10",
        "chapterId": "ch12",
        "name": "Boss — Lữ Bố tại Hoài Âm",
        "bossName": "Lữ Bố",
        "description": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Hoài Âm, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Thục hợp binh Tào Tháo, vây Hạ Bì diệt Lữ Bố. Tại Hoài Âm, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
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
            "statScale": 1.91,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 75,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 75,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.75,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 75,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 75,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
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
          "capturableGeneralId": "jia_xu",
          "captureChance": 0.33
        }
      }
    ]
  },
  {
    "id": "ch13",
    "name": "Hỏa Thiêu Bác Vọng",
    "era": "Tân Dã — Bác Vọng (202–208)",
    "description": "Gia Cát Lượng xuất sơn, hỏa thiêu Bác Vọng, giữ Tân Dã.",
    "stages": [
      {
        "id": "ch13_s1",
        "chapterId": "ch13",
        "name": "Tân Dã — Tiền Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Tân Dã, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Tân Dã, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.4,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 76,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 76,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 76,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 25500,
          "merit": 345,
          "prestige": 90,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch13_s2",
        "chapterId": "ch13",
        "name": "Bác Vọng — Tả Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Bác Vọng, quân Thục chặn đứng cánh quân địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Bác Vọng, quân Thục chặn đứng cánh quân địch, đối đầu Hứa Chử.",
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
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 30100,
          "merit": 367,
          "prestige": 96,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch13_s3",
        "chapterId": "ch13",
        "name": "Phàn Thành — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Phàn Thành, quân Thục đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Phàn Thành, quân Thục đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 246100,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 77,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 34700,
          "merit": 389,
          "prestige": 102,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s4",
        "chapterId": "ch13",
        "name": "Tương Dương — Trung Quân",
        "bossName": "Quách Gia",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Tương Dương, quân Thục phá vòng vây địch, đối đầu Quách Gia.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Tương Dương, quân Thục phá vòng vây địch, đối đầu Quách Gia.",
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
            "statScale": 1.53,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 78,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 78,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 78,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 39300,
          "merit": 411,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s5",
        "chapterId": "ch13",
        "name": "Nhữ Nam — Phục Binh",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Nhữ Nam, quân Thục truy kích tàn quân địch, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Nhữ Nam, quân Thục truy kích tàn quân địch, đối đầu Hạ Hầu Uyên.",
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
            "statScale": 1.58,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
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
        "chapterId": "ch13",
        "name": "Uyển Thành — Truy Kích",
        "bossName": "Trương Liêu",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Uyển Thành, quân Thục giữ vững trận địa, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Uyển Thành, quân Thục giữ vững trận địa, đối đầu Trương Liêu.",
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
            "statScale": 1.73,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.65,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 48400,
          "merit": 455,
          "prestige": 120,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_purple"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch13_s7",
        "chapterId": "ch13",
        "name": "Diệp Huyện — Phá Trận",
        "bossName": "Điển Vi",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Diệp Huyện, quân Thục phản công cánh quân địch, đối đầu Điển Vi.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Diệp Huyện, quân Thục phản công cánh quân địch, đối đầu Điển Vi.",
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
            "statScale": 1.77,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 80,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 80,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 80,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 80,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.71,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 53000,
          "merit": 477,
          "prestige": 126,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s8",
        "chapterId": "ch13",
        "name": "Côn Dương — Thủ Doanh",
        "bossName": "Tư Mã Ý",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Côn Dương, quân Thục vây hãm doanh trại địch, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Côn Dương, quân Thục vây hãm doanh trại địch, đối đầu Tư Mã Ý.",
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
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 81,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 81,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.75,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 57600,
          "merit": 499,
          "prestige": 132,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_purple"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s9",
        "chapterId": "ch13",
        "name": "Lỗ Dương — Quyết Chiến",
        "bossName": "Tào Nhân",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Lỗ Dương, quân Thục đánh úp hậu quân địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Lỗ Dương, quân Thục đánh úp hậu quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 271500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 82,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.86,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.78,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 81,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.79,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 81,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.8,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 62200,
          "merit": 521,
          "prestige": 138,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch13_s10",
        "chapterId": "ch13",
        "name": "Boss — Hạ Hầu Đôn tại Tương Thành",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Tương Thành, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Thục giữ Tân Dã, Gia Cát Lượng hỏa thiêu Bác Vọng. Tại Tương Thành, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.98,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 82,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 82,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 82,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.83,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 82,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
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
          "awakeningShardGeneralId": "zhang_fei",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch14",
    "name": "Liên Tôn Kháng Tào",
    "era": "Đại chiến Xích Bích (208) — phía liên quân",
    "description": "Lưu Bị liên minh Tôn Quyền, Gia Cát Lượng mượn gió đông, hỏa thiêu Xích Bích.",
    "stages": [
      {
        "id": "ch14_s1",
        "chapterId": "ch14",
        "name": "Xích Bích — Tiền Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Xích Bích, quân Thục mở màn giao tranh, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Xích Bích, quân Thục mở màn giao tranh, đối đầu Tào Tháo.",
        "recommendedPower": 280600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 83,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 83,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 29000,
          "merit": 390,
          "prestige": 102,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch14_s2",
        "chapterId": "ch14",
        "name": "Ô Lâm — Tả Quân",
        "bossName": "Điển Vi",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Ô Lâm, quân Thục chặn đứng cánh quân địch, đối đầu Điển Vi.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Ô Lâm, quân Thục chặn đứng cánh quân địch, đối đầu Điển Vi.",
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
            "statScale": 1.52,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 84,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 34200,
          "merit": 412,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch14_s3",
        "chapterId": "ch14",
        "name": "Hán Khẩu — Hữu Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Hán Khẩu, quân Thục đánh tan tiền quân địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Hán Khẩu, quân Thục đánh tan tiền quân địch, đối đầu Hứa Chử.",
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
            "statScale": 1.57,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 39400,
          "merit": 434,
          "prestige": 114,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s4",
        "chapterId": "ch14",
        "name": "Hạ Khẩu — Trung Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Hạ Khẩu, quân Thục phá vòng vây địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Hạ Khẩu, quân Thục phá vòng vây địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.61,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.65,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 44700,
          "merit": 456,
          "prestige": 120,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s5",
        "chapterId": "ch14",
        "name": "Giang Lăng — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Giang Lăng, quân Thục truy kích tàn quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Giang Lăng, quân Thục truy kích tàn quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.66,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 86,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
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
        "chapterId": "ch14",
        "name": "Hoa Dung — Truy Kích",
        "bossName": "Quách Gia",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Hoa Dung, quân Thục giữ vững trận địa, đối đầu Quách Gia.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Hoa Dung, quân Thục giữ vững trận địa, đối đầu Quách Gia.",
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
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 87,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 87,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 87,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 87,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.75,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 55100,
          "merit": 500,
          "prestige": 132,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_purple"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch14_s7",
        "chapterId": "ch14",
        "name": "Nam Quận — Phá Trận",
        "bossName": "Tư Mã Ý",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Nam Quận, quân Thục phản công cánh quân địch, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Nam Quận, quân Thục phản công cánh quân địch, đối đầu Tư Mã Ý.",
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
            "statScale": 1.85,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 88,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.78,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.79,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 60300,
          "merit": 522,
          "prestige": 138,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s8",
        "chapterId": "ch14",
        "name": "Giang Hạ — Thủ Doanh",
        "bossName": "Chân Cơ",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Giang Hạ, quân Thục vây hãm doanh trại địch, đối đầu Chân Cơ.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Giang Hạ, quân Thục vây hãm doanh trại địch, đối đầu Chân Cơ.",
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
            "statScale": 1.9,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.8,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.81,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 88,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.83,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 65500,
          "merit": 544,
          "prestige": 144,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_purple"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s9",
        "chapterId": "ch14",
        "name": "Sài Tang — Quyết Chiến",
        "bossName": "Tào Tháo",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Sài Tang, quân Thục đánh úp hậu quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Sài Tang, quân Thục đánh úp hậu quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 320400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.85,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.86,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 89,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 89,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 70800,
          "merit": 566,
          "prestige": 150,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch14_s10",
        "chapterId": "ch14",
        "name": "Boss — Tào Tháo tại Trường Giang",
        "bossName": "Tào Tháo",
        "description": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Trường Giang, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục liên minh Đông Ngô, hỏa công thủy trại Tào ở Xích Bích. Tại Trường Giang, quân Thục đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "recommendedPower": 325900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.06,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.9,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 90,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.92,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 90,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.93,
            "isBoss": false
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
          "awakeningShardGeneralId": "ma_chao",
          "captureChance": 0.37
        }
      }
    ]
  },
  {
    "id": "ch15",
    "name": "Nhập Thục Định Ích Châu",
    "era": "Nhập Thục (211–214)",
    "description": "Lưu Bị vào Ích Châu, phá quân Lưu Chương, thu Thành Đô lập căn cứ Tây Thục.",
    "stages": [
      {
        "id": "ch15_s1",
        "chapterId": "ch15",
        "name": "Hợp Phì — Tiền Quân",
        "bossName": "Trương Liêu",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Hợp Phì, quân Thục mở màn giao tranh, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Hợp Phì, quân Thục mở màn giao tranh, đối đầu Trương Liêu.",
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
            "statScale": 1.0,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 91,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 91,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 91,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 91,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Tiêu Dao Tân — Tả Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Tiêu Dao Tân, quân Thục chặn đứng cánh quân địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Tiêu Dao Tân, quân Thục chặn đứng cánh quân địch, đối đầu Hứa Chử.",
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
            "statScale": 1.022,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 92,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 92,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 92,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 92,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Nhu Tu — Hữu Quân",
        "bossName": "Chân Cơ",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Nhu Tu, quân Thục đánh tan tiền quân địch, đối đầu Chân Cơ.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Nhu Tu, quân Thục đánh tan tiền quân địch, đối đầu Chân Cơ.",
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
            "statScale": 1.044,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 93,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 93,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 93,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 93,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Hoán Thủy — Trung Quân",
        "bossName": "Hoa Đà",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Hoán Thủy, quân Thục phá vòng vây địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Hoán Thủy, quân Thục phá vòng vây địch, đối đầu Hoa Đà.",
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
            "statScale": 1.066,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 94,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 94,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 94,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 94,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Lư Giang — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Lư Giang, quân Thục truy kích tàn quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Lư Giang, quân Thục truy kích tàn quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.088,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 95,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 95,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 95,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 95,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Thọ Xuân — Truy Kích",
        "bossName": "Hứa Chử",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Thọ Xuân, quân Thục giữ vững trận địa, đối đầu Hứa Chử.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Thọ Xuân, quân Thục giữ vững trận địa, đối đầu Hứa Chử.",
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
            "statScale": 1.11,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 96,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 96,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 96,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 96,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Sào Hồ — Phá Trận",
        "bossName": "Chân Cơ",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Sào Hồ, quân Thục phản công cánh quân địch, đối đầu Chân Cơ.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Sào Hồ, quân Thục phản công cánh quân địch, đối đầu Chân Cơ.",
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
            "statScale": 1.132,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 97,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 97,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 97,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 97,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Thạch Đình — Thủ Doanh",
        "bossName": "Hoa Đà",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Thạch Đình, quân Thục vây hãm doanh trại địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Thạch Đình, quân Thục vây hãm doanh trại địch, đối đầu Hoa Đà.",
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
            "statScale": 1.154,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 98,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 98,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 98,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 98,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Giang Đô — Quyết Chiến",
        "bossName": "Trương Liêu",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Giang Đô, quân Thục đánh úp hậu quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Giang Đô, quân Thục đánh úp hậu quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.176,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 99,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 99,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 99,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 99,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Boss — Trương Liêu tại Quảng Lăng",
        "bossName": "Trương Liêu",
        "description": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Quảng Lăng, quân Thục đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục vào Ích Châu, phá quân Lưu Chương, thu Thành Đô. Tại Quảng Lăng, quân Thục đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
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
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 100,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 100,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 100,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 100,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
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
          "capturableGeneralId": "guan_yu",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch16",
    "name": "Đoạt Hán Trung",
    "era": "Hán Trung định quân (217–219)",
    "description": "Lưu Bị đoạt Hán Trung, chém Hạ Hầu Uyên, xưng Hán Trung Vương.",
    "stages": [
      {
        "id": "ch16_s1",
        "chapterId": "ch16",
        "name": "Hán Trung — Tiền Quân",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Hán Trung, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Hán Trung, quân Thục mở màn giao tranh, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 393700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 101,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 101,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 101,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 101,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 101,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Định Quân Sơn — Tả Quân",
        "bossName": "Thái Sử Từ",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Định Quân Sơn, quân Thục chặn đứng cánh quân địch, đối đầu Thái Sử Từ.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Định Quân Sơn, quân Thục chặn đứng cánh quân địch, đối đầu Thái Sử Từ.",
        "recommendedPower": 400700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 102,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 102,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 102,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 102,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 102,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Dương Bình Quan — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Dương Bình Quan, quân Thục đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Dương Bình Quan, quân Thục đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 407900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 103,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 103,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 103,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 103,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 103,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Miện Dương — Trung Quân",
        "bossName": "Lữ Mông",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Miện Dương, quân Thục phá vòng vây địch, đối đầu Lữ Mông.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Miện Dương, quân Thục phá vòng vây địch, đối đầu Lữ Mông.",
        "recommendedPower": 415300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 105,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 105,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 105,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 105,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 105,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Thành Cố — Phục Binh",
        "bossName": "Viên Thiệu",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Thành Cố, quân Thục truy kích tàn quân địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Thành Cố, quân Thục truy kích tàn quân địch, đối đầu Viên Thiệu.",
        "recommendedPower": 422900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 106,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 106,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 106,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 106,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 106,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Tây Thành — Truy Kích",
        "bossName": "Tào Thực",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Tây Thành, quân Thục giữ vững trận địa, đối đầu Tào Thực.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Tây Thành, quân Thục giữ vững trận địa, đối đầu Tào Thực.",
        "recommendedPower": 430600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_zhi",
            "name": "Tào Thực",
            "level": 107,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 107,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 107,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 107,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 107,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Thượng Dung — Phá Trận",
        "bossName": "Tào Tháo",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Thượng Dung, quân Thục phản công cánh quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Thượng Dung, quân Thục phản công cánh quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 438500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 108,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 108,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 108,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 108,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 108,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Phòng Lăng — Thủ Doanh",
        "bossName": "Lữ Mông",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Phòng Lăng, quân Thục vây hãm doanh trại địch, đối đầu Lữ Mông.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Phòng Lăng, quân Thục vây hãm doanh trại địch, đối đầu Lữ Mông.",
        "recommendedPower": 446600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 110,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 110,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 110,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 110,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 110,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Mễ Thương — Quyết Chiến",
        "bossName": "Tiểu Kiều",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Mễ Thương, quân Thục đánh úp hậu quân địch, đối đầu Tiểu Kiều.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Mễ Thương, quân Thục đánh úp hậu quân địch, đối đầu Tiểu Kiều.",
        "recommendedPower": 454900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 111,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 111,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 111,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 111,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 111,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Boss — Hạ Hầu Uyên tại Kim Ngưu Đạo",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Kim Ngưu Đạo, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Thục đoạt Hán Trung, chém Hạ Hầu Uyên ở Định Quân Sơn. Tại Kim Ngưu Đạo, quân Thục đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 463500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 112,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 112,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 112,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 112,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 112,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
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
          "awakeningShardGeneralId": "guan_yu",
          "captureChance": 0.33
        }
      }
    ]
  },
  {
    "id": "ch17",
    "name": "Thất Cầm Mạnh Hoạch",
    "era": "Nam Man thất cầm (225)",
    "description": "Gia Cát Lượng nam chinh, thất cầm Mạnh Hoạch, bình Nam Man.",
    "stages": [
      {
        "id": "ch17_s1",
        "chapterId": "ch17",
        "name": "Lô Thủy — Tiền Quân",
        "bossName": "Đại Kiều",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Lô Thủy, quân Thục mở màn giao tranh, đối đầu Đại Kiều.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Lô Thủy, quân Thục mở màn giao tranh, đối đầu Đại Kiều.",
        "recommendedPower": 472200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 113,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 113,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 113,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 113,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 113,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Ngân Khanh Sơn — Tả Quân",
        "bossName": "Tiểu Kiều",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Ngân Khanh Sơn, quân Thục chặn đứng cánh quân địch, đối đầu Tiểu Kiều.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Ngân Khanh Sơn, quân Thục chặn đứng cánh quân địch, đối đầu Tiểu Kiều.",
        "recommendedPower": 481200,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 114,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 114,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 114,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 114,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 114,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Tam Giang — Hữu Quân",
        "bossName": "Lữ Bố",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Tam Giang, quân Thục đánh tan tiền quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Tam Giang, quân Thục đánh tan tiền quân địch, đối đầu Lữ Bố.",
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
            "statScale": 1.528,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 115,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 115,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 115,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 115,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Nam Trung — Trung Quân",
        "bossName": "Lư Thực",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Nam Trung, quân Thục phá vòng vây địch, đối đầu Lư Thực.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Nam Trung, quân Thục phá vòng vây địch, đối đầu Lư Thực.",
        "recommendedPower": 499900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 117,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 117,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 117,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 117,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 117,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Kiến Ninh — Phục Binh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Kiến Ninh, quân Thục truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Kiến Ninh, quân Thục truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 509600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 118,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 118,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 118,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 118,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 118,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Việt Tây — Truy Kích",
        "bossName": "Trương Liêu",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Việt Tây, quân Thục giữ vững trận địa, đối đầu Trương Liêu.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Việt Tây, quân Thục giữ vững trận địa, đối đầu Trương Liêu.",
        "recommendedPower": 519600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 119,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 119,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 119,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 119,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 119,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Vĩnh Xương — Phá Trận",
        "bossName": "Lữ Bố",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Vĩnh Xương, quân Thục phản công cánh quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Vĩnh Xương, quân Thục phản công cánh quân địch, đối đầu Lữ Bố.",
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
            "statScale": 1.638,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 120,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 120,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 120,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 120,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Chu Đề — Thủ Doanh",
        "bossName": "Tư Mã Ý",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Chu Đề, quân Thục vây hãm doanh trại địch, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Chu Đề, quân Thục vây hãm doanh trại địch, đối đầu Tư Mã Ý.",
        "recommendedPower": 540400,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 122,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 122,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 122,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 122,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 122,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Điền Trì — Quyết Chiến",
        "bossName": "Tôn Sách",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Điền Trì, quân Thục đánh úp hậu quân địch, đối đầu Tôn Sách.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Điền Trì, quân Thục đánh úp hậu quân địch, đối đầu Tôn Sách.",
        "recommendedPower": 551200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 123,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 123,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 123,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 123,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 123,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Boss — Lữ Bố tại Dạ Lang",
        "bossName": "Lữ Bố",
        "description": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Dạ Lang, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Thục nam chinh, Gia Cát Lượng thất cầm Mạnh Hoạch. Tại Dạ Lang, quân Thục đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "recommendedPower": 562300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 124,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 124,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 124,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 124,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 124,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": false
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
          "capturableGeneralId": "diao_chan",
          "captureChance": 0.31
        }
      }
    ]
  },
  {
    "id": "ch18",
    "name": "Phạt Ngô Di Lăng",
    "era": "Di Lăng hỏa công (221–222) — phía Lưu Bị",
    "description": "Lưu Bị đông chinh phạt Ngô báo thù Quan Vũ, liên doanh 700 dặm bị hỏa thiêu.",
    "stages": [
      {
        "id": "ch18_s1",
        "chapterId": "ch18",
        "name": "Di Lăng — Tiền Quân",
        "bossName": "Cam Ninh",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Di Lăng, quân Thục mở màn giao tranh, đối đầu Cam Ninh.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Di Lăng, quân Thục mở màn giao tranh, đối đầu Cam Ninh.",
        "recommendedPower": 573800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 125,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 125,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 125,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 125,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 125,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Tỷ Quy — Tả Quân",
        "bossName": "Tôn Quyền",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Tỷ Quy, quân Thục chặn đứng cánh quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Tỷ Quy, quân Thục chặn đứng cánh quân địch, đối đầu Tôn Quyền.",
        "recommendedPower": 585500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 126,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 126,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 126,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 126,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 126,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Vu Huyện — Hữu Quân",
        "bossName": "Chu Du",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Vu Huyện, quân Thục đánh tan tiền quân địch, đối đầu Chu Du.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Vu Huyện, quân Thục đánh tan tiền quân địch, đối đầu Chu Du.",
        "recommendedPower": 597700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 127,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 127,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 127,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 127,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 127,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Di Đạo — Trung Quân",
        "bossName": "Lục Tốn",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Di Đạo, quân Thục phá vòng vây địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Di Đạo, quân Thục phá vòng vây địch, đối đầu Lục Tốn.",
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
            "statScale": 1.836,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 129,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 129,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 129,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 129,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Mã An Sơn — Phục Binh",
        "bossName": "Cam Ninh",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Mã An Sơn, quân Thục truy kích tàn quân địch, đối đầu Cam Ninh.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Mã An Sơn, quân Thục truy kích tàn quân địch, đối đầu Cam Ninh.",
        "recommendedPower": 622900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 130,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 130,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 130,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 130,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 130,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Bạch Đế — Truy Kích",
        "bossName": "Tôn Quyền",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Bạch Đế, quân Thục giữ vững trận địa, đối đầu Tôn Quyền.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Bạch Đế, quân Thục giữ vững trận địa, đối đầu Tôn Quyền.",
        "recommendedPower": 636100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 131,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 131,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 131,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 131,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 131,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Ngư Phúc — Phá Trận",
        "bossName": "Hứa Chử",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Ngư Phúc, quân Thục phản công cánh quân địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Ngư Phúc, quân Thục phản công cánh quân địch, đối đầu Hứa Chử.",
        "recommendedPower": 649700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 132,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 132,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 132,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 132,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 132,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Giang Lăng — Thủ Doanh",
        "bossName": "Lục Tốn",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Giang Lăng, quân Thục vây hãm doanh trại địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Giang Lăng, quân Thục vây hãm doanh trại địch, đối đầu Lục Tốn.",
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
            "statScale": 1.946,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 134,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 134,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 134,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 134,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Kinh Môn — Quyết Chiến",
        "bossName": "Cam Ninh",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Kinh Môn, quân Thục đánh úp hậu quân địch, đối đầu Cam Ninh.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Kinh Môn, quân Thục đánh úp hậu quân địch, đối đầu Cam Ninh.",
        "recommendedPower": 678100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 135,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 135,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 135,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 135,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 135,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Boss — Lục Tốn tại Tương Dương",
        "bossName": "Lục Tốn",
        "description": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Tương Dương, quân Thục đối đầu thủ lĩnh địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Thục đông chinh phạt Ngô, báo thù Quan Vũ ở Di Lăng. Tại Tương Dương, quân Thục đối đầu thủ lĩnh địch, đối đầu Lục Tốn.",
        "recommendedPower": 692900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 136,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 136,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 136,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 136,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 136,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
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
          "capturableGeneralId": "zhao_yun",
          "captureChance": 0.29
        }
      }
    ]
  },
  {
    "id": "ch19",
    "name": "Lục Xuất Kỳ Sơn",
    "era": "Kỳ Sơn bắc phạt (228–234)",
    "description": "Gia Cát Lượng sáu lần xuất Kỳ Sơn bắc phạt, kiệt sức ở Ngũ Trượng Nguyên.",
    "stages": [
      {
        "id": "ch19_s1",
        "chapterId": "ch19",
        "name": "Kỳ Sơn — Tiền Quân",
        "bossName": "Điển Vi",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Kỳ Sơn, quân Thục mở màn giao tranh, đối đầu Điển Vi.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Kỳ Sơn, quân Thục mở màn giao tranh, đối đầu Điển Vi.",
        "recommendedPower": 708200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 137,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 137,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 137,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 137,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 137,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Nhai Đình — Tả Quân",
        "bossName": "Quách Gia",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Nhai Đình, quân Thục chặn đứng cánh quân địch, đối đầu Quách Gia.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Nhai Đình, quân Thục chặn đứng cánh quân địch, đối đầu Quách Gia.",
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
            "statScale": 2.034,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 138,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 138,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 138,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 138,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Lũng Tây — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Lũng Tây, quân Thục đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Lũng Tây, quân Thục đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 740300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 139,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 139,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 139,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 139,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 139,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Thiên Thủy — Trung Quân",
        "bossName": "Cam Ninh",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Thiên Thủy, quân Thục phá vòng vây địch, đối đầu Cam Ninh.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Thiên Thủy, quân Thục phá vòng vây địch, đối đầu Cam Ninh.",
        "recommendedPower": 757000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 141,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 141,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 141,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 141,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 141,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Trần Thương — Phục Binh",
        "bossName": "Lữ Mông",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Trần Thương, quân Thục truy kích tàn quân địch, đối đầu Lữ Mông.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Trần Thương, quân Thục truy kích tàn quân địch, đối đầu Lữ Mông.",
        "recommendedPower": 774300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 142,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 142,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 142,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 142,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 142,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Ngũ Trượng Nguyên — Truy Kích",
        "bossName": "Quách Gia",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Ngũ Trượng Nguyên, quân Thục giữ vững trận địa, đối đầu Quách Gia.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Ngũ Trượng Nguyên, quân Thục giữ vững trận địa, đối đầu Quách Gia.",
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
            "statScale": 2.144,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 143,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 143,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 143,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 143,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Tà Cốc — Phá Trận",
        "bossName": "Tào Tháo",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Tà Cốc, quân Thục phản công cánh quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Tà Cốc, quân Thục phản công cánh quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 810500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 144,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 144,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 144,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 144,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 144,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Vũ Đô — Thủ Doanh",
        "bossName": "Giả Hủ",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Vũ Đô, quân Thục vây hãm doanh trại địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Vũ Đô, quân Thục vây hãm doanh trại địch, đối đầu Giả Hủ.",
        "recommendedPower": 829400,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 146,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 146,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 146,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 146,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 146,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Hán Dương — Quyết Chiến",
        "bossName": "Trương Giác",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Hán Dương, quân Thục đánh úp hậu quân địch, đối đầu Trương Giác.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Hán Dương, quân Thục đánh úp hậu quân địch, đối đầu Trương Giác.",
        "recommendedPower": 849000,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 147,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 147,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 147,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 147,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 147,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Boss — Tư Mã Ý tại Lũng Hữu",
        "bossName": "Tư Mã Ý",
        "description": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Lũng Hữu, quân Thục đối đầu thủ lĩnh địch, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Thục bắc phạt, Gia Cát Lượng sáu lần xuất Kỳ Sơn. Tại Lũng Hữu, quân Thục đối đầu thủ lĩnh địch, đối đầu Tư Mã Ý.",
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
            "statScale": 2.404,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 148,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 148,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": false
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
          "capturableGeneralId": "lu_bu",
          "captureChance": 0.27
        }
      }
    ]
  },
  {
    "id": "ch20",
    "name": "Bắc Phạt Cuối Cùng",
    "era": "Chung cục thống nhất (234–280) — phía Thục Hán",
    "description": "Khương Duy chín lần bắc phạt, Thục Hán suy tàn, Thành Đô thất thủ (263).",
    "stages": [
      {
        "id": "ch20_s1",
        "chapterId": "ch20",
        "name": "Thành Đô — Tiền Quân",
        "bossName": "Tôn Quyền",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Thành Đô, quân Thục mở màn giao tranh, đối đầu Tôn Quyền.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Thành Đô, quân Thục mở màn giao tranh, đối đầu Tôn Quyền.",
        "recommendedPower": 890000,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 149,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 149,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 149,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 149,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 149,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Miên Trúc — Tả Quân",
        "bossName": "Trương Giác",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Miên Trúc, quân Thục chặn đứng cánh quân địch, đối đầu Trương Giác.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Miên Trúc, quân Thục chặn đứng cánh quân địch, đối đầu Trương Giác.",
        "recommendedPower": 911600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 150,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 150,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 150,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 150,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 150,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Giang Du — Hữu Quân",
        "bossName": "Lục Tốn",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Giang Du, quân Thục đánh tan tiền quân địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Giang Du, quân Thục đánh tan tiền quân địch, đối đầu Lục Tốn.",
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
            "statScale": 2.32,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 151,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 151,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 151,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 151,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Hán Trung — Trung Quân",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Hán Trung, quân Thục phá vòng vây địch, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Hán Trung, quân Thục phá vòng vây địch, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 956700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 153,
            "troopType": "archer",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 153,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 153,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 153,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 153,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Lạc Dương — Phục Binh",
        "bossName": "Tôn Quyền",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Lạc Dương, quân Thục truy kích tàn quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Lạc Dương, quân Thục truy kích tàn quân địch, đối đầu Tôn Quyền.",
        "recommendedPower": 980400,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 154,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 154,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 154,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 154,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 154,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Trường An — Truy Kích",
        "bossName": "Chu Thái",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Trường An, quân Thục giữ vững trận địa, đối đầu Chu Thái.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Trường An, quân Thục giữ vững trận địa, đối đầu Chu Thái.",
        "recommendedPower": 1004900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 155,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 155,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 155,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 155,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 155,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Kiến Nghiệp — Phá Trận",
        "bossName": "Lục Tốn",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Kiến Nghiệp, quân Thục phản công cánh quân địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Kiến Nghiệp, quân Thục phản công cánh quân địch, đối đầu Lục Tốn.",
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
            "statScale": 2.43,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 156,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 156,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 156,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 156,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Kinh Châu — Thủ Doanh",
        "bossName": "Viên Thiệu",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Kinh Châu, quân Thục vây hãm doanh trại địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Kinh Châu, quân Thục vây hãm doanh trại địch, đối đầu Viên Thiệu.",
        "recommendedPower": 1056300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 158,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 158,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 158,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 158,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 158,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Giao Châu — Quyết Chiến",
        "bossName": "Tôn Quyền",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Giao Châu, quân Thục đánh úp hậu quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Giao Châu, quân Thục đánh úp hậu quân địch, đối đầu Tôn Quyền.",
        "recommendedPower": 1083300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 159,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 159,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 159,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 159,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 159,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Boss — Tư Mã Ý tại Thiên Hạ",
        "bossName": "Tư Mã Ý",
        "description": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Thiên Hạ, quân Thục đối đầu thủ lĩnh địch, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Thục bắc phạt lần cuối, Khương Duy giữ Hán Trung tới cùng. Tại Thiên Hạ, quân Thục đối đầu thủ lĩnh địch, đối đầu Tư Mã Ý.",
        "recommendedPower": 1111200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 160,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 160,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 160,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 160,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 160,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": false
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
          "capturableGeneralId": "zhuge_liang",
          "captureChance": 0.25
        }
      }
    ]
  }
];

export const WU_CAMPAIGNS: CampaignDef[] = [
  {
    "id": "ch1",
    "name": "Giang Đông Mãnh Hổ",
    "era": "Tôn Kiên dẹp Hoàng Cân (184)",
    "description": "Tôn Kiên dẫn quân Giang Đông bắc tiến dẹp Hoàng Cân, danh chấn thiên hạ, con cháu họ Tôn bắt đầu gây dựng cơ nghiệp.",
    "stages": [
      {
        "id": "ch1_s1",
        "chapterId": "ch1",
        "name": "Ngô Quận — Tiền Quân",
        "bossName": "Trương Giác",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Ngô Quận, quân Ngô mở màn giao tranh, đối đầu Trương Giác.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Ngô Quận, quân Ngô mở màn giao tranh, đối đầu Trương Giác.",
        "recommendedPower": 500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 1,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.83,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 1,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.83,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 1,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.83,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Uyển Thành — Tả Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Uyển Thành, quân Ngô chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Uyển Thành, quân Ngô chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 2,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 2,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 2,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Dĩnh Xuyên — Hữu Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Dĩnh Xuyên, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Dĩnh Xuyên, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "recommendedPower": 1100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 2,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 2,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 2,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.86,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Quảng Tông — Trung Quân",
        "bossName": "Lư Thực",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Quảng Tông, quân Ngô giữ vững trận địa, đối đầu Lư Thực.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Quảng Tông, quân Ngô giữ vững trận địa, đối đầu Lư Thực.",
        "recommendedPower": 1500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 3,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Hạ Khúc Dương — Phục Binh",
        "bossName": "Viên Thiệu",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Hạ Khúc Dương, quân Ngô phục kích bất ngờ, đối đầu Viên Thiệu.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Hạ Khúc Dương, quân Ngô phục kích bất ngờ, đối đầu Viên Thiệu.",
        "recommendedPower": 1900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 3,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 3,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.89,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Ngô Quận — Truy Kích",
        "bossName": "Trương Giác",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Ngô Quận, quân Ngô truy kích tàn quân, đối đầu Trương Giác.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Ngô Quận, quân Ngô truy kích tàn quân, đối đầu Trương Giác.",
        "recommendedPower": 2400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 4,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 4,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Uyển Thành — Phá Trận",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Uyển Thành, quân Ngô phá trận địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Uyển Thành, quân Ngô phá trận địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 2900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 4,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 4,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 0.97,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Dĩnh Xuyên — Thủ Doanh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Dĩnh Xuyên, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Dĩnh Xuyên, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "recommendedPower": 3500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 5,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 5,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": true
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
        "chapterId": "ch1",
        "name": "Quảng Tông — Quyết Chiến",
        "bossName": "Lư Thực",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Quảng Tông, quân Ngô quyết chiến một trận, đối đầu Lư Thực.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Quảng Tông, quân Ngô quyết chiến một trận, đối đầu Lư Thực.",
        "recommendedPower": 4200,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 5,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 5,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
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
        "chapterId": "ch1",
        "name": "Boss — Trương Giác tại Hạ Khúc Dương",
        "bossName": "Trương Giác",
        "description": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Hạ Khúc Dương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Trương Giác.",
        "storyLine": "Quân Giang Đông của Tôn Kiên bắc tiến dẹp Hoàng Cân. Tại Hạ Khúc Dương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Trương Giác.",
        "recommendedPower": 4800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 6,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 6,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 6,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 6,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 6,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.13,
            "isBoss": false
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
          "capturableGeneralId": "gongsun_zan",
          "captureChance": 0.15
        }
      }
    ]
  },
  {
    "id": "ch2",
    "name": "Hổ Lao Quan",
    "era": "Liên minh phạt Đổng Trác (190) — Tôn Kiên tiên phong",
    "description": "Tôn Kiên làm tiên phong liên minh, chém Hoa Hùng, tiến sát Lạc Dương, đối đầu Lữ Bố.",
    "stages": [
      {
        "id": "ch2_s1",
        "chapterId": "ch2",
        "name": "Hổ Lao Quan — Tiền Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Ngô mở màn giao tranh, đối đầu Giả Hủ.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Ngô mở màn giao tranh, đối đầu Giả Hủ.",
        "recommendedPower": 5500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 7,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 7,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 7,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Lạc Dương — Tả Quân",
        "bossName": "Điêu Thuyền",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Lạc Dương, quân Ngô chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Lạc Dương, quân Ngô chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "recommendedPower": 6300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 8,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 8,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 8,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Dương Nhân — Hữu Quân",
        "bossName": "Hoa Đà",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Dương Nhân, quân Ngô phá thế bao vây, đối đầu Hoa Đà.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Dương Nhân, quân Ngô phá thế bao vây, đối đầu Hoa Đà.",
        "recommendedPower": 7000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 8,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 8,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 8,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Huỳnh Dương — Trung Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Huỳnh Dương, quân Ngô giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Huỳnh Dương, quân Ngô giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 7800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 9,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 9,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 9,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Toan Tảo — Phục Binh",
        "bossName": "Lữ Bố",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Toan Tảo, quân Ngô phục kích bất ngờ, đối đầu Lữ Bố.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Toan Tảo, quân Ngô phục kích bất ngờ, đối đầu Lữ Bố.",
        "recommendedPower": 8700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 9,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 9,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 9,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 9,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Hổ Lao Quan — Truy Kích",
        "bossName": "Giả Hủ",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Ngô truy kích tàn quân, đối đầu Giả Hủ.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Hổ Lao Quan, quân Ngô truy kích tàn quân, đối đầu Giả Hủ.",
        "recommendedPower": 9500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 10,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 10,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 10,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 10,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": true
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
        "chapterId": "ch2",
        "name": "Lạc Dương — Phá Trận",
        "bossName": "Điêu Thuyền",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Lạc Dương, quân Ngô phá trận địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Lạc Dương, quân Ngô phá trận địch, đối đầu Điêu Thuyền.",
        "recommendedPower": 10400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 10,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 10,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 10,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 10,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Dương Nhân — Thủ Doanh",
        "bossName": "Hoa Đà",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Dương Nhân, quân Ngô thủ vững doanh trại, đối đầu Hoa Đà.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Dương Nhân, quân Ngô thủ vững doanh trại, đối đầu Hoa Đà.",
        "recommendedPower": 11300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 11,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 11,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 11,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 11,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Huỳnh Dương — Quyết Chiến",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Huỳnh Dương, quân Ngô quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Huỳnh Dương, quân Ngô quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 12300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 11,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 11,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 11,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 11,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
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
        "chapterId": "ch2",
        "name": "Boss — Lữ Bố tại Toan Tảo",
        "bossName": "Lữ Bố",
        "description": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Toan Tảo, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Tôn Kiên tiên phong phạt Đổng Trác ở Hổ Lao Quan. Tại Toan Tảo, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "recommendedPower": 13300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 12,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 12,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 12,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 12,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 12,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": true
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
          "capturableGeneralId": "xiao_qiao",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch3",
    "name": "Bình Giang Đông",
    "era": "Khúc A chiến Lưu Do",
    "description": "Tôn Sách vượt Giang, phá Lưu Do ở Khúc A, bắt đầu bình định Giang Đông.",
    "stages": [
      {
        "id": "ch3_s1",
        "chapterId": "ch3",
        "name": "Khúc A — Tiền Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Khúc A, quân Ngô mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Khúc A, quân Ngô mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 14300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 13,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 13,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 13,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Ngô Quận — Tả Quân",
        "bossName": "Lư Thực",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Ngô Quận, quân Ngô chặn đứng cánh quân địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Ngô Quận, quân Ngô chặn đứng cánh quân địch, đối đầu Lư Thực.",
        "recommendedPower": 15300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 14,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 14,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 14,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Đan Đồ — Hữu Quân",
        "bossName": "Trương Giác",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Đan Đồ, quân Ngô phá thế bao vây, đối đầu Trương Giác.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Đan Đồ, quân Ngô phá thế bao vây, đối đầu Trương Giác.",
        "recommendedPower": 16400,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 14,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 14,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 14,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Mạt Lăng — Trung Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Mạt Lăng, quân Ngô giữ vững trận địa, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Mạt Lăng, quân Ngô giữ vững trận địa, đối đầu Viên Thiệu.",
        "recommendedPower": 17500,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Giang Thừa — Phục Binh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Giang Thừa, quân Ngô phục kích bất ngờ, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Giang Thừa, quân Ngô phục kích bất ngờ, đối đầu Công Tôn Toản.",
        "recommendedPower": 18600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 15,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 15,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Khúc A — Truy Kích",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Khúc A, quân Ngô truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Khúc A, quân Ngô truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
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
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 16,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Ngô Quận — Phá Trận",
        "bossName": "Lư Thực",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Ngô Quận, quân Ngô phá trận địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Ngô Quận, quân Ngô phá trận địch, đối đầu Lư Thực.",
        "recommendedPower": 20900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 16,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 16,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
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
        "chapterId": "ch3",
        "name": "Đan Đồ — Thủ Doanh",
        "bossName": "Trương Giác",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Đan Đồ, quân Ngô thủ vững doanh trại, đối đầu Trương Giác.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Đan Đồ, quân Ngô thủ vững doanh trại, đối đầu Trương Giác.",
        "recommendedPower": 22100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 17,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 17,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Mạt Lăng — Quyết Chiến",
        "bossName": "Viên Thiệu",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Mạt Lăng, quân Ngô quyết chiến một trận, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Mạt Lăng, quân Ngô quyết chiến một trận, đối đầu Viên Thiệu.",
        "recommendedPower": 23300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 17,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": true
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
        "chapterId": "ch3",
        "name": "Boss — Viên Thiệu tại Giang Thừa",
        "bossName": "Viên Thiệu",
        "description": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Giang Thừa, quân Ngô đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tôn Sách vượt Giang bình Giang Đông, phá Lưu Do. Tại Giang Thừa, quân Ngô đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "recommendedPower": 24600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 18,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 18,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 18,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 18,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 18,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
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
          "capturableGeneralId": "taishi_ci",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch4",
    "name": "Ngô Quận Hội Kê",
    "era": "Bình Nghiêm Bạch Hổ, Vương Lãng",
    "description": "Tôn Sách bình Ngô Quận, Hội Kê, diệt Nghiêm Bạch Hổ, thu phục Vương Lãng, yên định Giang Đông.",
    "stages": [
      {
        "id": "ch4_s1",
        "chapterId": "ch4",
        "name": "Ngô Quận — Tiền Quân",
        "bossName": "Lư Thực",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ngô Quận, quân Ngô mở màn giao tranh, đối đầu Lư Thực.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ngô Quận, quân Ngô mở màn giao tranh, đối đầu Lư Thực.",
        "recommendedPower": 25800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 19,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 19,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 19,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Hội Kê — Tả Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Hội Kê, quân Ngô chặn đứng cánh quân địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Hội Kê, quân Ngô chặn đứng cánh quân địch, đối đầu Viên Thiệu.",
        "recommendedPower": 27100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 20,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 20,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 20,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Ô Trình — Hữu Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ô Trình, quân Ngô phá thế bao vây, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ô Trình, quân Ngô phá thế bao vây, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 28400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 20,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 20,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 20,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Dư Hàng — Trung Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Dư Hàng, quân Ngô giữ vững trận địa, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Dư Hàng, quân Ngô giữ vững trận địa, đối đầu Công Tôn Toản.",
        "recommendedPower": 29700,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 21,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 21,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 21,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Sơn Âm — Phục Binh",
        "bossName": "Trương Giác",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Sơn Âm, quân Ngô phục kích bất ngờ, đối đầu Trương Giác.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Sơn Âm, quân Ngô phục kích bất ngờ, đối đầu Trương Giác.",
        "recommendedPower": 31100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 21,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 21,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 21,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 21,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Ngô Quận — Truy Kích",
        "bossName": "Lư Thực",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ngô Quận, quân Ngô truy kích tàn quân, đối đầu Lư Thực.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ngô Quận, quân Ngô truy kích tàn quân, đối đầu Lư Thực.",
        "recommendedPower": 32500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 22,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 22,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 22,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 22,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Hội Kê — Phá Trận",
        "bossName": "Viên Thiệu",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Hội Kê, quân Ngô phá trận địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Hội Kê, quân Ngô phá trận địch, đối đầu Viên Thiệu.",
        "recommendedPower": 33900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 22,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 22,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 22,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 22,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": true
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
        "chapterId": "ch4",
        "name": "Ô Trình — Thủ Doanh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ô Trình, quân Ngô thủ vững doanh trại, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Ô Trình, quân Ngô thủ vững doanh trại, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 35300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 23,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Dư Hàng — Quyết Chiến",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Dư Hàng, quân Ngô quyết chiến một trận, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Dư Hàng, quân Ngô quyết chiến một trận, đối đầu Công Tôn Toản.",
        "recommendedPower": 36800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 23,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 23,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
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
        "chapterId": "ch4",
        "name": "Boss — Bùi Nguyên Thiệu tại Sơn Âm",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Sơn Âm, quân Ngô đối đầu thủ lĩnh địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tôn Sách bình định Ngô Quận và Hội Kê. Tại Sơn Âm, quân Ngô đối đầu thủ lĩnh địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 38200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 24,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 24,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 24,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 24,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 24,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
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
          "capturableGeneralId": "zhou_tai",
          "captureChance": 0.17
        }
      }
    ]
  },
  {
    "id": "ch5",
    "name": "Giang Hạ Báo Thù",
    "era": "Đánh Hoàng Tổ",
    "description": "Tôn Quyền xuất quân Giang Hạ báo thù cho Tôn Kiên, phá thủy quân Hoàng Tổ trên Trường Giang.",
    "stages": [
      {
        "id": "ch5_s1",
        "chapterId": "ch5",
        "name": "Giang Hạ — Tiền Quân",
        "bossName": "Trương Giác",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Giang Hạ, quân Ngô mở màn giao tranh, đối đầu Trương Giác.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Giang Hạ, quân Ngô mở màn giao tranh, đối đầu Trương Giác.",
        "recommendedPower": 39700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 25,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 25,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 25,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Hạ Khẩu — Tả Quân",
        "bossName": "Giả Hủ",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Hạ Khẩu, quân Ngô chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Hạ Khẩu, quân Ngô chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "recommendedPower": 41200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 25,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 25,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 25,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Trường Giang — Hữu Quân",
        "bossName": "Công Tôn Toản",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Trường Giang, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Trường Giang, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "recommendedPower": 42800,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 26,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 26,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 26,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Phàn Khẩu — Trung Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Phàn Khẩu, quân Ngô giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Phàn Khẩu, quân Ngô giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 44300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 26,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 26,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 26,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Vũ Xương — Phục Binh",
        "bossName": "Lư Thực",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Vũ Xương, quân Ngô phục kích bất ngờ, đối đầu Lư Thực.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Vũ Xương, quân Ngô phục kích bất ngờ, đối đầu Lư Thực.",
        "recommendedPower": 45900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 27,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 27,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 27,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Giang Hạ — Truy Kích",
        "bossName": "Trương Giác",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Giang Hạ, quân Ngô truy kích tàn quân, đối đầu Trương Giác.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Giang Hạ, quân Ngô truy kích tàn quân, đối đầu Trương Giác.",
        "recommendedPower": 47500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 27,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 27,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 27,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Hạ Khẩu — Phá Trận",
        "bossName": "Giả Hủ",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Hạ Khẩu, quân Ngô phá trận địch, đối đầu Giả Hủ.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Hạ Khẩu, quân Ngô phá trận địch, đối đầu Giả Hủ.",
        "recommendedPower": 49100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 28,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 28,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 28,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 28,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Trường Giang — Thủ Doanh",
        "bossName": "Công Tôn Toản",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Trường Giang, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Trường Giang, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "recommendedPower": 50700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 28,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 28,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 28,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 28,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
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
        "chapterId": "ch5",
        "name": "Phàn Khẩu — Quyết Chiến",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Phàn Khẩu, quân Ngô quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Phàn Khẩu, quân Ngô quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 52400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": true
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
        "chapterId": "ch5",
        "name": "Boss — Giả Hủ tại Vũ Xương",
        "bossName": "Giả Hủ",
        "description": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Vũ Xương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "storyLine": "Thủy quân Đông Ngô đánh Hoàng Tổ ở Giang Hạ báo thù. Tại Vũ Xương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "recommendedPower": 54100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 29,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 29,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 29,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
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
          "capturableGeneralId": "lu_zhi",
          "captureChance": 0.17
        }
      }
    ]
  },
  {
    "id": "ch6",
    "name": "Lư Giang Thu Phục",
    "era": "Lưu Huân quy hàng",
    "description": "Chu Du mưu thu Lư Giang, Lưu Huân quy hàng, Đông Ngô mở rộng thế lực phía tây.",
    "stages": [
      {
        "id": "ch6_s1",
        "chapterId": "ch6",
        "name": "Lư Giang — Tiền Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Lư Giang, quân Ngô mở màn giao tranh, đối đầu Viên Thiệu.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Lư Giang, quân Ngô mở màn giao tranh, đối đầu Viên Thiệu.",
        "recommendedPower": 55800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 30,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 30,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 30,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Hoàn Thành — Tả Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Hoàn Thành, quân Ngô chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Hoàn Thành, quân Ngô chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "recommendedPower": 57500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 31,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 31,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 31,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "An Khánh — Hữu Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại An Khánh, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại An Khánh, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "recommendedPower": 59300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 31,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 31,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 31,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Thư Thành — Trung Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Thư Thành, quân Ngô giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Thư Thành, quân Ngô giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 61000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 32,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 32,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 32,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Tầm Dương — Phục Binh",
        "bossName": "Lư Thực",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Tầm Dương, quân Ngô phục kích bất ngờ, đối đầu Lư Thực.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Tầm Dương, quân Ngô phục kích bất ngờ, đối đầu Lư Thực.",
        "recommendedPower": 62800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 32,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 32,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 32,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 32,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Lư Giang — Truy Kích",
        "bossName": "Viên Thiệu",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Lư Giang, quân Ngô truy kích tàn quân, đối đầu Viên Thiệu.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Lư Giang, quân Ngô truy kích tàn quân, đối đầu Viên Thiệu.",
        "recommendedPower": 64600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 33,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 33,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Hoàn Thành — Phá Trận",
        "bossName": "Giả Hủ",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Hoàn Thành, quân Ngô phá trận địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Hoàn Thành, quân Ngô phá trận địch, đối đầu Giả Hủ.",
        "recommendedPower": 66400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 33,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 33,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "An Khánh — Thủ Doanh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại An Khánh, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại An Khánh, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "recommendedPower": 68300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 34,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 34,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 34,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 34,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": true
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
        "chapterId": "ch6",
        "name": "Thư Thành — Quyết Chiến",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Thư Thành, quân Ngô quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Thư Thành, quân Ngô quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 70200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 34,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 34,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 34,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 34,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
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
        "chapterId": "ch6",
        "name": "Boss — Viên Thiệu tại Tầm Dương",
        "bossName": "Viên Thiệu",
        "description": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Tầm Dương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Đông Ngô thu phục Lư Giang, mở rộng về phía tây. Tại Tầm Dương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "recommendedPower": 72100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 35,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 35,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 35,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 35,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 35,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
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
          "capturableGeneralId": "lu_meng",
          "captureChance": 0.18
        }
      }
    ]
  },
  {
    "id": "ch7",
    "name": "Giang Hạ Tái Chiến",
    "era": "Cam Ninh lập công (208)",
    "description": "Cam Ninh hiến kế phá Hoàng Tổ, quân Ngô tái chiến Giang Hạ, mở đường tây tiến Trường Giang.",
    "stages": [
      {
        "id": "ch7_s1",
        "chapterId": "ch7",
        "name": "Giang Hạ — Tiền Quân",
        "bossName": "Trương Giác",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Giang Hạ, quân Ngô mở màn giao tranh, đối đầu Trương Giác.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Giang Hạ, quân Ngô mở màn giao tranh, đối đầu Trương Giác.",
        "recommendedPower": 74000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 36,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 36,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 36,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Hạ Khẩu — Tả Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Hạ Khẩu, quân Ngô chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Hạ Khẩu, quân Ngô chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 75900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 36,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 36,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 36,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Miện Khẩu — Hữu Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Miện Khẩu, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Miện Khẩu, quân Ngô phá thế bao vây, đối đầu Công Tôn Toản.",
        "recommendedPower": 77900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 37,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 37,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 37,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Trường Giang — Trung Quân",
        "bossName": "Lư Thực",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Trường Giang, quân Ngô giữ vững trận địa, đối đầu Lư Thực.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Trường Giang, quân Ngô giữ vững trận địa, đối đầu Lư Thực.",
        "recommendedPower": 79800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 37,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 37,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 37,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Phàn Khẩu — Phục Binh",
        "bossName": "Giả Hủ",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Phàn Khẩu, quân Ngô phục kích bất ngờ, đối đầu Giả Hủ.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Phàn Khẩu, quân Ngô phục kích bất ngờ, đối đầu Giả Hủ.",
        "recommendedPower": 81800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 38,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 38,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Giang Hạ — Truy Kích",
        "bossName": "Trương Giác",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Giang Hạ, quân Ngô truy kích tàn quân, đối đầu Trương Giác.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Giang Hạ, quân Ngô truy kích tàn quân, đối đầu Trương Giác.",
        "recommendedPower": 83900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 38,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 38,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": true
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
        "chapterId": "ch7",
        "name": "Hạ Khẩu — Phá Trận",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Hạ Khẩu, quân Ngô phá trận địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Hạ Khẩu, quân Ngô phá trận địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 85900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 39,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 39,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 39,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Miện Khẩu — Thủ Doanh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Miện Khẩu, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Miện Khẩu, quân Ngô thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "recommendedPower": 88000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 39,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 39,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Trường Giang — Quyết Chiến",
        "bossName": "Lư Thực",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Trường Giang, quân Ngô quyết chiến một trận, đối đầu Lư Thực.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Trường Giang, quân Ngô quyết chiến một trận, đối đầu Lư Thực.",
        "recommendedPower": 90000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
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
        "chapterId": "ch7",
        "name": "Boss — Giả Hủ tại Phàn Khẩu",
        "bossName": "Giả Hủ",
        "description": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Phàn Khẩu, quân Ngô đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Đông Ngô tái chiến Giang Hạ, Cam Ninh lập công đầu. Tại Phàn Khẩu, quân Ngô đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "recommendedPower": 92200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 40,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": true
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
          "capturableGeneralId": "hua_tuo",
          "captureChance": 0.19
        }
      }
    ]
  },
  {
    "id": "ch8",
    "name": "Tam Giang Khẩu",
    "era": "Chuẩn bị kháng Tào (208)",
    "description": "Tào Tháo nam hạ, Chu Du luyện thủy quân ở Tam Giang Khẩu, phá tiền trạm thủy sư Tào.",
    "stages": [
      {
        "id": "ch8_s1",
        "chapterId": "ch8",
        "name": "Tam Giang Khẩu — Tiền Quân",
        "bossName": "Hạ Hầu Uyên",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Tam Giang Khẩu, quân Ngô mở màn giao tranh, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Tam Giang Khẩu, quân Ngô mở màn giao tranh, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 94300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 41,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 41,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 41,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.02,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 41,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.03,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 8000,
          "merit": 120,
          "prestige": 30,
          "dropEquipmentIds": [
            "equip_horse_yellow"
          ],
          "dropChance": 0.18,
          "gold": 0
        }
      },
      {
        "id": "ch8_s2",
        "chapterId": "ch8",
        "name": "Sài Tang — Tả Quân",
        "bossName": "Tào Nhân",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Sài Tang, quân Ngô chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Sài Tang, quân Ngô chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 96400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 42,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 42,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.05,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 42,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.06,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 42,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 9400,
          "merit": 142,
          "prestige": 36,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.19,
          "gold": 0
        }
      },
      {
        "id": "ch8_s3",
        "chapterId": "ch8",
        "name": "Ba Khâu — Hữu Quân",
        "bossName": "Hứa Chử",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Ba Khâu, quân Ngô phá thế bao vây, đối đầu Hứa Chử.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Ba Khâu, quân Ngô phá thế bao vây, đối đầu Hứa Chử.",
        "recommendedPower": 98600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 42,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.09,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 42,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.1,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 42,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 42,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.12,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 10900,
          "merit": 164,
          "prestige": 42,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch8_s4",
        "chapterId": "ch8",
        "name": "Trường Giang — Trung Quân",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Trường Giang, quân Ngô giữ vững trận địa, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Trường Giang, quân Ngô giữ vững trận địa, đối đầu Tào Tháo.",
        "recommendedPower": 100800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 43,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.14,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 43,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 43,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 43,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 12300,
          "merit": 186,
          "prestige": 48,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch8_s5",
        "chapterId": "ch8",
        "name": "Giang Hạ — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Giang Hạ, quân Ngô phục kích bất ngờ, đối đầu Trương Liêu.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Giang Hạ, quân Ngô phục kích bất ngờ, đối đầu Trương Liêu.",
        "recommendedPower": 103000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 44,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 44,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 44,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.21,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 44,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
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
        "chapterId": "ch8",
        "name": "Tam Giang Khẩu — Truy Kích",
        "bossName": "Hạ Hầu Uyên",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Tam Giang Khẩu, quân Ngô truy kích tàn quân, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Tam Giang Khẩu, quân Ngô truy kích tàn quân, đối đầu Hạ Hầu Uyên.",
        "recommendedPower": 105300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 45,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 44,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 44,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 44,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 15200,
          "merit": 230,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_book_yellow"
          ],
          "dropChance": 0.31,
          "gold": 0
        }
      },
      {
        "id": "ch8_s7",
        "chapterId": "ch8",
        "name": "Sài Tang — Phá Trận",
        "bossName": "Tào Nhân",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Sài Tang, quân Ngô phá trận địch, đối đầu Tào Nhân.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Sài Tang, quân Ngô phá trận địch, đối đầu Tào Nhân.",
        "recommendedPower": 107600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 46,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.37,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 45,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 45,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 45,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 45,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 16600,
          "merit": 252,
          "prestige": 66,
          "dropEquipmentIds": [
            "equip_armor_yellow"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch8_s8",
        "chapterId": "ch8",
        "name": "Ba Khâu — Thủ Doanh",
        "bossName": "Hứa Chử",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Ba Khâu, quân Ngô thủ vững doanh trại, đối đầu Hứa Chử.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Ba Khâu, quân Ngô thủ vững doanh trại, đối đầu Hứa Chử.",
        "recommendedPower": 109900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 47,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 46,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 46,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 46,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 46,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 18100,
          "merit": 274,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_horse_yellow"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch8_s9",
        "chapterId": "ch8",
        "name": "Trường Giang — Quyết Chiến",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Trường Giang, quân Ngô quyết chiến một trận, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Trường Giang, quân Ngô quyết chiến một trận, đối đầu Tào Tháo.",
        "recommendedPower": 112200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 47,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 46,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 46,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 46,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 46,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 19500,
          "merit": 296,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.22,
          "gold": 0
        }
      },
      {
        "id": "ch8_s10",
        "chapterId": "ch8",
        "name": "Boss — Trương Liêu tại Giang Hạ",
        "bossName": "Trương Liêu",
        "description": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Giang Hạ, quân Ngô đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
        "storyLine": "Thủy quân Đông Ngô luyện binh Tam Giang Khẩu, chuẩn bị kháng Tào. Tại Giang Hạ, quân Ngô đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
        "recommendedPower": 114500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 47,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 47,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 47,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 47,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 47,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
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
          "capturableGeneralId": "zhang_jiao",
          "captureChance": 0.25
        }
      }
    ]
  },
  {
    "id": "ch9",
    "name": "Xích Bích",
    "era": "Đại chiến Xích Bích (208) — phía Chu Du hỏa công",
    "description": "Chu Du, Hoàng Cái hỏa thiêu liên hoàn thuyền của Tào Tháo ở Xích Bích, đại phá thủy quân phương bắc.",
    "stages": [
      {
        "id": "ch9_s1",
        "chapterId": "ch9",
        "name": "Xích Bích — Tiền Quân",
        "bossName": "Hứa Chử",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Xích Bích, quân Ngô mở màn giao tranh, đối đầu Hứa Chử.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Xích Bích, quân Ngô mở màn giao tranh, đối đầu Hứa Chử.",
        "recommendedPower": 116900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 48,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.08,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 48,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.09,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 48,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.1,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 48,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 11500,
          "merit": 165,
          "prestige": 42,
          "dropEquipmentIds": [
            "equip_weapon_yellow"
          ],
          "dropChance": 0.18,
          "gold": 0
        }
      },
      {
        "id": "ch9_s2",
        "chapterId": "ch9",
        "name": "Ô Lâm — Tả Quân",
        "bossName": "Tào Nhân",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Ô Lâm, quân Ngô chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Ô Lâm, quân Ngô chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 119300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.12,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.14,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 49,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 49,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 13600,
          "merit": 187,
          "prestige": 48,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.19,
          "gold": 0
        }
      },
      {
        "id": "ch9_s3",
        "chapterId": "ch9",
        "name": "Giang Lăng — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Giang Lăng, quân Ngô phá thế bao vây, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Giang Lăng, quân Ngô phá thế bao vây, đối đầu Tào Tháo.",
        "recommendedPower": 121700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 49,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 49,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 49,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 15600,
          "merit": 209,
          "prestige": 54,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch9_s4",
        "chapterId": "ch9",
        "name": "Nam Quận — Trung Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Nam Quận, quân Ngô giữ vững trận địa, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Nam Quận, quân Ngô giữ vững trận địa, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 124100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 50,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 50,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.23,
            "isBoss": true
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 50,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 50,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 231,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch9_s5",
        "chapterId": "ch9",
        "name": "Hoa Dung Đạo — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Hoa Dung Đạo, quân Ngô phục kích bất ngờ, đối đầu Trương Liêu.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Hoa Dung Đạo, quân Ngô phục kích bất ngờ, đối đầu Trương Liêu.",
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
            "statScale": 1.26,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 51,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 51,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 51,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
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
        "chapterId": "ch9",
        "name": "Xích Bích — Truy Kích",
        "bossName": "Hứa Chử",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Xích Bích, quân Ngô truy kích tàn quân, đối đầu Hứa Chử.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Xích Bích, quân Ngô truy kích tàn quân, đối đầu Hứa Chử.",
        "recommendedPower": 129100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 52,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 51,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 51,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 275,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.31,
          "gold": 0
        }
      },
      {
        "id": "ch9_s7",
        "chapterId": "ch9",
        "name": "Ô Lâm — Phá Trận",
        "bossName": "Tào Nhân",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Ô Lâm, quân Ngô phá trận địch, đối đầu Tào Nhân.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Ô Lâm, quân Ngô phá trận địch, đối đầu Tào Nhân.",
        "recommendedPower": 131600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 53,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 52,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 52,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 52,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 52,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 23900,
          "merit": 297,
          "prestige": 78,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch9_s8",
        "chapterId": "ch9",
        "name": "Giang Lăng — Thủ Doanh",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Giang Lăng, quân Ngô thủ vững doanh trại, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Giang Lăng, quân Ngô thủ vững doanh trại, đối đầu Tào Tháo.",
        "recommendedPower": 134200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 54,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 53,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 53,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 319,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch9_s9",
        "chapterId": "ch9",
        "name": "Nam Quận — Quyết Chiến",
        "bossName": "Hạ Hầu Đôn",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Nam Quận, quân Ngô quyết chiến một trận, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Nam Quận, quân Ngô quyết chiến một trận, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 136800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 54,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 53,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 53,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 28100,
          "merit": 341,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.22,
          "gold": 0
        }
      },
      {
        "id": "ch9_s10",
        "chapterId": "ch9",
        "name": "Boss — Tào Tháo tại Hoa Dung Đạo",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Hoa Dung Đạo, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Đông Ngô hỏa công Xích Bích, đại phá quân Tào. Tại Hoa Dung Đạo, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "recommendedPower": 139400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 54,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 54,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 54,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 54,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 54,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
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
          "capturableGeneralId": "ding_feng",
          "captureChance": 0.27
        }
      }
    ]
  },
  {
    "id": "ch10",
    "name": "Giang Lăng Tranh Đoạt",
    "era": "Tào Nhân giữ thành (208–209)",
    "description": "Chu Du vây Giang Lăng, Tào Nhân tử thủ; quân Ngô nhiều lần công thành, cuối cùng đoạt được Giang Lăng.",
    "stages": [
      {
        "id": "ch10_s1",
        "chapterId": "ch10",
        "name": "Giang Lăng — Tiền Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Giang Lăng, quân Ngô mở màn giao tranh, đối đầu Tào Tháo.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Giang Lăng, quân Ngô mở màn giao tranh, đối đầu Tào Tháo.",
        "recommendedPower": 142000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 55,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 55,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 55,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 55,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 15000,
          "merit": 210,
          "prestige": 54,
          "dropEquipmentIds": [
            "equip_shield_yellow"
          ],
          "dropChance": 0.18,
          "gold": 0
        }
      },
      {
        "id": "ch10_s2",
        "chapterId": "ch10",
        "name": "Di Lăng — Tả Quân",
        "bossName": "Tào Nhân",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Di Lăng, quân Ngô chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Di Lăng, quân Ngô chặn đứng cánh quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 144700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 56,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 56,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.21,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 56,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.23,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 17700,
          "merit": 232,
          "prestige": 60,
          "dropEquipmentIds": [
            "equip_talisman_yellow"
          ],
          "dropChance": 0.19,
          "gold": 0
        }
      },
      {
        "id": "ch10_s3",
        "chapterId": "ch10",
        "name": "Nam Quận — Hữu Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Nam Quận, quân Ngô phá thế bao vây, đối đầu Hứa Chử.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Nam Quận, quân Ngô phá thế bao vây, đối đầu Hứa Chử.",
        "recommendedPower": 147400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 56,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 56,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 20400,
          "merit": 254,
          "prestige": 66,
          "dropEquipmentIds": [
            "equip_cloak_yellow"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch10_s4",
        "chapterId": "ch10",
        "name": "Đương Dương — Trung Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Đương Dương, quân Ngô giữ vững trận địa, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Đương Dương, quân Ngô giữ vững trận địa, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 150100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 57,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 57,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 57,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 57,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 23100,
          "merit": 276,
          "prestige": 72,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.2,
          "gold": 0
        }
      },
      {
        "id": "ch10_s5",
        "chapterId": "ch10",
        "name": "Mạch Thành — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Mạch Thành, quân Ngô phục kích bất ngờ, đối đầu Trương Liêu.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Mạch Thành, quân Ngô phục kích bất ngờ, đối đầu Trương Liêu.",
        "recommendedPower": 152800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 58,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 58,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 58,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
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
        "chapterId": "ch10",
        "name": "Giang Lăng — Truy Kích",
        "bossName": "Tào Tháo",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Giang Lăng, quân Ngô truy kích tàn quân, đối đầu Tào Tháo.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Giang Lăng, quân Ngô truy kích tàn quân, đối đầu Tào Tháo.",
        "recommendedPower": 155600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 59,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 58,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 58,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 58,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 320,
          "prestige": 84,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.31,
          "gold": 0
        }
      },
      {
        "id": "ch10_s7",
        "chapterId": "ch10",
        "name": "Di Lăng — Phá Trận",
        "bossName": "Tào Nhân",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Di Lăng, quân Ngô phá trận địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Di Lăng, quân Ngô phá trận địch, đối đầu Tào Nhân.",
        "recommendedPower": 158500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 60,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 59,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 59,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 59,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 59,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 31200,
          "merit": 342,
          "prestige": 90,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch10_s8",
        "chapterId": "ch10",
        "name": "Nam Quận — Thủ Doanh",
        "bossName": "Hứa Chử",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Nam Quận, quân Ngô thủ vững doanh trại, đối đầu Hứa Chử.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Nam Quận, quân Ngô thủ vững doanh trại, đối đầu Hứa Chử.",
        "recommendedPower": 161300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 61,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.57,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 60,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 60,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 364,
          "prestige": 96,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.32,
          "gold": 0
        }
      },
      {
        "id": "ch10_s9",
        "chapterId": "ch10",
        "name": "Đương Dương — Quyết Chiến",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Đương Dương, quân Ngô quyết chiến một trận, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Đương Dương, quân Ngô quyết chiến một trận, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 164200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 61,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 60,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 60,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 60,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": true
          }
        ],
        "reward": {
          "silver": 36600,
          "merit": 386,
          "prestige": 102,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.22,
          "gold": 0
        }
      },
      {
        "id": "ch10_s10",
        "chapterId": "ch10",
        "name": "Boss — Tào Nhân tại Mạch Thành",
        "bossName": "Tào Nhân",
        "description": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Mạch Thành, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Đông Ngô vây công Giang Lăng do Tào Nhân trấn giữ. Tại Mạch Thành, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tào Nhân.",
        "recommendedPower": 167100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 61,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.74,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 61,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 61,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 61,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 61,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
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
          "capturableGeneralId": "yuan_shao",
          "captureChance": 0.29
        }
      }
    ]
  },
  {
    "id": "ch11",
    "name": "Giang Đông Củng Cố",
    "era": "Quan Độ đại chiến (200) — phía Giang Đông",
    "description": "Tôn Quyền củng cố Giang Đông, ngồi xem Quan Độ, chuẩn bị bình Sơn Việt.",
    "stages": [
      {
        "id": "ch11_s1",
        "chapterId": "ch11",
        "name": "Quan Độ — Tiền Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Quan Độ, quân Ngô mở màn giao tranh, đối đầu Viên Thiệu.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Quan Độ, quân Ngô mở màn giao tranh, đối đầu Viên Thiệu.",
        "recommendedPower": 170100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 62,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 62,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 18500,
          "merit": 255,
          "prestige": 66,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch11_s2",
        "chapterId": "ch11",
        "name": "Ô Sào — Tả Quân",
        "bossName": "Trương Liêu",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Ô Sào, quân Ngô chặn đứng cánh quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Ô Sào, quân Ngô chặn đứng cánh quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.28,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 21800,
          "merit": 277,
          "prestige": 72,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch11_s3",
        "chapterId": "ch11",
        "name": "Bạch Mã — Hữu Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Bạch Mã, quân Ngô đánh tan tiền quân địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Bạch Mã, quân Ngô đánh tan tiền quân địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 63,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 25200,
          "merit": 299,
          "prestige": 78,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s4",
        "chapterId": "ch11",
        "name": "Diên Tân — Trung Quân",
        "bossName": "Quách Gia",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Diên Tân, quân Ngô phá vòng vây địch, đối đầu Quách Gia.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Diên Tân, quân Ngô phá vòng vây địch, đối đầu Quách Gia.",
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
            "statScale": 1.38,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 64,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 64,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 64,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 28500,
          "merit": 321,
          "prestige": 84,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch11_s5",
        "chapterId": "ch11",
        "name": "Lê Dương — Phục Binh",
        "bossName": "Chân Cơ",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Lê Dương, quân Ngô truy kích tàn quân địch, đối đầu Chân Cơ.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Lê Dương, quân Ngô truy kích tàn quân địch, đối đầu Chân Cơ.",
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
            "statScale": 1.42,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 65,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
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
        "chapterId": "ch11",
        "name": "Dương Vũ — Truy Kích",
        "bossName": "Công Tôn Toản",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Dương Vũ, quân Ngô giữ vững trận địa, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Dương Vũ, quân Ngô giữ vững trận địa, đối đầu Công Tôn Toản.",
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
            "statScale": 1.56,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 65,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 65,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 35200,
          "merit": 365,
          "prestige": 96,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch11_s7",
        "chapterId": "ch11",
        "name": "Hoài Huyện — Phá Trận",
        "bossName": "Lư Thực",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Hoài Huyện, quân Ngô phản công cánh quân địch, đối đầu Lư Thực.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Hoài Huyện, quân Ngô phản công cánh quân địch, đối đầu Lư Thực.",
        "recommendedPower": 188600,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 67,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.61,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 66,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 66,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 66,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 66,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 38500,
          "merit": 387,
          "prestige": 102,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s8",
        "chapterId": "ch11",
        "name": "Triều Ca — Thủ Doanh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Triều Ca, quân Ngô vây hãm doanh trại địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Triều Ca, quân Ngô vây hãm doanh trại địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 191800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 68,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.66,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 67,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 67,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 409,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch11_s9",
        "chapterId": "ch11",
        "name": "Cấp Huyện — Quyết Chiến",
        "bossName": "Viên Thiệu",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Cấp Huyện, quân Ngô đánh úp hậu quân địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Cấp Huyện, quân Ngô đánh úp hậu quân địch, đối đầu Viên Thiệu.",
        "recommendedPower": 195100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 67,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.63,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 67,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 45100,
          "merit": 431,
          "prestige": 114,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch11_s10",
        "chapterId": "ch11",
        "name": "Boss — Viên Thiệu tại Tân Hương",
        "bossName": "Viên Thiệu",
        "description": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Tân Hương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Ngô củng cố Giang Đông, theo dõi đại chiến Quan Độ. Tại Tân Hương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "recommendedPower": 198400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 68,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.82,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 68,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 68,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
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
          "capturableGeneralId": "gan_ning",
          "captureChance": 0.31
        }
      }
    ]
  },
  {
    "id": "ch12",
    "name": "Bình Định Giang Đông",
    "era": "Bình Giang Đông (198–199)",
    "description": "Tôn Sách bình định Giang Đông, mở đất Ngô.",
    "stages": [
      {
        "id": "ch12_s1",
        "chapterId": "ch12",
        "name": "Hạ Bì — Tiền Quân",
        "bossName": "Lữ Bố",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Hạ Bì, quân Ngô mở màn giao tranh, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Hạ Bì, quân Ngô mở màn giao tranh, đối đầu Lữ Bố.",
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
            "statScale": 1.32,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 69,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 69,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 69,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 22000,
          "merit": 300,
          "prestige": 78,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch12_s2",
        "chapterId": "ch12",
        "name": "Từ Châu — Tả Quân",
        "bossName": "Điêu Thuyền",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Từ Châu, quân Ngô chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Từ Châu, quân Ngô chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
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
            "statScale": 1.36,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 70,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 26000,
          "merit": 322,
          "prestige": 84,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch12_s3",
        "chapterId": "ch12",
        "name": "Bành Thành — Hữu Quân",
        "bossName": "Trương Liêu",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Bành Thành, quân Ngô đánh tan tiền quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Bành Thành, quân Ngô đánh tan tiền quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.41,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 70,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 70,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 70,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 29900,
          "merit": 344,
          "prestige": 90,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s4",
        "chapterId": "ch12",
        "name": "Tiểu Bái — Trung Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Tiểu Bái, quân Ngô phá vòng vây địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Tiểu Bái, quân Ngô phá vòng vây địch, đối đầu Giả Hủ.",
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
            "statScale": 1.46,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 71,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 71,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 71,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 33900,
          "merit": 366,
          "prestige": 96,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch12_s5",
        "chapterId": "ch12",
        "name": "Quảng Lăng — Phục Binh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Quảng Lăng, quân Ngô truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Quảng Lăng, quân Ngô truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 215700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 72,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 72,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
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
        "chapterId": "ch12",
        "name": "Hạ Thái — Truy Kích",
        "bossName": "Hoa Đà",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Hạ Thái, quân Ngô giữ vững trận địa, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Hạ Thái, quân Ngô giữ vững trận địa, đối đầu Hoa Đà.",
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
            "statScale": 1.65,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 72,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 72,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 41800,
          "merit": 410,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch12_s7",
        "chapterId": "ch12",
        "name": "Tứ Thủy — Phá Trận",
        "bossName": "Công Tôn Toản",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Tứ Thủy, quân Ngô phản công cánh quân địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Tứ Thủy, quân Ngô phản công cánh quân địch, đối đầu Công Tôn Toản.",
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
            "statScale": 1.69,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 73,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 73,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.63,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 45800,
          "merit": 432,
          "prestige": 114,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s8",
        "chapterId": "ch12",
        "name": "Phì Thủy — Thủ Doanh",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Phì Thủy, quân Ngô vây hãm doanh trại địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Phì Thủy, quân Ngô vây hãm doanh trại địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.74,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.65,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 49700,
          "merit": 454,
          "prestige": 120,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch12_s9",
        "chapterId": "ch12",
        "name": "Đang Đồ — Quyết Chiến",
        "bossName": "Lữ Bố",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Đang Đồ, quân Ngô đánh úp hậu quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Đang Đồ, quân Ngô đánh úp hậu quân địch, đối đầu Lữ Bố.",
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
            "statScale": 1.78,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 74,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 74,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.71,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 74,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 53700,
          "merit": 476,
          "prestige": 126,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch12_s10",
        "chapterId": "ch12",
        "name": "Boss — Lữ Bố tại Hoài Âm",
        "bossName": "Lữ Bố",
        "description": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Hoài Âm, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngô bình định Giang Đông, Tôn Sách mở đất Ngô. Tại Hoài Âm, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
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
            "statScale": 1.91,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 75,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 75,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.75,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 75,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 75,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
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
          "capturableGeneralId": "jia_xu",
          "captureChance": 0.33
        }
      }
    ]
  },
  {
    "id": "ch13",
    "name": "Giang Hạ Phá Hoàng Tổ",
    "era": "Giang Hạ (203–208)",
    "description": "Tôn Quyền đánh Hoàng Tổ ở Giang Hạ, Cam Ninh chém Hoàng Tổ.",
    "stages": [
      {
        "id": "ch13_s1",
        "chapterId": "ch13",
        "name": "Tân Dã — Tiền Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Tân Dã, quân Ngô mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Tân Dã, quân Ngô mở màn giao tranh, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.4,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 76,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 76,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 76,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 25500,
          "merit": 345,
          "prestige": 90,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch13_s2",
        "chapterId": "ch13",
        "name": "Bác Vọng — Tả Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Bác Vọng, quân Ngô chặn đứng cánh quân địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Bác Vọng, quân Ngô chặn đứng cánh quân địch, đối đầu Hứa Chử.",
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
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 30100,
          "merit": 367,
          "prestige": 96,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch13_s3",
        "chapterId": "ch13",
        "name": "Phàn Thành — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Phàn Thành, quân Ngô đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Phàn Thành, quân Ngô đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 246100,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 77,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 77,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 77,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 34700,
          "merit": 389,
          "prestige": 102,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s4",
        "chapterId": "ch13",
        "name": "Tương Dương — Trung Quân",
        "bossName": "Quách Gia",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Tương Dương, quân Ngô phá vòng vây địch, đối đầu Quách Gia.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Tương Dương, quân Ngô phá vòng vây địch, đối đầu Quách Gia.",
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
            "statScale": 1.53,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 78,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 78,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 78,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.56,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 39300,
          "merit": 411,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch13_s5",
        "chapterId": "ch13",
        "name": "Nhữ Nam — Phục Binh",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Nhữ Nam, quân Ngô truy kích tàn quân địch, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Nhữ Nam, quân Ngô truy kích tàn quân địch, đối đầu Hạ Hầu Uyên.",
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
            "statScale": 1.58,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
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
        "chapterId": "ch13",
        "name": "Uyển Thành — Truy Kích",
        "bossName": "Trương Liêu",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Uyển Thành, quân Ngô giữ vững trận địa, đối đầu Trương Liêu.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Uyển Thành, quân Ngô giữ vững trận địa, đối đầu Trương Liêu.",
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
            "statScale": 1.73,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.65,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 48400,
          "merit": 455,
          "prestige": 120,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_talisman_purple"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch13_s7",
        "chapterId": "ch13",
        "name": "Diệp Huyện — Phá Trận",
        "bossName": "Điển Vi",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Diệp Huyện, quân Ngô phản công cánh quân địch, đối đầu Điển Vi.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Diệp Huyện, quân Ngô phản công cánh quân địch, đối đầu Điển Vi.",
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
            "statScale": 1.77,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 80,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 80,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 80,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 80,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.71,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 53000,
          "merit": 477,
          "prestige": 126,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s8",
        "chapterId": "ch13",
        "name": "Côn Dương — Thủ Doanh",
        "bossName": "Tư Mã Ý",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Côn Dương, quân Ngô vây hãm doanh trại địch, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Côn Dương, quân Ngô vây hãm doanh trại địch, đối đầu Tư Mã Ý.",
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
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 81,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 81,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.75,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 57600,
          "merit": 499,
          "prestige": 132,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_purple"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch13_s9",
        "chapterId": "ch13",
        "name": "Lỗ Dương — Quyết Chiến",
        "bossName": "Tào Nhân",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Lỗ Dương, quân Ngô đánh úp hậu quân địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Lỗ Dương, quân Ngô đánh úp hậu quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 271500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 82,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.86,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.78,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 81,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.79,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 81,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.8,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 62200,
          "merit": 521,
          "prestige": 138,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch13_s10",
        "chapterId": "ch13",
        "name": "Boss — Hạ Hầu Đôn tại Tương Thành",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Tương Thành, quân Ngô đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Ngô đánh Hoàng Tổ ở Giang Hạ, mở đường vào Kinh Châu. Tại Tương Thành, quân Ngô đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.98,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 82,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 82,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 82,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.83,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 82,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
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
          "awakeningShardGeneralId": "gan_ning",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch14",
    "name": "Hỏa Thiêu Xích Bích",
    "era": "Đại chiến Xích Bích (208) — phía Chu Du",
    "description": "Chu Du, Hoàng Cái hỏa thiêu liên hoàn thuyền, đại phá thủy quân Tào.",
    "stages": [
      {
        "id": "ch14_s1",
        "chapterId": "ch14",
        "name": "Xích Bích — Tiền Quân",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Xích Bích, quân Ngô mở màn giao tranh, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Xích Bích, quân Ngô mở màn giao tranh, đối đầu Tào Tháo.",
        "recommendedPower": 280600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 83,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 83,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 29000,
          "merit": 390,
          "prestige": 102,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_red"
          ],
          "dropChance": 0.18
        }
      },
      {
        "id": "ch14_s2",
        "chapterId": "ch14",
        "name": "Ô Lâm — Tả Quân",
        "bossName": "Điển Vi",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Ô Lâm, quân Ngô chặn đứng cánh quân địch, đối đầu Điển Vi.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Ô Lâm, quân Ngô chặn đứng cánh quân địch, đối đầu Điển Vi.",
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
            "statScale": 1.52,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 84,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 34200,
          "merit": 412,
          "prestige": 108,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_red"
          ],
          "dropChance": 0.19
        }
      },
      {
        "id": "ch14_s3",
        "chapterId": "ch14",
        "name": "Hán Khẩu — Hữu Quân",
        "bossName": "Hứa Chử",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Hán Khẩu, quân Ngô đánh tan tiền quân địch, đối đầu Hứa Chử.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Hán Khẩu, quân Ngô đánh tan tiền quân địch, đối đầu Hứa Chử.",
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
            "statScale": 1.57,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 39400,
          "merit": 434,
          "prestige": 114,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_weapon_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s4",
        "chapterId": "ch14",
        "name": "Hạ Khẩu — Trung Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Hạ Khẩu, quân Ngô phá vòng vây địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Hạ Khẩu, quân Ngô phá vòng vây địch, đối đầu Hạ Hầu Đôn.",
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
            "statScale": 1.61,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.65,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 44700,
          "merit": 456,
          "prestige": 120,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_shield_red"
          ],
          "dropChance": 0.2
        }
      },
      {
        "id": "ch14_s5",
        "chapterId": "ch14",
        "name": "Giang Lăng — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Giang Lăng, quân Ngô truy kích tàn quân địch, đối đầu Trương Liêu.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Giang Lăng, quân Ngô truy kích tàn quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.66,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 86,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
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
        "chapterId": "ch14",
        "name": "Hoa Dung — Truy Kích",
        "bossName": "Quách Gia",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Hoa Dung, quân Ngô giữ vững trận địa, đối đầu Quách Gia.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Hoa Dung, quân Ngô giữ vững trận địa, đối đầu Quách Gia.",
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
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 87,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 87,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 87,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 87,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.75,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 55100,
          "merit": 500,
          "prestige": 132,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_cloak_purple"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch14_s7",
        "chapterId": "ch14",
        "name": "Nam Quận — Phá Trận",
        "bossName": "Tư Mã Ý",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Nam Quận, quân Ngô phản công cánh quân địch, đối đầu Tư Mã Ý.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Nam Quận, quân Ngô phản công cánh quân địch, đối đầu Tư Mã Ý.",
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
            "statScale": 1.85,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 88,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.78,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.79,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 60300,
          "merit": 522,
          "prestige": 138,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_book_red"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s8",
        "chapterId": "ch14",
        "name": "Giang Hạ — Thủ Doanh",
        "bossName": "Chân Cơ",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Giang Hạ, quân Ngô vây hãm doanh trại địch, đối đầu Chân Cơ.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Giang Hạ, quân Ngô vây hãm doanh trại địch, đối đầu Chân Cơ.",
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
            "statScale": 1.9,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 88,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.8,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.81,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 88,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.83,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 65500,
          "merit": 544,
          "prestige": 144,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_armor_purple"
          ],
          "dropChance": 0.32
        }
      },
      {
        "id": "ch14_s9",
        "chapterId": "ch14",
        "name": "Sài Tang — Quyết Chiến",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Sài Tang, quân Ngô đánh úp hậu quân địch, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Sài Tang, quân Ngô đánh úp hậu quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 320400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.85,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.86,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 89,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "cao_zhi",
            "name": "Tào Thực",
            "level": 89,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          }
        ],
        "reward": {
          "silver": 70800,
          "merit": 566,
          "prestige": 150,
          "gold": 0,
          "dropEquipmentIds": [
            "equip_horse_purple"
          ],
          "dropChance": 0.22
        }
      },
      {
        "id": "ch14_s10",
        "chapterId": "ch14",
        "name": "Boss — Tào Tháo tại Trường Giang",
        "bossName": "Tào Tháo",
        "description": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Trường Giang, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "storyLine": "Thủy quân Ngô luyện binh Tam Giang Khẩu, Chu Du hỏa công Xích Bích. Tại Trường Giang, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tào Tháo.",
        "recommendedPower": 325900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 90,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.06,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.9,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 90,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.92,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 90,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.93,
            "isBoss": false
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
          "awakeningShardGeneralId": "lu_meng",
          "captureChance": 0.37
        }
      }
    ]
  },
  {
    "id": "ch15",
    "name": "Công Thành Hợp Phì",
    "era": "Hợp Phì (208–215) — phía Tôn Quyền",
    "description": "Tôn Quyền hai lần công Hợp Phì, gặp Trương Liêu tử thủ.",
    "stages": [
      {
        "id": "ch15_s1",
        "chapterId": "ch15",
        "name": "Hợp Phì — Tiền Quân",
        "bossName": "Trương Liêu",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Hợp Phì, quân Ngô mở màn giao tranh, đối đầu Trương Liêu.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Hợp Phì, quân Ngô mở màn giao tranh, đối đầu Trương Liêu.",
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
            "statScale": 1.0,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 91,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 91,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 91,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 91,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Tiêu Dao Tân — Tả Quân",
        "bossName": "Hứa Chử",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Tiêu Dao Tân, quân Ngô chặn đứng cánh quân địch, đối đầu Hứa Chử.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Tiêu Dao Tân, quân Ngô chặn đứng cánh quân địch, đối đầu Hứa Chử.",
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
            "statScale": 1.022,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 92,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 92,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 92,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 92,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Nhu Tu — Hữu Quân",
        "bossName": "Chân Cơ",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Nhu Tu, quân Ngô đánh tan tiền quân địch, đối đầu Chân Cơ.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Nhu Tu, quân Ngô đánh tan tiền quân địch, đối đầu Chân Cơ.",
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
            "statScale": 1.044,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 93,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 93,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 93,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 93,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Hoán Thủy — Trung Quân",
        "bossName": "Hoa Đà",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Hoán Thủy, quân Ngô phá vòng vây địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Hoán Thủy, quân Ngô phá vòng vây địch, đối đầu Hoa Đà.",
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
            "statScale": 1.066,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 94,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 94,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 94,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 94,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.066,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Lư Giang — Phục Binh",
        "bossName": "Trương Liêu",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Lư Giang, quân Ngô truy kích tàn quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Lư Giang, quân Ngô truy kích tàn quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.088,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 95,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 95,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 95,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 95,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Thọ Xuân — Truy Kích",
        "bossName": "Hứa Chử",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Thọ Xuân, quân Ngô giữ vững trận địa, đối đầu Hứa Chử.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Thọ Xuân, quân Ngô giữ vững trận địa, đối đầu Hứa Chử.",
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
            "statScale": 1.11,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 96,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 96,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 96,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 96,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Sào Hồ — Phá Trận",
        "bossName": "Chân Cơ",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Sào Hồ, quân Ngô phản công cánh quân địch, đối đầu Chân Cơ.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Sào Hồ, quân Ngô phản công cánh quân địch, đối đầu Chân Cơ.",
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
            "statScale": 1.132,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 97,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 97,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 97,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 97,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Thạch Đình — Thủ Doanh",
        "bossName": "Hoa Đà",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Thạch Đình, quân Ngô vây hãm doanh trại địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Thạch Đình, quân Ngô vây hãm doanh trại địch, đối đầu Hoa Đà.",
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
            "statScale": 1.154,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 98,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 98,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 98,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 98,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.154,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Giang Đô — Quyết Chiến",
        "bossName": "Trương Liêu",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Giang Đô, quân Ngô đánh úp hậu quân địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Giang Đô, quân Ngô đánh úp hậu quân địch, đối đầu Trương Liêu.",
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
            "statScale": 1.176,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 99,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 99,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xu_chu",
            "name": "Hứa Chử",
            "level": 99,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 99,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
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
        "chapterId": "ch15",
        "name": "Boss — Trương Liêu tại Quảng Lăng",
        "bossName": "Trương Liêu",
        "description": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Quảng Lăng, quân Ngô đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
        "storyLine": "Quân Ngô hai lần công Hợp Phì, chạm trán Trương Liêu. Tại Quảng Lăng, quân Ngô đối đầu thủ lĩnh địch, đối đầu Trương Liêu.",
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
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 100,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 100,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 100,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 100,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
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
          "capturableGeneralId": "sun_ce",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch16",
    "name": "Tập Kích Kinh Châu",
    "era": "Kinh Châu (219) — phía Đông Ngô",
    "description": "Lữ Mông áo trắng qua sông, tập kích Kinh Châu, bắt Quan Vũ.",
    "stages": [
      {
        "id": "ch16_s1",
        "chapterId": "ch16",
        "name": "Hán Trung — Tiền Quân",
        "bossName": "Hoàng Trung",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Hán Trung, quân Ngô mở màn giao tranh, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Hán Trung, quân Ngô mở màn giao tranh, đối đầu Hoàng Trung.",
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
            "statScale": 1.22,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 101,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 101,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 101,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 101,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Định Quân Sơn — Tả Quân",
        "bossName": "Mã Siêu",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Định Quân Sơn, quân Ngô chặn đứng cánh quân địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Định Quân Sơn, quân Ngô chặn đứng cánh quân địch, đối đầu Mã Siêu.",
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
            "statScale": 1.242,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 102,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 102,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 102,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 102,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Dương Bình Quan — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Dương Bình Quan, quân Ngô đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Dương Bình Quan, quân Ngô đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 407900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 103,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 103,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 103,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 103,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 103,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Miện Dương — Trung Quân",
        "bossName": "Hoa Đà",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Miện Dương, quân Ngô phá vòng vây địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Miện Dương, quân Ngô phá vòng vây địch, đối đầu Hoa Đà.",
        "recommendedPower": 415300,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 105,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 105,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 105,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 105,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 105,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Thành Cố — Phục Binh",
        "bossName": "Hoàng Trung",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Thành Cố, quân Ngô truy kích tàn quân địch, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Thành Cố, quân Ngô truy kích tàn quân địch, đối đầu Hoàng Trung.",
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
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 106,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 106,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 106,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 106,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Tây Thành — Truy Kích",
        "bossName": "Mã Siêu",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Tây Thành, quân Ngô giữ vững trận địa, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Tây Thành, quân Ngô giữ vững trận địa, đối đầu Mã Siêu.",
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
            "statScale": 1.352,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 107,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 107,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 107,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 107,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Thượng Dung — Phá Trận",
        "bossName": "Tào Tháo",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Thượng Dung, quân Ngô phản công cánh quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Thượng Dung, quân Ngô phản công cánh quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 438500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 108,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 108,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 108,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 108,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 108,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Phòng Lăng — Thủ Doanh",
        "bossName": "Giản Ung",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Phòng Lăng, quân Ngô vây hãm doanh trại địch, đối đầu Giản Ung.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Phòng Lăng, quân Ngô vây hãm doanh trại địch, đối đầu Giản Ung.",
        "recommendedPower": 446600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 110,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 110,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 110,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 110,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 110,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Mễ Thương — Quyết Chiến",
        "bossName": "Hoàng Trung",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Mễ Thương, quân Ngô đánh úp hậu quân địch, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Mễ Thương, quân Ngô đánh úp hậu quân địch, đối đầu Hoàng Trung.",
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
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 111,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 111,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 111,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 111,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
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
        "chapterId": "ch16",
        "name": "Boss — Hạ Hầu Uyên tại Kim Ngưu Đạo",
        "bossName": "Hạ Hầu Uyên",
        "description": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Kim Ngưu Đạo, quân Ngô đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Uyên.",
        "storyLine": "Quân Ngô tập kích Kinh Châu, Lữ Mông áo trắng qua sông. Tại Kim Ngưu Đạo, quân Ngô đối đầu thủ lĩnh địch, đối đầu Hạ Hầu Uyên.",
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
            "statScale": 1.612,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 112,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "xiahou_yuan",
            "name": "Hạ Hầu Uyên",
            "level": 112,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 112,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 112,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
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
          "capturableGeneralId": "zhou_yu",
          "captureChance": 0.33
        }
      }
    ]
  },
  {
    "id": "ch17",
    "name": "Ngô Đế Lên Ngôi",
    "era": "Giang Đông ổn định (225–229)",
    "description": "Tôn Quyền ổn định Giang Đông, xưng đế giữ cơ nghiệp Đông Ngô.",
    "stages": [
      {
        "id": "ch17_s1",
        "chapterId": "ch17",
        "name": "Lô Thủy — Tiền Quân",
        "bossName": "Trương Phi",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Lô Thủy, quân Ngô mở màn giao tranh, đối đầu Trương Phi.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Lô Thủy, quân Ngô mở màn giao tranh, đối đầu Trương Phi.",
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
            "statScale": 1.484,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 113,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 113,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 113,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 113,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.484,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Ngân Khanh Sơn — Tả Quân",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Ngân Khanh Sơn, quân Ngô chặn đứng cánh quân địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Ngân Khanh Sơn, quân Ngô chặn đứng cánh quân địch, đối đầu Gia Cát Lượng.",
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
            "statScale": 1.506,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 114,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 114,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 114,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 114,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.506,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Tam Giang — Hữu Quân",
        "bossName": "Lữ Bố",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Tam Giang, quân Ngô đánh tan tiền quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Tam Giang, quân Ngô đánh tan tiền quân địch, đối đầu Lữ Bố.",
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
            "statScale": 1.528,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 115,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 115,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 115,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 115,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.528,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Nam Trung — Trung Quân",
        "bossName": "Nguyệt Anh",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Nam Trung, quân Ngô phá vòng vây địch, đối đầu Nguyệt Anh.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Nam Trung, quân Ngô phá vòng vây địch, đối đầu Nguyệt Anh.",
        "recommendedPower": 499900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 117,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 117,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 117,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 117,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 117,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.572,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Kiến Ninh — Phục Binh",
        "bossName": "Trương Phi",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Kiến Ninh, quân Ngô truy kích tàn quân địch, đối đầu Trương Phi.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Kiến Ninh, quân Ngô truy kích tàn quân địch, đối đầu Trương Phi.",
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
            "statScale": 1.594,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 118,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 118,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 118,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 118,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.594,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Việt Tây — Truy Kích",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Việt Tây, quân Ngô giữ vững trận địa, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Việt Tây, quân Ngô giữ vững trận địa, đối đầu Gia Cát Lượng.",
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
            "statScale": 1.616,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 119,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 119,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 119,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 119,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.616,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Vĩnh Xương — Phá Trận",
        "bossName": "Lữ Bố",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Vĩnh Xương, quân Ngô phản công cánh quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Vĩnh Xương, quân Ngô phản công cánh quân địch, đối đầu Lữ Bố.",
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
            "statScale": 1.638,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 120,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 120,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 120,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 120,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.638,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Chu Đề — Thủ Doanh",
        "bossName": "Nguyệt Anh",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Chu Đề, quân Ngô vây hãm doanh trại địch, đối đầu Nguyệt Anh.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Chu Đề, quân Ngô vây hãm doanh trại địch, đối đầu Nguyệt Anh.",
        "recommendedPower": 540400,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 122,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 122,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 122,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 122,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 122,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.682,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Điền Trì — Quyết Chiến",
        "bossName": "Trương Phi",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Điền Trì, quân Ngô đánh úp hậu quân địch, đối đầu Trương Phi.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Điền Trì, quân Ngô đánh úp hậu quân địch, đối đầu Trương Phi.",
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
            "statScale": 1.704,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 123,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 123,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 123,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 123,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.704,
            "isBoss": false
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
        "chapterId": "ch17",
        "name": "Boss — Lữ Bố tại Dạ Lang",
        "bossName": "Lữ Bố",
        "description": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Dạ Lang, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngô ổn định Giang Đông, Tôn Quyền xưng đế giữ cơ nghiệp. Tại Dạ Lang, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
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
            "statScale": 1.876,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 124,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 124,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 124,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 124,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.876,
            "isBoss": false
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
          "capturableGeneralId": "diao_chan",
          "captureChance": 0.31
        }
      }
    ]
  },
  {
    "id": "ch18",
    "name": "Hỏa Thiêu Di Lăng",
    "era": "Di Lăng hỏa công (221–222)",
    "description": "Lục Tốn hỏa thiêu liên doanh, đại phá Lưu Bị, giữ Giang Đông.",
    "stages": [
      {
        "id": "ch18_s1",
        "chapterId": "ch18",
        "name": "Di Lăng — Tiền Quân",
        "bossName": "Tư Mã Ý",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Di Lăng, quân Ngô mở màn giao tranh, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Di Lăng, quân Ngô mở màn giao tranh, đối đầu Tư Mã Ý.",
        "recommendedPower": 573800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 125,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 125,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 125,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 125,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 125,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.748,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Tỷ Quy — Tả Quân",
        "bossName": "Quan Vũ",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Tỷ Quy, quân Ngô chặn đứng cánh quân địch, đối đầu Quan Vũ.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Tỷ Quy, quân Ngô chặn đứng cánh quân địch, đối đầu Quan Vũ.",
        "recommendedPower": 585500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 126,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 126,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 126,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 126,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 126,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Vu Huyện — Hữu Quân",
        "bossName": "Lưu Bị",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Vu Huyện, quân Ngô đánh tan tiền quân địch, đối đầu Lưu Bị.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Vu Huyện, quân Ngô đánh tan tiền quân địch, đối đầu Lưu Bị.",
        "recommendedPower": 597700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 127,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 127,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 127,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
            "level": 127,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 127,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.792,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Di Đạo — Trung Quân",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Di Đạo, quân Ngô phá vòng vây địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Di Đạo, quân Ngô phá vòng vây địch, đối đầu Gia Cát Lượng.",
        "recommendedPower": 610100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 129,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 129,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_liao",
            "name": "Trương Liêu",
            "level": 129,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 129,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 129,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.836,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Mã An Sơn — Phục Binh",
        "bossName": "Lữ Bố",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Mã An Sơn, quân Ngô truy kích tàn quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Mã An Sơn, quân Ngô truy kích tàn quân địch, đối đầu Lữ Bố.",
        "recommendedPower": 622900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 130,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 130,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 130,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 130,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 130,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.858,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Bạch Đế — Truy Kích",
        "bossName": "Tào Tháo",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Bạch Đế, quân Ngô giữ vững trận địa, đối đầu Tào Tháo.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Bạch Đế, quân Ngô giữ vững trận địa, đối đầu Tào Tháo.",
        "recommendedPower": 636100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 131,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 131,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 131,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 131,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 131,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.88,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Ngư Phúc — Phá Trận",
        "bossName": "Lưu Bị",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Ngư Phúc, quân Ngô phản công cánh quân địch, đối đầu Lưu Bị.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Ngư Phúc, quân Ngô phản công cánh quân địch, đối đầu Lưu Bị.",
        "recommendedPower": 649700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 132,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 132,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 132,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 132,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 132,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.902,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Giang Lăng — Thủ Doanh",
        "bossName": "Điển Vi",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Giang Lăng, quân Ngô vây hãm doanh trại địch, đối đầu Điển Vi.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Giang Lăng, quân Ngô vây hãm doanh trại địch, đối đầu Điển Vi.",
        "recommendedPower": 663700,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "dian_wei",
            "name": "Điển Vi",
            "level": 134,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 134,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 134,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 134,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 134,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.946,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Kinh Môn — Quyết Chiến",
        "bossName": "Tào Nhân",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Kinh Môn, quân Ngô đánh úp hậu quân địch, đối đầu Tào Nhân.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Kinh Môn, quân Ngô đánh úp hậu quân địch, đối đầu Tào Nhân.",
        "recommendedPower": 678100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_ren",
            "name": "Tào Nhân",
            "level": 135,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 135,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 135,
            "troopType": "spear",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 135,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 135,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.968,
            "isBoss": false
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
        "chapterId": "ch18",
        "name": "Boss — Lưu Bị tại Tương Dương",
        "bossName": "Lưu Bị",
        "description": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Tương Dương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lưu Bị.",
        "storyLine": "Quân Ngô giữ Giang Đông, Lục Tốn hỏa thiêu liên doanh Di Lăng. Tại Tương Dương, quân Ngô đối đầu thủ lĩnh địch, đối đầu Lưu Bị.",
        "recommendedPower": 692900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 136,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 136,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 136,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 136,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 136,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.14,
            "isBoss": false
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
          "captureChance": 0.29
        }
      }
    ]
  },
  {
    "id": "ch19",
    "name": "Thạch Đình Đại Thắng",
    "era": "Thạch Đình (228)",
    "description": "Tôn Quyền đánh Thạch Đình, Lục Tốn đại phá Tào Hưu.",
    "stages": [
      {
        "id": "ch19_s1",
        "chapterId": "ch19",
        "name": "Kỳ Sơn — Tiền Quân",
        "bossName": "Mã Siêu",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Kỳ Sơn, quân Ngô mở màn giao tranh, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Kỳ Sơn, quân Ngô mở màn giao tranh, đối đầu Mã Siêu.",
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
            "statScale": 2.012,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 137,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 137,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 137,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 137,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Nhai Đình — Tả Quân",
        "bossName": "Quách Gia",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Nhai Đình, quân Ngô chặn đứng cánh quân địch, đối đầu Quách Gia.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Nhai Đình, quân Ngô chặn đứng cánh quân địch, đối đầu Quách Gia.",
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
            "statScale": 2.034,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 138,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 138,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 138,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 138,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Lũng Tây — Hữu Quân",
        "bossName": "Tào Tháo",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Lũng Tây, quân Ngô đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Lũng Tây, quân Ngô đánh tan tiền quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 740300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 139,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 139,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 139,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 139,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 139,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.056,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Thiên Thủy — Trung Quân",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Thiên Thủy, quân Ngô phá vòng vây địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Thiên Thủy, quân Ngô phá vòng vây địch, đối đầu Gia Cát Lượng.",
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
            "statScale": 2.1,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 141,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 141,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 141,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 141,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.1,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Trần Thương — Phục Binh",
        "bossName": "Mã Siêu",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Trần Thương, quân Ngô truy kích tàn quân địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Trần Thương, quân Ngô truy kích tàn quân địch, đối đầu Mã Siêu.",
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
            "statScale": 2.122,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 142,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 142,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 142,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 142,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.122,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Ngũ Trượng Nguyên — Truy Kích",
        "bossName": "Quách Gia",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Ngũ Trượng Nguyên, quân Ngô giữ vững trận địa, đối đầu Quách Gia.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Ngũ Trượng Nguyên, quân Ngô giữ vững trận địa, đối đầu Quách Gia.",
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
            "statScale": 2.144,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 143,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhen_ji",
            "name": "Chân Cơ",
            "level": 143,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 143,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 143,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Tà Cốc — Phá Trận",
        "bossName": "Tào Tháo",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Tà Cốc, quân Ngô phản công cánh quân địch, đối đầu Tào Tháo.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Tà Cốc, quân Ngô phản công cánh quân địch, đối đầu Tào Tháo.",
        "recommendedPower": 810500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 144,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 144,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 144,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 144,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 144,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Vũ Đô — Thủ Doanh",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Vũ Đô, quân Ngô vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Vũ Đô, quân Ngô vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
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
            "statScale": 2.21,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 146,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 146,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 146,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 146,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.21,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Hán Dương — Quyết Chiến",
        "bossName": "Mã Siêu",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Hán Dương, quân Ngô đánh úp hậu quân địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Hán Dương, quân Ngô đánh úp hậu quân địch, đối đầu Mã Siêu.",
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
            "statScale": 2.232,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 147,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 147,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "guo_jia",
            "name": "Quách Gia",
            "level": 147,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 147,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.232,
            "isBoss": false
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
        "chapterId": "ch19",
        "name": "Boss — Tư Mã Ý tại Lũng Hữu",
        "bossName": "Tư Mã Ý",
        "description": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Lũng Hữu, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tư Mã Ý.",
        "storyLine": "Quân Ngô đánh Thạch Đình, Lục Tốn đại phá Tào Hưu. Tại Lũng Hữu, quân Ngô đối đầu thủ lĩnh địch, đối đầu Tư Mã Ý.",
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
            "statScale": 2.404,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 148,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 148,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": false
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
          "capturableGeneralId": "lu_bu",
          "captureChance": 0.27
        }
      }
    ]
  },
  {
    "id": "ch20",
    "name": "Giang Đông Cuối Cùng",
    "era": "Chung cục thống nhất (234–280) — phía Đông Ngô",
    "description": "Đông Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất (280).",
    "stages": [
      {
        "id": "ch20_s1",
        "chapterId": "ch20",
        "name": "Thành Đô — Tiền Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Thành Đô, quân Ngô mở màn giao tranh, đối đầu Giả Hủ.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Thành Đô, quân Ngô mở màn giao tranh, đối đầu Giả Hủ.",
        "recommendedPower": 890000,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 149,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 149,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 149,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 149,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 149,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.276,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Miên Trúc — Tả Quân",
        "bossName": "Trương Phi",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Miên Trúc, quân Ngô chặn đứng cánh quân địch, đối đầu Trương Phi.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Miên Trúc, quân Ngô chặn đứng cánh quân địch, đối đầu Trương Phi.",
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
            "statScale": 2.298,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 150,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 150,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 150,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 150,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.298,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Giang Du — Hữu Quân",
        "bossName": "Hạ Hầu Đôn",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Giang Du, quân Ngô đánh tan tiền quân địch, đối đầu Hạ Hầu Đôn.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Giang Du, quân Ngô đánh tan tiền quân địch, đối đầu Hạ Hầu Đôn.",
        "recommendedPower": 933800,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "xiahou_dun",
            "name": "Hạ Hầu Đôn",
            "level": 151,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 151,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 151,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 151,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 151,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.32,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Hán Trung — Trung Quân",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Hán Trung, quân Ngô phá vòng vây địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Hán Trung, quân Ngô phá vòng vây địch, đối đầu Gia Cát Lượng.",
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
            "statScale": 2.364,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 153,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 153,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 153,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 153,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.364,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Lạc Dương — Phục Binh",
        "bossName": "Hoàng Trung",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Lạc Dương, quân Ngô truy kích tàn quân địch, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Lạc Dương, quân Ngô truy kích tàn quân địch, đối đầu Hoàng Trung.",
        "recommendedPower": 980400,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 154,
            "troopType": "archer",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 154,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 154,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 154,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 154,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.386,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Trường An — Truy Kích",
        "bossName": "Trương Phi",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Trường An, quân Ngô giữ vững trận địa, đối đầu Trương Phi.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Trường An, quân Ngô giữ vững trận địa, đối đầu Trương Phi.",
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
            "statScale": 2.408,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 155,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 155,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
            "level": 155,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 155,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.408,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Kiến Nghiệp — Phá Trận",
        "bossName": "Hoa Đà",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Kiến Nghiệp, quân Ngô phản công cánh quân địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Kiến Nghiệp, quân Ngô phản công cánh quân địch, đối đầu Hoa Đà.",
        "recommendedPower": 1030200,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 156,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 156,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 156,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 156,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 156,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.43,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Kinh Châu — Thủ Doanh",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Kinh Châu, quân Ngô vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Kinh Châu, quân Ngô vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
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
            "statScale": 2.474,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 158,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "cao_cao",
            "name": "Tào Tháo",
            "level": 158,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 158,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 158,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.474,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Giao Châu — Quyết Chiến",
        "bossName": "Tào Thực",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Giao Châu, quân Ngô đánh úp hậu quân địch, đối đầu Tào Thực.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Giao Châu, quân Ngô đánh úp hậu quân địch, đối đầu Tào Thực.",
        "recommendedPower": 1083300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "cao_zhi",
            "name": "Tào Thực",
            "level": 159,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 159,
            "troopType": "healer",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 159,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 159,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 159,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.496,
            "isBoss": false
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
        "chapterId": "ch20",
        "name": "Boss — Khương Duy tại Thiên Hạ",
        "bossName": "Khương Duy",
        "description": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Thiên Hạ, quân Ngô đối đầu thủ lĩnh địch, đối đầu Khương Duy.",
        "storyLine": "Quân Ngô giữ Giang Đông tới cùng, Thiên Hạ Quy Nhất. Tại Thiên Hạ, quân Ngô đối đầu thủ lĩnh địch, đối đầu Khương Duy.",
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
            "statScale": 2.668,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 160,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 160,
            "troopType": "spear",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
            "level": 160,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "sima_yi",
            "name": "Tư Mã Ý",
            "level": 160,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.668,
            "isBoss": false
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
          "awakeningShardGeneralId": "zhou_yu",
          "captureChance": 0.25
        }
      }
    ]
  }
];

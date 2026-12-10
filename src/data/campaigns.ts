import { CampaignDef, EnemySlotDef, FormationId, PlayerFaction, StageDef } from '../types/game';
import { FORMATIONS } from './formations';
import { GENERAL_LIST } from './generals';
import { SHU_CAMPAIGNS, WU_CAMPAIGNS } from './campaignsExtra';

const WEI_CAMPAIGNS: CampaignDef[] = [
  {
    "id": "ch1",
    "name": "Hoàng Cân Khởi Nghĩa",
    "era": "Khởi nghĩa Hoàng Cân (184)",
    "description": "Tào Tháo theo Hoàng Phủ Tung dẹp loạn Hoàng Cân ở Dĩnh Xuyên, bước đầu gây dựng danh tiếng và binh mã riêng.",
    "stages": [
      {
        "id": "ch1_s1",
        "chapterId": "ch1",
        "name": "Dĩnh Xuyên — Tiền Quân",
        "bossName": "Trương Giác",
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Dĩnh Xuyên, quân Ngụy mở màn giao tranh, đối đầu Trương Giác.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Dĩnh Xuyên, quân Ngụy mở màn giao tranh, đối đầu Trương Giác.",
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
        "name": "Trường Xã — Tả Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Trường Xã, quân Ngụy chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Trường Xã, quân Ngụy chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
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
        "name": "Uyển Thành — Hữu Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Uyển Thành, quân Ngụy phá thế bao vây, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Uyển Thành, quân Ngụy phá thế bao vây, đối đầu Công Tôn Toản.",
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
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Quảng Tông, quân Ngụy giữ vững trận địa, đối đầu Lư Thực.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Quảng Tông, quân Ngụy giữ vững trận địa, đối đầu Lư Thực.",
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
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Hạ Khúc Dương, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Hạ Khúc Dương, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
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
        "name": "Dĩnh Xuyên — Truy Kích",
        "bossName": "Trương Giác",
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Dĩnh Xuyên, quân Ngụy truy kích tàn quân, đối đầu Trương Giác.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Dĩnh Xuyên, quân Ngụy truy kích tàn quân, đối đầu Trương Giác.",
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
        "name": "Trường Xã — Phá Trận",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Trường Xã, quân Ngụy phá trận địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Trường Xã, quân Ngụy phá trận địch, đối đầu Bùi Nguyên Thiệu.",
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
        "name": "Uyển Thành — Thủ Doanh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Uyển Thành, quân Ngụy thủ vững doanh trại, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Uyển Thành, quân Ngụy thủ vững doanh trại, đối đầu Công Tôn Toản.",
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
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Quảng Tông, quân Ngụy quyết chiến một trận, đối đầu Lư Thực.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Quảng Tông, quân Ngụy quyết chiến một trận, đối đầu Lư Thực.",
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
        "description": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Hạ Khúc Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Trương Giác.",
        "storyLine": "Quân Tào theo lệnh triều đình dẹp giặc Hoàng Cân. Tại Hạ Khúc Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Trương Giác.",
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
    "description": "Chư hầu hội minh phạt Đổng Trác; Tào Tháo truy kích quân Tây Lương, đối đầu Lữ Bố trấn giữ Hổ Lao Quan.",
    "stages": [
      {
        "id": "ch2_s1",
        "chapterId": "ch2",
        "name": "Toan Tảo — Tiền Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Toan Tảo, quân Ngụy mở màn giao tranh, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Toan Tảo, quân Ngụy mở màn giao tranh, đối đầu Giả Hủ.",
        "recommendedPower": 5500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 7,
            "troopType": "dancer",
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
        "name": "Hổ Lao Quan — Tả Quân",
        "bossName": "Hoa Đà",
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Hổ Lao Quan, quân Ngụy chặn đứng cánh quân địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Hổ Lao Quan, quân Ngụy chặn đứng cánh quân địch, đối đầu Hoa Đà.",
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
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 8,
            "troopType": "healer",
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
        "name": "Lạc Dương — Hữu Quân",
        "bossName": "Điêu Thuyền",
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Lạc Dương, quân Ngụy phá thế bao vây, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Lạc Dương, quân Ngụy phá thế bao vây, đối đầu Điêu Thuyền.",
        "recommendedPower": 7000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 8,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 8,
            "troopType": "dancer",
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
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Huỳnh Dương, quân Ngụy giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Huỳnh Dương, quân Ngụy giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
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
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Thành Cao, quân Ngụy phục kích bất ngờ, đối đầu Lữ Bố.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Thành Cao, quân Ngụy phục kích bất ngờ, đối đầu Lữ Bố.",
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
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 9,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.07,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 9,
            "troopType": "dancer",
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
        "name": "Toan Tảo — Truy Kích",
        "bossName": "Giả Hủ",
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Toan Tảo, quân Ngụy truy kích tàn quân, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Toan Tảo, quân Ngụy truy kích tàn quân, đối đầu Giả Hủ.",
        "recommendedPower": 9500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 10,
            "troopType": "dancer",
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
        "name": "Hổ Lao Quan — Phá Trận",
        "bossName": "Hoa Đà",
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Hổ Lao Quan, quân Ngụy phá trận địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Hổ Lao Quan, quân Ngụy phá trận địch, đối đầu Hoa Đà.",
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
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 10,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 10,
            "troopType": "dancer",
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
        "name": "Lạc Dương — Thủ Doanh",
        "bossName": "Điêu Thuyền",
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Lạc Dương, quân Ngụy thủ vững doanh trại, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Lạc Dương, quân Ngụy thủ vững doanh trại, đối đầu Điêu Thuyền.",
        "recommendedPower": 11300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 11,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 11,
            "troopType": "dancer",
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
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Huỳnh Dương, quân Ngụy quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Huỳnh Dương, quân Ngụy quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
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
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 11,
            "troopType": "healer",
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
        "description": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Thành Cao, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Tào trong liên minh chư hầu tiến đánh Đổng Trác. Tại Thành Cao, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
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
            "generalId": "hua_tuo",
            "name": "Hoa Đà",
            "level": 12,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 12,
            "troopType": "dancer",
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
          "capturableGeneralId": "cao_zhi",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch3",
    "name": "Duyện Châu Lập Nghiệp",
    "era": "Thu Thanh Châu binh",
    "description": "Tào Tháo thu nạp Thanh Châu binh, lập căn cứ Duyện Châu giữa tàn quân Hoàng Cân và các thế lực địa phương.",
    "stages": [
      {
        "id": "ch3_s1",
        "chapterId": "ch3",
        "name": "Đông Quận — Tiền Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Đông Quận, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Đông Quận, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "recommendedPower": 14300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 13,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 13,
            "troopType": "cavalry",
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
        "name": "Bộc Dương — Tả Quân",
        "bossName": "Lư Thực",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Bộc Dương, quân Ngụy chặn đứng cánh quân địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Bộc Dương, quân Ngụy chặn đứng cánh quân địch, đối đầu Lư Thực.",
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
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 14,
            "troopType": "drummer",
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
        "name": "Duyện Châu — Hữu Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Duyện Châu, quân Ngụy phá thế bao vây, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Duyện Châu, quân Ngụy phá thế bao vây, đối đầu Viên Thiệu.",
        "recommendedPower": 16400,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 14,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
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
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
        "name": "Thanh Châu — Trung Quân",
        "bossName": "Trương Giác",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Thanh Châu, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Thanh Châu, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "recommendedPower": 17500,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 15,
            "troopType": "cavalry",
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
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 15,
            "troopType": "strategist",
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
        "name": "Định Đào — Phục Binh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Định Đào, quân Ngụy phục kích bất ngờ, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Định Đào, quân Ngụy phục kích bất ngờ, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 18600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 15,
            "troopType": "drummer",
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
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 15,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 15,
            "troopType": "cavalry",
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
        "name": "Đông Quận — Truy Kích",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Đông Quận, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Đông Quận, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "recommendedPower": 19700,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 16,
            "troopType": "cavalry",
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
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
        "name": "Bộc Dương — Phá Trận",
        "bossName": "Lư Thực",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Bộc Dương, quân Ngụy phá trận địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Bộc Dương, quân Ngụy phá trận địch, đối đầu Lư Thực.",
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
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 16,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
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
            "equip_weapon_green"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch3_s8",
        "chapterId": "ch3",
        "name": "Duyện Châu — Thủ Doanh",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Duyện Châu, quân Ngụy thủ vững doanh trại, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Duyện Châu, quân Ngụy thủ vững doanh trại, đối đầu Viên Thiệu.",
        "recommendedPower": 22100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 17,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 17,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 17,
            "troopType": "cavalry",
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
            "equip_shield_green"
          ],
          "dropChance": 0.41
        }
      },
      {
        "id": "ch3_s9",
        "chapterId": "ch3",
        "name": "Thanh Châu — Quyết Chiến",
        "bossName": "Trương Giác",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Thanh Châu, quân Ngụy quyết chiến một trận, đối đầu Trương Giác.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Thanh Châu, quân Ngụy quyết chiến một trận, đối đầu Trương Giác.",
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
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
            "equip_talisman_green"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch3_s10",
        "chapterId": "ch3",
        "name": "Boss — Bùi Nguyên Thiệu tại Định Đào",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Định Đào, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào thu phục tàn quân Hoàng Cân để lập nghiệp Duyện Châu. Tại Định Đào, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 24600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 18,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 18,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 18,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 18,
            "troopType": "cavalry",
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
          "capturableGeneralId": "xiahou_dun",
          "captureChance": 0.16
        }
      }
    ]
  },
  {
    "id": "ch4",
    "name": "Nghênh Giá Hứa Đô",
    "era": "Đón Hán Hiến Đế (196)",
    "description": "Tào Tháo nghênh đón Hán Hiến Đế về Hứa Đô, phá quân Dương Phụng, Hàn Xiêm chặn đường.",
    "stages": [
      {
        "id": "ch4_s1",
        "chapterId": "ch4",
        "name": "Lạc Dương — Tiền Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Lạc Dương, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Lạc Dương, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "recommendedPower": 25800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 19,
            "troopType": "dancer",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 19,
            "troopType": "cavalry",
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
        "name": "Hứa Đô — Tả Quân",
        "bossName": "Điêu Thuyền",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hứa Đô, quân Ngụy chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hứa Đô, quân Ngụy chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "recommendedPower": 27100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 20,
            "troopType": "strategist",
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
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 20,
            "troopType": "dancer",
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
        "name": "Dĩnh Xuyên — Hữu Quân",
        "bossName": "Lữ Bố",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Dĩnh Xuyên, quân Ngụy phá thế bao vây, đối đầu Lữ Bố.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Dĩnh Xuyên, quân Ngụy phá thế bao vây, đối đầu Lữ Bố.",
        "recommendedPower": 28400,
        "formationId": "fish_scale",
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
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 20,
            "troopType": "dancer",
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
        "name": "Hổ Lao Quan — Trung Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hổ Lao Quan, quân Ngụy giữ vững trận địa, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hổ Lao Quan, quân Ngụy giữ vững trận địa, đối đầu Giả Hủ.",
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
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 21,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": true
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
        "name": "Huỳnh Dương — Phục Binh",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Huỳnh Dương, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Huỳnh Dương, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
        "recommendedPower": 31100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 21,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 21,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 21,
            "troopType": "dancer",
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
        "name": "Lạc Dương — Truy Kích",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Lạc Dương, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Lạc Dương, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "recommendedPower": 32500,
        "formationId": "square_circle",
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
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 22,
            "troopType": "strategist",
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
            "equip_weapon_green"
          ],
          "dropChance": 0.37
        }
      },
      {
        "id": "ch4_s7",
        "chapterId": "ch4",
        "name": "Hứa Đô — Phá Trận",
        "bossName": "Điêu Thuyền",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hứa Đô, quân Ngụy phá trận địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hứa Đô, quân Ngụy phá trận địch, đối đầu Điêu Thuyền.",
        "recommendedPower": 33900,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 22,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 22,
            "troopType": "dancer",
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
        "name": "Dĩnh Xuyên — Thủ Doanh",
        "bossName": "Lữ Bố",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Dĩnh Xuyên, quân Ngụy thủ vững doanh trại, đối đầu Lữ Bố.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Dĩnh Xuyên, quân Ngụy thủ vững doanh trại, đối đầu Lữ Bố.",
        "recommendedPower": 35300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 23,
            "troopType": "strategist",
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
        "name": "Hổ Lao Quan — Quyết Chiến",
        "bossName": "Giả Hủ",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hổ Lao Quan, quân Ngụy quyết chiến một trận, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Hổ Lao Quan, quân Ngụy quyết chiến một trận, đối đầu Giả Hủ.",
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
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 23,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 23,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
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
            "equip_cloak_green"
          ],
          "dropChance": 0.43
        }
      },
      {
        "id": "ch4_s10",
        "chapterId": "ch4",
        "name": "Boss — Giả Hủ tại Huỳnh Dương",
        "bossName": "Giả Hủ",
        "description": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Huỳnh Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào hộ giá Hán Hiến Đế về Hứa Đô. Tại Huỳnh Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "recommendedPower": 38200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 24,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 24,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 24,
            "troopType": "dancer",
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
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 24,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": true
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
          "capturableGeneralId": "xiahou_yuan",
          "captureChance": 0.17
        }
      }
    ]
  },
  {
    "id": "ch5",
    "name": "Uyển Thành",
    "era": "Trương Tú hàng rồi phản (197)",
    "description": "Trương Tú quy hàng rồi bất ngờ phản công ở Uyển Thành; quân Tào phá vòng vây, rút lui trong trật tự.",
    "stages": [
      {
        "id": "ch5_s1",
        "chapterId": "ch5",
        "name": "Uyển Thành — Tiền Quân",
        "bossName": "Lư Thực",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Uyển Thành, quân Ngụy mở màn giao tranh, đối đầu Lư Thực.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Uyển Thành, quân Ngụy mở màn giao tranh, đối đầu Lư Thực.",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 25,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
        "name": "Nhương Thành — Tả Quân",
        "bossName": "Giả Hủ",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Nhương Thành, quân Ngụy chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Nhương Thành, quân Ngụy chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "recommendedPower": 41200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 25,
            "troopType": "drummer",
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
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 25,
            "troopType": "strategist",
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
        "name": "Dục Thủy — Hữu Quân",
        "bossName": "Trương Giác",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Dục Thủy, quân Ngụy phá thế bao vây, đối đầu Trương Giác.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Dục Thủy, quân Ngụy phá thế bao vây, đối đầu Trương Giác.",
        "recommendedPower": 42800,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 26,
            "troopType": "strategist",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 26,
            "troopType": "cavalry",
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
        "name": "An Chúng — Trung Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại An Chúng, quân Ngụy giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại An Chúng, quân Ngụy giữ vững trận địa, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 44300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 26,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 26,
            "troopType": "drummer",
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
        "name": "Hồ Dương — Phục Binh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Hồ Dương, quân Ngụy phục kích bất ngờ, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Hồ Dương, quân Ngụy phục kích bất ngờ, đối đầu Công Tôn Toản.",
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
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 27,
            "troopType": "strategist",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 27,
            "troopType": "cavalry",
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
        "name": "Uyển Thành — Truy Kích",
        "bossName": "Lư Thực",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Uyển Thành, quân Ngụy truy kích tàn quân, đối đầu Lư Thực.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Uyển Thành, quân Ngụy truy kích tàn quân, đối đầu Lư Thực.",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 27,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 27,
            "troopType": "drummer",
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
        "name": "Nhương Thành — Phá Trận",
        "bossName": "Giả Hủ",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Nhương Thành, quân Ngụy phá trận địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Nhương Thành, quân Ngụy phá trận địch, đối đầu Giả Hủ.",
        "recommendedPower": 49100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 28,
            "troopType": "drummer",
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
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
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
            "equip_talisman_yellow"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch5_s8",
        "chapterId": "ch5",
        "name": "Dục Thủy — Thủ Doanh",
        "bossName": "Trương Giác",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Dục Thủy, quân Ngụy thủ vững doanh trại, đối đầu Trương Giác.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Dục Thủy, quân Ngụy thủ vững doanh trại, đối đầu Trương Giác.",
        "recommendedPower": 50700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 28,
            "troopType": "strategist",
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
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
        "name": "An Chúng — Quyết Chiến",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại An Chúng, quân Ngụy quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại An Chúng, quân Ngụy quyết chiến một trận, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 52400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 29,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 29,
            "troopType": "drummer",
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
        "name": "Boss — Giả Hủ tại Hồ Dương",
        "bossName": "Giả Hủ",
        "description": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Hồ Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào bị Trương Tú phản công ở Uyển Thành, phải phá vây rút lui. Tại Hồ Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Giả Hủ.",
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
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 29,
            "troopType": "strategist",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 29,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
    "name": "Quan Độ Quyết Chiến",
    "era": "Đại chiến Quan Độ (200)",
    "description": "Tào Tháo lấy ít địch nhiều, hỏa thiêu Ô Sào, phá tan đại quân Viên Thiệu ở Quan Độ.",
    "stages": [
      {
        "id": "ch6_s1",
        "chapterId": "ch6",
        "name": "Quan Độ — Tiền Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ, quân Ngụy mở màn giao tranh, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ, quân Ngụy mở màn giao tranh, đối đầu Viên Thiệu.",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 30,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 30,
            "troopType": "drummer",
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
        "name": "Ô Sào — Tả Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Ô Sào, quân Ngụy chặn đứng cánh quân địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Ô Sào, quân Ngụy chặn đứng cánh quân địch, đối đầu Công Tôn Toản.",
        "recommendedPower": 57500,
        "formationId": "arrow_head",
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
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 31,
            "troopType": "strategist",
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
            "equip_armor_green"
          ],
          "dropChance": 0.29
        }
      },
      {
        "id": "ch6_s3",
        "chapterId": "ch6",
        "name": "Bạch Mã — Hữu Quân",
        "bossName": "Lư Thực",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Bạch Mã, quân Ngụy phá thế bao vây, đối đầu Lư Thực.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Bạch Mã, quân Ngụy phá thế bao vây, đối đầu Lư Thực.",
        "recommendedPower": 59300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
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
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
            "equip_horse_green"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch6_s4",
        "chapterId": "ch6",
        "name": "Duyên Tân — Trung Quân",
        "bossName": "Trương Giác",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Duyên Tân, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Duyên Tân, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "recommendedPower": 61000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 32,
            "troopType": "cavalry",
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
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 32,
            "troopType": "strategist",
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
        "name": "Quan Độ Doanh — Phục Binh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ Doanh, quân Ngụy phục kích bất ngờ, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ Doanh, quân Ngụy phục kích bất ngờ, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 62800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 32,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 32,
            "troopType": "cavalry",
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
        "name": "Quan Độ — Truy Kích",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ, quân Ngụy truy kích tàn quân, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ, quân Ngụy truy kích tàn quân, đối đầu Viên Thiệu.",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 33,
            "troopType": "cavalry",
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
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 33,
            "troopType": "strategist",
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
        "name": "Ô Sào — Phá Trận",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Ô Sào, quân Ngụy phá trận địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Ô Sào, quân Ngụy phá trận địch, đối đầu Công Tôn Toản.",
        "recommendedPower": 66400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 33,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 33,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.84,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 33,
            "troopType": "cavalry",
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
        "name": "Bạch Mã — Thủ Doanh",
        "bossName": "Lư Thực",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Bạch Mã, quân Ngụy thủ vững doanh trại, đối đầu Lư Thực.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Bạch Mã, quân Ngụy thủ vững doanh trại, đối đầu Lư Thực.",
        "recommendedPower": 68300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 34,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 34,
            "troopType": "drummer",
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
        "name": "Duyên Tân — Quyết Chiến",
        "bossName": "Trương Giác",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Duyên Tân, quân Ngụy quyết chiến một trận, đối đầu Trương Giác.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Duyên Tân, quân Ngụy quyết chiến một trận, đối đầu Trương Giác.",
        "recommendedPower": 70200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 34,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 34,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 34,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.87,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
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
        "name": "Boss — Viên Thiệu tại Quan Độ Doanh",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ Doanh, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào quyết chiến với đại quân Viên Thiệu ở Quan Độ. Tại Quan Độ Doanh, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "recommendedPower": 72100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 35,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 35,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 35,
            "troopType": "drummer",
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
          "capturableGeneralId": "cao_ren",
          "captureChance": 0.18
        }
      }
    ]
  },
  {
    "id": "ch7",
    "name": "Bình Hà Bắc",
    "era": "Bình định họ Viên",
    "description": "Sau Quan Độ, Tào Tháo bắc tiến bình Hà Bắc, lần lượt phá Viên Đàm, Viên Thượng.",
    "stages": [
      {
        "id": "ch7_s1",
        "chapterId": "ch7",
        "name": "Nghiệp Thành — Tiền Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Nghiệp Thành, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Nghiệp Thành, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "recommendedPower": 74000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 36,
            "troopType": "drummer",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
        "name": "Ký Châu — Tả Quân",
        "bossName": "Lư Thực",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Ký Châu, quân Ngụy chặn đứng cánh quân địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Ký Châu, quân Ngụy chặn đứng cánh quân địch, đối đầu Lư Thực.",
        "recommendedPower": 75900,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 36,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 36,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.88,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
        "name": "Thanh Châu — Hữu Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Thanh Châu, quân Ngụy phá thế bao vây, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Thanh Châu, quân Ngụy phá thế bao vây, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 77900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 37,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 37,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": true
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
            "equip_weapon_green"
          ],
          "dropChance": 0.31
        }
      },
      {
        "id": "ch7_s4",
        "chapterId": "ch7",
        "name": "U Châu — Trung Quân",
        "bossName": "Trương Giác",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại U Châu, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại U Châu, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "recommendedPower": 79800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 37,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 37,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
        "name": "Bình Nguyên — Phục Binh",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Bình Nguyên, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Bình Nguyên, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
        "recommendedPower": 81800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 38,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
        "name": "Nghiệp Thành — Truy Kích",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Nghiệp Thành, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Nghiệp Thành, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "recommendedPower": 83900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 38,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 38,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.99,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
        "name": "Ký Châu — Phá Trận",
        "bossName": "Lư Thực",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Ký Châu, quân Ngụy phá trận địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Ký Châu, quân Ngụy phá trận địch, đối đầu Lư Thực.",
        "recommendedPower": 85900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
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
            "equip_book_yellow"
          ],
          "dropChance": 0.39
        }
      },
      {
        "id": "ch7_s8",
        "chapterId": "ch7",
        "name": "Thanh Châu — Thủ Doanh",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Thanh Châu, quân Ngụy thủ vững doanh trại, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Thanh Châu, quân Ngụy thủ vững doanh trại, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 88000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 39,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": true
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 39,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.02,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
        "name": "U Châu — Quyết Chiến",
        "bossName": "Trương Giác",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại U Châu, quân Ngụy quyết chiến một trận, đối đầu Trương Giác.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại U Châu, quân Ngụy quyết chiến một trận, đối đầu Trương Giác.",
        "recommendedPower": 90000,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 40,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.05,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
        "name": "Boss — Viên Thiệu tại Bình Nguyên",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Bình Nguyên, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào bình định Hà Bắc, truy quét tàn dư họ Viên. Tại Bình Nguyên, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "recommendedPower": 92200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 40,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 40,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 40,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 2.15,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 40,
            "troopType": "drummer",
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
    "name": "Bạch Lang Sơn",
    "era": "Diệt Ô Hoàn (207)",
    "description": "Tào Tháo viễn chinh Ô Hoàn, tập kích Bạch Lang Sơn, diệt Đạp Đốn, yên định biên giới phía bắc.",
    "stages": [
      {
        "id": "ch8_s1",
        "chapterId": "ch8",
        "name": "Liễu Thành — Tiền Quân",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Liễu Thành, quân Ngụy mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Liễu Thành, quân Ngụy mở màn giao tranh, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 94300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 41,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 41,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.01,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 41,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.02,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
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
        "name": "Bạch Lang Sơn — Tả Quân",
        "bossName": "Lư Thực",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Bạch Lang Sơn, quân Ngụy chặn đứng cánh quân địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Bạch Lang Sơn, quân Ngụy chặn đứng cánh quân địch, đối đầu Lư Thực.",
        "recommendedPower": 96400,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 42,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.04,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 42,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.05,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 42,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.06,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 42,
            "troopType": "drummer",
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
        "name": "Lư Long Tắc — Hữu Quân",
        "bossName": "Trương Giác",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Lư Long Tắc, quân Ngụy phá thế bao vây, đối đầu Trương Giác.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Lư Long Tắc, quân Ngụy phá thế bao vây, đối đầu Trương Giác.",
        "recommendedPower": 98600,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 42,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.09,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 42,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.1,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 42,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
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
        "name": "U Châu — Trung Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại U Châu, quân Ngụy giữ vững trận địa, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại U Châu, quân Ngụy giữ vững trận địa, đối đầu Công Tôn Toản.",
        "recommendedPower": 100800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 43,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.14,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 43,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 43,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 43,
            "troopType": "cavalry",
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
        "name": "Dịch Kinh — Phục Binh",
        "bossName": "Viên Thiệu",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Dịch Kinh, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Dịch Kinh, quân Ngụy phục kích bất ngờ, đối đầu Viên Thiệu.",
        "recommendedPower": 103000,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 44,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 44,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.21,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 44,
            "troopType": "drummer",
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
        "name": "Liễu Thành — Truy Kích",
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Liễu Thành, quân Ngụy truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Liễu Thành, quân Ngụy truy kích tàn quân, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 105300,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 45,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 44,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 44,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 44,
            "troopType": "cavalry",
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
        "name": "Bạch Lang Sơn — Phá Trận",
        "bossName": "Lư Thực",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Bạch Lang Sơn, quân Ngụy phá trận địch, đối đầu Lư Thực.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Bạch Lang Sơn, quân Ngụy phá trận địch, đối đầu Lư Thực.",
        "recommendedPower": 107600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 46,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.37,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 45,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 45,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 45,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 45,
            "troopType": "drummer",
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
        "name": "Lư Long Tắc — Thủ Doanh",
        "bossName": "Trương Giác",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Lư Long Tắc, quân Ngụy thủ vững doanh trại, đối đầu Trương Giác.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Lư Long Tắc, quân Ngụy thủ vững doanh trại, đối đầu Trương Giác.",
        "recommendedPower": 109900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 47,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 46,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 46,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 46,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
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
        "name": "U Châu — Quyết Chiến",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại U Châu, quân Ngụy quyết chiến một trận, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại U Châu, quân Ngụy quyết chiến một trận, đối đầu Công Tôn Toản.",
        "recommendedPower": 112200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 47,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 46,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 46,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 46,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 46,
            "troopType": "drummer",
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
        "name": "Boss — Công Tôn Toản tại Dịch Kinh",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Dịch Kinh, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào viễn chinh Ô Hoàn ở Bạch Lang Sơn. Tại Dịch Kinh, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Công Tôn Toản.",
        "recommendedPower": 114500,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 47,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 47,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 47,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 47,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 47,
            "troopType": "drummer",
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
    "era": "Đại chiến Xích Bích (208) — phía Tào Tháo",
    "description": "Thủy quân Tào Tháo xuôi Trường Giang, gặp liên quân Tôn–Lưu hỏa công ở Xích Bích; quân Tào phá vòng vây, giữ hậu quân rút về phía bắc.",
    "stages": [
      {
        "id": "ch9_s1",
        "chapterId": "ch9",
        "name": "Giang Lăng — Tiền Quân",
        "bossName": "Cam Ninh",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Giang Lăng, quân Ngụy mở màn giao tranh, đối đầu Cam Ninh.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Giang Lăng, quân Ngụy mở màn giao tranh, đối đầu Cam Ninh.",
        "recommendedPower": 116900,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 48,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.08,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 48,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.09,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 48,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.1,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 48,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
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
        "name": "Xích Bích — Tả Quân",
        "bossName": "Tôn Quyền",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Xích Bích, quân Ngụy chặn đứng cánh quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Xích Bích, quân Ngụy chặn đứng cánh quân địch, đối đầu Tôn Quyền.",
        "recommendedPower": 119300,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.12,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 49,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.14,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 49,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.15,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": false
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
        "name": "Ô Lâm — Hữu Quân",
        "bossName": "Hoàng Trung",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Ô Lâm, quân Ngụy phá thế bao vây, đối đầu Hoàng Trung.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Ô Lâm, quân Ngụy phá thế bao vây, đối đầu Hoàng Trung.",
        "recommendedPower": 121700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 49,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 49,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 49,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.19,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 49,
            "troopType": "spear",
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
        "name": "Hoa Dung Đạo — Trung Quân",
        "bossName": "Triệu Vân",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Hoa Dung Đạo, quân Ngụy giữ vững trận địa, đối đầu Triệu Vân.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Hoa Dung Đạo, quân Ngụy giữ vững trận địa, đối đầu Triệu Vân.",
        "recommendedPower": 124100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 50,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 50,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.23,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 50,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.24,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 50,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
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
        "bossName": "Chu Du",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Nam Quận, quân Ngụy phục kích bất ngờ, đối đầu Chu Du.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Nam Quận, quân Ngụy phục kích bất ngờ, đối đầu Chu Du.",
        "recommendedPower": 126600,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 51,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 51,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 51,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": true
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
        "name": "Giang Lăng — Truy Kích",
        "bossName": "Lữ Mông",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Giang Lăng, quân Ngụy truy kích tàn quân, đối đầu Lữ Mông.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Giang Lăng, quân Ngụy truy kích tàn quân, đối đầu Lữ Mông.",
        "recommendedPower": 129100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 52,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.32,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 51,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 51,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 51,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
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
        "name": "Xích Bích — Phá Trận",
        "bossName": "Cam Ninh",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Xích Bích, quân Ngụy phá trận địch, đối đầu Cam Ninh.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Xích Bích, quân Ngụy phá trận địch, đối đầu Cam Ninh.",
        "recommendedPower": 131600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 53,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 52,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 52,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 52,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 52,
            "troopType": "archer",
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
        "name": "Ô Lâm — Thủ Doanh",
        "bossName": "Tôn Quyền",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Ô Lâm, quân Ngụy thủ vững doanh trại, đối đầu Tôn Quyền.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Ô Lâm, quân Ngụy thủ vững doanh trại, đối đầu Tôn Quyền.",
        "recommendedPower": 134200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 54,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 53,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 53,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.43,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 53,
            "troopType": "strategist",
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
        "name": "Hoa Dung Đạo — Quyết Chiến",
        "bossName": "Hoàng Trung",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Hoa Dung Đạo, quân Ngụy quyết chiến một trận, đối đầu Hoàng Trung.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Hoa Dung Đạo, quân Ngụy quyết chiến một trận, đối đầu Hoàng Trung.",
        "recommendedPower": 136800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 54,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 53,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 53,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 53,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.47,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 53,
            "troopType": "cavalry",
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
        "name": "Boss — Chu Du tại Nam Quận",
        "bossName": "Chu Du",
        "description": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Nam Quận, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Chu Du.",
        "storyLine": "Thủy quân Tào gặp hỏa công của liên quân Tôn–Lưu ở Xích Bích, phải phá vây rút lui. Tại Nam Quận, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Chu Du.",
        "recommendedPower": 139400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 54,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.67,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 54,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 54,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 54,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 54,
            "troopType": "archer",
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
          "capturableGeneralId": "xu_chu",
          "captureChance": 0.27
        }
      }
    ]
  },
  {
    "id": "ch10",
    "name": "Đồng Quan",
    "era": "Phá Mã Siêu, Hàn Toại (211)",
    "description": "Mã Siêu, Hàn Toại khởi binh Quan Trung; Tào Tháo vượt sông Vị, ly gián liên quân Tây Lương ở Đồng Quan.",
    "stages": [
      {
        "id": "ch10_s1",
        "chapterId": "ch10",
        "name": "Đồng Quan — Tiền Quân",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Đồng Quan, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Đồng Quan, quân Ngụy mở màn giao tranh, đối đầu Công Tôn Toản.",
        "recommendedPower": 142000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 55,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.16,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 55,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.17,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 55,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.18,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 55,
            "troopType": "cavalry",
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
        "name": "Vị Nam — Tả Quân",
        "bossName": "Mã Siêu",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Vị Nam, quân Ngụy chặn đứng cánh quân địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Vị Nam, quân Ngụy chặn đứng cánh quân địch, đối đầu Mã Siêu.",
        "recommendedPower": 144700,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.2,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.21,
            "isBoss": true
          },
          {
            "slot": 8,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.22,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 56,
            "troopType": "archer",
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
        "name": "Trường An — Hữu Quân",
        "bossName": "Triệu Vân",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Trường An, quân Ngụy phá thế bao vây, đối đầu Triệu Vân.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Trường An, quân Ngụy phá thế bao vây, đối đầu Triệu Vân.",
        "recommendedPower": 147400,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 56,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 56,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 56,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.27,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 56,
            "troopType": "cavalry",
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
        "name": "Hà Đông — Trung Quân",
        "bossName": "Hoàng Trung",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Hà Đông, quân Ngụy giữ vững trận địa, đối đầu Hoàng Trung.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Hà Đông, quân Ngụy giữ vững trận địa, đối đầu Hoàng Trung.",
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
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 57,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 57,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.31,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 57,
            "troopType": "archer",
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
        "name": "Bồ Bản — Phục Binh",
        "bossName": "Giả Hủ",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Bồ Bản, quân Ngụy phục kích bất ngờ, đối đầu Giả Hủ.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Bồ Bản, quân Ngụy phục kích bất ngờ, đối đầu Giả Hủ.",
        "recommendedPower": 152800,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 2,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.35,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 58,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.36,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 58,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.37,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 58,
            "troopType": "cavalry",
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
        "name": "Đồng Quan — Truy Kích",
        "bossName": "Công Tôn Toản",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Đồng Quan, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Đồng Quan, quân Ngụy truy kích tàn quân, đối đầu Công Tôn Toản.",
        "recommendedPower": 155600,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 59,
            "troopType": "archer",
            "awakened": true,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 58,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.39,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
          },
          {
            "slot": 5,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 58,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 58,
            "troopType": "cavalry",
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
        "name": "Vị Nam — Phá Trận",
        "bossName": "Mã Siêu",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Vị Nam, quân Ngụy phá trận địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Vị Nam, quân Ngụy phá trận địch, đối đầu Mã Siêu.",
        "recommendedPower": 158500,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 60,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 59,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 59,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 59,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 59,
            "troopType": "strategist",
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
        "name": "Trường An — Thủ Doanh",
        "bossName": "Triệu Vân",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Trường An, quân Ngụy thủ vững doanh trại, đối đầu Triệu Vân.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Trường An, quân Ngụy thủ vững doanh trại, đối đầu Triệu Vân.",
        "recommendedPower": 161300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 61,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.57,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 60,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 60,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 60,
            "troopType": "cavalry",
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
        "name": "Hà Đông — Quyết Chiến",
        "bossName": "Hoàng Trung",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Hà Đông, quân Ngụy quyết chiến một trận, đối đầu Hoàng Trung.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Hà Đông, quân Ngụy quyết chiến một trận, đối đầu Hoàng Trung.",
        "recommendedPower": 164200,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 61,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 60,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 60,
            "troopType": "archer",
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
        "name": "Boss — Mã Siêu tại Bồ Bản",
        "bossName": "Mã Siêu",
        "description": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Bồ Bản, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Tào đối đầu thiết kỵ Tây Lương của Mã Siêu ở Đồng Quan. Tại Bồ Bản, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Mã Siêu.",
        "recommendedPower": 167100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 61,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.74,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 61,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 61,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 61,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 61,
            "troopType": "cavalry",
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
    "name": "Quan Độ Đại Chiến",
    "era": "Quan Độ đại chiến (200)",
    "description": "Tào Tháo lấy ít thắng nhiều, phá Viên Thiệu ở Quan Độ, thu Hà Bắc.",
    "stages": [
      {
        "id": "ch11_s1",
        "chapterId": "ch11",
        "name": "Quan Độ — Tiền Quân",
        "bossName": "Viên Thiệu",
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Quan Độ, quân Ngụy mở màn giao tranh, đối đầu Viên Thiệu.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Quan Độ, quân Ngụy mở màn giao tranh, đối đầu Viên Thiệu.",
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
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.25,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 62,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.26,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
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
        "bossName": "Giả Hủ",
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Ô Sào, quân Ngụy chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Ô Sào, quân Ngụy chặn đứng cánh quân địch, đối đầu Giả Hủ.",
        "recommendedPower": 173100,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.28,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 63,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.29,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.3,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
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
        "bossName": "Trương Giác",
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Bạch Mã, quân Ngụy đánh tan tiền quân địch, đối đầu Trương Giác.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Bạch Mã, quân Ngụy đánh tan tiền quân địch, đối đầu Trương Giác.",
        "recommendedPower": 176100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.33,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 63,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.34,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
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
        "bossName": "Hoàng Trung",
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Diên Tân, quân Ngụy phá vòng vây địch, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Diên Tân, quân Ngụy phá vòng vây địch, đối đầu Hoàng Trung.",
        "recommendedPower": 179200,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 64,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.38,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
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
        "bossName": "Khương Duy",
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Lê Dương, quân Ngụy truy kích tàn quân địch, đối đầu Khương Duy.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Lê Dương, quân Ngụy truy kích tàn quân địch, đối đầu Khương Duy.",
        "recommendedPower": 182300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "jiang_wei",
            "name": "Khương Duy",
            "level": 65,
            "troopType": "spear",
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
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Dương Vũ, quân Ngụy giữ vững trận địa, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Dương Vũ, quân Ngụy giữ vững trận địa, đối đầu Công Tôn Toản.",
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
            "generalId": "gan_ning",
            "name": "Cam Ninh",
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
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Hoài Huyện, quân Ngụy phản công cánh quân địch, đối đầu Lư Thực.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Hoài Huyện, quân Ngụy phản công cánh quân địch, đối đầu Lư Thực.",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 66,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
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
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Triều Ca, quân Ngụy vây hãm doanh trại địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Triều Ca, quân Ngụy vây hãm doanh trại địch, đối đầu Bùi Nguyên Thiệu.",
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
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Cấp Huyện, quân Ngụy đánh úp hậu quân địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Cấp Huyện, quân Ngụy đánh úp hậu quân địch, đối đầu Viên Thiệu.",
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
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 67,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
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
        "description": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Tân Hương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
        "storyLine": "Quân Ngụy lấy ít thắng nhiều, đối đầu Viên Thiệu ở Quan Độ. Tại Tân Hương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Viên Thiệu.",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 68,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
            "level": 68,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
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
          "capturableGeneralId": "dian_wei",
          "captureChance": 0.31
        }
      }
    ]
  },
  {
    "id": "ch12",
    "name": "Hạ Bì Diệt Lữ Bố",
    "era": "Hạ Bì quyết chiến (198–199)",
    "description": "Tào Tháo thủy công Hạ Bì, bắt sống Lữ Bố, thu Từ Châu.",
    "stages": [
      {
        "id": "ch12_s1",
        "chapterId": "ch12",
        "name": "Hạ Bì — Tiền Quân",
        "bossName": "Lữ Bố",
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Hạ Bì, quân Ngụy mở màn giao tranh, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Hạ Bì, quân Ngụy mở màn giao tranh, đối đầu Lữ Bố.",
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
            "generalId": "ma_chao",
            "name": "Mã Siêu",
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
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Từ Châu, quân Ngụy chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Từ Châu, quân Ngụy chặn đứng cánh quân địch, đối đầu Điêu Thuyền.",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
        "bossName": "Giản Ung",
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Bành Thành, quân Ngụy đánh tan tiền quân địch, đối đầu Giản Ung.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Bành Thành, quân Ngụy đánh tan tiền quân địch, đối đầu Giản Ung.",
        "recommendedPower": 208700,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 70,
            "troopType": "drummer",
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
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Tiểu Bái, quân Ngụy phá vòng vây địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Tiểu Bái, quân Ngụy phá vòng vây địch, đối đầu Giả Hủ.",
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
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Quảng Lăng, quân Ngụy truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Quảng Lăng, quân Ngụy truy kích tàn quân địch, đối đầu Bùi Nguyên Thiệu.",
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
            "generalId": "guan_yu",
            "name": "Quan Vũ",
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
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Hạ Thái, quân Ngụy giữ vững trận địa, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Hạ Thái, quân Ngụy giữ vững trận địa, đối đầu Hoa Đà.",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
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
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Tứ Thủy, quân Ngụy phản công cánh quân địch, đối đầu Công Tôn Toản.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Tứ Thủy, quân Ngụy phản công cánh quân địch, đối đầu Công Tôn Toản.",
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
            "generalId": "gan_ning",
            "name": "Cam Ninh",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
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
        "bossName": "Lư Thực",
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Phì Thủy, quân Ngụy vây hãm doanh trại địch, đối đầu Lư Thực.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Phì Thủy, quân Ngụy vây hãm doanh trại địch, đối đầu Lư Thực.",
        "recommendedPower": 226700,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 75,
            "troopType": "drummer",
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
            "generalId": "guan_yu",
            "name": "Quan Vũ",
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
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Đang Đồ, quân Ngụy đánh úp hậu quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Đang Đồ, quân Ngụy đánh úp hậu quân địch, đối đầu Lữ Bố.",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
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
        "description": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Hoài Âm, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngụy thủy công Hạ Bì, vây hãm Lữ Bố cùng đường. Tại Hoài Âm, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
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
            "generalId": "ma_chao",
            "name": "Mã Siêu",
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
    "name": "Tiến Quân Tân Dã",
    "era": "Tân Dã — Bác Vọng (202–208)",
    "description": "Hạ Hầu Đôn, Tào Nhân tiến đánh Tân Dã, trúng hỏa kế Bác Vọng.",
    "stages": [
      {
        "id": "ch13_s1",
        "chapterId": "ch13",
        "name": "Tân Dã — Tiền Quân",
        "bossName": "Lư Thực",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Tân Dã, quân Ngụy mở màn giao tranh, đối đầu Lư Thực.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Tân Dã, quân Ngụy mở màn giao tranh, đối đầu Lư Thực.",
        "recommendedPower": 238100,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 76,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.4,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 76,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.41,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 76,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.42,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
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
        "bossName": "Bùi Nguyên Thiệu",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Bác Vọng, quân Ngụy chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Bác Vọng, quân Ngụy chặn đứng cánh quân địch, đối đầu Bùi Nguyên Thiệu.",
        "recommendedPower": 242100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 77,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.44,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 77,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.45,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.46,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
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
        "bossName": "Quan Vũ",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Phàn Thành, quân Ngụy đánh tan tiền quân địch, đối đầu Quan Vũ.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Phàn Thành, quân Ngụy đánh tan tiền quân địch, đối đầu Quan Vũ.",
        "recommendedPower": 246100,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 77,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 77,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 77,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.51,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
        "bossName": "Triệu Vân",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Tương Dương, quân Ngụy phá vòng vây địch, đối đầu Triệu Vân.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Tương Dương, quân Ngụy phá vòng vây địch, đối đầu Triệu Vân.",
        "recommendedPower": 250200,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
            "level": 78,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 78,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 78,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.55,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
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
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Nhữ Nam, quân Ngụy truy kích tàn quân địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Nhữ Nam, quân Ngụy truy kích tàn quân địch, đối đầu Gia Cát Lượng.",
        "recommendedPower": 254300,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.6,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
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
        "bossName": "Tôn Sách",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Uyển Thành, quân Ngụy giữ vững trận địa, đối đầu Tôn Sách.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Uyển Thành, quân Ngụy giữ vững trận địa, đối đầu Tôn Sách.",
        "recommendedPower": 258500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 80,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.73,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 79,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
            "level": 79,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.65,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 79,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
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
        "bossName": "Chu Du",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Diệp Huyện, quân Ngụy phản công cánh quân địch, đối đầu Chu Du.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Diệp Huyện, quân Ngụy phản công cánh quân địch, đối đầu Chu Du.",
        "recommendedPower": 262800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 81,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.77,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 80,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.68,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 80,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.69,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 80,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.7,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "jian_yong",
            "name": "Giản Ung",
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
        "bossName": "Lục Tốn",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Côn Dương, quân Ngụy vây hãm doanh trại địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Côn Dương, quân Ngụy vây hãm doanh trại địch, đối đầu Lục Tốn.",
        "recommendedPower": 267100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 82,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 81,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "pei_yuanshao",
            "name": "Bùi Nguyên Thiệu",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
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
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Lỗ Dương, quân Ngụy đánh úp hậu quân địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Lỗ Dương, quân Ngụy đánh úp hậu quân địch, đối đầu Gia Cát Lượng.",
        "recommendedPower": 271500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 82,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.86,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 81,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 81,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.78,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 81,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.79,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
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
        "name": "Boss — Gia Cát Lượng tại Tương Thành",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Tương Thành, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy tiến đánh Tân Dã, chạm trán quân Lưu Bị ở Bác Vọng. Tại Tương Thành, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Gia Cát Lượng.",
        "recommendedPower": 276000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 82,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.98,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 82,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
            "level": 82,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 82,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.83,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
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
          "awakeningShardGeneralId": "xu_chu",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch14",
    "name": "Nam Hạ Xích Bích",
    "era": "Đại chiến Xích Bích (208) — phía Tào Tháo",
    "description": "Thủy quân Tào Tháo xuôi Trường Giang, gặp hỏa công liên quân ở Xích Bích, rút về Giang Lăng.",
    "stages": [
      {
        "id": "ch14_s1",
        "chapterId": "ch14",
        "name": "Xích Bích — Tiền Quân",
        "bossName": "Lục Tốn",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Xích Bích, quân Ngụy mở màn giao tranh, đối đầu Lục Tốn.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Xích Bích, quân Ngụy mở màn giao tranh, đối đầu Lục Tốn.",
        "recommendedPower": 280600,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 83,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.48,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.49,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 83,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.5,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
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
        "bossName": "Lữ Bố",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Ô Lâm, quân Ngụy chặn đứng cánh quân địch, đối đầu Lữ Bố.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Ô Lâm, quân Ngụy chặn đứng cánh quân địch, đối đầu Lữ Bố.",
        "recommendedPower": 285300,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.52,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 84,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.53,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 84,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.54,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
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
        "bossName": "Lưu Bị",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Hán Khẩu, quân Ngụy đánh tan tiền quân địch, đối đầu Lưu Bị.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Hán Khẩu, quân Ngụy đánh tan tiền quân địch, đối đầu Lưu Bị.",
        "recommendedPower": 290000,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 85,
            "troopType": "healer",
            "awakened": false,
            "statScale": 1.57,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.58,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.59,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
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
        "bossName": "Trương Phi",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Hạ Khẩu, quân Ngụy phá vòng vây địch, đối đầu Trương Phi.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Hạ Khẩu, quân Ngụy phá vòng vây địch, đối đầu Trương Phi.",
        "recommendedPower": 294800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhang_fei",
            "name": "Trương Phi",
            "level": 85,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.61,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 85,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.62,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 85,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.64,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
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
        "bossName": "Mã Siêu",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Giang Lăng, quân Ngụy truy kích tàn quân địch, đối đầu Mã Siêu.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Giang Lăng, quân Ngụy truy kích tàn quân địch, đối đầu Mã Siêu.",
        "recommendedPower": 299800,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 6,
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 86,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.66,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 86,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.67,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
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
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
        "bossName": "Pháp Chính",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Hoa Dung, quân Ngụy giữ vững trận địa, đối đầu Pháp Chính.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Hoa Dung, quân Ngụy giữ vững trận địa, đối đầu Pháp Chính.",
        "recommendedPower": 304800,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 4,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
            "level": 88,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 1.81,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 87,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.72,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 87,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.73,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 87,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.74,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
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
        "bossName": "Tôn Quyền",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Nam Quận, quân Ngụy phản công cánh quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Nam Quận, quân Ngụy phản công cánh quân địch, đối đầu Tôn Quyền.",
        "recommendedPower": 309900,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 5,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 89,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.85,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 88,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.76,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "jian_yong",
            "name": "Giản Ung",
            "level": 88,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.77,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.78,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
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
        "bossName": "Cam Ninh",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Giang Hạ, quân Ngụy vây hãm doanh trại địch, đối đầu Cam Ninh.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Giang Hạ, quân Ngụy vây hãm doanh trại địch, đối đầu Cam Ninh.",
        "recommendedPower": 315100,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 6,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 89,
            "troopType": "cavalry",
            "awakened": true,
            "statScale": 1.9,
            "isBoss": true
          },
          {
            "slot": 3,
            "generalId": "lu_zhi",
            "name": "Lư Thực",
            "level": 88,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.8,
            "isBoss": false
          },
          {
            "slot": 0,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.81,
            "isBoss": false
          },
          {
            "slot": 5,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 88,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.82,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "guan_yu",
            "name": "Quan Vũ",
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
        "bossName": "Chu Du",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Sài Tang, quân Ngụy đánh úp hậu quân địch, đối đầu Chu Du.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Sài Tang, quân Ngụy đánh úp hậu quân địch, đối đầu Chu Du.",
        "recommendedPower": 320400,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 4,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 90,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.94,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.85,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 89,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.86,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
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
        "name": "Boss — Chu Du tại Trường Giang",
        "bossName": "Chu Du",
        "description": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Trường Giang, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Chu Du.",
        "storyLine": "Thủy quân Ngụy xuôi Trường Giang, gặp liên quân Tôn–Lưu ở Xích Bích. Tại Trường Giang, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Chu Du.",
        "recommendedPower": 325900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 5,
            "generalId": "zhou_yu",
            "name": "Chu Du",
            "level": 90,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.06,
            "isBoss": true
          },
          {
            "slot": 2,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.9,
            "isBoss": false
          },
          {
            "slot": 8,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 90,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.91,
            "isBoss": false
          },
          {
            "slot": 4,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
            "level": 90,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.92,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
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
          "awakeningShardGeneralId": "dian_wei",
          "captureChance": 0.37
        }
      }
    ]
  },
  {
    "id": "ch15",
    "name": "Uy Chấn Tiêu Dao",
    "era": "Hợp Phì tiêu dao (208–215)",
    "description": "Trương Liêu dẫn 800 tinh binh phá 100.000 quân Ngô ở Tiêu Dao Tân, uy chấn Hợp Phì.",
    "stages": [
      {
        "id": "ch15_s1",
        "chapterId": "ch15",
        "name": "Hợp Phì — Tiền Quân",
        "bossName": "Cam Ninh",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Hợp Phì, quân Ngụy mở màn giao tranh, đối đầu Cam Ninh.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Hợp Phì, quân Ngụy mở màn giao tranh, đối đầu Cam Ninh.",
        "recommendedPower": 331400,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "gan_ning",
            "name": "Cam Ninh",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
            "level": 91,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 91,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.0,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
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
        "bossName": "Lữ Mông",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Tiêu Dao Tân, quân Ngụy chặn đứng cánh quân địch, đối đầu Lữ Mông.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Tiêu Dao Tân, quân Ngụy chặn đứng cánh quân địch, đối đầu Lữ Mông.",
        "recommendedPower": 337000,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "lu_meng",
            "name": "Lữ Mông",
            "level": 92,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 92,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 92,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "xiao_qiao",
            "name": "Tiểu Kiều",
            "level": 92,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.022,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
        "bossName": "Đinh Phụng",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Nhu Tu, quân Ngụy đánh tan tiền quân địch, đối đầu Đinh Phụng.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Nhu Tu, quân Ngụy đánh tan tiền quân địch, đối đầu Đinh Phụng.",
        "recommendedPower": 342800,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 93,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.044,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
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
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Hoán Thủy, quân Ngụy phá vòng vây địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Hoán Thủy, quân Ngụy phá vòng vây địch, đối đầu Hoa Đà.",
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
            "generalId": "ma_chao",
            "name": "Mã Siêu",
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
        "bossName": "Giả Hủ",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Lư Giang, quân Ngụy truy kích tàn quân địch, đối đầu Giả Hủ.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Lư Giang, quân Ngụy truy kích tàn quân địch, đối đầu Giả Hủ.",
        "recommendedPower": 354700,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 95,
            "troopType": "strategist",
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
            "generalId": "ma_chao",
            "name": "Mã Siêu",
            "level": 95,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 95,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.088,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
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
        "bossName": "Trương Giác",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Thọ Xuân, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Thọ Xuân, quân Ngụy giữ vững trận địa, đối đầu Trương Giác.",
        "recommendedPower": 360900,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
            "level": 96,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 96,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
            "level": 96,
            "troopType": "strategist",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 96,
            "troopType": "dancer",
            "awakened": false,
            "statScale": 1.11,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
        "bossName": "Hoàng Trung",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Sào Hồ, quân Ngụy phản công cánh quân địch, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Sào Hồ, quân Ngụy phản công cánh quân địch, đối đầu Hoàng Trung.",
        "recommendedPower": 367100,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "huang_zhong",
            "name": "Hoàng Trung",
            "level": 97,
            "troopType": "archer",
            "awakened": false,
            "statScale": 1.132,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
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
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Thạch Đình, quân Ngụy vây hãm doanh trại địch, đối đầu Hoa Đà.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Thạch Đình, quân Ngụy vây hãm doanh trại địch, đối đầu Hoa Đà.",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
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
        "bossName": "Thái Sử Từ",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Giang Đô, quân Ngụy đánh úp hậu quân địch, đối đầu Thái Sử Từ.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Giang Đô, quân Ngụy đánh úp hậu quân địch, đối đầu Thái Sử Từ.",
        "recommendedPower": 380100,
        "formationId": "crane_wing",
        "enemies": [
          {
            "slot": 0,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
            "level": 99,
            "troopType": "archer",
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
            "generalId": "lu_bu",
            "name": "Lữ Bố",
            "level": 99,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 99,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.176,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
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
        "name": "Boss — Tôn Quyền tại Quảng Lăng",
        "bossName": "Tôn Quyền",
        "description": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Quảng Lăng, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Ngụy tử thủ Hợp Phì, Trương Liêu uy chấn Tiêu Dao Tân. Tại Quảng Lăng, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Tôn Quyền.",
        "recommendedPower": 386800,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 100,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 1,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 100,
            "troopType": "infantry",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 100,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 100,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 1.348,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "yuan_shao",
            "name": "Viên Thiệu",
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
          "capturableGeneralId": "zhang_liao",
          "captureChance": 0.35
        }
      }
    ]
  },
  {
    "id": "ch16",
    "name": "Giữ Hán Trung",
    "era": "Hán Trung định quân (217–219) — phía Tào Tháo",
    "description": "Tào Tháo giữ Hán Trung, Hạ Hầu Uyên tử trận Định Quân Sơn.",
    "stages": [
      {
        "id": "ch16_s1",
        "chapterId": "ch16",
        "name": "Hán Trung — Tiền Quân",
        "bossName": "Hoàng Trung",
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Hán Trung, quân Ngụy mở màn giao tranh, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Hán Trung, quân Ngụy mở màn giao tranh, đối đầu Hoàng Trung.",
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
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Định Quân Sơn, quân Ngụy chặn đứng cánh quân địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Định Quân Sơn, quân Ngụy chặn đứng cánh quân địch, đối đầu Mã Siêu.",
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
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 102,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.242,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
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
        "bossName": "Chu Thái",
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Dương Bình Quan, quân Ngụy đánh tan tiền quân địch, đối đầu Chu Thái.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Dương Bình Quan, quân Ngụy đánh tan tiền quân địch, đối đầu Chu Thái.",
        "recommendedPower": 407900,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "zhou_tai",
            "name": "Chu Thái",
            "level": 103,
            "troopType": "infantry",
            "awakened": false,
            "statScale": 1.264,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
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
            "generalId": "sun_ce",
            "name": "Tôn Sách",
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
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Miện Dương, quân Ngụy phá vòng vây địch, đối đầu Lữ Mông.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Miện Dương, quân Ngụy phá vòng vây địch, đối đầu Lữ Mông.",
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
            "generalId": "guan_yu",
            "name": "Quan Vũ",
            "level": 105,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.308,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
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
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Thành Cố, quân Ngụy truy kích tàn quân địch, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Thành Cố, quân Ngụy truy kích tàn quân địch, đối đầu Hoàng Trung.",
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
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Tây Thành, quân Ngụy giữ vững trận địa, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Tây Thành, quân Ngụy giữ vững trận địa, đối đầu Mã Siêu.",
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
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 107,
            "troopType": "drummer",
            "awakened": false,
            "statScale": 1.352,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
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
        "bossName": "Nguyệt Anh",
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Thượng Dung, quân Ngụy phản công cánh quân địch, đối đầu Nguyệt Anh.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Thượng Dung, quân Ngụy phản công cánh quân địch, đối đầu Nguyệt Anh.",
        "recommendedPower": 438500,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "yue_ying",
            "name": "Nguyệt Anh",
            "level": 108,
            "troopType": "spear",
            "awakened": false,
            "statScale": 1.374,
            "isBoss": true
          },
          {
            "slot": 1,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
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
            "generalId": "zhao_yun",
            "name": "Triệu Vân",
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
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Phòng Lăng, quân Ngụy vây hãm doanh trại địch, đối đầu Lữ Mông.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Phòng Lăng, quân Ngụy vây hãm doanh trại địch, đối đầu Lữ Mông.",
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
            "generalId": "gongsun_zan",
            "name": "Công Tôn Toản",
            "level": 110,
            "troopType": "cavalry",
            "awakened": false,
            "statScale": 1.418,
            "isBoss": false
          },
          {
            "slot": 3,
            "generalId": "taishi_ci",
            "name": "Thái Sử Từ",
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
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Mễ Thương, quân Ngụy đánh úp hậu quân địch, đối đầu Hoàng Trung.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Mễ Thương, quân Ngụy đánh úp hậu quân địch, đối đầu Hoàng Trung.",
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
        "name": "Boss — Lưu Bị tại Kim Ngưu Đạo",
        "bossName": "Lưu Bị",
        "description": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Kim Ngưu Đạo, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lưu Bị.",
        "storyLine": "Quân Ngụy giữ Hán Trung, đối đầu Lưu Bị ở Định Quân Sơn. Tại Kim Ngưu Đạo, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lưu Bị.",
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
            "generalId": "liu_bei",
            "name": "Lưu Bị",
            "level": 112,
            "troopType": "healer",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
            "level": 112,
            "troopType": "drummer",
            "awakened": true,
            "statScale": 1.612,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "lu_xun",
            "name": "Lục Tốn",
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
          "capturableGeneralId": "guo_jia",
          "captureChance": 0.33
        }
      }
    ]
  },
  {
    "id": "ch17",
    "name": "Trấn Biên Phương Bắc",
    "era": "Biên thùy phương bắc (225)",
    "description": "Tào Phi ổn định phương bắc, quân Ngụy trấn giữ biên cương.",
    "stages": [
      {
        "id": "ch17_s1",
        "chapterId": "ch17",
        "name": "Lô Thủy — Tiền Quân",
        "bossName": "Trương Phi",
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Lô Thủy, quân Ngụy mở màn giao tranh, đối đầu Trương Phi.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Lô Thủy, quân Ngụy mở màn giao tranh, đối đầu Trương Phi.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Ngân Khanh Sơn, quân Ngụy chặn đứng cánh quân địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Ngân Khanh Sơn, quân Ngụy chặn đứng cánh quân địch, đối đầu Gia Cát Lượng.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Tam Giang, quân Ngụy đánh tan tiền quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Tam Giang, quân Ngụy đánh tan tiền quân địch, đối đầu Lữ Bố.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Nam Trung, quân Ngụy phá vòng vây địch, đối đầu Nguyệt Anh.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Nam Trung, quân Ngụy phá vòng vây địch, đối đầu Nguyệt Anh.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Kiến Ninh, quân Ngụy truy kích tàn quân địch, đối đầu Trương Phi.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Kiến Ninh, quân Ngụy truy kích tàn quân địch, đối đầu Trương Phi.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Việt Tây, quân Ngụy giữ vững trận địa, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Việt Tây, quân Ngụy giữ vững trận địa, đối đầu Gia Cát Lượng.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Vĩnh Xương, quân Ngụy phản công cánh quân địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Vĩnh Xương, quân Ngụy phản công cánh quân địch, đối đầu Lữ Bố.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Chu Đề, quân Ngụy vây hãm doanh trại địch, đối đầu Nguyệt Anh.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Chu Đề, quân Ngụy vây hãm doanh trại địch, đối đầu Nguyệt Anh.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Điền Trì, quân Ngụy đánh úp hậu quân địch, đối đầu Trương Phi.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Điền Trì, quân Ngụy đánh úp hậu quân địch, đối đầu Trương Phi.",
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
        "description": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Dạ Lang, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
        "storyLine": "Quân Ngụy trấn giữ biên thùy phương bắc, đề phòng Nam Man và Thục Hán. Tại Dạ Lang, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lữ Bố.",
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
    "name": "Ngồi Xem Di Lăng",
    "era": "Di Lăng hỏa công (221–222) — phía Tào Phi",
    "description": "Tào Phi ngồi xem Ngô–Thục giao tranh, thừa cơ đánh Ngô ở Giang Lăng.",
    "stages": [
      {
        "id": "ch18_s1",
        "chapterId": "ch18",
        "name": "Di Lăng — Tiền Quân",
        "bossName": "Cam Ninh",
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Di Lăng, quân Ngụy mở màn giao tranh, đối đầu Cam Ninh.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Di Lăng, quân Ngụy mở màn giao tranh, đối đầu Cam Ninh.",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Tỷ Quy, quân Ngụy chặn đứng cánh quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Tỷ Quy, quân Ngụy chặn đứng cánh quân địch, đối đầu Tôn Quyền.",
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
            "generalId": "guan_yu",
            "name": "Quan Vũ",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Vu Huyện, quân Ngụy đánh tan tiền quân địch, đối đầu Lưu Bị.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Vu Huyện, quân Ngụy đánh tan tiền quân địch, đối đầu Lưu Bị.",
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
            "generalId": "zhou_yu",
            "name": "Chu Du",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Di Đạo, quân Ngụy phá vòng vây địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Di Đạo, quân Ngụy phá vòng vây địch, đối đầu Lục Tốn.",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Mã An Sơn, quân Ngụy truy kích tàn quân địch, đối đầu Cam Ninh.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Mã An Sơn, quân Ngụy truy kích tàn quân địch, đối đầu Cam Ninh.",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Bạch Đế, quân Ngụy giữ vững trận địa, đối đầu Tôn Quyền.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Bạch Đế, quân Ngụy giữ vững trận địa, đối đầu Tôn Quyền.",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Ngư Phúc, quân Ngụy phản công cánh quân địch, đối đầu Lưu Bị.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Ngư Phúc, quân Ngụy phản công cánh quân địch, đối đầu Lưu Bị.",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Giang Lăng, quân Ngụy vây hãm doanh trại địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Giang Lăng, quân Ngụy vây hãm doanh trại địch, đối đầu Lục Tốn.",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Kinh Môn, quân Ngụy đánh úp hậu quân địch, đối đầu Cam Ninh.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Kinh Môn, quân Ngụy đánh úp hậu quân địch, đối đầu Cam Ninh.",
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
        "description": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Tương Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Ngụy ngồi xem Ngô–Thục giao tranh ở Di Lăng, thừa cơ đánh Giang Lăng. Tại Tương Dương, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Lục Tốn.",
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
            "generalId": "liu_bei",
            "name": "Lưu Bị",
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
          "awakeningShardGeneralId": "guo_jia",
          "captureChance": 0.29
        }
      }
    ]
  },
  {
    "id": "ch19",
    "name": "Thủ Kỳ Sơn",
    "era": "Kỳ Sơn bắc phạt (228–234) — phía Tư Mã Ý",
    "description": "Tư Mã Ý trấn thủ, đối đầu Gia Cát Lượng bắc phạt, giữ Kỳ Sơn.",
    "stages": [
      {
        "id": "ch19_s1",
        "chapterId": "ch19",
        "name": "Kỳ Sơn — Tiền Quân",
        "bossName": "Mã Siêu",
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Kỳ Sơn, quân Ngụy mở màn giao tranh, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Kỳ Sơn, quân Ngụy mở màn giao tranh, đối đầu Mã Siêu.",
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
            "generalId": "jia_xu",
            "name": "Giả Hủ",
            "level": 137,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.012,
            "isBoss": false
          },
          {
            "slot": 7,
            "generalId": "zhang_jiao",
            "name": "Trương Giác",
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
        "bossName": "Pháp Chính",
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Nhai Đình, quân Ngụy chặn đứng cánh quân địch, đối đầu Pháp Chính.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Nhai Đình, quân Ngụy chặn đứng cánh quân địch, đối đầu Pháp Chính.",
        "recommendedPower": 724000,
        "formationId": "long_snake",
        "enemies": [
          {
            "slot": 0,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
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
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 138,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.034,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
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
        "bossName": "Tôn Quyền",
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Lũng Tây, quân Ngụy đánh tan tiền quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Lũng Tây, quân Ngụy đánh tan tiền quân địch, đối đầu Tôn Quyền.",
        "recommendedPower": 740300,
        "formationId": "fish_scale",
        "enemies": [
          {
            "slot": 0,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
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
            "generalId": "lu_xun",
            "name": "Lục Tốn",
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
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Thiên Thủy, quân Ngụy phá vòng vây địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Thiên Thủy, quân Ngụy phá vòng vây địch, đối đầu Gia Cát Lượng.",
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
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Trần Thương, quân Ngụy truy kích tàn quân địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Trần Thương, quân Ngụy truy kích tàn quân địch, đối đầu Mã Siêu.",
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
            "generalId": "zhou_yu",
            "name": "Chu Du",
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
        "bossName": "Đinh Phụng",
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Ngũ Trượng Nguyên, quân Ngụy giữ vững trận địa, đối đầu Đinh Phụng.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Ngũ Trượng Nguyên, quân Ngụy giữ vững trận địa, đối đầu Đinh Phụng.",
        "recommendedPower": 792100,
        "formationId": "square_circle",
        "enemies": [
          {
            "slot": 0,
            "generalId": "ding_feng",
            "name": "Đinh Phụng",
            "level": 143,
            "troopType": "infantry",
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
            "generalId": "da_qiao",
            "name": "Đại Kiều",
            "level": 143,
            "troopType": "dancer",
            "awakened": true,
            "statScale": 2.144,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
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
        "bossName": "Điêu Thuyền",
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Tà Cốc, quân Ngụy phản công cánh quân địch, đối đầu Điêu Thuyền.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Tà Cốc, quân Ngụy phản công cánh quân địch, đối đầu Điêu Thuyền.",
        "recommendedPower": 810500,
        "formationId": "chaos_sword",
        "enemies": [
          {
            "slot": 0,
            "generalId": "diao_chan",
            "name": "Điêu Thuyền",
            "level": 144,
            "troopType": "dancer",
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
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 144,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.166,
            "isBoss": false
          },
          {
            "slot": 6,
            "generalId": "jia_xu",
            "name": "Giả Hủ",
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
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Vũ Đô, quân Ngụy vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Vũ Đô, quân Ngụy vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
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
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Hán Dương, quân Ngụy đánh úp hậu quân địch, đối đầu Mã Siêu.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Hán Dương, quân Ngụy đánh úp hậu quân địch, đối đầu Mã Siêu.",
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
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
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
        "name": "Boss — Gia Cát Lượng tại Lũng Hữu",
        "bossName": "Gia Cát Lượng",
        "description": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Lũng Hữu, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy trấn thủ Kỳ Sơn, Tư Mã Ý đối đầu Gia Cát Lượng bắc phạt. Tại Lũng Hữu, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Gia Cát Lượng.",
        "recommendedPower": 869200,
        "formationId": "arrow_head",
        "enemies": [
          {
            "slot": 0,
            "generalId": "fa_zheng",
            "name": "Pháp Chính",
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
            "generalId": "zhuge_liang",
            "name": "Gia Cát Lượng",
            "level": 148,
            "troopType": "strategist",
            "awakened": true,
            "statScale": 2.404,
            "isBoss": true
          },
          {
            "slot": 6,
            "generalId": "sun_quan",
            "name": "Tôn Quyền",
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
    "name": "Nhất Thống Phương Bắc",
    "era": "Chung cục thống nhất (234–280) — phía Ngụy",
    "description": "Tư Mã thị nắm Ngụy, nhất thống phương bắc, tiến tới diệt Ngô.",
    "stages": [
      {
        "id": "ch20_s1",
        "chapterId": "ch20",
        "name": "Thành Đô — Tiền Quân",
        "bossName": "Tôn Quyền",
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Thành Đô, quân Ngụy mở màn giao tranh, đối đầu Tôn Quyền.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Thành Đô, quân Ngụy mở màn giao tranh, đối đầu Tôn Quyền.",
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
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Miên Trúc, quân Ngụy chặn đứng cánh quân địch, đối đầu Trương Phi.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Miên Trúc, quân Ngụy chặn đứng cánh quân địch, đối đầu Trương Phi.",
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
        "bossName": "Lục Tốn",
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Giang Du, quân Ngụy đánh tan tiền quân địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Giang Du, quân Ngụy đánh tan tiền quân địch, đối đầu Lục Tốn.",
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
            "generalId": "jia_xu",
            "name": "Giả Hủ",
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
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Hán Trung, quân Ngụy phá vòng vây địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Hán Trung, quân Ngụy phá vòng vây địch, đối đầu Gia Cát Lượng.",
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
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
        "bossName": "Tôn Quyền",
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Lạc Dương, quân Ngụy truy kích tàn quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Lạc Dương, quân Ngụy truy kích tàn quân địch, đối đầu Tôn Quyền.",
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
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Trường An, quân Ngụy giữ vững trận địa, đối đầu Trương Phi.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Trường An, quân Ngụy giữ vững trận địa, đối đầu Trương Phi.",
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
        "bossName": "Lục Tốn",
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Kiến Nghiệp, quân Ngụy phản công cánh quân địch, đối đầu Lục Tốn.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Kiến Nghiệp, quân Ngụy phản công cánh quân địch, đối đầu Lục Tốn.",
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
            "generalId": "jia_xu",
            "name": "Giả Hủ",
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
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Kinh Châu, quân Ngụy vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Kinh Châu, quân Ngụy vây hãm doanh trại địch, đối đầu Gia Cát Lượng.",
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
            "generalId": "lu_zhi",
            "name": "Lư Thực",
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
        "bossName": "Tôn Quyền",
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Giao Châu, quân Ngụy đánh úp hậu quân địch, đối đầu Tôn Quyền.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Giao Châu, quân Ngụy đánh úp hậu quân địch, đối đầu Tôn Quyền.",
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
        "description": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Thiên Hạ, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Khương Duy.",
        "storyLine": "Quân Ngụy nhất thống phương bắc, tiến tới Thiên Hạ Quy Nhất. Tại Thiên Hạ, quân Ngụy đối đầu thủ lĩnh địch, đối đầu Khương Duy.",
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
            "generalId": "zhou_yu",
            "name": "Chu Du",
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
          "capturableGeneralId": "sima_yi",
          "captureChance": 0.25
        }
      }
    ]
  }
];

export const FACTION_CAMPAIGNS: Record<PlayerFaction, CampaignDef[]> = {
  wei: WEI_CAMPAIGNS,
  shu: SHU_CAMPAIGNS,
  wu: WU_CAMPAIGNS,
};

export const CAMPAIGNS: CampaignDef[] = WEI_CAMPAIGNS;

export const ALL_STAGES: StageDef[] = CAMPAIGNS.flatMap((c) => c.stages);

export function getCampaignsForFaction(faction?: PlayerFaction | null): CampaignDef[] {
  if (faction && FACTION_CAMPAIGNS[faction]) {
    return FACTION_CAMPAIGNS[faction];
  }
  return WEI_CAMPAIGNS;
}

export function getAllStagesForFaction(faction?: PlayerFaction | null): StageDef[] {
  return getCampaignsForFaction(faction).flatMap((c) => c.stages);
}

export function getStageById(stageId: string, faction?: PlayerFaction | null): StageDef | undefined {
  return getAllStagesForFaction(faction).find((s) => s.id === stageId);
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

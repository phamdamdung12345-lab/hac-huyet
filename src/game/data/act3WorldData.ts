import {
  Doorway,
  EnemyEntity,
  MapId,
  Platform,
  ShrineLocation,
  SpiritLantern,
  WorldItem,
} from '../types';
import { ACT2_Z5_ACT3_GATE_X, ACT2_Z5_SUMMIT_Y } from './act2WorldData';

// =====================================================================
// ACT 3 - ZONE 1: THÔN NHỎ & SƯỜN NÚI ĐỔ NÁT (X: 0 - 5800)
// =====================================================================
export const ACT3_Z1_WIDTH = 5800;
export const ACT3_Z1_HUB_START_X = 4200;
export const ACT3_Z1_SPAWN_X = 120;
export const ACT3_Z1_SPAWN_Y = 140;
export const ACT3_Z1_HUB_FLOOR_Y = 440;
export const ACT3_Z1_SHRINE_X = 4680;
export const ACT3_DUC_TRI_X = 4920;
export const ACT3_HUY_HOANG_X = 5180;
export const ACT3_MINH_DUC_X = 5460;
export const ACT3_Z1_EXIT_GATE_X = 5680;

export function getAct3Z1BaseY(x: number): number {
  if (x <= 240) return ACT3_Z1_SPAWN_Y;
  if (x >= ACT3_Z1_HUB_START_X) return ACT3_Z1_HUB_FLOOR_Y;
  const t = (x - 240) / (ACT3_Z1_HUB_START_X - 240);
  return ACT3_Z1_SPAWN_Y + t * (ACT3_Z1_HUB_FLOOR_Y - ACT3_Z1_SPAWN_Y);
}

export const ACT3_Z1_PLATFORMS: Platform[] = [
  // --- SEGMENT 1: SƯỜN NÚI ĐỔ NÁT (X: 0 - 4200) ---
  // Continuous descending stepped stone ruins (<= 24px step), rotted wood bridges over cloud ravines, and crumbling side ledges
  { x: 0, y: 140, w: 280, h: 200, kind: 'ground' },
  { x: 280, y: 158, w: 260, h: 200, kind: 'stone' },
  { x: 460, y: 118, w: 120, h: 10, kind: 'stone' }, // Side crumbling herb perch
  { x: 540, y: 176, w: 240, h: 200, kind: 'stone' },
  // Cloud Ravine I (780..1040)
  { x: 780, y: 194, w: 260, h: 12, kind: 'bridge' }, // Rotted mountain plank bridge
  { x: 1040, y: 212, w: 280, h: 200, kind: 'stone' },
  { x: 1200, y: 172, w: 140, h: 10, kind: 'stone' }, // Side crumbling ruin ledge (Chest)
  { x: 1320, y: 232, w: 260, h: 200, kind: 'stone' },
  // Cloud Ravine II (1580..1880)
  { x: 1580, y: 250, w: 130, h: 12, kind: 'bridge' },
  { x: 1770, y: 266, w: 110, h: 12, kind: 'bridge' },
  { x: 1880, y: 282, w: 300, h: 200, kind: 'stone' },
  { x: 2040, y: 240, w: 135, h: 10, kind: 'stone' }, // Side crumbling herb ledge
  { x: 2180, y: 302, w: 280, h: 200, kind: 'stone' },
  { x: 2460, y: 322, w: 280, h: 200, kind: 'stone' },
  // Cloud Ravine III (2740..3060)
  { x: 2740, y: 340, w: 135, h: 12, kind: 'bridge' },
  { x: 2935, y: 358, w: 125, h: 12, kind: 'bridge' },
  { x: 3060, y: 374, w: 280, h: 200, kind: 'stone' },
  { x: 3150, y: 328, w: 135, h: 10, kind: 'stone' }, // Side crumbling herb ledge
  { x: 3340, y: 392, w: 260, h: 200, kind: 'stone' },
  { x: 3600, y: 410, w: 180, h: 200, kind: 'stone' },
  // Village outskirts where 3 Tàn Quân Hỏa Mai prowl (X: 3780 - 4200)
  { x: 3780, y: 426, w: 230, h: 200, kind: 'stone' },
  { x: 4010, y: 440, w: 190, h: 200, kind: 'stone' },

  // --- SEGMENT 2: THÔN NHỎ ĐẦU THÀNH (X: 4200 - 5800) ---
  { x: ACT3_Z1_HUB_START_X, y: ACT3_Z1_HUB_FLOOR_Y, w: ACT3_Z1_WIDTH - ACT3_Z1_HUB_START_X, h: 200, kind: 'ground' },
  { x: 4420, y: 394, w: 160, h: 10, kind: 'bridge' }, // Mái hiên quán trà đầu thôn
  { x: 4840, y: 394, w: 170, h: 10, kind: 'bridge' }, // Mái hiên nhà Trưởng Thôn Đức Trí
  { x: 5110, y: 394, w: 160, h: 10, kind: 'bridge' }, // Mái hiên dược phòng Lương Y Huy Hoàng
  { x: 5155, y: 350, w: 110, h: 10, kind: 'bridge' }, // Gác phơi thảo dược trên cao
  { x: 5390, y: 394, w: 150, h: 10, kind: 'bridge' }, // Mái chòi canh cổng thành
];

// =====================================================================
// ACT 3 - ZONE 2: NGOẠI VI CHIẾN HÀO & PHÁO ĐÀI ĐÁ ONG (X: 0 - 10000)
// =====================================================================
export const ACT3_Z2_WIDTH = 10000;
export const ACT3_Z2_FLOOR_Y = 300;
export const ACT3_Z2_TRENCH_Y = 352;
export const ACT3_Z2_SPAWN_X = 140;
export const ACT3_Z2_SHRINE1_X = 420;
export const ACT3_Z2_MINIBOSS1_LEFT_X = 4780;
export const ACT3_Z2_MINIBOSS1_X = 5280;
export const ACT3_Z2_MINIBOSS1_RIGHT_X = 5540;
export const ACT3_Z2_SHRINE2_X = 6120;
export const ACT3_Z2_LE_THANH_HA_LEFT_X = 6840;
export const ACT3_Z2_LE_THANH_HA_X = 7240;
export const ACT3_Z2_LE_THANH_HA_RIGHT_X = 7580;
export const ACT3_Z2_MINIBOSS2_LEFT_X = 8760;
export const ACT3_Z2_MINIBOSS2_X = 9340;
export const ACT3_Z2_MINIBOSS2_RIGHT_X = 9660;
export const ACT3_Z2_COLOA_GATE_X = 9840;

export const ACT3_Z2_PLATFORMS: Platform[] = [
  // --- STAGE 1: CHIẾN HÀO PHÒNG TUYẾN TÂY (X: 0 - 2200) ---
  { x: 0, y: ACT3_Z2_FLOOR_Y, w: 920, h: 150, kind: 'ground' }, // Spawn & Lư Hương Chiến Hào Ngoại Vi
  // Sunken Earthen Trench I (920..1360) with stepped wooden exit planks
  { x: 920, y: ACT3_Z2_TRENCH_Y, w: 440, h: 110, kind: 'ground' },
  { x: 935, y: 326, w: 80, h: 10, kind: 'bridge' },
  { x: 1265, y: 326, w: 80, h: 10, kind: 'bridge' },
  { x: 990, y: 264, w: 130, h: 10, kind: 'bridge' },
  { x: 1160, y: 248, w: 140, h: 10, kind: 'bridge' },
  // Raised Laterite Bastion & Hidden Alcove I (1360..2200)
  { x: 1360, y: ACT3_Z2_FLOOR_Y, w: 840, h: 150, kind: 'ground' },
  { x: 1425, y: 262, w: 95, h: 10, kind: 'stone' }, // Step to bastion
  { x: 1520, y: 228, w: 165, h: 12, kind: 'stone' }, // Laterite bastion tier 1
  { x: 1700, y: 184, w: 160, h: 12, kind: 'stone' }, // Laterite bastion tier 2 (Chest)
  { x: 1880, y: 148, w: 140, h: 12, kind: 'stone' }, // Secret rocky alcove (Thảo Dược Bạch Cốt I)

  // --- STAGE 2: BÃI ĐẦM LẦY & PHÁO ĐÀI ĐÁ ONG NGOẠI VI (X: 2200 - 4760) ---
  // Marsh Trench Pocket II (2200..2860) — hides Thảo Dược Bạch Cốt II in marsh pocket
  { x: 2200, y: ACT3_Z2_TRENCH_Y, w: 660, h: 110, kind: 'ground' },
  { x: 2215, y: 326, w: 76, h: 10, kind: 'bridge' },
  { x: 2450, y: 326, w: 110, h: 10, kind: 'bridge' },
  { x: 2765, y: 326, w: 80, h: 10, kind: 'bridge' },
  { x: 2315, y: 274, w: 135, h: 10, kind: 'bridge' },
  { x: 2560, y: 266, w: 145, h: 10, kind: 'bridge' },
  // Laterite Artillery Redoubt (2860..3460)
  { x: 2860, y: ACT3_Z2_FLOOR_Y, w: 600, h: 150, kind: 'ground' },
  { x: 2990, y: 260, w: 100, h: 10, kind: 'stone' },
  { x: 3110, y: 228, w: 145, h: 12, kind: 'stone' },
  { x: 3260, y: 184, w: 150, h: 12, kind: 'stone' },
  { x: 3415, y: 148, w: 145, h: 12, kind: 'stone' }, // High Artillery Bastion (Thần Thiết Nguyên Khối)
  // Trench III (3460..4040)
  { x: 3460, y: ACT3_Z2_TRENCH_Y, w: 580, h: 110, kind: 'ground' },
  { x: 3475, y: 326, w: 80, h: 10, kind: 'bridge' },
  { x: 3945, y: 326, w: 80, h: 10, kind: 'bridge' },
  { x: 3580, y: 270, w: 135, h: 10, kind: 'bridge' },
  { x: 3770, y: 256, w: 140, h: 10, kind: 'bridge' },
  { x: 3630, y: 212, w: 130, h: 12, kind: 'stone' },
  { x: 3800, y: 176, w: 145, h: 12, kind: 'stone' },
  // Outer Approach to Bastion Plaza (4040..4760)
  { x: 4040, y: ACT3_Z2_FLOOR_Y, w: 720, h: 150, kind: 'ground' },
  { x: 4230, y: 260, w: 105, h: 10, kind: 'stone' },
  { x: 4350, y: 228, w: 145, h: 12, kind: 'stone' },
  { x: 4505, y: 184, w: 140, h: 12, kind: 'stone' },

  // --- STAGE 3: ĐẤU TRƯỜNG ĐỘI TRƯỞNG HỎA MAI & LƯ HƯƠNG PHÁO ĐÀI (X: 4760 - 6360) ---
  { x: 4760, y: ACT3_Z2_FLOOR_Y, w: 1600, h: 150, kind: 'ground' }, // Flat Plaza (4780..5540) + Shrine 2 (6120)
  { x: 5210, y: 258, w: 95, h: 10, kind: 'stone' }, // Bastion step
  { x: 5340, y: 216, w: 175, h: 12, kind: 'stone' }, // Raised sniper bastion shelf for Đội Trưởng Hỏa Mai

  // --- STAGE 4: HẦM ĐÁ & HOANG ĐỊA ĐỘC ĐẤU LÊ THANH HÀ (X: 6360 - 7720) ---
  { x: 6360, y: ACT3_Z2_TRENCH_Y, w: 400, h: 110, kind: 'ground' },
  { x: 6375, y: 326, w: 78, h: 10, kind: 'bridge' },
  { x: 6665, y: 326, w: 78, h: 10, kind: 'bridge' },
  { x: 6470, y: 274, w: 155, h: 10, kind: 'bridge' },
  { x: 6500, y: 228, w: 115, h: 12, kind: 'stone' },
  { x: 6600, y: 184, w: 110, h: 12, kind: 'stone' },
  { x: 6690, y: 148, w: 125, h: 12, kind: 'stone' }, // Hidden rocky alcove (Thảo Dược Bạch Cốt III)
  // Flat Duel Clearing for Lê Thanh Hà (6760..7720)
  { x: 6760, y: ACT3_Z2_FLOOR_Y, w: 960, h: 150, kind: 'ground' },
  { x: 6860, y: 256, w: 110, h: 10, kind: 'stone' },
  { x: 7500, y: 256, w: 110, h: 10, kind: 'stone' },

  // --- STAGE 5: HÀO ĐÁ ONG & ĐƯỜNG TIẾN CỔ LOA (X: 7720 - 10000) ---
  { x: 7720, y: ACT3_Z2_TRENCH_Y, w: 540, h: 110, kind: 'ground' },
  { x: 7735, y: 326, w: 80, h: 10, kind: 'bridge' },
  { x: 8165, y: 326, w: 80, h: 10, kind: 'bridge' },
  { x: 7855, y: 274, w: 135, h: 10, kind: 'bridge' },
  { x: 8030, y: 258, w: 140, h: 10, kind: 'bridge' },
  { x: 8260, y: ACT3_Z2_FLOOR_Y, w: 480, h: 150, kind: 'ground' },
  { x: 8335, y: 260, w: 95, h: 10, kind: 'stone' },
  { x: 8440, y: 228, w: 125, h: 12, kind: 'stone' },
  { x: 8560, y: 184, w: 125, h: 12, kind: 'stone' },
  { x: 8675, y: 148, w: 135, h: 12, kind: 'stone' }, // Upper bastion treasure ledge (Thần Thiết Nguyên Khối)
  // Flat Stone Cổ Loa Approach Plaza (8740..10000) for Thiết Giáp Thủ Thành & Cổ Loa Gate
  { x: 8740, y: ACT3_Z2_FLOOR_Y, w: ACT3_Z2_WIDTH - 8740, h: 150, kind: 'ground' },
  { x: 8810, y: 258, w: 110, h: 10, kind: 'stone' },
  { x: 9570, y: 258, w: 110, h: 10, kind: 'stone' },
];

// =====================================================================
// ACT 3 SHRINE LOCATIONS
// =====================================================================
export const ACT3_SHRINE_LOCATIONS: ShrineLocation[] = [
  {
    id: 'dau_thon',
    act: 3,
    mapId: 'act3_thon_nho',
    name: 'Lư Hương Đầu Thôn',
    zoneLabel: 'Hồi Ba · Thôn Nhỏ Đầu Thành',
    description:
      'Bát hương đất nung còn ấm khói trầm bên giếng đá đầu thôn, nơi dân lành nương náu cùng Trưởng Thôn Đức Trí và Lương Y Huy Hoàng.',
    targetX: ACT3_Z1_SHRINE_X - 24,
    targetY: ACT3_Z1_HUB_FLOOR_Y - 26,
    shrineX: ACT3_Z1_SHRINE_X,
    shrineY: ACT3_Z1_HUB_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'ngoai_vi_chien_hao',
    act: 3,
    mapId: 'act3_ngoai_vi',
    name: 'Lư Hương Chiến Hào Ngoại Vi',
    zoneLabel: 'Hồi Ba · Ngoại Vi Chiến Hào — Phòng Tuyến Tây',
    description:
      'Lư hương đặt sau bờ lũy đất đắp vội ở đầu chiến hào ngoại thành, điểm dừng chân giữa tiếng súng hỏa mai và mùi thuốc nổ khét lẹt.',
    targetX: ACT3_Z2_SHRINE1_X - 24,
    targetY: ACT3_Z2_FLOOR_Y - 26,
    shrineX: ACT3_Z2_SHRINE1_X,
    shrineY: ACT3_Z2_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'phao_dai_da_ong',
    act: 3,
    mapId: 'act3_ngoai_vi',
    name: 'Lư Hương Pháo Đài Đá Ong',
    zoneLabel: 'Hồi Ba · Pháo Đài Đá Ong',
    description:
      'Bát hương cổ đặt giữa sân đá ong sau khi phá vỡ hỏa lực phòng tuyến ngoài, mở đường tiến vào hoang địa Cổ Loa.',
    targetX: ACT3_Z2_SHRINE2_X - 24,
    targetY: ACT3_Z2_FLOOR_Y - 26,
    shrineX: ACT3_Z2_SHRINE2_X,
    shrineY: ACT3_Z2_FLOOR_Y,
    actAvailable: true,
  },
];

// =====================================================================
// ACT 3 SPIRIT LANTERNS (ĐÈN HỒN)
// =====================================================================
export const ACT3_SPIRIT_LANTERNS: SpiritLantern[] = [
  // Zone 1: Sườn Núi Đổ Nát chasm grapple chains
  { id: 'act3_z1_lantern_1', x: 910, y: 112, label: 'Đèn Hồn Khe Mây Tây', mapId: 'act3_thon_nho', kind: 'red' },
  { id: 'act3_z1_lantern_2', x: 1715, y: 168, label: 'Đèn Hồn Cầu Mục Trung', mapId: 'act3_thon_nho', kind: 'ghost' },
  { id: 'act3_z1_lantern_3', x: 2885, y: 254, label: 'Đèn Hồn Khe Đá Đông', mapId: 'act3_thon_nho', kind: 'bell' },

  // Zone 2: Ngoại Vi Chiến Hào & Pháo Đài Đá Ong overhead Đèn Hồn chains
  { id: 'act3_z2_lantern_1', x: 1120, y: 176, label: 'Đèn Hồn Chiến Hào Tây', mapId: 'act3_ngoai_vi', kind: 'red' },
  { id: 'act3_z2_lantern_2', x: 1785, y: 102, label: 'Đèn Hồn Lũy Đá Ong Tây', mapId: 'act3_ngoai_vi', kind: 'bell' },
  { id: 'act3_z2_lantern_3', x: 2510, y: 184, label: 'Đèn Hồn Bãi Đầm Lầy', mapId: 'act3_ngoai_vi', kind: 'ghost' },
  { id: 'act3_z2_lantern_4', x: 3330, y: 98, label: 'Đèn Hồn Đài Pháo Cổ', mapId: 'act3_ngoai_vi', kind: 'bell' },
  { id: 'act3_z2_lantern_5', x: 3745, y: 118, label: 'Đèn Hồn Hào Súng Hỏa Mai', mapId: 'act3_ngoai_vi', kind: 'red' },
  { id: 'act3_z2_lantern_6', x: 5415, y: 134, label: 'Đèn Hồn Đài Bắn Tỉa', mapId: 'act3_ngoai_vi', kind: 'bell' },
  { id: 'act3_z2_lantern_7', x: 6590, y: 112, label: 'Đèn Hồn Khe Đá Bạch Cốt', mapId: 'act3_ngoai_vi', kind: 'ghost' },
  { id: 'act3_z2_lantern_8', x: 7990, y: 174, label: 'Đèn Hồn Hào Đá Ong Đông', mapId: 'act3_ngoai_vi', kind: 'red' },
  { id: 'act3_z2_lantern_9', x: 8620, y: 96, label: 'Đèn Hồn Vọng Lâu Cổ Loa', mapId: 'act3_ngoai_vi', kind: 'bell' },
];

// =====================================================================
// ACT 3 DOORWAYS
// =====================================================================
export const ACT3_DOORWAYS: Doorway[] = [
  {
    id: 'door_dinh_tan_vien_to_thon_nho',
    mapId: 'act2_dinh_tan_vien',
    x: ACT2_Z5_ACT3_GATE_X,
    y: ACT2_Z5_SUMMIT_Y,
    targetMapId: 'act3_thon_nho',
    targetX: ACT3_Z1_SPAWN_X,
    targetY: ACT3_Z1_SPAWN_Y - 26,
    label: 'Xuống Sườn Núi Về Thôn Nhỏ',
    promptText: 'Xuống Triền Núi — Thôn Nhỏ',
    tone: 'amber',
  },
  {
    id: 'door_thon_nho_to_dinh_tan_vien',
    mapId: 'act3_thon_nho',
    x: 60,
    y: ACT3_Z1_SPAWN_Y,
    targetMapId: 'act2_dinh_tan_vien',
    targetX: 12400,
    targetY: ACT2_Z5_SUMMIT_Y - 26,
    label: 'Trở Lên Đỉnh Đền Tản Viên',
    promptText: 'Leo Ngược Lên — Đỉnh Đền Tản Viên',
    tone: 'amber',
  },
  {
    id: 'door_thon_nho_to_ngoai_vi',
    mapId: 'act3_thon_nho',
    x: ACT3_Z1_EXIT_GATE_X,
    y: ACT3_Z1_HUB_FLOOR_Y,
    targetMapId: 'act3_ngoai_vi',
    targetX: ACT3_Z2_SPAWN_X,
    targetY: ACT3_Z2_FLOOR_Y - 26,
    label: 'Cổng Thành Cổ Ra Ngoại Vi Chiến Hào',
    promptText: 'Mở Cổng — Ngoại Vi Chiến Hào',
    tone: 'crimson',
  },
  {
    id: 'door_ngoai_vi_to_thon_nho',
    mapId: 'act3_ngoai_vi',
    x: 60,
    y: ACT3_Z2_FLOOR_Y,
    targetMapId: 'act3_thon_nho',
    targetX: 5620,
    targetY: ACT3_Z1_HUB_FLOOR_Y - 26,
    label: 'Trở Về Thôn Nhỏ Đầu Thành',
    promptText: 'Quay Về — Thôn Nhỏ Đầu Thành',
    tone: 'amber',
  },
];

// =====================================================================
// ACT 3 ENEMIES & BOSSES
// =====================================================================
export function createAct3Enemies(
  doiTruongDefeated = false,
  thietGiapDefeated = false,
  leThanhHaDuelWon = false,
): EnemyEntity[] {
  const list: EnemyEntity[] = [];

  // --- ZONE 1 SEGMENT 1: SƯỜN NÚI ĐỔ NÁT (X: 0 - 4200) ---
  const z1ThachBinh = [
    { x: 410, y: 158 - 34, minX: 300, maxX: 520 },
    { x: 1460, y: 232 - 34, minX: 1340, maxX: 1560 },
    { x: 2600, y: 322 - 34, minX: 2480, maxX: 2720 },
  ];
  for (let i = 0; i < z1ThachBinh.length; i++) {
    const s = z1ThachBinh[i];
    list.push({
      id: `act3_z1_thach_binh_${i + 1}`,
      mapId: 'act3_thon_nho',
      type: 'thach_binh',
      name: 'Thạch Binh Sườn Núi',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 300,
      maxHp: 300,
      posture: 0,
      maxPosture: 150,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 're_da_ngan_nam',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.4,
    });
  }

  const z1SonYeu = [
    { x: 1180, y: 212 - 34, minX: 1060, maxX: 1300 },
    { x: 2030, y: 282 - 34, minX: 1900, maxX: 2160 },
    { x: 3200, y: 374 - 34, minX: 3080, maxX: 3320 },
  ];
  for (let i = 0; i < z1SonYeu.length; i++) {
    const s = z1SonYeu[i];
    list.push({
      id: `act3_z1_son_yeu_${i + 1}`,
      mapId: 'act3_thon_nho',
      type: 'son_yeu_gio_den',
      name: 'Sơn Yêu Gió Đen',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 255,
      maxHp: 255,
      posture: 0,
      maxPosture: 120,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'suong_mu_thao',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.55,
    });
  }

  const z1DaoSi = [
    { x: 680, y: 176 - 34, minX: 560, maxX: 760 },
    { x: 2320, y: 302 - 34, minX: 2200, maxX: 2440 },
    { x: 3480, y: 392 - 34, minX: 3360, maxX: 3580 },
  ];
  for (let i = 0; i < z1DaoSi.length; i++) {
    const s = z1DaoSi[i];
    list.push({
      id: `act3_z1_dao_si_${i + 1}`,
      mapId: 'act3_thon_nho',
      type: 'dao_si_sa_doa',
      name: 'Đạo Sĩ Sa Đọa',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 265,
      maxHp: 265,
      posture: 0,
      maxPosture: 115,
      state: 'idle',
      stateTimer: 0.4,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.65,
    });
  }

  // 3 Tàn Quân Hỏa Mai prowling the Village Outskirts (Đức Trí's quest targets!)
  const outskirtSpawns = [
    { id: 'act3_z1_outskirt_1', x: 3820, y: 426 - 32, minX: 3790, maxX: 3890 },
    { id: 'act3_z1_outskirt_2', x: 3960, y: 426 - 32, minX: 3900, maxX: 4000 },
    { id: 'act3_z1_outskirt_3', x: 4100, y: 440 - 32, minX: 4020, maxX: 4185 },
  ];
  for (let i = 0; i < outskirtSpawns.length; i++) {
    const s = outskirtSpawns[i];
    list.push({
      id: s.id,
      mapId: 'act3_thon_nho',
      type: 'tan_quan_hoa_mai',
      name: 'Tàn Quân Hỏa Mai',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 20,
      h: 32,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 260,
      maxHp: 260,
      posture: 0,
      maxPosture: 115,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.5,
    });
  }

  // --- ZONE 2: NGOẠI VI CHIẾN HÀO & PHÁO ĐÀI ĐÁ ONG (X: 0 - 10000) ---
  const z2TanQuan = [
    { x: 740, y: ACT3_Z2_FLOOR_Y - 32, minX: 620, maxX: 900 },
    { x: 1140, y: ACT3_Z2_TRENCH_Y - 32, minX: 1020, maxX: 1260 },
    { x: 2620, y: ACT3_Z2_TRENCH_Y - 32, minX: 2570, maxX: 2750 },
    { x: 3740, y: ACT3_Z2_TRENCH_Y - 32, minX: 3570, maxX: 3930 },
    { x: 4320, y: ACT3_Z2_FLOOR_Y - 32, minX: 4150, maxX: 4520 },
    { x: 7940, y: ACT3_Z2_TRENCH_Y - 32, minX: 7820, maxX: 8140 },
  ];
  for (let i = 0; i < z2TanQuan.length; i++) {
    const s = z2TanQuan[i];
    list.push({
      id: `act3_z2_tan_quan_${i + 1}`,
      mapId: 'act3_ngoai_vi',
      type: 'tan_quan_hoa_mai',
      name: 'Tàn Quân Hỏa Mai',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 20,
      h: 32,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 280,
      maxHp: 280,
      posture: 0,
      maxPosture: 125,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'hoa_u_lan' : 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.45,
    });
  }

  const z2ThietGiapCamVe = [
    { x: 1580, y: ACT3_Z2_FLOOR_Y - 38, minX: 1400, maxX: 1860 },
    { x: 3080, y: ACT3_Z2_FLOOR_Y - 38, minX: 2900, maxX: 3340 },
    { x: 4580, y: ACT3_Z2_FLOOR_Y - 38, minX: 4400, maxX: 4720 },
    { x: 6460, y: ACT3_Z2_FLOOR_Y - 38, minX: 6260, maxX: 6350 },
    { x: 8460, y: ACT3_Z2_FLOOR_Y - 38, minX: 8290, maxX: 8690 },
  ];
  for (let i = 0; i < z2ThietGiapCamVe.length; i++) {
    const s = z2ThietGiapCamVe[i];
    list.push({
      id: `act3_z2_cam_ve_${i + 1}`,
      mapId: 'act3_ngoai_vi',
      type: 'thiet_giap_cam_ve',
      name: 'Thiết Giáp Cấm Vệ',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 24,
      h: 38,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 380,
      maxHp: 380,
      posture: 0,
      maxPosture: 175,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 're_da_ngan_nam' : 'thao_duoc_bach_cot',
      dropAwarded: false,
      isElite: i === 2 || i === 4,
      shieldBlockActive: true,
      animTime: i * 0.6,
    });
  }

  const z2PhaoThu = [
    { x: 1775, y: 184 - 34, minX: 1715, maxX: 1845 },
    { x: 3330, y: 184 - 34, minX: 3275, maxX: 3395 },
    { x: 3870, y: 176 - 34, minX: 3815, maxX: 3930 },
    { x: 4570, y: 184 - 34, minX: 4515, maxX: 4630 },
    { x: 8500, y: 228 - 34, minX: 8450, maxX: 8555 },
  ];
  for (let i = 0; i < z2PhaoThu.length; i++) {
    const s = z2PhaoThu[i];
    list.push({
      id: `act3_z2_phao_thu_${i + 1}`,
      mapId: 'act3_ngoai_vi',
      type: 'phao_thu_sa_doa',
      name: 'Pháo Thủ Sa Đọa',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 24,
      h: 34,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 295,
      maxHp: 295,
      posture: 0,
      maxPosture: 130,
      state: 'idle',
      stateTimer: 0.4,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'suong_mu_thao' : 'huyet_duong_xi',
      dropAwarded: false,
      isElite: false,
      flintSparkTimer: 0,
      animTime: i * 0.5,
    });
  }

  // Mini-Boss 1: Đội Trưởng Hỏa Mai Sa Đọa
  if (!doiTruongDefeated) {
    list.push({
      id: 'boss_doi_truong_hoa_mai',
      mapId: 'act3_ngoai_vi',
      type: 'doi_truong_hoa_mai',
      name: 'Đội Trưởng Hỏa Mai Sa Đọa',
      x: ACT3_Z2_MINIBOSS1_X,
      y: ACT3_Z2_FLOOR_Y - 52,
      vx: 0,
      vy: 0,
      w: 32,
      h: 52,
      facing: -1,
      spawnX: ACT3_Z2_MINIBOSS1_X,
      spawnY: ACT3_Z2_FLOOR_Y - 52,
      patrolMinX: ACT3_Z2_MINIBOSS1_LEFT_X + 20,
      patrolMaxX: ACT3_Z2_MINIBOSS1_RIGHT_X - 36,
      hp: 4100,
      maxHp: 4100,
      posture: 0,
      maxPosture: 260,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      comboSwingIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'huyet_duong_xi',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'dthm_volley',
      phase2Triggered: false,
      perilousWarning: false,
      flintSparkTimer: 0,
      animTime: 0,
    });
  }

  // Duelist Encounter: Nữ Samurai Lê Thanh Hà
  list.push({
    id: 'npc_boss_le_thanh_ha',
    mapId: 'act3_ngoai_vi',
    type: 'le_thanh_ha',
    name: 'Lê Thanh Hà — Kiếm Sĩ Lữ Hành',
    x: ACT3_Z2_LE_THANH_HA_X,
    y: ACT3_Z2_FLOOR_Y - 35,
    vx: 0,
    vy: 0,
    w: 22,
    h: 35,
    facing: -1,
    spawnX: ACT3_Z2_LE_THANH_HA_X,
    spawnY: ACT3_Z2_FLOOR_Y - 35,
    patrolMinX: ACT3_Z2_LE_THANH_HA_LEFT_X + 20,
    patrolMaxX: ACT3_Z2_LE_THANH_HA_RIGHT_X - 30,
    hp: 3600,
    maxHp: 3600,
    posture: 0,
    maxPosture: 230,
    state: 'idle',
    stateTimer: 0,
    attackIndex: 0,
    comboSwingIndex: 0,
    attackHasHit: false,
    hitFlashTimer: 0,
    staggerTimer: 0,
    postureDecayDelay: 0,
    dropHerb: 'hoa_u_lan',
    dropAwarded: false,
    isElite: true,
    isBoss: !leThanhHaDuelWon,
    bossMove: 'lth_dual_flash',
    phase2Triggered: false,
    perilousWarning: false,
    duelSparring: !leThanhHaDuelWon,
    duelYielded: leThanhHaDuelWon,
    animTime: 0,
  });

  // Mini-Boss 2: Thiết Giáp Thủ Thành
  if (!thietGiapDefeated) {
    list.push({
      id: 'boss_thiet_giap_thu_thanh',
      mapId: 'act3_ngoai_vi',
      type: 'thiet_giap_thu_thanh',
      name: 'Thiết Giáp Thủ Thành',
      x: ACT3_Z2_MINIBOSS2_X,
      y: ACT3_Z2_FLOOR_Y - 60,
      vx: 0,
      vy: 0,
      w: 38,
      h: 60,
      facing: -1,
      spawnX: ACT3_Z2_MINIBOSS2_X,
      spawnY: ACT3_Z2_FLOOR_Y - 60,
      patrolMinX: ACT3_Z2_MINIBOSS2_LEFT_X + 20,
      patrolMaxX: ACT3_Z2_MINIBOSS2_RIGHT_X - 42,
      hp: 4800,
      maxHp: 4800,
      posture: 0,
      maxPosture: 310,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      comboSwingIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 're_da_ngan_nam',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'tgtt_halberd_sweep',
      phase2Triggered: false,
      perilousWarning: false,
      shieldBlockActive: false,
      animTime: 0,
    });
  }

  return list;
}

// =====================================================================
// ACT 3 WORLD ITEMS (HIDDEN HERBS & UPGRADE CHESTS)
// =====================================================================
export function createAct3WorldItems(): WorldItem[] {
  return [
    // Zone 1: Sườn Núi Đổ Nát side exploration rewards
    {
      id: 'act3_z1_herb_hoa_u_lan',
      mapId: 'act3_thon_nho',
      kind: 'herb_drop',
      herbId: 'hoa_u_lan',
      x: 520,
      y: 118 - 10,
      label: 'Hoa U Lan Sườn Núi',
      collected: false,
      quantity: 1,
    },
    {
      id: 'act3_z1_chest_khoi_lon',
      mapId: 'act3_thon_nho',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 1270,
      y: 172 - 14,
      label: 'Rương Phế Tích Sườn Núi (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'act3_z1_herb_re_da',
      mapId: 'act3_thon_nho',
      kind: 'herb_drop',
      herbId: 're_da_ngan_nam',
      x: 2105,
      y: 240 - 10,
      label: 'Rễ Đa Ngàn Năm Vách Đá',
      collected: false,
      quantity: 1,
    },
    {
      id: 'act3_z1_herb_suong_mu',
      mapId: 'act3_thon_nho',
      kind: 'herb_drop',
      herbId: 'suong_mu_thao',
      x: 3215,
      y: 328 - 10,
      label: 'Sương Mù Thảo Khe Mây',
      collected: false,
      quantity: 1,
    },

    // Zone 2: 3 Hidden Thảo Dược Bạch Cốt Nodes (for Lương Y Huy Hoàng's quest)
    {
      id: 'act3_z2_herb_bach_cot_1',
      mapId: 'act3_ngoai_vi',
      kind: 'herb_drop',
      herbId: 'thao_duoc_bach_cot',
      x: 1945,
      y: 148 - 10,
      label: 'Thảo Dược Bạch Cốt (Hốc Đá Lũy Tây)',
      collected: false,
      quantity: 1,
    },
    {
      id: 'act3_z2_herb_bach_cot_2',
      mapId: 'act3_ngoai_vi',
      kind: 'herb_drop',
      herbId: 'thao_duoc_bach_cot',
      x: 2520,
      y: ACT3_Z2_TRENCH_Y - 10,
      label: 'Thảo Dược Bạch Cốt (Hào Đầm Lầy)',
      collected: false,
      quantity: 1,
    },
    {
      id: 'act3_z2_herb_bach_cot_3',
      mapId: 'act3_ngoai_vi',
      kind: 'herb_drop',
      herbId: 'thao_duoc_bach_cot',
      x: 6740,
      y: 148 - 10,
      label: 'Thảo Dược Bạch Cốt (Hốc Đá Hoang Địa)',
      collected: false,
      quantity: 1,
    },

    // Zone 2: Upgrade Chests
    {
      id: 'act3_z2_chest_khoi_lon',
      mapId: 'act3_ngoai_vi',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 1775,
      y: 184 - 14,
      label: 'Rương Lũy Đá Ong Tây (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'act3_z2_chest_nguyen_khoi_1',
      mapId: 'act3_ngoai_vi',
      kind: 'ruong_than_thiet_nguyen_khoi',
      x: 3485,
      y: 148 - 14,
      label: 'Rương Đài Pháo Đá Ong (Thần Thiết Nguyên Khối)',
      collected: false,
    },
    {
      id: 'act3_z2_chest_nguyen_khoi_2',
      mapId: 'act3_ngoai_vi',
      kind: 'ruong_than_thiet_nguyen_khoi',
      x: 8740,
      y: 148 - 14,
      label: 'Rương Vọng Lâu Cổ Loa (Thần Thiết Nguyên Khối)',
      collected: false,
    },
  ];
}

// =====================================================================
// ACT 3 ZONE LABEL LOOKUP (ZERO DIGITS)
// =====================================================================
export function getAct3ZoneForMapAndX(mapId: MapId, x: number) {
  if (mapId === 'act3_thon_nho') {
    if (x < ACT3_Z1_HUB_START_X) {
      return {
        name: 'Sườn Núi Đổ Nát',
        subtitle: 'Hồi Ba · Đường Đá Cổ Đổ Nát Xuống Thôn Nhỏ',
      };
    }
    return {
      name: 'Thôn Nhỏ Đầu Thành',
      subtitle: 'Hồi Ba · Chốn Nương Thân Tạm Bợ Dưới Chân Thành Cổ',
    };
  }
  if (mapId === 'act3_ngoai_vi') {
    if (x < 2200) {
      return {
        name: 'Ngoại Vi Chiến Hào — Phòng Tuyến Tây',
        subtitle: 'Hồi Ba · Lư Hương Chiến Hào & Lũy Đá Ong Tây',
      };
    }
    if (x < 4760) {
      return {
        name: 'Ngoại Vi Chiến Hào — Bãi Đầm Lầy Pháo Đài',
        subtitle: 'Hồi Ba · Hào Đầm Lầy & Đài Pháo Đá Ong Tầng Cao',
      };
    }
    if (x < 6360) {
      return {
        name: 'Pháo Đài Đá Ong — Sân Bắn Tỉa',
        subtitle: 'Hồi Ba · Đội Trưởng Hỏa Mai Sa Đọa & Lư Hương Pháo Đài',
      };
    }
    if (x < 7720) {
      return {
        name: 'Hoang Địa Ngoại Thành — Bãi Hoa Rơi',
        subtitle: 'Hồi Ba · Kiếm Đạo Độc Hành Lê Thanh Hà',
      };
    }
    return {
      name: 'Đường Tiến Thành Cổ Loa',
      subtitle: 'Hồi Ba · Thiết Giáp Thủ Thành & Cổng Thành Cổ Loa',
    };
  }
  return null;
}

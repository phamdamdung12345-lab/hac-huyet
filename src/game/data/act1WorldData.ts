import {
  Doorway,
  EnemyEntity,
  LavaZone,
  LightningHazard,
  MapId,
  MudZone,
  Platform,
  ShrineLocation,
  SpiritLantern,
  WorldItem,
} from '../types';

export const WORLD_WIDTH = 12720;
export const VIRTUAL_WIDTH = 480;
export const VIRTUAL_HEIGHT = 270;
export const GROUND_Y = 224;
export const BRIDGE_UPPER_Y = 132;


// Spacious Sub-Area Dimensions (Watchtower 1400x1100, Crypt 2200x750)
export const WATCHTOWER_WIDTH = 1400;
export const WATCHTOWER_HEIGHT = 1100;
export const WATCHTOWER_FLOOR_Y = 1020;
export const WATCHTOWER_ROOF_Y = 180;
export const WATCHTOWER_LEVER_X = 1235;
export const WATCHTOWER_LEVER_Y = 180;

export const CRYPT_WIDTH = 2200;
export const CRYPT_HEIGHT = 750;
export const CRYPT_ENTRY_Y = 220;
export const CRYPT_FLOOR_Y = 600;

// Zone 1 landmarks (X: 0 - 3600) — 100% preserved intact!
export const ALTAR_X = 148;
export const LENH_BAI_X = 285;
export const GATE_X = 660;
export const CHEST_X = 3230;
export const SHRINE_X = 3370;
export const PORTAL_X = 3530; // Open Tam Quan Gateway connecting Zone 1 -> Zone 2

// Zone 2 landmarks (X: 3600 - 8200) — Multi-dimensional vertical remake (no lower shortcut pillar)
export const ZONE2_CHEST_THAN_THIET_X = 4420;
export const WATCHTOWER_DOOR_X = 4595; // Enterable arched stone doorway -> Tháp Canh Vong Hồn
export const CRYPT_DOOR_X = 5620; // Enterable arched stone doorway -> Hầm Mộ Bỉ Ngạn
export const UPPER_BRIDGE_GATE_X = 6385; // Raised by pulling the lever atop Tháp Canh Vong Hồn
export const SHRINE2_X = 6700; // Lư Hương Đầu Cầu
export const BRIDGE_GATE_X = 6840; // Locked iron gate opened by Chìa Khóa Cầu Nại Hà
export const FOG_GATE_LEFT_X = 6920;
export const MANH_BA_X = 7500;
export const FOG_GATE_RIGHT_X = 8020;
export const PORTAL_ZONE3_X = 8140; // Open archway leading seamlessly into Zone 3

// Zone 3 landmarks (X: 8200 - 12600, Y: -1000 to +1400) — Vực Vạn Trượng & Nam Thiên Môn Rơi Rụng
export const ZONE3_START_X = 8200;
export const PIT1_MIN_X = 8800;
export const PIT1_MAX_X = 9600;
export const PIT1_FLOOR_Y = 1250;
export const PIT1_CHEST_X = 9220;
export const PIT2_MIN_X = 10000;
export const PIT2_MAX_X = 10900;
export const PIT2_FLOOR_Y = 1350;
export const PIT2_CHEST_X = 10520;
export const PIT2_LEVER_X = 10720;
export const PIT2_LEVER_Y = PIT2_FLOOR_Y;
export const SHRINE3_X = 11100; // Lư Hương Chân Cổng Trời
export const SHRINE3_Y = -450;
export const NAM_THIEN_GATE_X = 11340; // Unlocked by Chìa Khóa Nam Thiên Môn
export const POETRY_STATUE_X = 11320; // Bia Tượng Đá Cổ khắc thơ Hán Việt ngay trước cổng Nam Thiên Môn
export const NAM_THIEN_ARENA_Y = -450;
export const ZONE3_FOG_LEFT_X = 11420;
export const ZONE3_FOG_RIGHT_X = 12520;
export const NGUU_DAU_X = 11920;
export const MA_DIEN_X = 12180;
export const NAM_THIEN_PORTAL_X = 12550;
export const OLD_MAN_NPC_X = 12370; // Ông Lão Quét Lá bí ẩn xuất hiện trước Nam Thiên Môn sau khi Song Trùm gục ngã
export const DIEN_PHAN_XET_SHRINE_X = 11980; // Lư Hương Điện Phán Xét (trồi lên sau khi Song Hộ Pháp Ngưu – Mã gục ngã)

// Zone 3 Deep Abyssal Fire Biome: Huyết Hỏa Địa Ngục (Y: +1350 -> +2400)
export const KNIGHT_NPC_X = 10110;
export const KNIGHT_NPC_Y = 1500;
export const INFERNO_FLOOR_Y = 2300;
export const HUYET_MA_ARENA_MIN_X = 10100;
export const HUYET_MA_ARENA_MAX_X = 11080;
export const HUYET_MA_X = 10740;
export const HUYET_MA_BITE_HEAL = 120;
export const LAVA_BURN_HP_RATIO = 0.25; // Falling into Sông Lửa Âm Ti deals 25% Max HP burn
export const BLACK_FIRE_BURN_DURATION_SEC = 5.0; // 5s "Bỏng Hắc Hỏa" debuff
export const BLACK_FIRE_STAMINA_MULT = 0.6; // -40% Stamina regen during Bỏng Hắc Hỏa
export const LAVA_RESPAWN_INVULN_SEC = 1.0; // 1.0s invulnerability frames upon safe ledge teleport

export const PLAYER_SPAWN_X = 112;
export const PLAYER_SPAWN_Y = GROUND_Y - 26;

export const ZONE3_CHEST_GIAP_TRAN_NAM_X = PIT1_CHEST_X;

export const ACT1_SHRINE_LOCATIONS: ShrineLocation[] = [
  {
    id: 'dai_phan_xet',
    act: 1,
    mapId: 'main',
    name: 'Đài Phán Xét Đổ Nát',
    zoneLabel: 'Hồi 1 · Chân Ngai Diêm La',
    description:
      'Nơi ngai vàng Thập Điện Diêm Vương bị xiềng Kim Quang giam cầm và thanh Huyết Linh Đao thức tỉnh.',
    targetX: ALTAR_X - 18,
    shrineX: SHRINE_X,
    actAvailable: true,
  },
  {
    id: 'bo_song_vong_xuyen',
    act: 1,
    mapId: 'main',
    name: 'Bờ Sông Cạn Vong Xuyên',
    zoneLabel: 'Hồi 1 · Lư Hương Chấp Niệm',
    description:
      'Bờ sông cạn khô phủ đầy tro tàn và cánh Bỉ Ngạn, ngay trước Tam Quan dẫn sang Bờ Hoa Bỉ Ngạn.',
    targetX: SHRINE_X - 24,
    shrineX: SHRINE_X,
    actAvailable: true,
  },
  {
    id: 'cau_nai_ha',
    act: 1,
    mapId: 'main',
    name: 'Lư Hương Đầu Cầu',
    zoneLabel: 'Hồi 1 · Cầu Nại Hà Đổ Nát',
    description:
      'Bát hương cổ đặt nơi đầu cầu đá vỡ, ngay trước cánh cổng sắt dẫn vào điện vạc canh của Mạnh Bà.',
    targetX: SHRINE2_X - 24,
    targetY: GROUND_Y - 26,
    shrineX: SHRINE2_X,
    shrineY: GROUND_Y,
    actAvailable: true,
  },
  {
    id: 'chan_cong_troi',
    act: 1,
    mapId: 'main',
    name: 'Lư Hương Chân Cổng Trời',
    zoneLabel: 'Hồi 1 · Nam Thiên Môn Rơi Rụng',
    description:
      'Ngọn lửa chấp niệm cuối cùng nơi thềm đá mây vỡ, ngay trước Cổng Ngọc dẫn tới Ngưu Đầu – Mã Diện (Hắc Hóa).',
    targetX: SHRINE3_X - 26,
    targetY: SHRINE3_Y - 26,
    shrineX: SHRINE3_X,
    shrineY: SHRINE3_Y,
    actAvailable: true,
  },
  {
    id: 'dien_phan_xet',
    act: 1,
    mapId: 'main',
    name: 'Lư Hương Điện Phán Xét',
    zoneLabel: 'Hồi 1 · Đấu Trường Nam Thiên Môn',
    description:
      'Ngọn lửa chấp niệm trồi lên từ nền đá vỡ giữa Điện Phán Xét sau khi Song Hộ Pháp Ngưu – Mã gục ngã.',
    targetX: DIEN_PHAN_XET_SHRINE_X - 24,
    targetY: NAM_THIEN_ARENA_Y - 26,
    shrineX: DIEN_PHAN_XET_SHRINE_X,
    shrineY: NAM_THIEN_ARENA_Y,
    actAvailable: true,
  },
];

export const ZONES = [
  {
    minX: 0,
    maxX: 700,
    name: 'Đài Phán Xét Đổ Nát',
    subtitle: 'Ngai Vàng Diêm La Bị Xiềng Xích',
  },
  {
    minX: 700,
    maxX: 1600,
    name: 'Sảnh Đá Vỡ',
    subtitle: 'Tàn Tích Cổng Điện Thập Điện',
  },
  {
    minX: 1600,
    maxX: 2700,
    name: 'Hành Lang Xiềng Xích',
    subtitle: 'Nơi Quỷ Sai Thử Thách Đao Thế',
  },
  {
    minX: 2700,
    maxX: 3600,
    name: 'Bờ Sông Cạn Vong Xuyên',
    subtitle: 'Đầm Lầy Trầm Luân & Lư Hương Chấp Niệm',
  },
  {
    minX: 3600,
    maxX: 4800,
    name: 'Bờ Hoa Bỉ Ngạn',
    subtitle: 'Khu Vực 2 · Đồng Huyết Hoa & Cổng Tháp Canh',
  },
  {
    minX: 4800,
    maxX: 6800,
    name: 'Cầu Nại Hà Đổ Nát',
    subtitle: 'Khu Vực 2 · Tầng Cầu Trên, Móc Câu Đèn Hồn & Lối Xuống Hầm Mộ',
  },
  {
    minX: 6800,
    maxX: 8200,
    name: 'Đầu Cầu Bên Kia — Vạc Canh Vong Tình',
    subtitle: 'Khu Vực 2 · Lãnh Địa Mạnh Bà (Biến Dị)',
  },
  {
    minX: 8200,
    maxX: 9700,
    name: 'Vực Vạn Trượng — Hầm Vực Xích Quỷ',
    subtitle: 'Khu Vực 3 · Hố Sâu 1, Móc Câu 5 Đèn Hồn & Sét Trời',
  },
  {
    minX: 9700,
    maxX: 10940,
    name: 'Khe Nứt Vong Hồn & Đàn Tế Cổng Trời',
    subtitle: 'Khu Vực 3 · Hố Sâu 2, Đèn Hồn Xanh Lập Lòe & Quỷ Sai Hắc Ám',
  },
  {
    minX: 10940,
    maxX: 11400,
    name: 'Thềm Đá Chân Cổng Trời',
    subtitle: 'Khu Vực 3 · Lư Hương Chân Cổng Trời & Cổng Ngọc Nam Thiên Môn',
  },
  {
    minX: 11400,
    maxX: 12650,
    name: 'Nam Thiên Môn Rơi Rụng',
    subtitle: 'Khu Vực 3 · Lãnh Địa Song Trùm Ngưu Đầu – Mã Diện (Hắc Hóa)',
  },
];

// Enterable Background Stone Archway Doorways (0.25s seamless interior sub-area transitions)
export const DOORWAYS: Doorway[] = [
  {
    id: 'door_watchtower_in',
    mapId: 'main',
    x: WATCHTOWER_DOOR_X,
    y: GROUND_Y,
    targetMapId: 'watchtower',
    targetX: 150,
    targetY: WATCHTOWER_FLOOR_Y - 26,
    label: 'Tháp Canh Vong Hồn',
    promptText: 'Bước Vào — Tháp Canh Vong Hồn',
    tone: 'amber',
  },
  {
    id: 'door_watchtower_out',
    mapId: 'watchtower',
    x: 150,
    y: WATCHTOWER_FLOOR_Y,
    targetMapId: 'main',
    targetX: WATCHTOWER_DOOR_X - 8,
    targetY: GROUND_Y - 26,
    label: 'Trở Ra Bờ Hoa Bỉ Ngạn',
    promptText: 'Rời Khỏi Tháp',
    tone: 'amber',
  },
  {
    id: 'door_crypt_in',
    mapId: 'main',
    x: CRYPT_DOOR_X,
    y: GROUND_Y,
    targetMapId: 'crypt',
    targetX: 120,
    targetY: CRYPT_ENTRY_Y - 26,
    label: 'Hầm Mộ Bỉ Ngạn',
    promptText: 'Bước Vào — Hầm Mộ Bỉ Ngạn (Địa Đạo Ngầm)',
    tone: 'jade',
  },
  {
    id: 'door_crypt_out',
    mapId: 'crypt',
    x: 120,
    y: CRYPT_ENTRY_Y,
    targetMapId: 'main',
    targetX: CRYPT_DOOR_X - 8,
    targetY: GROUND_Y - 26,
    label: 'Trở Lên Gầm Cầu Nại Hà',
    promptText: 'Rời Khỏi Hầm Mộ',
    tone: 'jade',
  },
];

// MAIN WORLD PLATFORMS (Zone 1 preserved + Zone 2 multi-tier + Zone 3 Abyssal Pits & Shattered Heavenly Ruins)
export const PLATFORMS: Platform[] = [
  // Continuous main floor across Zone 1, Zone 2, and Zone 3 west rim up to Hố Sâu 1 (X: 0 -> 8680)
  { x: 0, y: GROUND_Y, w: 8680, h: 60, kind: 'ground' },

  // Zone 1 broken stone platforms (100% preserved)
  { x: 785, y: 186, w: 72, h: 10, kind: 'stone' },
  { x: 915, y: 158, w: 86, h: 10, kind: 'stone' },
  { x: 1060, y: 182, w: 68, h: 10, kind: 'stone' },
  { x: 1290, y: 176, w: 96, h: 10, kind: 'stone' },
  { x: 1455, y: 152, w: 74, h: 10, kind: 'stone' },
  { x: 1740, y: 174, w: 70, h: 10, kind: 'stone' },
  { x: 2490, y: 178, w: 82, h: 10, kind: 'stone' },
  { x: 2815, y: 192, w: 56, h: 9, kind: 'bridge' },
  { x: 2985, y: 186, w: 64, h: 9, kind: 'bridge' },
  { x: 3110, y: 194, w: 54, h: 9, kind: 'bridge' },

  // Zone 2A: Bờ Hoa Bỉ Ngạn (X: 3600 - 4800) — Multi-tiered ruins rising toward Watchtower roof
  { x: 3585, y: 204, w: 68, h: 10, kind: 'stone' },
  { x: 3670, y: 214, w: 62, h: 10, kind: 'stone' },
  { x: 3920, y: 172, w: 76, h: 10, kind: 'stone' },
  { x: 4075, y: 142, w: 124, h: 10, kind: 'stone' }, // Elevated Archer #1 perch
  { x: 4255, y: 96, w: 96, h: 10, kind: 'stone' }, // High ruined bell-arch ledge
  { x: 4415, y: 54, w: 112, h: 10, kind: 'bridge' }, // High sky-walk leading toward Watchtower eaves
  { x: 4380, y: 184, w: 58, h: 10, kind: 'stone' },

  // Ascent stairs onto Upper Tier — Mặt Cầu Nại Hà (y = 132)
  { x: 4700, y: 192, w: 56, h: 10, kind: 'bridge' },
  { x: 4760, y: 162, w: 60, h: 10, kind: 'bridge' },

  // Zone 2B Mid-Tier: Mặt Cầu Nại Hà Đổ Nát — 4 Marble Spans separated by 3 abyssal gaps
  { x: 4820, y: BRIDGE_UPPER_Y, w: 340, h: 14, kind: 'bridge' }, // Span 1
  { x: 5320, y: BRIDGE_UPPER_Y, w: 360, h: 14, kind: 'bridge' }, // Span 2
  { x: 5850, y: BRIDGE_UPPER_Y, w: 360, h: 14, kind: 'bridge' }, // Span 3
  { x: 6380, y: BRIDGE_UPPER_Y, w: 230, h: 14, kind: 'bridge' }, // Span 4 (Bridgehead behind Upper Bridge Gate)

  // Zone 2B High-Tier Crumbling Bridge Arches & Roof Spires (Y: 36 down to -58!)
  { x: 5000, y: 72, w: 92, h: 10, kind: 'stone' },
  { x: 5410, y: 48, w: 120, h: 10, kind: 'bridge' }, // Upper arch sniper platform (Archer #2)
  { x: 5620, y: -12, w: 116, h: 10, kind: 'bridge' }, // High spire roof!
  { x: 5940, y: 42, w: 132, h: 10, kind: 'bridge' },
  { x: 6150, y: -38, w: 110, h: 10, kind: 'stone' }, // Overlooking roof perch above Bridgehead!

  // Descent steps from Bridgehead down to Lư Hương Đầu Cầu (X: 6700)
  { x: 6575, y: 164, w: 54, h: 10, kind: 'bridge' },
  { x: 6620, y: 194, w: 54, h: 10, kind: 'bridge' },

  // Lower Bank stepping stones (Zone 2 shortcut pillar & ramp completely removed)
  { x: 5095, y: 186, w: 56, h: 9, kind: 'stone' },
  { x: 5740, y: 188, w: 60, h: 9, kind: 'stone' },
  { x: 6155, y: 186, w: 58, h: 9, kind: 'stone' },

  // =====================================================================
  // ZONE 3: VỰC VẠN TRƯỢNG & NAM THIÊN MÔN RƠI RỤNG (X: 8200 - 12600, Y: -1000 to +1400)
  // =====================================================================

  // Zone 3 West Approach Ruins (X: 8200 - 8680) rising toward Upper Heavenly Bell Ruins
  { x: 8260, y: 162, w: 96, h: 12, kind: 'stone' },
  { x: 8375, y: 92, w: 110, h: 12, kind: 'bridge' },
  { x: 8495, y: 18, w: 118, h: 12, kind: 'stone' },
  { x: 8560, y: -62, w: 130, h: 12, kind: 'bridge' }, // Launch ledge for Upper Heavenly Bronze Bells!

  // Upper Shattered Heavenly Gate Ruins (Y: -140 up to -450, linked by Đèn Hồn Chuông Đồng!)
  { x: 8940, y: -140, w: 155, h: 14, kind: 'bridge' }, // Sky Ruin Island 1
  { x: 9420, y: -225, w: 165, h: 14, kind: 'bridge' }, // Sky Ruin Island 2 (Overlooking Pit 1)
  { x: 9910, y: -310, w: 160, h: 14, kind: 'bridge' }, // Sky Ruin Island 3 (Lightning Chasm Overlook)
  { x: 10440, y: -385, w: 175, h: 14, kind: 'bridge' }, // Sky Ruin Island 4 (Before Chân Cổng Trời)

  // HỐ SÂU 1: HẦM VỰC XÍCH QUỶ (X: 8800 - 9600, Y: +1250 deep, step <= 80px)
  { x: 8740, y: PIT1_FLOOR_Y, w: 920, h: 150, kind: 'ground' }, // Pit 1 Abyssal Floor (2 Quỷ Sai + Chest)
  { x: 8735, y: 295, w: 135, h: 12, kind: 'stone' },
  { x: 8910, y: 375, w: 145, h: 12, kind: 'stone' },
  { x: 8765, y: 455, w: 140, h: 12, kind: 'stone' },
  { x: 8960, y: 535, w: 170, h: 12, kind: 'bridge' }, // Archer #1 perch in Pit 1
  { x: 8785, y: 615, w: 145, h: 12, kind: 'stone' },
  { x: 8975, y: 695, w: 150, h: 12, kind: 'stone' },
  { x: 9170, y: 775, w: 165, h: 12, kind: 'bridge' }, // Archer #2 perch in Pit 1
  { x: 8965, y: 855, w: 155, h: 12, kind: 'stone' },
  { x: 8795, y: 935, w: 150, h: 12, kind: 'stone' },
  { x: 8995, y: 1015, w: 160, h: 12, kind: 'stone' },
  { x: 9215, y: 1095, w: 155, h: 12, kind: 'stone' },
  { x: 9040, y: 1175, w: 160, h: 12, kind: 'stone' },
  // Pit 1 East Side Safety Catch Ledges tucked cleanly against the east wall (clear of zig-zag lantern shaft)
  { x: 9545, y: 1020, w: 72, h: 12, kind: 'stone' },
  { x: 9545, y: 785, w: 72, h: 12, kind: 'stone' },
  { x: 9545, y: 550, w: 72, h: 12, kind: 'stone' },
  { x: 9545, y: 335, w: 72, h: 12, kind: 'stone' },

  // Central Cliff Ridge between Hố Sâu 1 and Hố Sâu 2 (X: 9580 - 9960, Y: 224)
  { x: 9580, y: GROUND_Y, w: 380, h: 60, kind: 'ground' },
  { x: 9690, y: 145, w: 110, h: 12, kind: 'stone' },
  { x: 9810, y: 65, w: 115, h: 12, kind: 'stone' },

  // HỐ SÂU 2: KHE NỨT VONG HỒN & ĐÀN TẾ CỔNG TRỜI (X: 10000 - 10900, Y: +1350 deep)
  // Split floor leaving a 190px descent chasm (X: 10125..10315) down into Huyết Hỏa Địa Ngục!
  { x: 9960, y: PIT2_FLOOR_Y, w: 165, h: 48, kind: 'ground' }, // Pit 2 West Rim Ledge
  { x: 10315, y: PIT2_FLOOR_Y, w: 625, h: 48, kind: 'ground' }, // Pit 2 East Chamber (Quỷ Sai Hắc Ám + Key + Lever)
  { x: 9985, y: 300, w: 140, h: 12, kind: 'stone' },
  { x: 10185, y: 382, w: 150, h: 12, kind: 'stone' },
  { x: 10010, y: 465, w: 145, h: 12, kind: 'stone' },
  { x: 10225, y: 548, w: 175, h: 12, kind: 'bridge' }, // Archer #3 perch in Pit 2
  { x: 10465, y: 630, w: 155, h: 12, kind: 'stone' },
  { x: 10250, y: 712, w: 160, h: 12, kind: 'stone' },
  { x: 10030, y: 795, w: 155, h: 12, kind: 'stone' },
  { x: 10245, y: 878, w: 165, h: 12, kind: 'bridge' }, // Archer #4 perch in Pit 2
  { x: 10470, y: 960, w: 160, h: 12, kind: 'stone' },
  { x: 10260, y: 1042, w: 160, h: 12, kind: 'stone' },
  { x: 10040, y: 1125, w: 155, h: 12, kind: 'stone' },
  { x: 10240, y: 1205, w: 160, h: 12, kind: 'stone' },
  { x: 10440, y: 1278, w: 160, h: 12, kind: 'stone' },
  // Pit 2 East Ascent Catch Ledges tucked cleanly against the east cliff wall (clear of the zig-zag lantern column!)
  { x: 10865, y: 1060, w: 72, h: 12, kind: 'stone' },
  { x: 10865, y: 650, w: 72, h: 12, kind: 'stone' },
  { x: 10865, y: 240, w: 72, h: 12, kind: 'bridge' },
  { x: 10865, y: -170, w: 72, h: 12, kind: 'bridge' },

  // =====================================================================
  // HUYẾT HỎA ĐỊA NGỤC — UNDERWORLD FIRE BIOME & SOLID OBSIDIAN LAVA BASINS (Y: +1500 -> +2400)
  // =====================================================================
  // Y: +1500 Sanctuary Ledge — Linh Hồn Kỵ Sĩ Vô Danh (Quest Giver)
  { x: 9960, y: KNIGHT_NPC_Y, w: 390, h: 24, kind: 'stone' },
  // Upper Obsidian Platforms descending over Upper Sông Lửa Âm Ti
  { x: 10430, y: 1580, w: 185, h: 14, kind: 'stone' }, // Inferno Archer #1 perch
  { x: 10680, y: 1665, w: 230, h: 14, kind: 'bridge' }, // Inferno Quỷ Sai #1 patrol bridge
  { x: 10340, y: 1715, w: 175, h: 14, kind: 'stone' },
  { x: 9980, y: 1730, w: 195, h: 16, kind: 'stone' },
  // Solid Obsidian Containment Basin #1 enclosing lava_upper (X: 10195..10655, Y: 1785..1817)
  { x: 10148, y: 1775, w: 50, h: 72, kind: 'ground' }, // West Obsidian Bank Wall
  { x: 10652, y: 1775, w: 52, h: 72, kind: 'ground' }, // East Obsidian Bank Wall
  { x: 10148, y: 1815, w: 556, h: 36, kind: 'ground' }, // Solid Obsidian Riverbed
  // Mid Inferno Cavern Platforms descending toward Huyết Mã Arena
  { x: 9960, y: 1915, w: 220, h: 14, kind: 'stone' }, // Inferno Archer #2 perch
  { x: 10290, y: 2010, w: 240, h: 14, kind: 'bridge' }, // Inferno Quỷ Sai #2 patrol bridge
  { x: 10660, y: 2075, w: 210, h: 14, kind: 'stone' },
  { x: 10895, y: 2145, w: 185, h: 16, kind: 'stone' },
  // Solid Obsidian Containment Basin #2 enclosing lava_mid (X: 10535..10885, Y: 2155..2187)
  { x: 10486, y: 2145, w: 52, h: 72, kind: 'ground' }, // West Obsidian Bank Wall
  { x: 10882, y: 2145, w: 52, h: 72, kind: 'ground' }, // East Obsidian Bank Wall
  { x: 10486, y: 2185, w: 448, h: 36, kind: 'ground' }, // Solid Obsidian Riverbed
  // Y: +2300 Deepest Obsidian Cavern Arena — Mini-Boss HUYẾT MÃ (Quỷ Hút Máu)
  { x: HUYET_MA_ARENA_MIN_X, y: INFERNO_FLOOR_Y, w: 980, h: 108, kind: 'ground' },
  { x: 10240, y: 2215, w: 105, h: 10, kind: 'stone' }, // Arena West Obsidian Ledge
  { x: 10820, y: 2215, w: 105, h: 10, kind: 'stone' }, // Arena East Obsidian Ledge
  // Solid Obsidian Outer Retaining Banks & Deepest Basalt Riverbed enclosing lava_abyss_west & lava_abyss_east
  { x: 9716, y: 2295, w: 68, h: 130, kind: 'ground' }, // Abyssal West Obsidian Bank Wall
  { x: 11430, y: 2295, w: 68, h: 130, kind: 'ground' }, // Abyssal East Obsidian Bank Wall
  { x: 9716, y: 2395, w: 1782, h: 90, kind: 'ground' }, // Deepest Abyssal Basalt Riverbed

  // LƯ HƯƠNG CHÂN CỔNG TRỜI & NAM THIÊN MÔN FINAL BOSS PLAZA (X: 10920 - 12720, Y: -450)
  { x: 10920, y: NAM_THIEN_ARENA_Y, w: 1800, h: 48, kind: 'bridge' },
  // Shattered celestial eaves inside Boss Arena for jumping & Phản Lôi aerial vantage
  { x: 11560, y: NAM_THIEN_ARENA_Y - 78, w: 115, h: 10, kind: 'stone' },
  { x: 12260, y: NAM_THIEN_ARENA_Y - 78, w: 115, h: 10, kind: 'stone' },
];

// SUB-AREA 1: THÁP CANH VONG HỒN (Spacious 1400x1100 Vertical Watchtower: Y=1020 -> Y=180)
// Strictly calibrated to PLAYER_MAX_JUMP_HEIGHT (~50.84px):
// - Every vertical step deltaY <= 32px (<= 63% of maxJumpHeight)
// - Every horizontal gap deltaX <= 20px (effortless normal jump without mid-air dash)
// - Every stepping platform 160px..320px wide (plus spacious summit terrace) with >= 180px headroom between overlapping sweeps!
export const WATCHTOWER_PLATFORMS: Platform[] = [
  // Bottom Floor (Exit Doorway at X: 150, Y: 1020)
  { x: 0, y: WATCHTOWER_FLOOR_Y, w: WATCHTOWER_WIDTH, h: 80, kind: 'ground' },

  // Sweep 1 (Left -> Center -> Right, Y: 988 -> 828, step = 32px)
  { x: 200, y: 988, w: 180, h: 12, kind: 'stone' },
  { x: 400, y: 956, w: 185, h: 12, kind: 'bridge' },
  { x: 605, y: 924, w: 200, h: 12, kind: 'stone' }, // Center Lower Landing
  { x: 825, y: 892, w: 185, h: 12, kind: 'bridge' },
  { x: 1030, y: 860, w: 180, h: 12, kind: 'stone' },
  { x: 1190, y: 828, w: 180, h: 12, kind: 'stone' }, // Right Lower Balcony

  // Sweep 2 (Right -> Center -> Left, Y: 796 -> 636, step = 32px)
  { x: 990, y: 796, w: 190, h: 12, kind: 'bridge' },
  { x: 780, y: 764, w: 190, h: 12, kind: 'stone' },
  { x: 520, y: 732, w: 245, h: 12, kind: 'bridge' }, // Mid-Level Balcony #1 (Cung Thủ #1)
  { x: 320, y: 700, w: 185, h: 12, kind: 'stone' },
  { x: 140, y: 668, w: 175, h: 12, kind: 'bridge' },
  { x: 30, y: 636, w: 175, h: 12, kind: 'stone' }, // Left Mid Balcony

  // Sweep 3 (Left -> Center -> Right, Y: 604 -> 444, step = 32px)
  { x: 215, y: 604, w: 185, h: 12, kind: 'bridge' },
  { x: 415, y: 572, w: 210, h: 12, kind: 'stone' }, // Center Spiral Stair Landing
  { x: 640, y: 540, w: 190, h: 12, kind: 'bridge' },
  { x: 845, y: 508, w: 255, h: 12, kind: 'bridge' }, // Mid-Level Balcony #2 (Cung Thủ #2)
  { x: 1110, y: 476, w: 175, h: 12, kind: 'stone' },
  { x: 1195, y: 444, w: 175, h: 12, kind: 'stone' }, // Right Upper Balcony

  // Sweep 4 (Right -> Center -> Left -> Top Terrace Ascent, Y: 412 -> 180, step = 24..32px)
  { x: 985, y: 412, w: 200, h: 12, kind: 'bridge' },
  { x: 765, y: 380, w: 200, h: 12, kind: 'stone' },
  { x: 545, y: 348, w: 200, h: 12, kind: 'bridge' },
  { x: 335, y: 316, w: 195, h: 12, kind: 'stone' },
  { x: 135, y: 286, w: 190, h: 12, kind: 'stone' }, // Upper-Left Spiral Landing
  { x: 335, y: 258, w: 185, h: 12, kind: 'bridge' },
  { x: 530, y: 230, w: 185, h: 12, kind: 'stone' },
  { x: 720, y: 204, w: 175, h: 12, kind: 'bridge' },

  // Wide Top Terrace (Y: 180 — Quỷ Sai Gác Cổng, Chest Mảnh Vỡ Thần Thiết & Cần Gạt Cổng Cầu!)
  { x: 875, y: WATCHTOWER_ROOF_Y, w: 495, h: 14, kind: 'bridge' },
];

// SUB-AREA 2: HẦM MỘ BỈ NGẠN (Wide 2200x750 Subterranean Catacomb Dungeon)
// Entrance stairs (X: 120, Y: 220) -> Sảnh Mộ Cổ (X: 400 - 1250) -> Mật Thất Cốt Khí (X: 1250 - 2100)
// Strictly calibrated: every consecutive step deltaY <= 32px (<= 63% maxJumpHeight), deltaX <= 25px, platform widths 160px..320px+
export const CRYPT_PLATFORMS: Platform[] = [
  // Continuous Deep Catacomb Floor across both spacious interconnected halls (Y: 600, foundation down to 750)
  { x: 0, y: CRYPT_FLOOR_Y, w: CRYPT_WIDTH, h: 150, kind: 'ground' },

  // Entrance Stairway (Far Left X: 120, Y: 220 descending gently via wide low-step stone terraces to Hall 1)
  { x: 20, y: CRYPT_ENTRY_Y, w: 200, h: 14, kind: 'stone' }, // Exit Doorway Landing (X: 120, Y: 220)
  { x: 230, y: 252, w: 170, h: 12, kind: 'stone' },
  { x: 410, y: 284, w: 170, h: 12, kind: 'stone' },
  { x: 590, y: 316, w: 175, h: 12, kind: 'stone' },
  { x: 775, y: 348, w: 175, h: 12, kind: 'stone' }, // Upper Catacomb Gallery Overlook
  { x: 590, y: 380, w: 175, h: 12, kind: 'stone' },
  { x: 410, y: 412, w: 170, h: 12, kind: 'stone' },
  { x: 230, y: 444, w: 170, h: 12, kind: 'stone' },
  { x: 40, y: 476, w: 185, h: 12, kind: 'stone' }, // West Burial Alcove Landing
  { x: 235, y: 508, w: 170, h: 12, kind: 'stone' },
  { x: 415, y: 540, w: 170, h: 12, kind: 'stone' },
  { x: 595, y: 570, w: 165, h: 12, kind: 'stone' }, // Final low step onto Sảnh Mộ Cổ floor (dY = 30px)

  // Sảnh Mộ Cổ (X: 400 - 1250) — Wide Combat Floor + Elevated Side Ledges (step = 30px)
  { x: 840, y: 570, w: 165, h: 12, kind: 'stone' },
  { x: 995, y: 540, w: 220, h: 12, kind: 'bridge' }, // Elevated Burial Side Ledge (Vong Hồn #2 + Bùn Lạnh)

  // Low Jumpable Stone Ruins Separating Sảnh Mộ Cổ & Mật Thất Cốt Khí (X: 1220 - 1460, step = 30px)
  { x: 1215, y: 570, w: 165, h: 12, kind: 'stone' },
  { x: 1355, y: 540, w: 195, h: 12, kind: 'stone' }, // Crumbled Ruin Archway Crest
  { x: 1525, y: 570, w: 165, h: 12, kind: 'stone' },

  // Mật Thất Cốt Khí (X: 1250 - 2100) — Elevated Archer Balconies leading to Vault Chest
  { x: 1495, y: 510, w: 190, h: 12, kind: 'bridge' }, // Archer Balcony #1 (Cung Thủ #1)
  { x: 1705, y: 540, w: 175, h: 12, kind: 'stone' },
  { x: 1890, y: 510, w: 205, h: 12, kind: 'bridge' }, // Archer Balcony #2 (Cung Thủ #2 + Cánh Hoa Bỉ Ngạn)
];


// Floating Spirit Lanterns (Đèn Hồn) for Grappling Hook [F] / [Q] — Act 1
export const ACT1_SPIRIT_LANTERNS: SpiritLantern[] = [
  // Main World (Zone 2) — Clean Open-Air Bridge Gaps & Ruin Overlook (zero platform-underside clutter)
  { id: 'den_hon_bi_ngan', x: 4320, y: -4, label: 'Đèn Hồn Mái Tháp', mapId: 'main', kind: 'red' },
  { id: 'den_hon_1', x: 5240, y: 68, label: 'Đèn Hồn Nhịp I', mapId: 'main', kind: 'red' },
  { id: 'den_hon_2', x: 5765, y: 66, label: 'Đèn Hồn Nhịp II', mapId: 'main', kind: 'red' },
  { id: 'den_hon_3', x: 6295, y: 68, label: 'Đèn Hồn Nhịp III', mapId: 'main', kind: 'red' },

  // Watchtower Interior — Optional Fast-Ascent Grapple Lanterns across the 1400x1100 tower
  { id: 'wt_lantern_1', x: 705, y: 842, label: 'Đèn Hồn Tầng I', mapId: 'watchtower', kind: 'red' },
  { id: 'wt_lantern_2', x: 255, y: 598, label: 'Đèn Hồn Tầng II', mapId: 'watchtower', kind: 'red' },
  { id: 'wt_lantern_3', x: 1125, y: 418, label: 'Đèn Hồn Đài Canh', mapId: 'watchtower', kind: 'red' },
  { id: 'wt_lantern_4', x: 710, y: 245, label: 'Đèn Hồn Đỉnh Tháp', mapId: 'watchtower', kind: 'red' },

  // Underground Crypt — Spacious Diagonal Stair Return & Catacomb Hall Traversal Lanterns
  { id: 'crypt_lantern_1', x: 330, y: 415, label: 'Đèn Hồn Bậc Thang', mapId: 'crypt', kind: 'red' },
  { id: 'crypt_lantern_2', x: 195, y: 220, label: 'Đèn Hồn Cửa Hầm', mapId: 'crypt', kind: 'red' },
  { id: 'crypt_lantern_3', x: 925, y: 495, label: 'Đèn Hồn Sảnh Mộ Cổ', mapId: 'crypt', kind: 'red' },
  { id: 'crypt_lantern_4', x: 1680, y: 465, label: 'Đèn Hồn Mật Thất', mapId: 'crypt', kind: 'red' },

  // =====================================================================
  // ZONE 3 ADVANCED SPIRIT LANTERNS (Spacious Diagonal Zig-Zag & Stair-Stepped Columns, 180px-240px apart)
  // =====================================================================

  // Upper Shattered Heavenly Ruins — Giant Suspended Bronze Bells (Đèn Hồn Chuông Đồng) across Lightning Chasms
  { id: 'z3_bell_1', x: 8815, y: -165, label: 'Chuông Đồng Thiên Môn I', mapId: 'main', kind: 'bell' },
  { id: 'z3_bell_2', x: 9260, y: -255, label: 'Chuông Đồng Thiên Môn II', mapId: 'main', kind: 'bell' },
  { id: 'z3_bell_3', x: 9750, y: -340, label: 'Chuông Đồng Vực Sét', mapId: 'main', kind: 'bell' },
  { id: 'z3_bell_4', x: 10260, y: -420, label: 'Chuông Đồng Cổng Trời', mapId: 'main', kind: 'bell' },
  { id: 'z3_bell_5', x: 10775, y: -475, label: 'Chuông Đồng Chân Điện', mapId: 'main', kind: 'bell' },

  // Hố Sâu 1 (Hầm Vực Xích Quỷ) — Clean Stair-Stepped Zig-Zag Vertical Escape Column (~210-233px apart, clear open air!)
  { id: 'pit1_chain_1', x: 9340, y: 1085, label: 'Đèn Hồn Xích Quỷ I', mapId: 'main', kind: 'red' },
  { id: 'pit1_chain_2', x: 9460, y: 885, label: 'Đèn Hồn Xích Quỷ II', mapId: 'main', kind: 'red' },
  { id: 'pit1_chain_3', x: 9350, y: 685, label: 'Đèn Hồn Xích Quỷ III', mapId: 'main', kind: 'ghost' },
  { id: 'pit1_chain_4', x: 9470, y: 485, label: 'Đèn Hồn Xích Quỷ IV', mapId: 'main', kind: 'red' },
  { id: 'pit1_chain_5', x: 9525, y: 280, label: 'Đèn Hồn Cửa Vực', mapId: 'main', kind: 'red' },

  // Hố Sâu 2 (Khe Nứt Vong Hồn) — Clean Diagonal Zig-Zag Open-Air Chasm Lanterns (~226-236px apart)
  { id: 'pit2_lab_1', x: 10150, y: 310, label: 'Đèn Hồn Khe Nứt I', mapId: 'main', kind: 'red' },
  { id: 'pit2_lab_2', x: 10290, y: 495, label: 'Đèn Hồn Xanh Lập Lòe I', mapId: 'main', kind: 'ghost' },
  { id: 'pit2_lab_3', x: 10160, y: 680, label: 'Đèn Hồn Khe Nứt II', mapId: 'main', kind: 'red' },
  { id: 'pit2_lab_4', x: 10290, y: 865, label: 'Đèn Hồn Xanh Lập Lòe II', mapId: 'main', kind: 'ghost' },
  { id: 'pit2_lab_5', x: 10165, y: 1065, label: 'Đèn Hồn Khe Nứt III', mapId: 'main', kind: 'red' },

  // Hố Sâu 2 East Lever-Activated Zig-Zag Column (~232px apart) rising seamlessly into Chuông Đồng Chân Điện & Lư Hương Chân Cổng Trời!
  { id: 'pit2_lever_1', x: 10690, y: 1170, label: 'Đèn Hồn Đàn Tế I', mapId: 'main', kind: 'red', requiresLever: true },
  { id: 'pit2_lever_2', x: 10800, y: 965, label: 'Đèn Hồn Đàn Tế II', mapId: 'main', kind: 'red', requiresLever: true },
  { id: 'pit2_lever_3', x: 10690, y: 760, label: 'Đèn Hồn Đàn Tế III', mapId: 'main', kind: 'red', requiresLever: true },
  { id: 'pit2_ascent_4', x: 10800, y: 555, label: 'Đèn Hồn Lên Cổng Trời I', mapId: 'main', kind: 'red' },
  { id: 'pit2_ascent_5', x: 10690, y: 350, label: 'Đèn Hồn Xanh Cổng Trời', mapId: 'main', kind: 'ghost' },
  { id: 'pit2_ascent_6', x: 10800, y: 145, label: 'Đèn Hồn Lên Cổng Trời II', mapId: 'main', kind: 'red' },
  { id: 'pit2_ascent_7', x: 10690, y: -60, label: 'Đèn Hồn Lên Cổng Trời III', mapId: 'main', kind: 'red' },
  { id: 'pit2_ascent_8', x: 10800, y: -265, label: 'Đèn Hồn Chân Cổng Trời', mapId: 'main', kind: 'ghost' },

  // HUYẾT HỎA ĐỊA NGỤC (Y: +1385 -> +2135) — Clean Zig-Zag Spirit Lanterns raised >= 190px above every Sông Lửa Âm Ti pool!
  { id: 'inferno_lantern_1', x: 10215, y: 1385, label: 'Đèn Hồn Cửa Địa Ngục', mapId: 'main', kind: 'red' },
  { id: 'inferno_lantern_2', x: 10380, y: 1585, label: 'Đèn Hồn Sông Lửa I', mapId: 'main', kind: 'red' },
  { id: 'inferno_lantern_3', x: 10615, y: 1585, label: 'Đèn Hồn Hỏa Ngục I', mapId: 'main', kind: 'ghost' },
  { id: 'inferno_lantern_4', x: 10140, y: 1795, label: 'Đèn Hồn Sông Lửa II', mapId: 'main', kind: 'red' },
  { id: 'inferno_lantern_5', x: 10410, y: 1935, label: 'Đèn Hồn Hỏa Ngục II', mapId: 'main', kind: 'red' },
  { id: 'inferno_lantern_6', x: 10695, y: 1955, label: 'Đèn Hồn Sông Lửa III', mapId: 'main', kind: 'ghost' },
  { id: 'inferno_lantern_7', x: 10175, y: 2135, label: 'Đèn Hồn Đáy Hỏa Vực', mapId: 'main', kind: 'red' },
  { id: 'inferno_lantern_8', x: 10960, y: 2125, label: 'Đèn Hồn Huyết Mã Đài', mapId: 'main', kind: 'red' },
];

// Bubbling Sông Lửa Âm Ti (Underworld River of Fire Lava Zones) in Huyết Hỏa Địa Ngục
export const LAVA_ZONES: LavaZone[] = [
  { id: 'lava_upper', x: 10195, w: 460, y: 1785, h: 32 },
  { id: 'lava_mid', x: 10535, w: 350, y: 2155, h: 32 },
  { id: 'lava_abyss_west', x: 9780, w: 325, y: 2338, h: 64 },
  { id: 'lava_abyss_east', x: 11075, w: 360, y: 2338, h: 64 },
];

// Periodic Black-Crimson Heavenly Lightning Hazards in Zone 3 (Pit 1 escape shaft & upper sky chasms)
export const LIGHTNING_HAZARDS: LightningHazard[] = [
  { id: 'lh_pit1_1', x: 9470, yTop: 340, yBottom: 1180, period: 3.6, phaseOffset: 0.4, strikeWidth: 26 },
  { id: 'lh_sky_1', x: 9170, yTop: -520, yBottom: 40, period: 3.4, phaseOffset: 1.2, strikeWidth: 28 },
  { id: 'lh_sky_2', x: 9695, yTop: -580, yBottom: 20, period: 3.8, phaseOffset: 2.3, strikeWidth: 28 },
  { id: 'lh_sky_3', x: 10190, yTop: -640, yBottom: -40, period: 3.5, phaseOffset: 0.9, strikeWidth: 28 },
];

export const MUD_ZONES: MudZone[] = [
  { x: 2745, w: 185, y: GROUND_Y - 2 },
  { x: 2965, w: 225, y: GROUND_Y - 2 },
  { x: 5390, w: 160, y: GROUND_Y - 2 },
];

// Sunken water/mud pools along the deep floor of Hầm Mộ Bỉ Ngạn
export const CRYPT_MUD_ZONES: MudZone[] = [
  { x: 675, w: 140, y: CRYPT_FLOOR_Y - 2 },
  { x: 1585, w: 145, y: CRYPT_FLOOR_Y - 2 },
];

export function createAct1WorldItems(): WorldItem[] {
  return [
    // Zone 1 items (100% preserved)
    {
      id: 'lenh_bai_am_ti',
      mapId: 'main',
      kind: 'lenh_bai',
      x: LENH_BAI_X,
      y: GROUND_Y - 12,
      label: 'Lệnh Bài Âm Ti',
      collected: false,
    },
    {
      id: 'bonus_tro_tan_ledge',
      mapId: 'main',
      kind: 'herb_drop',
      x: 1492,
      y: 142,
      label: 'Tro Tàn Nhân Gian',
      collected: false,
      herbId: 'tro_tan',
      quantity: 1,
    },
    {
      id: 'ruong_co_vong_xuyen',
      mapId: 'main',
      kind: 'ruong_co',
      x: CHEST_X,
      y: GROUND_Y - 14,
      label: 'Rương Cổ Vong Xuyên',
      collected: false,
      herbId: 'bi_ngan',
      quantity: 2,
    },

    // Zone 2 Main World: Bờ Hoa Bỉ Ngạn & High Arch Loot
    {
      id: 'bi_ngan_bo_1',
      mapId: 'main',
      kind: 'herb_drop',
      x: 3840,
      y: GROUND_Y - 10,
      label: 'Cánh Hoa Bỉ Ngạn',
      collected: false,
      herbId: 'bi_ngan',
      quantity: 1,
    },
    {
      id: 'bi_ngan_spire',
      mapId: 'main',
      kind: 'herb_drop',
      x: 5675,
      y: -22,
      label: 'Cánh Hoa Bỉ Ngạn',
      collected: false,
      herbId: 'bi_ngan',
      quantity: 2,
    },
    {
      id: 'ruong_than_thiet_bi_ngan',
      mapId: 'main',
      kind: 'ruong_than_thiet',
      x: ZONE2_CHEST_THAN_THIET_X,
      y: GROUND_Y - 14,
      label: 'Rương Thần Thiết Bờ Bỉ Ngạn',
      collected: false,
      herbId: 'bi_ngan',
      quantity: 1,
    },

    // Zone 3 — Hố Sâu 1 (Hầm Vực Xích Quỷ) Bottom Chest: Mảnh Vỡ Thần Thiết + Giáp Sắt Trấn Nam (14 Bền Bỉ)
    {
      id: 'ruong_giap_tran_nam',
      mapId: 'main',
      kind: 'ruong_giap_tran_nam',
      x: PIT1_CHEST_X,
      y: PIT1_FLOOR_Y - 14,
      label: 'Rương Xích Quỷ (Thần Thiết & Giáp Sắt Trấn Nam)',
      collected: false,
    },

    // Zone 3 — Hố Sâu 2 (Khe Nứt Vong Hồn & Đàn Tế Cổng Trời) Deepest Chamber Key Item + Rare Herbs
    {
      id: 'pit2_bi_ngan',
      mapId: 'main',
      kind: 'herb_drop',
      x: 10055,
      y: PIT2_FLOOR_Y - 10,
      label: 'Cánh Hoa Bỉ Ngạn',
      collected: false,
      herbId: 'bi_ngan',
      quantity: 2,
    },
    {
      id: 'pit2_tro_tan',
      mapId: 'main',
      kind: 'herb_drop',
      x: 10630,
      y: PIT2_FLOOR_Y - 10,
      label: 'Tro Tàn Nhân Gian',
      collected: false,
      herbId: 'tro_tan',
      quantity: 2,
    },
    {
      id: 'ruong_chia_khoa_nam_thien',
      mapId: 'main',
      kind: 'ruong_chia_khoa_nam_thien',
      x: PIT2_CHEST_X,
      y: PIT2_FLOOR_Y - 14,
      label: 'Đàn Tế Cổng Trời (Chìa Khóa Nam Thiên Môn)',
      collected: false,
    },

    // Sub-Area 1: Tháp Canh Vong Hồn Top Terrace Chest (Mảnh Vỡ Thần Thiết, Y: 180)
    {
      id: 'ruong_thap_canh_than_thiet',
      mapId: 'watchtower',
      kind: 'ruong_than_thiet',
      x: 1140,
      y: WATCHTOWER_ROOF_Y - 14,
      label: 'Rương Đỉnh Tháp Canh (Mảnh Vỡ Thần Thiết)',
      collected: false,
      herbId: 'tro_tan',
      quantity: 1,
    },

    // Sub-Area 2: Hầm Mộ Bỉ Ngạn — Sảnh Mộ Cổ (Bùn Lạnh) & Mật Thất Cốt Khí (Chìa Khóa + Bỉ Ngạn)
    {
      id: 'crypt_herb_bun_lanh',
      mapId: 'crypt',
      kind: 'herb_drop',
      x: 1105,
      y: 530,
      label: 'Bùn Lạnh Vong Xuyên',
      collected: false,
      herbId: 'bun_lanh',
      quantity: 2,
    },
    {
      id: 'crypt_herb_bi_ngan',
      mapId: 'crypt',
      kind: 'herb_drop',
      x: 2015,
      y: 500,
      label: 'Cánh Hoa Bỉ Ngạn',
      collected: false,
      herbId: 'bi_ngan',
      quantity: 2,
    },
    {
      id: 'ruong_chia_khoa_cau',
      mapId: 'crypt',
      kind: 'ruong_chia_khoa',
      x: 2075,
      y: CRYPT_FLOOR_Y - 14,
      label: 'Rương Mật Thất (Chìa Khóa Cầu Nại Hà)',
      collected: false,
    },

    // Glowing Pale-Blue Hoa U Lan (Ghost Orchid) harvestable plants along Zone 1–3 paths
    {
      id: 'hoa_u_lan_z1_hall',
      mapId: 'main',
      kind: 'herb_drop',
      x: 1185,
      y: GROUND_Y - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    {
      id: 'hoa_u_lan_z1_bank',
      mapId: 'main',
      kind: 'herb_drop',
      x: 2635,
      y: GROUND_Y - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    {
      id: 'hoa_u_lan_z2_bank',
      mapId: 'main',
      kind: 'herb_drop',
      x: 4780,
      y: GROUND_Y - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    {
      id: 'hoa_u_lan_z2_crypt',
      mapId: 'crypt',
      kind: 'herb_drop',
      x: 1385,
      y: 530,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    {
      id: 'hoa_u_lan_z3_ruins',
      mapId: 'main',
      kind: 'herb_drop',
      x: 8460,
      y: GROUND_Y - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    {
      id: 'hoa_u_lan_z3_shrine',
      mapId: 'main',
      kind: 'herb_drop',
      x: 11020,
      y: SHRINE3_Y - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    {
      id: 'iron_chest_act1_manh_bau_ruou',
      mapId: 'main',
      kind: 'ruong_manh_bau_ruou',
      x: 4302,
      y: 96 - 14,
      label: 'Rương Sắt Cổ Bờ Hoa Bỉ Ngạn (Mảnh Bầu Rượu)',
      collected: false,
    },
    {
      id: 'iron_chest_act1_hat_giong_co_thu',
      mapId: 'main',
      kind: 'ruong_hat_giong_co_thu',
      x: 10525,
      y: -385 - 14,
      label: 'Rương Sắt Cổ Thành Lũy Chân Cổng Trời (Hạt Giống Cổ Thụ)',
      collected: false,
    },
    {
      id: 'altar_ember_act1_huyet_sat',
      mapId: 'main',
      kind: 'ruong_than_huyet_sat',
      x: 6205,
      y: -38 - 14,
      label: 'Đàn Tế Ẩn Mái Cầu Nại Hà (Than Huyết Sát)',
      collected: false,
    },
  ];
}

export function createAct1Enemies(
  manhBaDefeated = false,
  duoBossDefeated = false,
  huyetMaDefeated = false,
): EnemyEntity[] {
  const list: EnemyEntity[] = [
    // =====================================================================
    // ZONE 1 ENEMIES (X: 0 - 3600) — 100% PRESERVED INTACT
    // =====================================================================
    {
      id: 'vong_hon_1',
      mapId: 'main',
      type: 'vong_hon',
      name: 'Vong Hồn Lính Quèn',
      x: 1020,
      y: GROUND_Y - 24,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 1020,
      spawnY: GROUND_Y - 24,
      patrolMinX: 880,
      patrolMaxX: 1140,
      hp: 60,
      maxHp: 60,
      posture: 0,
      maxPosture: 55,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 0,
    },
    {
      id: 'vong_hon_2',
      mapId: 'main',
      type: 'vong_hon',
      name: 'Vong Hồn Lính Quèn',
      x: 1420,
      y: GROUND_Y - 24,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 1420,
      spawnY: GROUND_Y - 24,
      patrolMinX: 1260,
      patrolMaxX: 1550,
      hp: 65,
      maxHp: 65,
      posture: 0,
      maxPosture: 55,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.2,
    },
    {
      id: 'quy_sai_gac_cong',
      mapId: 'main',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 2180,
      y: GROUND_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: 2180,
      spawnY: GROUND_Y - 34,
      patrolMinX: 1940,
      patrolMaxX: 2440,
      hp: 210,
      maxHp: 210,
      posture: 0,
      maxPosture: 100,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: true,
      animTime: 0,
    },
    {
      id: 'oan_hon_1',
      mapId: 'main',
      type: 'oan_hon',
      name: 'Oán Hồn Sông Cạn',
      x: 2960,
      y: GROUND_Y - 36,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 2960,
      spawnY: GROUND_Y - 36,
      patrolMinX: 2770,
      patrolMaxX: 3170,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 60,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: false,
      animTime: 0.5,
    },

    // =====================================================================
    // ZONE 2 MAIN BRIDGE & BANK (2 Cung Thủ + 2 Vong Hồn)
    // =====================================================================
    {
      id: 'cung_thu_bi_ngan_1',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 4135,
      y: 142 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 4135,
      spawnY: 142 - 25,
      patrolMinX: 4085,
      patrolMaxX: 4185,
      hp: 70,
      maxHp: 70,
      posture: 0,
      maxPosture: 45,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.2,
    },
    {
      id: 'cung_thu_cau_tren',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 5470,
      y: 48 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 5470,
      spawnY: 48 - 25,
      patrolMinX: 5420,
      patrolMaxX: 5515,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 45,
      state: 'idle',
      stateTimer: 0.4,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.4,
    },
    {
      id: 'vong_hon_gam_cau_1',
      mapId: 'main',
      type: 'vong_hon',
      name: 'Vong Hồn Lính Quèn',
      x: 5260,
      y: GROUND_Y - 24,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 5260,
      spawnY: GROUND_Y - 24,
      patrolMinX: 5060,
      patrolMaxX: 5420,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 60,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.4,
    },
    {
      id: 'vong_hon_cau_tren',
      mapId: 'main',
      type: 'vong_hon',
      name: 'Vong Hồn Lính Quèn',
      x: 6020,
      y: BRIDGE_UPPER_Y - 24,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 6020,
      spawnY: BRIDGE_UPPER_Y - 24,
      patrolMinX: 5875,
      patrolMaxX: 6180,
      hp: 80,
      maxHp: 80,
      posture: 0,
      maxPosture: 60,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.0,
    },

    // =====================================================================
    // SUB-AREA 1: THÁP CANH VONG HỒN
    // =====================================================================
    {
      id: 'cung_thu_thap_1',
      mapId: 'watchtower',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 645,
      y: 732 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: 1,
      spawnX: 645,
      spawnY: 732 - 25,
      patrolMinX: 540,
      patrolMaxX: 740,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 45,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.3,
    },
    {
      id: 'cung_thu_thap_2',
      mapId: 'watchtower',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 975,
      y: 508 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 975,
      spawnY: 508 - 25,
      patrolMinX: 865,
      patrolMaxX: 1075,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 45,
      state: 'idle',
      stateTimer: 0.6,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.9,
    },
    {
      id: 'quy_sai_thap_canh',
      mapId: 'watchtower',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 1015,
      y: WATCHTOWER_ROOF_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: 1015,
      spawnY: WATCHTOWER_ROOF_Y - 34,
      patrolMinX: 895,
      patrolMaxX: 1110,
      hp: 225,
      maxHp: 225,
      posture: 0,
      maxPosture: 105,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: true,
      animTime: 0.1,
    },

    // =====================================================================
    // SUB-AREA 2: HẦM MỘ BỈ NGẠN
    // =====================================================================
    {
      id: 'vong_hon_crypt_1',
      mapId: 'crypt',
      type: 'vong_hon',
      name: 'Vong Hồn Lính Quèn',
      x: 540,
      y: CRYPT_FLOOR_Y - 24,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 540,
      spawnY: CRYPT_FLOOR_Y - 24,
      patrolMinX: 420,
      patrolMaxX: 660,
      hp: 80,
      maxHp: 80,
      posture: 0,
      maxPosture: 60,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.2,
    },
    {
      id: 'quy_sai_crypt_1',
      mapId: 'crypt',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 890,
      y: CRYPT_FLOOR_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: 890,
      spawnY: CRYPT_FLOOR_Y - 34,
      patrolMinX: 730,
      patrolMaxX: 1060,
      hp: 235,
      maxHp: 235,
      posture: 0,
      maxPosture: 105,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: true,
      animTime: 0.4,
    },
    {
      id: 'vong_hon_crypt_2',
      mapId: 'crypt',
      type: 'vong_hon',
      name: 'Vong Hồn Lính Quèn',
      x: 1075,
      y: 540 - 24,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 1075,
      spawnY: 540 - 24,
      patrolMinX: 1010,
      patrolMaxX: 1190,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 55,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: false,
      animTime: 0.8,
    },
    {
      id: 'vong_hon_crypt_3',
      mapId: 'crypt',
      type: 'vong_hon',
      name: 'Vong Hồn Lính Quèn',
      x: 1135,
      y: CRYPT_FLOOR_Y - 24,
      vx: 0,
      vy: 0,
      w: 16,
      h: 24,
      facing: -1,
      spawnX: 1135,
      spawnY: CRYPT_FLOOR_Y - 24,
      patrolMinX: 980,
      patrolMaxX: 1235,
      hp: 85,
      maxHp: 85,
      posture: 0,
      maxPosture: 60,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.5,
    },
    {
      id: 'cung_thu_crypt_1',
      mapId: 'crypt',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 1585,
      y: 510 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 1585,
      spawnY: 510 - 25,
      patrolMinX: 1510,
      patrolMaxX: 1665,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 45,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.5,
    },
    {
      id: 'quy_sai_crypt_2',
      mapId: 'crypt',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 1835,
      y: CRYPT_FLOOR_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: 1835,
      spawnY: CRYPT_FLOOR_Y - 34,
      patrolMinX: 1660,
      patrolMaxX: 2010,
      hp: 245,
      maxHp: 245,
      posture: 0,
      maxPosture: 110,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: true,
      animTime: 0.7,
    },
    {
      id: 'cung_thu_crypt_2',
      mapId: 'crypt',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 1965,
      y: 510 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 1965,
      spawnY: 510 - 25,
      patrolMinX: 1905,
      patrolMaxX: 2065,
      hp: 75,
      maxHp: 75,
      posture: 0,
      maxPosture: 45,
      state: 'idle',
      stateTimer: 0.65,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.2,
    },

    // =====================================================================
    // ZONE 3 — HỐ SÂU 1: HẦM VỰC XÍCH QUỶ (2 Quỷ Sai Gác Cổng + 2 Cung Thủ Xương Khô)
    // =====================================================================
    {
      id: 'cung_thu_pit1_1',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 9040,
      y: 535 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 9040,
      spawnY: 535 - 25,
      patrolMinX: 8975,
      patrolMaxX: 9110,
      hp: 85,
      maxHp: 85,
      posture: 0,
      maxPosture: 50,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.2,
    },
    {
      id: 'cung_thu_pit1_2',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 9245,
      y: 775 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 9245,
      spawnY: 775 - 25,
      patrolMinX: 9185,
      patrolMaxX: 9320,
      hp: 85,
      maxHp: 85,
      posture: 0,
      maxPosture: 50,
      state: 'idle',
      stateTimer: 0.6,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.9,
    },
    {
      id: 'quy_sai_pit1_1',
      mapId: 'main',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 8975,
      y: PIT1_FLOOR_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: 1,
      spawnX: 8975,
      spawnY: PIT1_FLOOR_Y - 34,
      patrolMinX: 8810,
      patrolMaxX: 9160,
      hp: 260,
      maxHp: 260,
      posture: 0,
      maxPosture: 115,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: true,
      animTime: 0.3,
    },
    {
      id: 'quy_sai_pit1_2',
      mapId: 'main',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 9380,
      y: PIT1_FLOOR_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: 9380,
      spawnY: PIT1_FLOOR_Y - 34,
      patrolMinX: 9240,
      patrolMaxX: 9560,
      hp: 260,
      maxHp: 260,
      posture: 0,
      maxPosture: 115,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: true,
      animTime: 1.1,
    },

    // =====================================================================
    // ZONE 3 — HỐ SÂU 2: KHE NỨT VONG HỒN & ĐÀN TẾ CỔNG TRỜI (Elite Quỷ Sai Hắc Ám + 2 Cung Thủ)
    // =====================================================================
    {
      id: 'cung_thu_pit2_1',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 10310,
      y: 548 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 10310,
      spawnY: 548 - 25,
      patrolMinX: 10240,
      patrolMaxX: 10380,
      hp: 90,
      maxHp: 90,
      posture: 0,
      maxPosture: 50,
      state: 'idle',
      stateTimer: 0.45,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.4,
    },
    {
      id: 'cung_thu_pit2_2',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 10330,
      y: 878 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 10330,
      spawnY: 878 - 25,
      patrolMinX: 10260,
      patrolMaxX: 10395,
      hp: 90,
      maxHp: 90,
      posture: 0,
      maxPosture: 50,
      state: 'idle',
      stateTimer: 0.65,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.3,
    },
    {
      id: 'quy_sai_hac_am_pit2',
      mapId: 'main',
      type: 'quy_sai_hac_am',
      name: 'Quỷ Sai Hắc Ám',
      x: 10340,
      y: PIT2_FLOOR_Y - 36,
      vx: 0,
      vy: 0,
      w: 24,
      h: 36,
      facing: -1,
      spawnX: 10340,
      spawnY: PIT2_FLOOR_Y - 36,
      patrolMinX: 10330,
      patrolMaxX: 10680,
      hp: 340,
      maxHp: 340,
      posture: 0,
      maxPosture: 150,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: true,
      animTime: 0.2,
    },

    // =====================================================================
    // ZONE 3 DEEP INFERNO: HUYẾT HỎA ĐỊA NGỤC PATROLS (2 Quỷ Sai + 2 Cung Thủ)
    // =====================================================================
    {
      id: 'cung_thu_inferno_1',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 10525,
      y: 1580 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: -1,
      spawnX: 10525,
      spawnY: 1580 - 25,
      patrolMinX: 10445,
      patrolMaxX: 10595,
      hp: 95,
      maxHp: 95,
      posture: 0,
      maxPosture: 55,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.3,
    },
    {
      id: 'quy_sai_inferno_1',
      mapId: 'main',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 10790,
      y: 1665 - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: 10790,
      spawnY: 1665 - 34,
      patrolMinX: 10695,
      patrolMaxX: 10885,
      hp: 270,
      maxHp: 270,
      posture: 0,
      maxPosture: 120,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: true,
      animTime: 0.5,
    },
    {
      id: 'cung_thu_inferno_2',
      mapId: 'main',
      type: 'cung_thu',
      name: 'Cung Thủ Xương Khô',
      x: 10075,
      y: 1915 - 25,
      vx: 0,
      vy: 0,
      w: 16,
      h: 25,
      facing: 1,
      spawnX: 10075,
      spawnY: 1915 - 25,
      patrolMinX: 9980,
      patrolMaxX: 10160,
      hp: 95,
      maxHp: 95,
      posture: 0,
      maxPosture: 55,
      state: 'idle',
      stateTimer: 0.55,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.8,
    },
    {
      id: 'quy_sai_inferno_2',
      mapId: 'main',
      type: 'quy_sai',
      name: 'Quỷ Sai Gác Cổng',
      x: 10410,
      y: 2010 - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: 10410,
      spawnY: 2010 - 34,
      patrolMinX: 10305,
      patrolMaxX: 10505,
      hp: 280,
      maxHp: 280,
      posture: 0,
      maxPosture: 120,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: true,
      animTime: 1.1,
    },
  ];

  // =====================================================================
  // ZONE 3 DEEP CAVERN MINI-BOSS: HUYẾT MÃ (QUỶ HÚT MÁU) AT Y: +2300
  // =====================================================================
  if (!huyetMaDefeated) {
    list.push({
      id: 'boss_huyet_ma',
      mapId: 'main',
      type: 'huyet_ma',
      name: 'Huyết Mã (Quỷ Hút Máu)',
      x: HUYET_MA_X,
      y: INFERNO_FLOOR_Y - 38,
      vx: 0,
      vy: 0,
      w: 36,
      h: 38,
      facing: -1,
      spawnX: HUYET_MA_X,
      spawnY: INFERNO_FLOOR_Y - 38,
      patrolMinX: HUYET_MA_ARENA_MIN_X + 26,
      patrolMaxX: HUYET_MA_ARENA_MAX_X - 52,
      hp: 1480,
      maxHp: 1480,
      posture: 0,
      maxPosture: 130,
      state: 'idle',
      stateTimer: 0.6,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'flame_dash',
      phase2Triggered: false,
      perilousWarning: false,
      animTime: 0,
    });
  }

  // =====================================================================
  // ZONE 2C: MINI-BOSS MẠNH BÀ (BIẾN DỊ) AT X: 7500 (1100 HP / 224 Posture)
  // =====================================================================
  if (!manhBaDefeated) {
    list.push({
      id: 'boss_manh_ba',
      mapId: 'main',
      type: 'manh_ba',
      name: 'Mạnh Bà (Biến Dị)',
      x: MANH_BA_X,
      y: GROUND_Y - 36,
      vx: 0,
      vy: 0,
      w: 24,
      h: 36,
      facing: -1,
      spawnX: MANH_BA_X,
      spawnY: GROUND_Y - 36,
      patrolMinX: FOG_GATE_LEFT_X + 36,
      patrolMaxX: FOG_GATE_RIGHT_X - 48,
      hp: 1760,
      maxHp: 1760,
      posture: 0,
      maxPosture: 130,
      state: 'idle',
      stateTimer: 0.55,
      attackIndex: 0,
      comboSwingIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'mat_dang',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'ladle_combo',
      phase2Triggered: false,
      perilousWarning: false,
      animTime: 0,
    });
  }

  // =====================================================================
  // ACT 1 FINAL DUO BOSS: NGƯU ĐẦU – MÃ DIỆN (HẮC HÓA) AT NAM THIÊN MÔN (X: 11400 - 12600, Y: -450)
  // =====================================================================
  if (!duoBossDefeated) {
    list.push(
      {
        id: 'boss_nguu_dau',
        mapId: 'main',
        type: 'nguu_dau',
        name: 'Ngưu Đầu (Hắc Hóa)',
        x: NGUU_DAU_X,
        y: NAM_THIEN_ARENA_Y - 40,
        vx: 0,
        vy: 0,
        w: 26,
        h: 40,
        facing: -1,
        spawnX: NGUU_DAU_X,
        spawnY: NAM_THIEN_ARENA_Y - 40,
        patrolMinX: ZONE3_FOG_LEFT_X + 34,
        patrolMaxX: ZONE3_FOG_RIGHT_X - 50,
        hp: 1560,
        maxHp: 1560,
        posture: 0,
        maxPosture: 160,
        state: 'idle',
        stateTimer: 0.5,
        attackIndex: 0,
        attackHasHit: false,
        hitFlashTimer: 0,
        staggerTimer: 0,
        postureDecayDelay: 0,
        dropHerb: 'bi_ngan',
        dropAwarded: false,
        isElite: true,
        isBoss: true,
        bossMove: 'axe_slam',
        phase2Triggered: false,
        perilousWarning: false,
        animTime: 0,
      },
      {
        id: 'boss_ma_dien',
        mapId: 'main',
        type: 'ma_dien',
        name: 'Mã Diện (Hắc Hóa)',
        x: MA_DIEN_X,
        y: NAM_THIEN_ARENA_Y - 38,
        vx: 0,
        vy: 0,
        w: 22,
        h: 38,
        facing: -1,
        spawnX: MA_DIEN_X,
        spawnY: NAM_THIEN_ARENA_Y - 38,
        patrolMinX: ZONE3_FOG_LEFT_X + 34,
        patrolMaxX: ZONE3_FOG_RIGHT_X - 50,
        hp: 1400,
        maxHp: 1400,
        posture: 0,
        maxPosture: 160,
        state: 'idle',
        stateTimer: 0.85,
        attackIndex: 0,
        attackHasHit: false,
        hitFlashTimer: 0,
        staggerTimer: 0,
        postureDecayDelay: 0,
        dropHerb: 'tro_tan',
        dropAwarded: false,
        isElite: true,
        isBoss: true,
        bossMove: 'spear_lunge',
        phase2Triggered: false,
        perilousWarning: false,
        animTime: 0.6,
      },
    );
  }

  return list;
}

export function getAct1ZoneForMapAndX(mapId: MapId, x: number, y?: number) {
  if (mapId === 'watchtower') {
    return {
      name: 'Tháp Canh Vong Hồn',
      subtitle: 'Khu Vực 2 · Tháp Canh Đa Tầng — Lối Lên Cần Gạt Cổng Cầu',
    };
  }
  if (mapId === 'crypt') {
    if (x < 400) {
      return {
        name: 'Hầm Mộ Bỉ Ngạn — Bậc Đá Xuống Hầm',
        subtitle: 'Khu Vực 2 · Địa Đạo Ngầm — Ẩn Giấu Chìa Khóa Cầu Nại Hà',
      };
    }
    if (x < 1250) {
      return {
        name: 'Hầm Mộ Bỉ Ngạn — Sảnh Mộ Cổ',
        subtitle: 'Khu Vực 2 · Đại Sảnh Mộ Cổ & Đầm Bùn Lạnh Vong Xuyên',
      };
    }
    return {
      name: 'Hầm Mộ Bỉ Ngạn — Mật Thất Cốt Khí',
      subtitle: 'Khu Vực 2 · Mật Thất Cất Giấu Chìa Khóa Cầu Nại Hà',
    };
  }
  if (mapId === 'main' && x >= 9750 && typeof y === 'number' && y >= 1400) {
    if (y >= 2160) {
      return {
        name: 'Huyết Hỏa Địa Ngục — Hang Huyết Mã',
        subtitle: 'Khu Vực 3 · Đáy Sông Lửa Âm Ti — Sào Huyệt Quỷ Hút Máu',
      };
    }
    return {
      name: 'Huyết Hỏa Địa Ngục — Sông Lửa Âm Ti',
      subtitle: 'Khu Vực 3 · Tầng Địa Ngục Lửa Máu — Tìm Linh Hồn Kỵ Sĩ & Huyết Mã',
    };
  }
  for (const z of ZONES) {
    if (x >= z.minX && x < z.maxX) return z;
  }
  return ZONES[ZONES.length - 1];
}

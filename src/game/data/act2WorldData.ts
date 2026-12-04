import {
  Doorway,
  EnemyEntity,
  MapId,
  MudZone,
  Platform,
  ShrineLocation,
  SpiritLantern,
  WorldItem,
} from '../types';
import { BRIDGE_UPPER_Y, GROUND_Y } from './act1WorldData';

// =====================================================================
// ACT 2 - ZONE 1: BÌA RỪNG TẢN VIÊN (0-2000), THUNG LŨNG SUỐI RÊU (2000-4400) & THÁNH ĐỊA ĐỀN TẢN VIÊN (4400-6800)
// =====================================================================
export const ACT2_WIDTH = 6800;
export const ACT2_SPAWN_X = 210;
export const ACT2_CHEST_KHOI_LON_X = 1480; // Overgrown forest ruin chest with first Khối Thần Thiết Lớn
export const ACT2_VALLEY_START_X = 2000; // Start of Thung Lũng Suối Rêu & Phế Tích Cổ Tự
export const ACT2_CHEST_KHOI_LON_VALLEY1_X = 2740; // Mossy temple ruin chest #1 in Thung Lũng Suối Rêu
export const ACT2_SHRINE_SUOI_REU_X = 3100; // Checkpoint Shrine: Lư Hương Suối Rêu
export const ACT2_CHEST_KHOI_LON_VALLEY2_X = 4065; // Mossy temple ruin chest #2 before Tam Quan
export const ACT2_SANCTUARY_START_X = 4400; // Golden protective barrier boundary of Đền Tản Viên
export const ACT2_MINH_DUC_X = 4580; // NPC Quan Võ Minh Đức (Xứ Hà Bắc — đồng hành kết nghĩa tại sân Đền Tản Viên)
export const ACT2_MUSICIAN_X = 4720; // NPC Nhạc Sư Mạc Thanh Âm (đối diện Lão Tượng Thần qua Lư Hương Đền Tản Viên)
export const ACT2_SHRINE_X = 5000; // Lư Hương Đền Tản Viên
export const ACT2_BLACKSMITH_X = 5350; // NPC Lão Tượng Thần (Blacksmith, Weapon Shop & Boss Soul Ash Forge)
export const ACT2_BAO_QUYEN_X = 5560; // NPC Nữ Đạo Sĩ Bảo Quyên sau khi hoàn thành tâm nguyện tại Rừng Thiêng Cháy Rụi
export const ACT2_TAOIST_X = 5750; // NPC Đạo Sĩ Thủ Đền (Sơn Tinh – Thủy Tinh – Hắc Linh Lore)
export const ACT2_EXIT_GATE_X = 6735; // Stone archway leading to Cánh Đồng Trầm Thủy (Zone 2)
export const AREA_BANNER_DURATION_SEC = 3.2; // Dark Souls-style Area Title Banner duration
export const BLACKSMITH_MAX_UPGRADE_LEVEL = 6; // Lão Tượng Thần reinforces gear up to +6 in Act 2

// =====================================================================
// ACT 2 - ZONE 2: CÁNH ĐỒNG TRẦM THỦY (THE SUNKEN FLOODPLAINS, X: 0 - 8400)
// =====================================================================
export const ACT2_Z2_WIDTH = 8400;
export const ACT2_Z2_WATER_SURFACE_Y = GROUND_Y - 12; // 212 — continuous deep floodwater waterline across all of Zone 2
export const ACT2_Z2_DRY_GROUND_Y = GROUND_Y - 26; // 198 — raised dry dikes, courtyards & dam aprons visibly above waterSurfaceY
export const ACT2_Z2_RIVERBED_Y = GROUND_Y + 4; // 228 — sunken riverbed below waterSurfaceY so deep Hắc Thủy fills low gaps
export const ACT2_Z2_SPAWN_X = 95;
export const ACT2_Z2_STAGE2_X = 1800; // Xóm Chài Nổi & Bến Đò Sương Mù
export const ACT2_Z2_STAGE3_X = 4000; // Quần Thể Đình Cổ & Tháp Chuông Chìm
export const ACT2_Z2_STAGE4_X = 6200; // Đập Tràn Cổ & Cửa Cống Bạch Đằng
export const ACT2_Z2_SHRINE1_X = 250; // Lư Hương Đầu Đê
export const ACT2_Z2_CORPSE_X = 680; // Fallen soldier corpse: Cuộn Công Thức + 3x Đan Giải Độc Hắc Thủy
export const ACT2_Z2_BRIDGE_CHEST_X = 1480; // Hidden chest under broken bridge: 1x Khối Thần Thiết Lớn
export const ACT2_Z2_SEALED_DOCK_X = 2800; // Bến Đò Sương Mù Phong Ấn (Sealed Sub-Area Anchor)
export const ACT2_Z2_FERRYMAN_X = 3550; // NPC Lão Lái Đò Mù (Wandering Merchant)
export const ACT2_Z2_FERRYMAN_Y = 128; // Flooded watchtower roof Y
export const ACT2_Z2_SHRINE2_X = 4150; // Lư Hương Đình Ngập Nước
export const ACT2_Z2_SHRINE2_Y = 188; // Raised wooden shrine deck Y
export const ACT2_Z2_BELL_CHAIN_X = 5100; // Bell Tower strikeable chain mechanism (drops drawbridge shortcut)
export const ACT2_Z2_BELL_CHAIN_Y = 112;
export const ACT2_Z2_BELL_CHEST_X = 5185; // Bell Tower chest: 2x Khối Thần Thiết Lớn + Thủy Hành Phù
export const ACT2_Z2_BELL_CHEST_Y = 74;
export const ACT2_Z2_MINIBOSS_X = 6900; // Quảng trường Đập Tràn Cổ — Đô Đốc Thủy Binh Trần Hắc Thủy
export const ACT2_Z2_WINCH_X = 7400; // Trục Tời Thủy Lực (triggers 2-fiend ambush + opens sluice gate)
export const ACT2_Z2_SLUICE_GATE_X = 8250; // Heavy iron sluice gate
export const ACT2_Z2_EXIT_PORTAL_X = 8350; // Zone 3 Exit Portal: Tiến Xuống Đầm Lầy Bạch Đằng
export const HAC_THUY_DAMAGE_PER_SEC = 4.0; // -4 HP/sec base corrosion damage
export const HAC_THUY_SLOW_PENALTY = 0.35; // -35% move speed in deep Hắc Thủy
export const HAC_THUY_RESIST_DURATION_SEC = 30.0; // 30s immunity from Đan Giải Độc Hắc Thủy
export const FERRYMAN_PRICES = {
  dan_giai_doc_hac_thuy: 85,
  hoa_u_lan: 110,
  giap_vay_giao_long: 1650,
} as const;

// =====================================================================
// ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA (X: 0 - 8400)
// =====================================================================
export const ACT2_Z3_WIDTH = 8400;
export const ACT2_Z3_WATER_SURFACE_Y = 206; // Continuous deep Hắc Thủy surface spanning the entire bottom of Zone 3
export const ACT2_Z3_SWAMP_FLOOR_Y = 252; // Sunken riverbed & root cavern floor (deep Hắc Thủy wading)
export const ACT2_Z3_DRY_DECK_Y = 186; // Raised piers, mudbanks & tilted shipwreck decks above waterline
export const ACT2_Z3_ARENA_FLOOR_Y = 212; // Ankle-deep flooded dragon courtyard floor in Boss Arena
export const ACT2_Z3_SPAWN_X = 120;
export const ACT2_Z3_STAGE2_X = 2100; // Nghĩa Địa Chiến Thuyền
export const ACT2_Z3_STAGE3_X = 4400; // Rừng Đước Chằng Chịt
export const ACT2_Z3_STAGE4_X = 6600; // Cửa Thủy Cung & Đấu Trường Thủy Tinh
export const ACT2_Z3_SHRINE1_X = 250; // Lư Hương Bến Cọc (Stage 1 wooden pier)
export const ACT2_Z3_DAN_DA_X = 3300; // Sealed Sub-Area Anchor: Đàn Đá Dưới Đáy Đầm
export const ACT2_Z3_SHRINE2_X = 4550; // Lư Hương Rừng Đước (Stage 3 high mangrove treehouse)
export const ACT2_Z3_SHRINE2_Y = 94;
export const ACT2_Z3_SHORTCUT_WINCH_X = 5700; // Strikeable rope winch dropping mangrove gangplank shortcut
export const ACT2_Z3_SHORTCUT_WINCH_Y = 108;
export const ACT2_Z3_SECRET_CHEST_X = 6100; // Hidden Lower Root Cavern Heavy Iron Chest (Hạt Giống Cổ Thụ + Ngọc Bội Long Vương)
export const ACT2_Z3_DRAGON_ARCH_X = 7180; // Sunken carved-stone dragon archway
export const ACT2_Z3_BOSS_TRIGGER_X = 7300; // Thủy Tinh Boss Intro Cutscene trigger & Arena West Fog Gate
export const ACT2_Z3_ARENA_LEFT_X = 7300;
export const ACT2_Z3_ARENA_RIGHT_X = 8320;
export const ACT2_Z3_SHRINE3_X = 7810; // Lư Hương Thủy Cung (ignites after defeating Thủy Tinh)
export const ACT2_Z3_BOSS_THRONE_X = 7940; // Sunken coral throne/pillar where Thủy Tinh awaits
export const ACT2_Z3_EXIT_GATE_X = 8350; // Zone 4 Exit Gate: Rừng Thiêng Cháy Rụi
export const ACT2_Z3_ARENA_LEFT_PILLAR = { x: 7415, y: 148, w: 150, h: 12 };
export const ACT2_Z3_ARENA_RIGHT_PILLAR = { x: 8075, y: 148, w: 150, h: 12 };

// =====================================================================
// ACT 2 SECRET SUB-ZONE: THẠCH CẦM CỔ ĐỘNG (X: 0 - 3600)
// =====================================================================
export const THACH_CAM_WIDTH = 3600;
export const THACH_CAM_FLOOR_Y = 224;
export const THACH_CAM_RETURN_X = 120; // Bậc đá trở lại Bến Đò Sương Mù
export const THACH_CAM_ARENA_LEFT_X = 1920; // Cổng Rồng Ngọc vào điện đàn đá
export const THACH_CAM_ARENA_RIGHT_X = 2860; // Vách thạch nhũ phía đông đấu trường
export const THACH_CAM_BOSS_X = 2300; // Thạch Cầm Sư – Mạc Thanh Âm
export const THACH_CAM_SHRINE_X = 2420; // Lư Hương Thạch Cầm Động (trồi lên sau khi Mạc Thanh Âm gục ngã)

// =====================================================================
// ACT 2 - ZONE 4: RỪNG THIÊNG CHÁY RỤI (X: 0 - 8400)
// =====================================================================
export const ACT2_Z4_WIDTH = 8400;
export const ACT2_Z4_FLOOR_Y = 236; // Tầng Trung: Đường mòn tro tàn & nền miếu đổ
export const ACT2_Z4_LOWER_FLOOR_Y = 320; // Tầng Hạ: Hang rễ cây âm ỉ dưới lòng đất
export const ACT2_Z4_SPAWN_X = 110;
export const ACT2_Z4_STAGE2_X = 2100; // Miếu Thần Bị Thiêu Rụi
export const ACT2_Z4_STAGE3_X = 4600; // Thung Lũng Rễ Cổ Thụ
export const ACT2_Z4_STAGE4_X = 6800; // Cổ Mộc Tế Đàn & Đấu Trường Mộc Vương
export const ACT2_Z4_SHRINE1_X = 250; // Lư Hương Bìa Rừng Cháy
export const ACT2_Z4_MINIBOSS_LEFT_X = 3900; // Đấu Trường Tiểu Trùm Miếu Đổ (Tây)
export const ACT2_Z4_MINIBOSS_RIGHT_X = 4600; // Đấu Trường Tiểu Trùm Miếu Đổ (Đông)
export const ACT2_Z4_MINIBOSS_X = 4250; // Hỏa Quỷ Tướng Quân – Chu Xích Viêm
export const ACT2_Z4_SHORTCUT_X = 4700; // Thân cây cháy đổ làm cầu tắt về lối cũ
export const ACT2_Z4_SHORTCUT_Y = 148;
export const ACT2_Z4_SHRINE2_X = 4850; // Lư Hương Thung Lũng Tro (trong hốc cổ thụ khổng lồ)
export const ACT2_Z4_SECRET_CHEST_X = 5950; // Rương Sắt Cổ ẩn trong Hang Rễ Cây Tầng Hạ
export const ACT2_Z4_SECRET_CHEST_Y = ACT2_Z4_LOWER_FLOOR_Y;
export const ACT2_Z4_ARENA_LEFT_X = 7300; // Đấu Trường Cổ Thụ Thành Tinh – Mộc Vương (Tây)
export const ACT2_Z4_ARENA_RIGHT_X = 8350; // Đấu Trường Cổ Thụ Thành Tinh – Mộc Vương (Đông)
export const ACT2_Z4_BOSS_X = 7920; // Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc
export const ACT2_Z4_SHRINE3_X = 7820; // Lư Hương Rừng Thiêng (chỉ trồi lên sau khi hạ Mộc Vương)
export const ACT2_Z4_EXIT_GATE_X = 8350; // Bậc đá lên Cổ Điện Thượng Nguồn (Khu Vực 5)
export const ACT2_Z4_SHRINE_KEEPER_X = 3100; // Người Canh Miếu Hấp Hối bên bệ thờ đổ nát
export const ACT2_Z4_NGOC_BOI_X = 3650; // Ngọc Bội Trấn Sơn rơi trong Hang Rễ Cây Tầng Hạ II
export const ACT2_Z4_WATER_CHANNEL_X = 5200; // Cửa Phai Mạch Nước Núi trên tầng tán cây
export const ACT2_Z4_WATER_CHANNEL_Y = 166;
export const ACT2_Z4_WATER_WALL_X = 5200; // Tường Lửa Hắc Ám chắn cầu báu vật tầng dưới
export const ACT2_Z4_BURNABLE_WALL_X = 6450; // Bức Tường Rễ Khô phong ấn Hang Tế Cổ Thụ
export const ACT2_Z4_HOLLOW_REAR_X = 6582; // Vách gốc cổ thụ phía đông của Hang Tế Cổ Thụ
export const ACT2_Z4_TOMB_ENTRANCE_X = 5400; // Bức Tường Đá Cổ Bị Nứt ở Tầng Hạ -> Mộ Cổ Tướng Quân
export const ACT2_Z4_BAO_QUYEN_X = 1650; // Nữ Đạo Sĩ Lạc Đường – Bảo Quyên trên mái miếu tầng trên
export const ACT2_Z4_BAO_QUYEN_Y = 164;
export const ACT2_Z4_BELL_ALTAR_X = 6900; // Tế Đàn Vong Linh trước Cổ Mộc Tế Đàn (trao Nhẫn Chiến Hồn Tản Viên)

export interface Zone4BellLocation {
  index: 0 | 1 | 2;
  x: number;
  y: number;
  tierLabel: string;
}

export const ACT2_Z4_BELL_LOCATIONS: readonly Zone4BellLocation[] = [
  { index: 0, x: 1100, y: 152, tierLabel: 'Tầng Tán Đa Cháy Sém' },
  { index: 1, x: 2800, y: ACT2_Z4_FLOOR_Y, tierLabel: 'Miếu Thần Bị Thiêu Rụi' },
  { index: 2, x: 6100, y: ACT2_Z4_LOWER_FLOOR_Y, tierLabel: 'Hang Rễ Cây Tầng Hạ' },
];

// =====================================================================
// ACT 2 SECRET SUB-AREA 4B: MỘ CỔ TƯỚNG QUÂN – HẦM TRO NGÀN NĂM (X: 0 - 3400)
// =====================================================================
export const MO_CO_WIDTH = 3400;
export const MO_CO_FLOOR_Y = 236;
export const MO_CO_RETURN_X = 115; // Bậc đá trở lên Hang Rễ Cây Rừng Thiêng
export const MO_CO_KHAC_MINH_X = 2250; // Di Thể Đạo Sĩ Khắc Minh trước cổng đấu trường
export const MO_CO_ARENA_LEFT_X = 2500; // Cổng Lăng Mộ Hắc Giáp Cấm Vệ – Lý Thiết Y (Tây)
export const MO_CO_ARENA_RIGHT_X = 3300; // Vách lăng mộ phía Đông
export const MO_CO_BOSS_X = 3020; // Hắc Giáp Cấm Vệ – Lý Thiết Y
export const MO_CO_SHRINE_X = 2920; // Lư Hương Mộ Cổ (trồi lên sau khi Lý Thiết Y gục ngã)

// =====================================================================
// ACT 2 - ZONE 5: ĐỈNH ĐỀN TẢN VIÊN & THƯỢNG ĐIỆN TẾ TRỜI (X: 0 - 12600)
// =====================================================================
export const ACT2_Z5_WIDTH = 12600;
export const ACT2_Z5_STAGE1_X = 0; // Chân Dốc Tản Viên & Bậc Đá Rồng
export const ACT2_Z5_STAGE2_X = 3200; // Sân Tam Quan & Vực Mây
export const ACT2_Z5_STAGE3_X = 6800; // Hang Linh Mạch & Hậu Điện
export const ACT2_Z5_STAGE4_X = 10200; // Thềm Cổ Điện & Thượng Điện Tế Trời
export const ACT2_Z5_SPAWN_X = 160;
export const ACT2_Z5_SHRINE1_X = 360; // Lư Hương Chân Dốc Tản Viên
export const ACT2_Z5_SHORTCUT_RETURN_X = 520; // Lối tắt nối về từ Hậu Điện
export const ACT2_Z5_BIA_DA_X = 7420; // Bia Đá Ký Ức trong Hang Linh Mạch
export const ACT2_Z5_MINIBOSS_LEFT_X = 8120;
export const ACT2_Z5_MINIBOSS_X = 8540; // Hắc Thạch Đại Tướng
export const ACT2_Z5_MINIBOSS_RIGHT_X = 8980;
export const ACT2_Z5_SHORTCUT_GATE_X = 9240; // Cổng tắt từ Hậu Điện về Chân Dốc Tản Viên
export const ACT2_Z5_SHRINE2_X = 10660; // Lư Hương Thềm Cổ Điện
export const ACT2_Z5_SUMMON_X = 11160; // Ấn Triệu Hồi Quan Võ Minh Đức
export const ACT2_Z5_FOG_GATE_X = 11340; // Màn Sương Thượng Điện Tế Trời
export const ACT2_Z5_ARENA_LEFT_X = 11360;
export const ACT2_Z5_BOSS_X = 11960; // Sơn Tinh – Tản Viên Sơn Thánh
export const ACT2_Z5_ARENA_RIGHT_X = 12320;
export const ACT2_Z5_ACT3_GATE_X = 12440; // Lối xuống Thôn Nhỏ (Hồi III)

export function getAct2Z5BaseY(x: number): number {
  if (x <= 560) return 480;
  if (x >= ACT2_Z5_FOG_GATE_X) return 120;
  return 480 - Math.min(360, Math.max(0, ((x - 560) / (ACT2_Z5_FOG_GATE_X - 560)) * 360));
}

export const ACT2_Z5_FOOT_Y = 480;
export const ACT2_Z5_MINIBOSS_Y = Math.round(getAct2Z5BaseY(ACT2_Z5_MINIBOSS_X)); // 214
export const ACT2_Z5_SHRINE2_Y = Math.round(getAct2Z5BaseY(ACT2_Z5_SHRINE2_X)); // 143
export const ACT2_Z5_SUMMIT_Y = 120;

export const ACT2_DOORWAYS: Doorway[] = [
  {
    id: 'door_rung_thieng_to_dinh_tan_vien',
    mapId: 'act2_rung_thieng',
    x: 8320,
    y: ACT2_Z4_FLOOR_Y,
    targetMapId: 'act2_dinh_tan_vien',
    targetX: ACT2_Z5_SPAWN_X,
    targetY: ACT2_Z5_FOOT_Y - 26,
    label: 'Bậc Đá Lên Đỉnh Đền Tản Viên',
    promptText: 'Bước Lên — Đỉnh Đền Tản Viên',
    tone: 'amber',
  },
  {
    id: 'door_dinh_tan_vien_to_rung_thieng',
    mapId: 'act2_dinh_tan_vien',
    x: ACT2_Z5_SPAWN_X,
    y: ACT2_Z5_FOOT_Y,
    targetMapId: 'act2_rung_thieng',
    targetX: 8320,
    targetY: ACT2_Z4_FLOOR_Y - 26,
    label: 'Trở Xuống Rừng Thiêng Cháy Rụi',
    promptText: 'Xuống Dốc — Rừng Thiêng Cháy Rụi',
    tone: 'amber',
  },
];

export interface CrossbowTrapDef {
  id: string;
  x: number;
  y: number;
  facing: 1 | -1;
  period: number;
  phaseOffset: number;
}

export const MO_CO_CROSSBOW_TRAPS: readonly CrossbowTrapDef[] = [
  { id: 'mc_trap_1', x: 760, y: MO_CO_FLOOR_Y - 22, facing: -1, period: 3.1, phaseOffset: 0.4 },
  { id: 'mc_trap_2', x: 1320, y: MO_CO_FLOOR_Y - 22, facing: -1, period: 2.9, phaseOffset: 1.5 },
  { id: 'mc_trap_3', x: 1710, y: MO_CO_FLOOR_Y - 22, facing: 1, period: 3.3, phaseOffset: 0.8 },
  { id: 'mc_trap_4', x: 2140, y: MO_CO_FLOOR_Y - 22, facing: -1, period: 2.8, phaseOffset: 2.1 },
];

export interface OilJarSpawn {
  id: string;
  x: number;
  y: number;
}

export const ACT2_Z4_OIL_JAR_SPAWNS: readonly OilJarSpawn[] = [
  { id: 'z4_jar_1', x: 910, y: ACT2_Z4_FLOOR_Y },
  { id: 'z4_jar_2', x: 1415, y: ACT2_Z4_FLOOR_Y },
  { id: 'z4_jar_3', x: 2295, y: ACT2_Z4_FLOOR_Y },
  { id: 'z4_jar_4', x: 2915, y: ACT2_Z4_FLOOR_Y },
  { id: 'z4_jar_5', x: 5215, y: ACT2_Z4_FLOOR_Y },
  { id: 'z4_jar_tomb_wall', x: 5424, y: ACT2_Z4_LOWER_FLOOR_Y },
  { id: 'z4_jar_6', x: 5835, y: ACT2_Z4_LOWER_FLOOR_Y },
  { id: 'z4_jar_7', x: 6140, y: ACT2_Z4_FLOOR_Y },
  { id: 'z4_jar_8', x: 6890, y: ACT2_Z4_FLOOR_Y },
];

export const ACT2_Z4_ROOT_TRAPS: ReadonlyArray<{ id: string; x: number; w: number; y: number }> = [
  { id: 'z4_root_trap_1', x: 1275, w: 86, y: ACT2_Z4_LOWER_FLOOR_Y },
  { id: 'z4_root_trap_2', x: 1685, w: 82, y: ACT2_Z4_LOWER_FLOOR_Y },
  { id: 'z4_root_trap_3', x: 3175, w: 88, y: ACT2_Z4_LOWER_FLOOR_Y },
  { id: 'z4_root_trap_4', x: 5510, w: 88, y: ACT2_Z4_LOWER_FLOOR_Y },
  { id: 'z4_root_trap_5', x: 6045, w: 88, y: ACT2_Z4_LOWER_FLOOR_Y },
];

export interface BachDangStake {
  x: number;
  topY: number;
  angleDeg: number; // 55°–75° iconic diagonal river stake angle
  thickness: number;
  ironTip: boolean;
}

// Iconic Bạch Đằng Iron-Tipped River Stakes (Cọc Gỗ Bạch Đằng) jutting diagonally from the deep swamp
export const ACT2_Z3_STAKES: BachDangStake[] = [
  { x: 420, topY: 138, angleDeg: 66, thickness: 10, ironTip: true },
  { x: 515, topY: 120, angleDeg: 70, thickness: 11, ironTip: true },
  { x: 640, topY: 146, angleDeg: 60, thickness: 10, ironTip: true },
  { x: 790, topY: 106, angleDeg: 72, thickness: 12, ironTip: true },
  { x: 960, topY: 132, angleDeg: 64, thickness: 10, ironTip: true },
  { x: 1185, topY: 96, angleDeg: 68, thickness: 12, ironTip: true },
  { x: 1380, topY: 124, angleDeg: 58, thickness: 10, ironTip: true },
  { x: 1620, topY: 104, angleDeg: 73, thickness: 11, ironTip: true },
  { x: 1845, topY: 136, angleDeg: 62, thickness: 11, ironTip: true },
  { x: 2040, topY: 118, angleDeg: 69, thickness: 10, ironTip: true },
  { x: 2360, topY: 134, angleDeg: 65, thickness: 11, ironTip: true },
  { x: 2680, topY: 112, angleDeg: 74, thickness: 12, ironTip: true },
  { x: 3010, topY: 142, angleDeg: 57, thickness: 10, ironTip: true },
  { x: 3440, topY: 122, angleDeg: 67, thickness: 11, ironTip: true },
  { x: 3780, topY: 102, angleDeg: 71, thickness: 12, ironTip: true },
  { x: 4120, topY: 130, angleDeg: 63, thickness: 11, ironTip: true },
  { x: 4860, topY: 140, angleDeg: 61, thickness: 10, ironTip: true },
  { x: 5280, topY: 124, angleDeg: 72, thickness: 11, ironTip: true },
  { x: 5890, topY: 138, angleDeg: 59, thickness: 10, ironTip: true },
  { x: 6440, topY: 118, angleDeg: 68, thickness: 12, ironTip: true },
  { x: 6860, topY: 126, angleDeg: 64, thickness: 11, ironTip: true },
  { x: 7060, topY: 144, angleDeg: 70, thickness: 10, ironTip: true },
];

export const ACT2_SHRINE_LOCATIONS: ShrineLocation[] = [
  {
    id: 'suoi_reu',
    act: 2,
    mapId: 'act2_tan_vien',
    name: 'Lư Hương Suối Rêu',
    zoneLabel: 'Hồi 2 · Thung Lũng Suối Rêu & Phế Tích Cổ Tự',
    description:
      'Bát hương cổ mọc đầy rêu xanh bên dòng suối đá giữa thung lũng phế tích, trạm nghỉ an toàn trước khi tiến lên Thánh Địa Đền Tản Viên.',
    targetX: ACT2_SHRINE_SUOI_REU_X - 24,
    targetY: GROUND_Y - 26,
    shrineX: ACT2_SHRINE_SUOI_REU_X,
    shrineY: GROUND_Y,
    actAvailable: true,
  },
  {
    id: 'den_tan_vien',
    act: 2,
    mapId: 'act2_tan_vien',
    name: 'Lư Hương Đền Tản Viên',
    zoneLabel: 'Hồi 2 · Thánh Địa Đền Tản Viên',
    description:
      'Thánh địa cổ kính được kết giới kim quang che chở giữa sườn núi Tản Viên, nơi Lão Tượng Thần và Đạo Sĩ Thủ Đền trú ngụ.',
    targetX: ACT2_SHRINE_X - 24,
    targetY: GROUND_Y - 26,
    shrineX: ACT2_SHRINE_X,
    shrineY: GROUND_Y,
    actAvailable: true,
  },
  {
    id: 'dau_de',
    act: 2,
    mapId: 'act2_tram_thuy',
    name: 'Lư Hương Đầu Đê',
    zoneLabel: 'Hồi 2 · Cánh Đồng Trầm Thủy — Đê Vỡ & Cổng Làng Ngập Lũ',
    description:
      'Bát hương cổ đặt nơi mặt đê vỡ đầu Cánh Đồng Trầm Thủy, điểm dừng chân giữa màn mưa giông và dòng Hắc Thủy.',
    targetX: ACT2_Z2_SHRINE1_X - 24,
    targetY: ACT2_Z2_DRY_GROUND_Y - 26,
    shrineX: ACT2_Z2_SHRINE1_X,
    shrineY: ACT2_Z2_DRY_GROUND_Y,
    actAvailable: true,
  },
  {
    id: 'dinh_ngap_nuoc',
    act: 2,
    mapId: 'act2_tram_thuy',
    name: 'Lư Hương Đình Ngập Nước',
    zoneLabel: 'Hồi 2 · Cánh Đồng Trầm Thủy — Quần Thể Đình Cổ & Tháp Chuông',
    description:
      'Sàn gỗ tế tự nổi cao giữa biển nước đen, ngay lối vào quần thể ba mái đình cổ và Tháp Chuông Đình Cổ.',
    targetX: ACT2_Z2_SHRINE2_X - 24,
    targetY: ACT2_Z2_SHRINE2_Y - 26,
    shrineX: ACT2_Z2_SHRINE2_X,
    shrineY: ACT2_Z2_SHRINE2_Y,
    actAvailable: true,
  },
  {
    id: 'ben_coc_bach_dang',
    act: 2,
    mapId: 'act2_bach_dang',
    name: 'Lư Hương Bến Cọc',
    zoneLabel: 'Hồi 2 · Đầm Lầy Bạch Đằng — Bến Cọc Cổ',
    description:
      'Bến gỗ cổ nhô trên bãi cọc sắt Bạch Đằng, nơi mở ra ba tầng thám hiểm giữa ngọn cọc, chiến thuyền đắm và đáy đầm Hắc Thủy.',
    targetX: ACT2_Z3_SHRINE1_X - 24,
    targetY: ACT2_Z3_DRY_DECK_Y - 26,
    shrineX: ACT2_Z3_SHRINE1_X,
    shrineY: ACT2_Z3_DRY_DECK_Y,
    actAvailable: true,
  },
  {
    id: 'rung_duoc',
    act: 2,
    mapId: 'act2_bach_dang',
    name: 'Lư Hương Rừng Đước',
    zoneLabel: 'Hồi 2 · Đầm Lầy Bạch Đằng — Tán Rừng Đước Chằng Chịt',
    description:
      'Chòi gỗ cao treo giữa tán đước cổ thụ chằng chịt rễ đâm xuống đầm lầy, kết nối lối tắt cầu ván hướng về cửa Thủy Cung.',
    targetX: ACT2_Z3_SHRINE2_X - 24,
    targetY: ACT2_Z3_SHRINE2_Y - 26,
    shrineX: ACT2_Z3_SHRINE2_X,
    shrineY: ACT2_Z3_SHRINE2_Y,
    actAvailable: true,
  },
  {
    id: 'thuy_cung',
    act: 2,
    mapId: 'act2_bach_dang',
    name: 'Lư Hương Thủy Cung',
    zoneLabel: 'Hồi 2 · Thủy Cung Sa Đọa — Điện Long Vương',
    description:
      'Ngọn lửa chấp niệm bùng lên giữa sân rồng ngập nước sau khi Thủy Tinh – Long Vương Sa Đọa gục ngã, soi lối lên Rừng Thiêng Cháy Rụi.',
    targetX: ACT2_Z3_SHRINE3_X - 24,
    targetY: ACT2_Z3_ARENA_FLOOR_Y - 26,
    shrineX: ACT2_Z3_SHRINE3_X,
    shrineY: ACT2_Z3_ARENA_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'thach_cam_dong',
    act: 2,
    mapId: 'act2_thach_cam_dong',
    name: 'Lư Hương Thạch Cầm Động',
    zoneLabel: 'Hồi 2 · Động Đàn Đá Đáy Đầm',
    description:
      'Bát hương cổ trồi lên giữa hang thạch nhũ phát quang sau khi Thạch Cầm Sư – Mạc Thanh Âm giải thoát khỏi chấp niệm.',
    targetX: THACH_CAM_SHRINE_X - 24,
    targetY: THACH_CAM_FLOOR_Y - 26,
    shrineX: THACH_CAM_SHRINE_X,
    shrineY: THACH_CAM_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'bia_rung_chay',
    act: 2,
    mapId: 'act2_rung_thieng',
    name: 'Lư Hương Bìa Rừng Cháy',
    zoneLabel: 'Hồi 2 · Rừng Thiêng Cháy Rụi — Bìa Rừng Tro Tàn',
    description:
      'Bát hương cổ đặt giữa trại quân bị thiêu rụi nơi cửa rừng, điểm khởi hành rẽ lên tán đa cháy sém hoặc men đường mòn tro tàn.',
    targetX: ACT2_Z4_SHRINE1_X - 24,
    targetY: ACT2_Z4_FLOOR_Y - 26,
    shrineX: ACT2_Z4_SHRINE1_X,
    shrineY: ACT2_Z4_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'thung_lung_tro',
    act: 2,
    mapId: 'act2_rung_thieng',
    name: 'Lư Hương Thung Lũng Tro',
    zoneLabel: 'Hồi 2 · Rừng Thiêng Cháy Rụi — Thung Lũng Rễ Cổ Thụ',
    description:
      'Bát hương ẩn mình trong hốc thân cổ thụ khổng lồ còn âm ỉ khói trầm, nối liền lối tắt cây cầu cháy và lối xuống hang rễ ngầm.',
    targetX: ACT2_Z4_SHRINE2_X - 24,
    targetY: ACT2_Z4_FLOOR_Y - 26,
    shrineX: ACT2_Z4_SHRINE2_X,
    shrineY: ACT2_Z4_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'rung_thieng',
    act: 2,
    mapId: 'act2_rung_thieng',
    name: 'Lư Hương Rừng Thiêng',
    zoneLabel: 'Hồi 2 · Cổ Mộc Tế Đàn — Đấu Trường Mộc Vương',
    description:
      'Ngọn lửa chấp niệm trồi lên từ lớp tro dày giữa Cổ Mộc Tế Đàn sau khi Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc gục ngã.',
    targetX: ACT2_Z4_SHRINE3_X - 24,
    targetY: ACT2_Z4_FLOOR_Y - 26,
    shrineX: ACT2_Z4_SHRINE3_X,
    shrineY: ACT2_Z4_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'mo_co_tuong_quan',
    act: 2,
    mapId: 'act2_mo_co',
    name: 'Lư Hương Mộ Cổ',
    zoneLabel: 'Hồi 2 · Mộ Cổ Tướng Quân — Hầm Tro Ngàn Năm',
    description:
      'Bát hương cổ trồi lên giữa đại điện đá ong trong Hầm Tro Ngàn Năm sau khi Hắc Giáp Cấm Vệ – Lý Thiết Y gục ngã.',
    targetX: MO_CO_SHRINE_X - 24,
    targetY: MO_CO_FLOOR_Y - 26,
    shrineX: MO_CO_SHRINE_X,
    shrineY: MO_CO_FLOOR_Y,
    actAvailable: true,
  },
  {
    id: 'chan_doc_tan_vien',
    act: 2,
    mapId: 'act2_dinh_tan_vien',
    name: 'Lư Hương Chân Dốc Tản Viên',
    zoneLabel: 'Hồi Hai · Đỉnh Đền Tản Viên — Chân Dốc Tản Viên',
    description:
      'Bát hương đá rồng đặt nơi chân bậc thềm mù sương, nơi người lữ hành chỉnh đốn binh giáp trước khi leo lên Sân Tam Quan và Vực Mây.',
    targetX: ACT2_Z5_SHRINE1_X - 24,
    targetY: ACT2_Z5_FOOT_Y - 26,
    shrineX: ACT2_Z5_SHRINE1_X,
    shrineY: ACT2_Z5_FOOT_Y,
    actAvailable: true,
  },
  {
    id: 'them_co_dien',
    act: 2,
    mapId: 'act2_dinh_tan_vien',
    name: 'Lư Hương Thềm Cổ Điện',
    zoneLabel: 'Hồi Hai · Đỉnh Đền Tản Viên — Thềm Cổ Điện',
    description:
      'Bát hương linh sơn cháy âm ỉ ngay trước thềm Thượng Điện Tế Trời, nơi phong ấn Hắc Linh đang rạn nứt giữa sấm đen và đá vỡ.',
    targetX: ACT2_Z5_SHRINE2_X - 24,
    targetY: ACT2_Z5_SHRINE2_Y - 26,
    shrineX: ACT2_Z5_SHRINE2_X,
    shrineY: ACT2_Z5_SHRINE2_Y,
    actAvailable: true,
  },
];

// ACT 2 - ZONE 1 PLATFORMS: BÌA RỪNG TẢN VIÊN (0..2000), THUNG LŨNG SUỐI RÊU (2000..4400) & THÁNH ĐỊA ĐỀN TẢN VIÊN (4400..6800)
export const ACT2_PLATFORMS: Platform[] = [
  // Continuous lush mossy forest earth & stone temple courtyard floor (with sunken mossy stream ravines spanned by suspension bridges!)
  { x: 0, y: GROUND_Y, w: 2260, h: 64, kind: 'ground' }, // Bìa Rừng Tản Viên + West bank of Ravine #1
  { x: 2260, y: GROUND_Y + 34, w: 230, h: 42, kind: 'ground' }, // Sunken mossy stream bed #1 (wadeable below suspension bridge)
  { x: 2490, y: GROUND_Y, w: 1060, h: 64, kind: 'ground' }, // Central Valley & Lư Hương Suối Rêu plateau (2490..3550)
  { x: 3550, y: GROUND_Y + 36, w: 260, h: 42, kind: 'ground' }, // Sunken mossy stream bed #2 (wadeable below suspension bridge)
  { x: 3810, y: GROUND_Y, w: ACT2_WIDTH - 3810, h: 64, kind: 'ground' }, // Eastern Ancient Ruins & Đền Tản Viên Sanctuary (3810..6800)

  // --- SECTION 1: BÌA RỪNG TẢN VIÊN (X: 0 - 2000) ---
  { x: 520, y: 182, w: 120, h: 10, kind: 'bridge' }, // Mossy wooden log bridge
  { x: 760, y: 152, w: 130, h: 10, kind: 'bridge' }, // Elevated sniper platform #1 (Cung Thủ Lửa Đen #1)
  { x: 960, y: 184, w: 110, h: 10, kind: 'stone' }, // Ancient moss-draped altar step
  { x: 1185, y: 168, w: 125, h: 10, kind: 'bridge' }, // High wooden forest canopy bridge
  { x: 1380, y: 144, w: 185, h: 12, kind: 'stone' }, // Overgrown forest ruin terrace (Chest: Khối Thần Thiết Lớn!)
  { x: 1620, y: 154, w: 135, h: 10, kind: 'bridge' }, // Elevated sniper platform #2 (Cung Thủ Lửa Đen #2)
  { x: 1825, y: 188, w: 105, h: 10, kind: 'stone' }, // Stepping stone into Thung Lũng Suối Rêu

  // --- SECTION 2: THUNG LŨNG SUỐI RÊU & PHẾ TÍCH CỔ TỰ (X: 2000 - 4400) ---
  { x: 2050, y: 182, w: 130, h: 10, kind: 'stone' }, // Mossy gatehouse lower ledge
  { x: 2255, y: 214, w: 240, h: 8, kind: 'bridge' }, // Wooden Suspension Bridge #1 over Suối Rêu Ravine #1
  { x: 2330, y: 148, w: 105, h: 10, kind: 'bridge' }, // High canopy archer perch above Ravine #1
  { x: 2560, y: 178, w: 120, h: 10, kind: 'stone' }, // Multi-tiered Ancient Temple Ruin tier 1
  { x: 2665, y: 132, w: 165, h: 12, kind: 'stone' }, // Multi-tiered Ancient Temple Ruin tier 2 (Chest: Khối Thần Thiết Lớn #2!)
  { x: 2865, y: 174, w: 115, h: 10, kind: 'stone' }, // Ruin east descent step
  { x: 3020, y: 214, w: 160, h: 10, kind: 'stone' }, // Lư Hương Suối Rêu checkpoint stone dais (X: 3100)
  { x: 3320, y: 176, w: 130, h: 10, kind: 'stone' }, // East ruin watch ledge before Ravine #2
  { x: 3545, y: 214, w: 270, h: 8, kind: 'bridge' }, // Wooden Suspension Bridge #2 over Suối Rêu Ravine #2
  { x: 3630, y: 144, w: 120, h: 10, kind: 'bridge' }, // High wooden rope-bridge overlook above Ravine #2
  { x: 3885, y: 176, w: 115, h: 10, kind: 'stone' }, // Cổ Tự Ruin lower tier
  { x: 3985, y: 128, w: 175, h: 12, kind: 'stone' }, // Cổ Tự Ruin upper sanctuary roof (Chest: Khối Thần Thiết Lớn #3!)
  { x: 4210, y: 184, w: 110, h: 10, kind: 'stone' }, // Stepping stone toward Tam Quan Đền Tản Viên

  // --- SECTION 3: THÁNH ĐỊA ĐỀN TẢN VIÊN SANCTUARY (X: 4400 - 6800) ---
  { x: ACT2_SHRINE_X - 130, y: 214, w: 260, h: 10, kind: 'stone' }, // Lư Hương Đền Tản Viên raised stone dais (X: 5000)
  { x: ACT2_BLACKSMITH_X - 70, y: 216, w: 160, h: 8, kind: 'stone' }, // Lão Tượng Thần forge hearth dais (X: 5350)
  { x: ACT2_TAOIST_X - 65, y: 216, w: 140, h: 8, kind: 'stone' }, // Đạo Sĩ Thủ Đền meditation terrace (X: 5750)
];

// ACT 2 - ZONE 2 PLATFORMS: CÁNH ĐỒNG TRẦM THỦY (THE SUNKEN FLOODPLAINS, X: 0 - 8400)
export const ACT2_Z2_DRAWBRIDGE_PLATFORM: Platform = {
  x: 4285,
  y: 186,
  w: 755,
  h: 10,
  kind: 'shortcut',
};

export const ACT2_Z2_PLATFORMS: Platform[] = [
  // Alternating raised dry embankments (ACT2_Z2_DRY_GROUND_Y = 198, visibly above waterSurfaceY = 212)
  // and sunken riverbed basins (ACT2_Z2_RIVERBED_Y = 228, below waterSurfaceY = 212 so Hắc Thủy fills the gaps naturally).

  // --- STAGE 1: ĐÊ VỠ & CỔNG LÀNG NGẬP LŨ (X: 0 - 1800) ---
  { x: 0, y: ACT2_Z2_DRY_GROUND_Y, w: 820, h: 140, kind: 'ground' }, // Raised Western Dike (Spawn & Lư Hương Đầu Đê at X: 250, Corpse at X: 680)
  { x: 820, y: ACT2_Z2_RIVERBED_Y, w: 420, h: 110, kind: 'ground' }, // Sunken Flooded Dike Breach #1
  { x: 1240, y: ACT2_Z2_DRY_GROUND_Y, w: 110, h: 140, kind: 'ground' }, // Raised Village Gate Stone Islet
  { x: 1350, y: ACT2_Z2_RIVERBED_Y, w: 270, h: 110, kind: 'ground' }, // Sunken Channel under Broken Bridge
  { x: 1620, y: ACT2_Z2_DRY_GROUND_Y, w: 190, h: 140, kind: 'ground' }, // Raised East Bridge Abutment Dike
  { x: 870, y: 184, w: 115, h: 10, kind: 'bridge' }, // Broken dike plank #1 over Hắc Thủy
  { x: 1055, y: 174, w: 120, h: 10, kind: 'bridge' }, // Flooded village archway beam
  { x: 1320, y: 168, w: 300, h: 12, kind: 'bridge' }, // Broken stone bridge upper deck (hidden chest underneath at X: 1480!)
  { x: 1665, y: 186, w: 100, h: 10, kind: 'stone' }, // Stepped dike parapet

  // --- STAGE 2: XÓM CHÀI NỔI & BẾN ĐÒ SƯƠNG MÙ (X: 1800 - 4000) ---
  { x: 1810, y: ACT2_Z2_RIVERBED_Y, w: 865, h: 110, kind: 'ground' }, // Sunken Fishing Village Lagoon #1
  { x: 2675, y: ACT2_Z2_DRY_GROUND_Y, w: 195, h: 140, kind: 'ground' }, // Dry Stone Landing: Bến Đò Sương Mù Phong Ấn (X: 2800)
  { x: 2870, y: ACT2_Z2_RIVERBED_Y, w: 1120, h: 110, kind: 'ground' }, // Sunken Fishing Village Lagoon #2
  // Bamboo stilts & overturned wooden boats spanning deep Hắc Thủy (all elevated above waterSurfaceY = 212)
  { x: 1845, y: 188, w: 120, h: 10, kind: 'bridge' }, // Sunken bamboo stilt pier #1
  { x: 2020, y: 164, w: 115, h: 10, kind: 'bridge' }, // Floating fisherman hut deck #1
  { x: 2190, y: 192, w: 130, h: 10, kind: 'bridge' }, // Overturned wooden sampan boat #1
  { x: 2375, y: 166, w: 125, h: 10, kind: 'bridge' }, // Bamboo stilt roof #2
  { x: 2540, y: 192, w: 110, h: 10, kind: 'bridge' }, // Boat plank landing before Sealed Dock
  { x: 2980, y: 188, w: 120, h: 10, kind: 'bridge' }, // Overturned wooden boat #2
  { x: 3165, y: 162, w: 125, h: 10, kind: 'bridge' }, // Sunken stilt shack #3
  { x: 3320, y: 160, w: 100, h: 10, kind: 'bridge' }, // Watchtower climb step
  { x: 3440, y: ACT2_Z2_FERRYMAN_Y, w: 220, h: 12, kind: 'bridge' }, // Flooded Watchtower Roof — Lão Lái Đò Mù (X: 3550, Y: 128)
  { x: 3710, y: 166, w: 125, h: 10, kind: 'bridge' }, // East stilt landing
  { x: 3870, y: 192, w: 115, h: 10, kind: 'bridge' }, // Overturned boat leading to Stage 3

  // --- STAGE 3: QUẦN THỂ ĐÌNH CỔ & THÁP CHUÔNG CHÌM (X: 4000 - 6200) ---
  { x: 3990, y: ACT2_Z2_DRY_GROUND_Y, w: 290, h: 140, kind: 'ground' }, // Raised Shrine Courtyard Bank (X: 3990..4280)
  { x: 4280, y: ACT2_Z2_RIVERBED_Y, w: 1880, h: 110, kind: 'ground' }, // Sunken Communal House Courtyard & Bell Tower Moat
  { x: 4015, y: ACT2_Z2_SHRINE2_Y, w: 265, h: 12, kind: 'bridge' }, // Raised wooden shrine deck: Lư Hương Đình Ngập Nước (X: 4150, Y: 188)
  // Đình Cổ 1 (Multi-tiered curved-roof communal house #1)
  { x: 4345, y: 160, w: 265, h: 10, kind: 'bridge' }, // Đình Cổ 1 lower eaves
  { x: 4410, y: 116, w: 155, h: 10, kind: 'bridge' }, // Đình Cổ 1 curved roof ridge (Phù Thủy Sương Mù #1)
  // Đình Cổ 2 (Multi-tiered curved-roof communal house #2)
  { x: 4680, y: 156, w: 270, h: 10, kind: 'bridge' }, // Đình Cổ 2 lower eaves
  { x: 4745, y: 112, w: 160, h: 10, kind: 'bridge' }, // Đình Cổ 2 curved roof ridge
  // Tháp Chuông Đình Cổ (Sunken Bell Tower — Shortcut Chain at X: 5100, Chest at X: 5185, Y: 74)
  { x: 5030, y: 156, w: 235, h: 10, kind: 'stone' }, // Bell Tower mid gallery
  { x: 5045, y: ACT2_Z2_BELL_CHAIN_Y, w: 210, h: 10, kind: 'bridge' }, // Bell Tower chain balcony (X: 5100)
  { x: 5100, y: ACT2_Z2_BELL_CHEST_Y, w: 145, h: 10, kind: 'bridge' }, // Bell Tower summit chest deck (X: 5185, Y: 74)
  { x: 5265, y: 42, w: 96, h: 10, kind: 'bridge' }, // Hidden high belfry alcove (Kim Cang Hộ Thể Phù!)
  // Đình Cổ 3 (Multi-tiered curved-roof communal house #3)
  { x: 5365, y: 158, w: 300, h: 10, kind: 'bridge' }, // Đình Cổ 3 lower eaves
  { x: 5435, y: 114, w: 170, h: 10, kind: 'bridge' }, // Đình Cổ 3 curved roof ridge (Phù Thủy Sương Mù #2)
  { x: 5730, y: 174, w: 130, h: 10, kind: 'bridge' }, // Flooded courtyard bridge #1
  { x: 5930, y: 192, w: 145, h: 10, kind: 'stone' }, // Flooded courtyard step before Ancient Dam

  // --- STAGE 4: ĐẬP TRÀN CỔ & CỬA CỐNG BẠCH ĐẰNG (X: 6200 - 8400) ---
  { x: 6160, y: ACT2_Z2_DRY_GROUND_Y, w: 265, h: 140, kind: 'ground' }, // Ancient Stone Dam West Apron
  { x: 6425, y: ACT2_Z2_RIVERBED_Y, w: 295, h: 110, kind: 'ground' }, // Sunken Spillway Channel #1
  { x: 6720, y: ACT2_Z2_DRY_GROUND_Y, w: 320, h: 140, kind: 'ground' }, // Widened Mid Dam Combat Plaza (Trần Hắc Thủy Mini-Boss Arena, X: 6720-7040)
  { x: 7040, y: ACT2_Z2_RIVERBED_Y, w: 215, h: 110, kind: 'ground' }, // Sunken Spillway Channel #2
  { x: 7255, y: ACT2_Z2_DRY_GROUND_Y, w: 380, h: 140, kind: 'ground' }, // Raised Hydraulic Winch Dam Platform (X: 7400)
  { x: 7635, y: ACT2_Z2_RIVERBED_Y, w: 415, h: 110, kind: 'ground' }, // Sunken Spillway Channel #3
  { x: 8050, y: ACT2_Z2_DRY_GROUND_Y, w: ACT2_Z2_WIDTH - 8050, h: 140, kind: 'ground' }, // Raised Sluice Gate & Bạch Đằng Portal Causeway
  { x: 6460, y: 174, w: 145, h: 10, kind: 'stone' }, // Dam spillway arch #1
  { x: 6665, y: 154, w: 135, h: 10, kind: 'stone' }, // Upper dam buttress (Phù Thủy Sương Mù #3)
  { x: 7025, y: 174, w: 150, h: 10, kind: 'stone' }, // Dam spillway arch #2
  { x: 7690, y: 178, w: 145, h: 10, kind: 'stone' }, // East spillway walkway
  { x: 7895, y: 186, w: 125, h: 10, kind: 'stone' }, // Final pier before Sluice Gate
];

// =====================================================================
// ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA (X: 0 - 8400)
// 3 Interconnected Vertical Exploration Tiers across 4 Landmark Stages
// =====================================================================
export const ACT2_Z3_SHORTCUT_PLATFORMS: Platform[] = [
  { x: 4680, y: 100, w: 320, h: 10, kind: 'bridge' },
  { x: 5000, y: 104, w: 320, h: 10, kind: 'bridge' },
  { x: 5320, y: 108, w: 325, h: 10, kind: 'bridge' },
];

export const ACT2_Z3_PLATFORMS: Platform[] = [
  // --- STAGE 1: BẾN CỌC BẠCH ĐẰNG (X: 0 - 2100) ---
  // Lower Tier (Tầng Hạ — Đáy Đầm Hắc Thủy) & Dry Entry Pier (Lư Hương Bến Cọc at X: 250)
  { x: 0, y: ACT2_Z3_DRY_DECK_Y, w: 365, h: 140, kind: 'ground' }, // Wooden Bến Cọc entry pier above waterline
  { x: 365, y: ACT2_Z3_SWAMP_FLOOR_Y, w: 1735, h: 90, kind: 'ground' }, // Deep flooded Bạch Đằng riverbed
  // Middle Tier (Tầng Trung — Ván Thuyền Đắm & Cồn Bùn)
  { x: 485, y: 184, w: 155, h: 12, kind: 'bridge' }, // Sunken hull planks #1
  { x: 745, y: 178, w: 175, h: 12, kind: 'bridge' }, // Tilted sampan hull
  { x: 1030, y: 186, w: 190, h: 12, kind: 'stone' }, // Mudbank island with mossy ruins
  { x: 1320, y: 176, w: 205, h: 12, kind: 'bridge' }, // Shattered warship bow deck
  { x: 1645, y: 184, w: 180, h: 12, kind: 'bridge' }, // Drifting pontoon
  { x: 1920, y: 182, w: 190, h: 12, kind: 'stone' }, // Stage 1/2 rocky mudbank boundary
  // Upper Tier (Tầng Thượng — Ngọn Cọc Bạch Đằng & Tán Đước, max step <= 48px)
  { x: 400, y: 138, w: 72, h: 9, kind: 'bridge' }, // Notched stake platform #1
  { x: 505, y: 120, w: 85, h: 9, kind: 'bridge' }, // Notched stake platform #2
  { x: 755, y: 106, w: 115, h: 9, kind: 'bridge' }, // High stake sniper roost
  { x: 1140, y: 96, w: 125, h: 9, kind: 'bridge' }, // High stake & branch crossing
  { x: 1360, y: 124, w: 100, h: 9, kind: 'bridge' }, // Mid-high stake bridge
  { x: 1580, y: 104, w: 125, h: 9, kind: 'bridge' }, // Upper mangrove limb (Sương Mù Thảo)
  { x: 1810, y: 136, w: 105, h: 9, kind: 'bridge' }, // Descent onto Stage 2 masts

  // --- STAGE 2: NGHĨA ĐỊA CHIẾN THUYỀN (X: 2100 - 4400) ---
  // Continuous Deep Swamp Floor (with Đàn Đá Dưới Đáy Đầm at X: 3300)
  { x: 2100, y: ACT2_Z3_SWAMP_FLOOR_Y, w: 2300, h: 90, kind: 'ground' },
  // Middle Tier — Massive Tilted 16th-Century Warship Decks & Hollow Cabins
  { x: 2180, y: 180, w: 265, h: 14, kind: 'bridge' }, // Warship #1 Foredeck (Tướng Đắm Tàu #1)
  { x: 2530, y: 164, w: 240, h: 14, kind: 'bridge' }, // Warship #1 Raised Quarterdeck
  { x: 2875, y: 184, w: 225, h: 14, kind: 'bridge' }, // Shattered Stern Floating Planks
  { x: 3195, y: 194, w: 215, h: 12, kind: 'stone' }, // Sunken stone ring above Đàn Đá (X: 3300)
  { x: 3495, y: 176, w: 295, h: 14, kind: 'bridge' }, // Flagship Wreck Main Deck (Tướng Đắm Tàu #2)
  { x: 3865, y: 158, w: 235, h: 14, kind: 'bridge' }, // Flagship Shattered Stern Castle
  { x: 4165, y: 184, w: 220, h: 12, kind: 'stone' }, // Mangrove Root Bank leading into Stage 3
  // Upper Tier — Broken Warship Masts, Crow's Nests & Rigging
  { x: 2345, y: 118, w: 115, h: 9, kind: 'bridge' }, // Warship #1 Broken Mast Crossbeam
  { x: 2635, y: 92, w: 120, h: 9, kind: 'bridge' }, // Crow's Nest Overlook (Xạ Thủ Ngọn Cọc)
  { x: 2985, y: 116, w: 110, h: 9, kind: 'bridge' }, // Rigging Spar
  { x: 3360, y: 108, w: 115, h: 9, kind: 'bridge' }, // Flagship Bowsprit
  { x: 3695, y: 92, w: 140, h: 9, kind: 'bridge' }, // Flagship High Mast Yardarm (Sương Mù Thảo)
  { x: 3725, y: 24, w: 98, h: 9, kind: 'bridge' }, // Highest Broken Crow's-Nest Mast (Thần Hành Phong Phù!)
  { x: 4045, y: 114, w: 125, h: 9, kind: 'bridge' }, // Broken Boom reaching toward Rừng Đước

  // --- STAGE 3: RỪNG ĐƯỚC CHẰNG CHỊT (X: 4400 - 6600) ---
  // Lower Tier — Deep Flooded Mangrove Floor & Hidden Root Cavern (Secret Iron Chest at X: 6100)
  { x: 4400, y: ACT2_Z3_SWAMP_FLOOR_Y, w: 2200, h: 90, kind: 'ground' },
  { x: 4545, y: 216, w: 115, h: 10, kind: 'stone' }, // Secret Root-Vaulted Shrine behind waterfall/mangroves (Trấn Tà Chu Sa Chú!)
  // Ascent Root Terraces up to Lư Hương Rừng Đước Treehouse (X: 4550, Y: 94)
  { x: 4380, y: 162, w: 110, h: 10, kind: 'bridge' },
  { x: 4430, y: 128, w: 115, h: 10, kind: 'bridge' },
  { x: 4475, y: ACT2_Z3_SHRINE2_Y, w: 215, h: 12, kind: 'bridge' }, // Lư Hương Rừng Đước High Treehouse Platform!
  // Middle Tier — Interlocking Mangrove Arch-Roots & Mud Islands
  { x: 4725, y: 184, w: 200, h: 12, kind: 'stone' }, // Root Arch Island #1
  { x: 5015, y: 176, w: 220, h: 12, kind: 'bridge' }, // Gnarled Root Bridge
  { x: 5340, y: 184, w: 215, h: 12, kind: 'stone' }, // Root Arch Island #2
  { x: 5645, y: 176, w: 215, h: 12, kind: 'bridge' }, // Winch Tower Base Deck
  { x: 5935, y: 188, w: 295, h: 14, kind: 'stone' }, // Overhanging Root Cavern Roof (hides X: 6100 Iron Chest beneath!)
  { x: 6320, y: 180, w: 245, h: 12, kind: 'stone' }, // East Mangrove Causeway
  // Upper Tier — Mangrove Canopy & Shortcut Winch Platform (X: 5700, Y: 108)
  { x: 4840, y: 132, w: 130, h: 9, kind: 'bridge' }, // Mid Canopy Limb #1
  { x: 5140, y: 126, w: 135, h: 9, kind: 'bridge' }, // Mid Canopy Limb #2
  { x: 5450, y: 142, w: 135, h: 9, kind: 'bridge' }, // Ascent to Winch
  { x: 5625, y: ACT2_Z3_SHORTCUT_WINCH_Y, w: 165, h: 10, kind: 'bridge' }, // Rope Winch Platform (X: 5700)
  { x: 5940, y: 112, w: 155, h: 9, kind: 'bridge' }, // High Canopy above Root Cavern
  { x: 6250, y: 122, w: 150, h: 9, kind: 'bridge' }, // East Canopy Lookout

  // --- STAGE 4: CỬA THỦY CUNG & ĐẤU TRƯỜNG THỦY TINH (X: 6600 - 8400) ---
  // Sunken Stone Approach & Dragon Archway (X: 7180)
  { x: 6600, y: ACT2_Z3_DRY_DECK_Y, w: 255, h: 140, kind: 'ground' }, // Outer Palace Causeway
  { x: 6855, y: ACT2_Z3_SWAMP_FLOOR_Y, w: 215, h: 90, kind: 'ground' }, // Flooded Moat Gap
  { x: 6910, y: 174, w: 115, h: 10, kind: 'stone' }, // Broken Dragon Bridge Arch
  { x: 7070, y: ACT2_Z3_DRY_DECK_Y, w: 225, h: 140, kind: 'ground' }, // Carved-Stone Dragon Archway Threshold (X: 7180)
  // Boss Arena — Ankle-Deep Flooded Dragon Courtyard (X: 7295 - 8320, Y: 212)
  { x: 7295, y: ACT2_Z3_ARENA_FLOOR_Y, w: 1025, h: 120, kind: 'ground' },
  // 2 Elevated Broken Dragon Pillars inside Boss Arena (single-jump reachable 64px above 212!)
  { x: ACT2_Z3_ARENA_LEFT_PILLAR.x, y: ACT2_Z3_ARENA_LEFT_PILLAR.y, w: ACT2_Z3_ARENA_LEFT_PILLAR.w, h: ACT2_Z3_ARENA_LEFT_PILLAR.h, kind: 'stone' },
  { x: ACT2_Z3_ARENA_RIGHT_PILLAR.x, y: ACT2_Z3_ARENA_RIGHT_PILLAR.y, w: ACT2_Z3_ARENA_RIGHT_PILLAR.w, h: ACT2_Z3_ARENA_RIGHT_PILLAR.h, kind: 'stone' },
  // Stone steps ascending to Zone 4 Exit Gate (Rừng Thiêng Cháy Rụi, X: 8350)
  { x: 8300, y: ACT2_Z3_DRY_DECK_Y, w: 120, h: 140, kind: 'ground' },
];

export const HAC_THUY_ZONES: MudZone[] = [
  { x: 820, w: 420, y: ACT2_Z2_WATER_SURFACE_Y },
  { x: 1350, w: 270, y: ACT2_Z2_WATER_SURFACE_Y },
  { x: 1810, w: 865, y: ACT2_Z2_WATER_SURFACE_Y },
  { x: 2870, w: 1120, y: ACT2_Z2_WATER_SURFACE_Y },
  { x: 4280, w: 1880, y: ACT2_Z2_WATER_SURFACE_Y },
  { x: 6425, w: 295, y: ACT2_Z2_WATER_SURFACE_Y },
  { x: 7040, w: 215, y: ACT2_Z2_WATER_SURFACE_Y },
  { x: 7635, w: 415, y: ACT2_Z2_WATER_SURFACE_Y },
];

export function getHacThuySurfaceY(_x: number, mapId: MapId = 'act2_tram_thuy'): number {
  if (mapId === 'act2_bach_dang') return ACT2_Z3_WATER_SURFACE_Y;
  return ACT2_Z2_WATER_SURFACE_Y;
}


// Floating Spirit Lanterns (Đèn Hồn) for Grappling Hook [F] / [Q] — Act 2
export const ACT2_SPIRIT_LANTERNS: SpiritLantern[] = [
  // ACT 2 — Bìa Rừng Tản Viên & Thung Lũng Suối Rêu Đèn Hồn grapple chains ([F])
  { id: 'act2_lantern_1', x: 685, y: 88, label: 'Đèn Lồng Rừng Cổ Thụ I', mapId: 'act2_tan_vien', kind: 'red' },
  { id: 'act2_lantern_2', x: 1320, y: 78, label: 'Đèn Lồng Phế Tích', mapId: 'act2_tan_vien', kind: 'red' },
  { id: 'act2_lantern_3', x: 1765, y: 92, label: 'Đèn Lồng Đầu Thung Lũng', mapId: 'act2_tan_vien', kind: 'bell' },
  // Thung Lũng Suối Rêu & Phế Tích Cổ Tự grapple chains spanning ravines & multi-tiered ruins
  { id: 'act2_valley_lantern_1', x: 2210, y: 86, label: 'Đèn Hồn Cầu Treo I', mapId: 'act2_tan_vien', kind: 'red' },
  { id: 'act2_valley_lantern_2', x: 2465, y: 76, label: 'Đèn Hồn Suối Rêu I', mapId: 'act2_tan_vien', kind: 'ghost' },
  { id: 'act2_valley_lantern_3', x: 2745, y: 66, label: 'Đèn Hồn Cổ Tự I', mapId: 'act2_tan_vien', kind: 'bell' },
  { id: 'act2_valley_lantern_4', x: 3485, y: 82, label: 'Đèn Hồn Cầu Treo II', mapId: 'act2_tan_vien', kind: 'red' },
  { id: 'act2_valley_lantern_5', x: 3745, y: 72, label: 'Đèn Hồn Suối Rêu II', mapId: 'act2_tan_vien', kind: 'ghost' },
  { id: 'act2_valley_lantern_6', x: 4160, y: 80, label: 'Đèn Hồn Cửa Đền Tản Viên', mapId: 'act2_tan_vien', kind: 'bell' },

  // ACT 2 - ZONE 2: CÁNH ĐỒNG TRẦM THỦY Đèn Hồn Grapple Chains ([F]) over Hắc Thủy & Flooded Roofs
  { id: 'tram_thuy_lantern_1', x: 990, y: 98, label: 'Đèn Hồn Cổng Đê Vỡ', mapId: 'act2_tram_thuy', kind: 'red' },
  { id: 'tram_thuy_lantern_2', x: 1960, y: 92, label: 'Đèn Hồn Xóm Chài I', mapId: 'act2_tram_thuy', kind: 'red' },
  { id: 'tram_thuy_lantern_3', x: 2305, y: 86, label: 'Đèn Hồn Xóm Chài II', mapId: 'act2_tram_thuy', kind: 'ghost' },
  { id: 'tram_thuy_lantern_4', x: 2610, y: 92, label: 'Đèn Hồn Bến Đò Sương', mapId: 'act2_tram_thuy', kind: 'red' },
  { id: 'tram_thuy_lantern_5', x: 3095, y: 86, label: 'Đèn Hồn Đò Chìm', mapId: 'act2_tram_thuy', kind: 'ghost' },
  { id: 'tram_thuy_lantern_6', x: 3385, y: 66, label: 'Đèn Hồn Chòi Canh Ngập', mapId: 'act2_tram_thuy', kind: 'red' },
  { id: 'tram_thuy_lantern_7', x: 3825, y: 94, label: 'Đèn Hồn Bến Đình Cổ', mapId: 'act2_tram_thuy', kind: 'red' },
  { id: 'tram_thuy_lantern_8', x: 4620, y: 66, label: 'Đèn Hồn Mái Đình I', mapId: 'act2_tram_thuy', kind: 'bell' },
  { id: 'tram_thuy_lantern_9', x: 4990, y: 58, label: 'Đèn Hồn Tháp Chuông Chìm', mapId: 'act2_tram_thuy', kind: 'bell' },
  { id: 'tram_thuy_lantern_10', x: 5315, y: 68, label: 'Đèn Hồn Mái Đình III', mapId: 'act2_tram_thuy', kind: 'red' },
  { id: 'tram_thuy_lantern_11', x: 6585, y: 86, label: 'Đèn Hồn Đập Tràn I', mapId: 'act2_tram_thuy', kind: 'red' },
  { id: 'tram_thuy_lantern_12', x: 7135, y: 88, label: 'Đèn Hồn Đập Tràn II', mapId: 'act2_tram_thuy', kind: 'ghost' },
  { id: 'tram_thuy_lantern_13', x: 7815, y: 92, label: 'Đèn Hồn Cửa Cống Bạch Đằng', mapId: 'act2_tram_thuy', kind: 'bell' },

  // ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA Đèn Hồn Grapple Chains ([F])
  { id: 'bach_dang_lantern_1', x: 655, y: 66, label: 'Đèn Hồn Bãi Cọc I', mapId: 'act2_bach_dang', kind: 'red' },
  { id: 'bach_dang_lantern_2', x: 1015, y: 58, label: 'Đèn Hồn Bãi Cọc II', mapId: 'act2_bach_dang', kind: 'ghost' },
  { id: 'bach_dang_lantern_3', x: 1490, y: 64, label: 'Đèn Hồn Ngọn Cọc Cổ', mapId: 'act2_bach_dang', kind: 'red' },
  { id: 'bach_dang_lantern_4', x: 2080, y: 74, label: 'Đèn Hồn Mũi Chiến Thuyền', mapId: 'act2_bach_dang', kind: 'bell' },
  { id: 'bach_dang_lantern_5', x: 2515, y: 52, label: 'Đèn Hồn Cột Buồm I', mapId: 'act2_bach_dang', kind: 'red' },
  { id: 'bach_dang_lantern_6', x: 3180, y: 64, label: 'Đèn Hồn Đàn Đá Đáy Đầm', mapId: 'act2_bach_dang', kind: 'ghost' },
  { id: 'bach_dang_lantern_7', x: 3580, y: 52, label: 'Đèn Hồn Soái Hạm Đắm', mapId: 'act2_bach_dang', kind: 'bell' },
  { id: 'bach_dang_crowsnest_lantern', x: 3775, y: -14, label: 'Đèn Hồn Đỉnh Cột Buồm', mapId: 'act2_bach_dang', kind: 'bell' },
  { id: 'bach_dang_lantern_8', x: 4285, y: 58, label: 'Đèn Hồn Cửa Rừng Đước', mapId: 'act2_bach_dang', kind: 'red' },
  { id: 'bach_dang_lantern_9', x: 4990, y: 62, label: 'Đèn Hồn Tán Đước I', mapId: 'act2_bach_dang', kind: 'ghost' },
  { id: 'bach_dang_lantern_10', x: 5510, y: 56, label: 'Đèn Hồn Tời Gỗ Lối Tắt', mapId: 'act2_bach_dang', kind: 'red' },
  { id: 'bach_dang_lantern_11', x: 6120, y: 58, label: 'Đèn Hồn Vòm Rễ Cổ', mapId: 'act2_bach_dang', kind: 'ghost' },
  { id: 'bach_dang_lantern_12', x: 6960, y: 74, label: 'Đèn Hồn Cổng Rồng Chìm', mapId: 'act2_bach_dang', kind: 'bell' },
  // 2 Overhead Đèn Hồn Grapple Lanterns inside Thủy Tinh Boss Arena (dodge Tsunami / Lightning!)
  { id: 'bach_dang_arena_lantern_l', x: 7620, y: 62, label: 'Đèn Hồn Thủy Cung Tây', mapId: 'act2_bach_dang', kind: 'bell' },
  { id: 'bach_dang_arena_lantern_r', x: 8000, y: 62, label: 'Đèn Hồn Thủy Cung Đông', mapId: 'act2_bach_dang', kind: 'bell' },

  // ACT 2 SECRET SUB-ZONE: THẠCH CẦM CỔ ĐỘNG Đèn Hồn Grapple Lanterns
  { id: 'thach_cam_lantern_1', x: 760, y: 74, label: 'Đèn Hồn Tinh Thể I', mapId: 'act2_thach_cam_dong', kind: 'bell' },
  { id: 'thach_cam_lantern_2', x: 1360, y: 68, label: 'Đèn Hồn Trụ Rồng Cổ', mapId: 'act2_thach_cam_dong', kind: 'ghost' },
  { id: 'thach_cam_arena_l', x: 2140, y: 76, label: 'Đèn Hồn Cung Tây', mapId: 'act2_thach_cam_dong', kind: 'bell' },
  { id: 'thach_cam_arena_r', x: 2640, y: 76, label: 'Đèn Hồn Cung Đông', mapId: 'act2_thach_cam_dong', kind: 'bell' },

  // ACT 2 - ZONE 4: RỪNG THIÊNG CHÁY RỤI Đèn Hồn Grapple Lanterns (Upper Canopy & Boss Arena)
  { id: 'rung_thieng_lantern_1', x: 465, y: 122, label: 'Đèn Hồn Tán Đa I', mapId: 'act2_rung_thieng', kind: 'red' },
  { id: 'rung_thieng_lantern_2', x: 895, y: 84, label: 'Đèn Hồn Cành Cháy I', mapId: 'act2_rung_thieng', kind: 'red' },
  { id: 'rung_thieng_lantern_3', x: 1485, y: 92, label: 'Đèn Hồn Tán Cổ Thụ II', mapId: 'act2_rung_thieng', kind: 'ghost' },
  { id: 'rung_thieng_lantern_4', x: 2295, y: 108, label: 'Đèn Hồn Mái Miếu Tây', mapId: 'act2_rung_thieng', kind: 'bell' },
  { id: 'rung_thieng_lantern_5', x: 2825, y: 86, label: 'Đèn Hồn Mái Miếu Trung', mapId: 'act2_rung_thieng', kind: 'red' },
  { id: 'rung_thieng_lantern_6', x: 3445, y: 96, label: 'Đèn Hồn Cổng Miếu Đông', mapId: 'act2_rung_thieng', kind: 'bell' },
  { id: 'rung_thieng_lantern_7', x: 5180, y: 102, label: 'Đèn Hồn Thung Lũng Tro I', mapId: 'act2_rung_thieng', kind: 'red' },
  { id: 'rung_thieng_lantern_8', x: 5830, y: 90, label: 'Đèn Hồn Tán Thiết Mộc', mapId: 'act2_rung_thieng', kind: 'ghost' },
  { id: 'rung_thieng_lantern_9', x: 6490, y: 106, label: 'Đèn Hồn Tế Đàn Cổ Mộc', mapId: 'act2_rung_thieng', kind: 'bell' },
  // 2 Overhead Đèn Hồn Grapple Lanterns inside Mộc Vương Boss Arena (dodge Vines, Ash Breath & Root Spikes -> Plunging Strike!)
  { id: 'rung_thieng_arena_l', x: 7560, y: 108, label: 'Đèn Hồn Cổ Mộc Tây', mapId: 'act2_rung_thieng', kind: 'bell' },
  { id: 'rung_thieng_arena_r', x: 8040, y: 108, label: 'Đèn Hồn Cổ Mộc Đông', mapId: 'act2_rung_thieng', kind: 'bell' },

  // ACT 2 - ZONE 5: ĐỈNH ĐỀN TẢN VIÊN Đèn Hồn Grapple Chains ([F]) across Sân Tam Quan Cloud Chasms, Cavern & Summit Arena
  { id: 'dinh_tan_vien_lantern_1', x: 3655, y: 292, label: 'Đèn Hồn Tam Quan Tây', mapId: 'act2_dinh_tan_vien', kind: 'red' },
  { id: 'dinh_tan_vien_lantern_2', x: 4200, y: 268, label: 'Đèn Hồn Mái Đổ Tây', mapId: 'act2_dinh_tan_vien', kind: 'bell' },
  { id: 'dinh_tan_vien_lantern_3', x: 4470, y: 274, label: 'Đèn Hồn Cầu Mục Vực Mây', mapId: 'act2_dinh_tan_vien', kind: 'ghost' },
  { id: 'dinh_tan_vien_lantern_4', x: 5010, y: 258, label: 'Đèn Hồn Vực Mây Tây', mapId: 'act2_dinh_tan_vien', kind: 'red' },
  { id: 'dinh_tan_vien_lantern_5', x: 5170, y: 246, label: 'Đèn Hồn Vực Mây Đông', mapId: 'act2_dinh_tan_vien', kind: 'bell' },
  { id: 'dinh_tan_vien_lantern_6', x: 5640, y: 224, label: 'Đèn Hồn Mái Đổ Đông', mapId: 'act2_dinh_tan_vien', kind: 'bell' },
  { id: 'dinh_tan_vien_lantern_7', x: 5910, y: 226, label: 'Đèn Hồn Tam Quan Đông', mapId: 'act2_dinh_tan_vien', kind: 'red' },
  { id: 'dinh_tan_vien_lantern_8', x: 6420, y: 214, label: 'Đèn Hồn Đá Treo Tây', mapId: 'act2_dinh_tan_vien', kind: 'ghost' },
  { id: 'dinh_tan_vien_lantern_9', x: 6550, y: 204, label: 'Đèn Hồn Đá Treo Đông', mapId: 'act2_dinh_tan_vien', kind: 'red' },
  { id: 'dinh_tan_vien_lantern_10', x: 7560, y: 158, label: 'Đèn Hồn Thiên Tỉnh Linh Mạch', mapId: 'act2_dinh_tan_vien', kind: 'ghost' },
  { id: 'dinh_tan_vien_lantern_11', x: 8540, y: 120, label: 'Đèn Hồn Giếng Trời Hậu Điện', mapId: 'act2_dinh_tan_vien', kind: 'bell' },
  // 2 High Overhead Đèn Hồn Lanterns inside Sơn Tinh Summit Arena
  { id: 'dinh_tan_vien_arena_l', x: 11520, y: 24, label: 'Đèn Hồn Thượng Điện Tây', mapId: 'act2_dinh_tan_vien', kind: 'bell' },
  { id: 'dinh_tan_vien_arena_r', x: 12160, y: 24, label: 'Đèn Hồn Thượng Điện Đông', mapId: 'act2_dinh_tan_vien', kind: 'bell' },
];

// Cohesive Underground Cavern Platforms for Sub-Zone: Thạch Cầm Cổ Động (X: 0 - 3600)
export const THACH_CAM_PLATFORMS: Platform[] = [
  // Continuous cavern stone floor (with acoustic crystal water basins inlaid below)
  { x: 0, y: THACH_CAM_FLOOR_Y, w: THACH_CAM_WIDTH, h: 64, kind: 'ground' },
  // Stepped carved limestone ledges along the cavern corridor (X: 340 - 1840)
  { x: 370, y: 174, w: 120, h: 12, kind: 'stone' },
  { x: 640, y: 134, w: 145, h: 12, kind: 'stone' },
  { x: 960, y: 164, w: 130, h: 12, kind: 'stone' },
  { x: 1240, y: 126, w: 160, h: 12, kind: 'stone' },
  { x: 1580, y: 166, w: 130, h: 12, kind: 'stone' },
  // Flanking acoustic stone balconies inside Mạc Thanh Âm's sanctum (jump/grapple perches)
  { x: 2020, y: 158, w: 108, h: 10, kind: 'stone' },
  { x: 2660, y: 158, w: 108, h: 10, kind: 'stone' },
];

// =====================================================================
// ACT 2 - ZONE 4: RỪNG THIÊNG CHÁY RỤI — TRUE 3-TIER GROUNDED LEVEL DESIGN
// =====================================================================
export const ACT2_Z4_SHORTCUT_BRIDGE: Platform = {
  x: 4510,
  y: ACT2_Z4_SHORTCUT_Y,
  w: 205,
  h: 12,
  kind: 'shortcut',
};

// Shallow Smoldering Ash Beds & Burning Shrine/Arena Fire Strips (Bãi Than Hồng / Lửa Cháy)
export const ACT2_Z4_ASH_BEDS: MudZone[] = [
  { x: 780, w: 220, y: ACT2_Z4_FLOOR_Y },
  { x: 1450, w: 210, y: ACT2_Z4_LOWER_FLOOR_Y },
  { x: 2360, w: 235, y: ACT2_Z4_FLOOR_Y },
  { x: 2820, w: 190, y: ACT2_Z4_FLOOR_Y }, // Miếu Thần Bị Thiêu Rụi — nền miếu đang bốc cháy
  { x: 3290, w: 220, y: ACT2_Z4_LOWER_FLOOR_Y },
  { x: 3440, w: 165, y: ACT2_Z4_FLOOR_Y }, // Miếu Thần Đông — bãi lửa than đỏ rực
  { x: 3970, w: 135, y: ACT2_Z4_FLOOR_Y }, // Đấu trường Chu Xích Viêm — dải than cháy cánh Tây
  { x: 4395, w: 135, y: ACT2_Z4_FLOOR_Y }, // Đấu trường Chu Xích Viêm — dải than cháy cánh Đông
  { x: 5110, w: 215, y: ACT2_Z4_FLOOR_Y },
  { x: 5620, w: 195, y: ACT2_Z4_LOWER_FLOOR_Y },
  { x: 6620, w: 215, y: ACT2_Z4_FLOOR_Y },
];

export const ACT2_Z4_PLATFORMS: Platform[] = [
  // --- MIDDLE TIER (Tầng Trung — Đường Mòn Tro Tàn & Nền Miếu Đổ, Y = 236) ---
  // Stage 1: Bìa Rừng Tro Tàn (with entry/exit shafts down to Lower Root Cavern I at X: 1120-1205 & 1820-1905)
  { x: 0, y: ACT2_Z4_FLOOR_Y, w: 1120, h: 110, kind: 'ground' },
  { x: 1205, y: ACT2_Z4_FLOOR_Y, w: 615, h: 20, kind: 'bridge' }, // Root-vaulted earth ceiling above Lower Cavern I
  { x: 1905, y: ACT2_Z4_FLOOR_Y, w: 1115, h: 110, kind: 'ground' },
  // Stage 2: Miếu Thần Bị Thiêu Rụi (with Lower Cavern II entry/exit at X: 3020-3080 & 3640-3720; Shrine Keeper sits at X: 3100)
  { x: 3080, y: ACT2_Z4_FLOOR_Y, w: 560, h: 20, kind: 'bridge' }, // Burnt shrine floor above Lower Cavern II
  { x: 3720, y: ACT2_Z4_FLOOR_Y, w: 1680, h: 110, kind: 'ground' }, // Mini-Boss Arena (3900-4600) + Shrine 2 (4850)
  // Stage 3: Thung Lũng Rễ Cổ Thụ (with Hidden Lower Root Cavern III entry/exit at X: 5400-5485 & 6340-6425)
  { x: 5485, y: ACT2_Z4_FLOOR_Y, w: 855, h: 20, kind: 'bridge' }, // Giant intertwined root roof over Hidden Chest Cavern (X: 5950)
  // Stage 4: Cổ Mộc Tế Đàn & Đấu Trường Mộc Vương (solid anchored earth to X: 8400)
  { x: 6425, y: ACT2_Z4_FLOOR_Y, w: 1975, h: 110, kind: 'ground' },

  // --- LOWER TIER (Tầng Hạ — Hang Rễ Cây Âm Ỉ, Y = 320) + Stepped Root Ramps ---
  // Lower Cavern I (X: 1080 - 1940)
  { x: 1060, y: ACT2_Z4_LOWER_FLOOR_Y, w: 900, h: 64, kind: 'ground' },
  { x: 1125, y: 278, w: 66, h: 10, kind: 'stone' },
  { x: 1830, y: 278, w: 66, h: 10, kind: 'stone' },
  // Lower Cavern II (X: 3000 - 3760)
  { x: 3000, y: ACT2_Z4_LOWER_FLOOR_Y, w: 780, h: 64, kind: 'ground' },
  { x: 3018, y: 278, w: 66, h: 10, kind: 'stone' },
  { x: 3645, y: 278, w: 66, h: 10, kind: 'stone' },
  // Hidden Lower Root Cavern III (X: 5360 - 6460) — Houses Heavy Iron Chest at X: 5950!
  { x: 5340, y: ACT2_Z4_LOWER_FLOOR_Y, w: 1140, h: 64, kind: 'ground' },
  { x: 5405, y: 278, w: 68, h: 10, kind: 'stone' },
  { x: 6345, y: 278, w: 68, h: 10, kind: 'stone' },

  // --- SIDE TREASURE BRIDGE AT WATER CHANNEL (X: 5070 - 5355) ---
  { x: 5070, y: 208, w: 120, h: 10, kind: 'stone' },
  { x: 5190, y: 198, w: 165, h: 10, kind: 'bridge' },

  // --- UPPER TIER (Tầng Thượng — Tán Cổ Thụ Cháy Sém & Mái Miếu Đổ, anchored by massive trunks/pillars) ---
  // Stage 1 Banyan Canopy Route
  { x: 520, y: 174, w: 190, h: 12, kind: 'bridge' },
  { x: 760, y: 132, w: 230, h: 12, kind: 'bridge' },
  { x: 1070, y: 152, w: 210, h: 12, kind: 'bridge' },
  { x: 1365, y: 124, w: 245, h: 12, kind: 'bridge' },
  { x: 1615, y: 164, w: 270, h: 12, kind: 'stone' }, // Mái Miếu Tầng Trên — Nữ Đạo Sĩ Bảo Quyên (X: 1650, Y: 164)
  // Stage 2 Ruined Mountain Shrine Rooftops & Charred Timber Walkways
  { x: 2180, y: 166, w: 220, h: 12, kind: 'stone' },
  { x: 2475, y: 132, w: 265, h: 12, kind: 'stone' },
  { x: 2815, y: 150, w: 235, h: 12, kind: 'stone' },
  { x: 3150, y: 126, w: 245, h: 12, kind: 'stone' },
  { x: 3480, y: 162, w: 245, h: 12, kind: 'stone' },
  // Stage 2 -> Stage 3 Shortcut Canopy Anchor (connects via felled tree bridge at X: 4510-4715)
  { x: 4340, y: 150, w: 175, h: 12, kind: 'bridge' },
  { x: 4700, y: 150, w: 165, h: 12, kind: 'bridge' },
  // Stage 3 Giant Ironwood Canopy Route
  { x: 5040, y: 166, w: 210, h: 12, kind: 'bridge' },
  { x: 5330, y: 130, w: 245, h: 12, kind: 'bridge' },
  { x: 5670, y: 124, w: 260, h: 12, kind: 'bridge' },
  { x: 6025, y: 146, w: 225, h: 12, kind: 'bridge' },
  { x: 6405, y: 204, w: 46, h: 10, kind: 'stone' },
  { x: 6350, y: 168, w: 255, h: 12, kind: 'bridge' },
  // Stage 4 Sacrificial Approach Ledge
  { x: 6880, y: 176, w: 205, h: 12, kind: 'stone' },
];

// =====================================================================
// ACT 2 SECRET SUB-AREA 4B: MỘ CỔ TƯỚNG QUÂN – HẦM TRO NGÀN NĂM (X: 0 - 3400)
// =====================================================================
export const MO_CO_PLATFORMS: Platform[] = [
  // Continuous ancient laterite-brick & charred stone royal tomb floor
  { x: 0, y: MO_CO_FLOOR_Y, w: MO_CO_WIDTH, h: 90, kind: 'ground' },
  // Elevated carved stone galleries & trap-bypass ledges along the subterranean hall
  { x: 460, y: 176, w: 145, h: 12, kind: 'stone' },
  { x: 840, y: 164, w: 160, h: 12, kind: 'stone' },
  { x: 1180, y: 180, w: 130, h: 12, kind: 'stone' },
  { x: 1520, y: 158, w: 165, h: 12, kind: 'stone' },
  { x: 1920, y: 174, w: 150, h: 12, kind: 'stone' },
  // Flanking stone tomb ledges inside Lý Thiết Y's arena (X: 2500 - 3300)
  { x: 2585, y: 168, w: 112, h: 10, kind: 'stone' },
  { x: 3115, y: 168, w: 112, h: 10, kind: 'stone' },
];

// =====================================================================
// ACT 2 - ZONE 5: ĐỈNH ĐỀN TẢN VIÊN PLATFORMS (X: 0 - 12600)
// =====================================================================
export const ACT2_Z5_PLATFORMS: Platform[] = [
  // --- STAGE 1: CHÂN DỐC TẢN VIÊN & BẬC ĐÁ RỒNG (X: 0 - 3200) ---
  { x: 0, y: ACT2_Z5_FOOT_Y, w: 620, h: 140, kind: 'ground' }, // Entry landing (X:160), Shrine 1 (X:360), Shortcut return (X:520)
  { x: 620, y: 469, w: 320, h: 140, kind: 'ground' },
  { x: 940, y: 458, w: 320, h: 150, kind: 'stone' },
  { x: 1260, y: 447, w: 320, h: 160, kind: 'ground' },
  { x: 1580, y: 436, w: 320, h: 170, kind: 'stone' },
  { x: 1900, y: 425, w: 320, h: 180, kind: 'ground' },
  { x: 2220, y: 414, w: 320, h: 190, kind: 'stone' },
  { x: 2540, y: 403, w: 320, h: 200, kind: 'ground' },
  { x: 2860, y: 392, w: 360, h: 210, kind: 'stone' },
  // Side dragon-eave ledges in Stage 1
  { x: 1080, y: 420, w: 150, h: 12, kind: 'stone' },
  { x: 1720, y: 392, w: 165, h: 12, kind: 'stone' },
  { x: 2420, y: 366, w: 170, h: 12, kind: 'stone' }, // Side chest ledge
  { x: 2660, y: 356, w: 150, h: 12, kind: 'stone' },

  // --- STAGE 2: SÂN TAM QUAN & VỰC MÂY (X: 3200 - 6800) ---
  { x: 3220, y: 386, w: 300, h: 200, kind: 'ground' }, // West Tam Quan gatehouse
  { x: 3320, y: 342, w: 150, h: 12, kind: 'stone' }, // Ruined temple eaves
  // Cloud Chasm #1 (3520..3790) crossed via dinh_tan_vien_lantern_1 (X: 3655, Y: 292)
  { x: 3790, y: 374, w: 250, h: 14, kind: 'stone' }, // Hanging cracked root-wrapped stone ledge
  { x: 4080, y: 362, w: 240, h: 12, kind: 'bridge' }, // Rotted wood bridge #1
  // Cloud Chasm #2 (4320..4620) crossed via dinh_tan_vien_lantern_3 (X: 4470, Y: 274)
  { x: 4620, y: 350, w: 280, h: 200, kind: 'ground' }, // Mountain pillar island
  { x: 4680, y: 304, w: 170, h: 12, kind: 'stone' }, // Ruined Tam Quan eave
  // Cloud Chasm #3 (4900..5240) crossed via dinh_tan_vien_lantern_4 & 5
  { x: 5240, y: 332, w: 240, h: 14, kind: 'stone' }, // Hanging cracked root-wrapped stone ledge #2
  { x: 5520, y: 318, w: 240, h: 12, kind: 'bridge' }, // Rotted wood bridge #2
  // Cloud Chasm #4 (5760..6060) crossed via dinh_tan_vien_lantern_7 (X: 5910, Y: 226)
  { x: 6060, y: 304, w: 250, h: 14, kind: 'stone' }, // Cracked Tam Quan terrace
  { x: 6110, y: 258, w: 155, h: 12, kind: 'stone' }, // Upper ruined eave chest ledge
  // Cloud Chasm #5 (6310..6620) crossed via dinh_tan_vien_lantern_8 & 9
  { x: 6620, y: 282, w: 200, h: 240, kind: 'ground' }, // Hang Linh Mạch west mouth

  // --- STAGE 3: HANG LINH MẠCH & HẬU ĐIỆN (X: 6800 - 10200) ---
  { x: 6820, y: 268, w: 300, h: 240, kind: 'ground' },
  { x: 7120, y: 258, w: 240, h: 240, kind: 'stone' },
  { x: 7360, y: 251, w: 320, h: 250, kind: 'ground' }, // Bia Đá Ký Ức terrace (X: 7420)
  { x: 7680, y: 238, w: 240, h: 260, kind: 'stone' },
  { x: 7740, y: 194, w: 130, h: 12, kind: 'stone' }, // Cavern side crystal ledge
  { x: 7920, y: 226, w: 180, h: 270, kind: 'stone' },
  // Flat Hắc Thạch Đại Tướng Arena (8120..8980) & Shortcut Gate Terrace (9240) at Y = ACT2_Z5_MINIBOSS_Y (214)
  { x: 8100, y: ACT2_Z5_MINIBOSS_Y, w: 1220, h: 280, kind: 'ground' },
  { x: 9040, y: 170, w: 150, h: 12, kind: 'stone' }, // Side treasure ledge above shortcut terrace
  // Rising stone stairway out of Hậu Điện toward Stage 4
  { x: 9320, y: 198, w: 300, h: 280, kind: 'stone' },
  { x: 9620, y: 180, w: 300, h: 290, kind: 'ground' },
  { x: 9920, y: 162, w: 300, h: 300, kind: 'stone' },

  // --- STAGE 4: THỀM CỔ ĐIỆN & THƯỢNG ĐIỆN TẾ TRỜI (X: 10200 - 12600) ---
  { x: 10220, y: 152, w: 320, h: 310, kind: 'stone' },
  { x: 10310, y: 110, w: 145, h: 12, kind: 'stone' }, // Side stone ledge in Segment 4
  // Flat Shrine 2 Terrace (10540..10820) at exact Y = ACT2_Z5_SHRINE2_Y (143)
  { x: 10540, y: ACT2_Z5_SHRINE2_Y, w: 280, h: 320, kind: 'ground' },
  { x: 10820, y: 132, w: 130, h: 320, kind: 'stone' },
  { x: 10860, y: 98, w: 135, h: 12, kind: 'stone' }, // Upper temple eave side ledge
  { x: 10950, y: 126, w: 130, h: 320, kind: 'stone' },
  // Flat Thượng Điện Tế Trời Summit Terrace: Summon Platform (11160), Fog Gate (11340), Arena (11360..12320) & Act 3 Gate (12440) at Y = 120
  { x: 11080, y: ACT2_Z5_SUMMIT_Y, w: ACT2_Z5_WIDTH - 11080, h: 340, kind: 'ground' },
  // Side stone altar ledges inside Summit Arena
  { x: 11430, y: 76, w: 120, h: 10, kind: 'stone' },
  { x: 12130, y: 76, w: 120, h: 10, kind: 'stone' },
];

export function createAct2WorldItems(): WorldItem[] {
  return [
    // =====================================================================
    // ACT 2 - ZONE 1: BÌA RỪNG TẢN VIÊN LOOT & FIRST KHỐI THẦN THIẾT LỚN CHEST
    // =====================================================================
    {
      id: 'ruong_khoi_than_thiet_lon_tan_vien',
      mapId: 'act2_tan_vien',
      kind: 'ruong_khoi_than_thiet_lon',
      x: ACT2_CHEST_KHOI_LON_X,
      y: 144 - 14,
      label: 'Rương Phế Tích Rừng Tản Viên (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'act2_herb_tro_tan_1',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 565,
      y: 182 - 10,
      label: 'Tro Tàn Nhân Gian',
      collected: false,
      herbId: 'tro_tan',
      quantity: 1,
    },
    {
      id: 'act2_herb_hoa_u_lan_1',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 1245,
      y: 168 - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    // Thung Lũng Suối Rêu & Phế Tích Cổ Tự chests (Khối Thần Thiết Lớn) & herbs
    {
      id: 'ruong_khoi_than_thiet_lon_suoi_reu_1',
      mapId: 'act2_tan_vien',
      kind: 'ruong_khoi_than_thiet_lon',
      x: ACT2_CHEST_KHOI_LON_VALLEY1_X,
      y: 132 - 14,
      label: 'Rương Cổ Tự Suối Rêu I (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'ruong_khoi_than_thiet_lon_suoi_reu_2',
      mapId: 'act2_tan_vien',
      kind: 'ruong_khoi_than_thiet_lon',
      x: ACT2_CHEST_KHOI_LON_VALLEY2_X,
      y: 128 - 14,
      label: 'Rương Cổ Tự Suối Rêu II (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'act2_herb_bi_ngan_valley',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 2925,
      y: 174 - 10,
      label: 'Cánh Hoa Bỉ Ngạn',
      collected: false,
      herbId: 'bi_ngan',
      quantity: 1,
    },
    {
      id: 'act2_herb_hoa_u_lan_valley',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 3685,
      y: 144 - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    // 4 New Act 2 Herbs across Zone 1 (Rễ Đa Ngàn Năm, Sương Mù Thảo, Huyết Dương Xỉ)
    {
      id: 'act2_herb_re_da_1',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 320,
      y: GROUND_Y - 10,
      label: 'Rễ Đa Ngàn Năm',
      collected: false,
      herbId: 're_da_ngan_nam',
      quantity: 1,
    },
    {
      id: 'act2_herb_re_da_2',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 990,
      y: 184 - 10,
      label: 'Rễ Đa Ngàn Năm',
      collected: false,
      herbId: 're_da_ngan_nam',
      quantity: 1,
    },
    {
      id: 'act2_herb_re_da_3',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 2600,
      y: 178 - 10,
      label: 'Rễ Đa Ngàn Năm',
      collected: false,
      herbId: 're_da_ngan_nam',
      quantity: 1,
    },
    {
      id: 'act2_herb_re_da_4',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 3920,
      y: 176 - 10,
      label: 'Rễ Đa Ngàn Năm',
      collected: false,
      herbId: 're_da_ngan_nam',
      quantity: 1,
    },
    {
      id: 'act2_herb_suong_mu_1',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 1460,
      y: 144 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'act2_herb_suong_mu_2',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 2730,
      y: 132 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'act2_herb_suong_mu_3',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 4055,
      y: 128 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'act2_herb_huyet_duong_xi_1',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 2375,
      y: GROUND_Y + 34 - 10,
      label: 'Huyết Dương Xỉ',
      collected: false,
      herbId: 'huyet_duong_xi',
      quantity: 1,
    },
    {
      id: 'act2_herb_huyet_duong_xi_2',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 3675,
      y: GROUND_Y + 36 - 10,
      label: 'Huyết Dương Xỉ',
      collected: false,
      herbId: 'huyet_duong_xi',
      quantity: 1,
    },
    {
      id: 'act2_herb_huyet_duong_xi_3',
      mapId: 'act2_tan_vien',
      kind: 'herb_drop',
      x: 4945,
      y: 214 - 10,
      label: 'Huyết Dương Xỉ',
      collected: false,
      herbId: 'huyet_duong_xi',
      quantity: 1,
    },

    // =====================================================================
    // ACT 2 - ZONE 2: CÁNH ĐỒNG TRẦM THỦY LOOT (CORPSE, CHESTS, HERBS)
    // =====================================================================
    {
      id: 'tram_thuy_corpse_giai_doc',
      mapId: 'act2_tram_thuy',
      kind: 'corpse_giai_doc',
      x: ACT2_Z2_CORPSE_X,
      y: ACT2_Z2_DRY_GROUND_Y - 10,
      label: 'Thi Hài Quân Sĩ Thủ Đê (Cuộn Công Thức & 3x Đan Giải Độc Hắc Thủy)',
      collected: false,
    },
    {
      id: 'tram_thuy_chest_bridge',
      mapId: 'act2_tram_thuy',
      kind: 'ruong_khoi_than_thiet_lon',
      x: ACT2_Z2_BRIDGE_CHEST_X,
      y: ACT2_Z2_RIVERBED_Y - 14,
      label: 'Rương Ẩn Gầm Cầu Vỡ (1x Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'tram_thuy_chest_bell_tower',
      mapId: 'act2_tram_thuy',
      kind: 'ruong_thuy_hanh_phu',
      x: ACT2_Z2_BELL_CHEST_X,
      y: ACT2_Z2_BELL_CHEST_Y - 14,
      label: 'Rương Tháp Chuông Đình Cổ (2x Khối Thần Thiết Lớn & Thủy Hành Phù)',
      collected: false,
    },
    {
      id: 'tram_thuy_herb_hoa_u_lan_1',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 2075,
      y: 164 - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_bun_lanh_1',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 3220,
      y: 162 - 10,
      label: 'Bùn Lạnh Vong Xuyên',
      collected: false,
      herbId: 'bun_lanh',
      quantity: 2,
    },
    {
      id: 'tram_thuy_herb_hoa_u_lan_2',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 4820,
      y: 112 - 10,
      label: 'Hoa U Lan',
      collected: false,
      herbId: 'hoa_u_lan',
      quantity: 2,
    },
    {
      id: 'tram_thuy_herb_tro_tan_1',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 6865,
      y: ACT2_Z2_DRY_GROUND_Y - 10,
      label: 'Tro Tàn Nhân Gian',
      collected: false,
      herbId: 'tro_tan',
      quantity: 1,
    },
    // Thủy Liên Đen along shallow edges of Hắc Thủy and sunken boats
    {
      id: 'tram_thuy_herb_thuy_lien_1',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 920,
      y: 184 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_thuy_lien_2',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 1500,
      y: ACT2_Z2_RIVERBED_Y - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_thuy_lien_3',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 2255,
      y: 192 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_thuy_lien_4',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 3040,
      y: 188 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_thuy_lien_5',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 3925,
      y: 192 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_thuy_lien_6',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 7095,
      y: 174 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    // Sương Mù Thảo on high temple roofs & bell towers in Zone 2
    {
      id: 'tram_thuy_herb_suong_mu_1',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 3510,
      y: ACT2_Z2_FERRYMAN_Y - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_suong_mu_2',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 4480,
      y: 116 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_suong_mu_3',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 5170,
      y: ACT2_Z2_BELL_CHAIN_Y - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_suong_mu_4',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 5510,
      y: 114 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    // Huyết Dương Xỉ near rocky ravines & scorched shrines in Zone 2
    {
      id: 'tram_thuy_herb_huyet_duong_xi_1',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 4085,
      y: ACT2_Z2_SHRINE2_Y - 10,
      label: 'Huyết Dương Xỉ',
      collected: false,
      herbId: 'huyet_duong_xi',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_huyet_duong_xi_2',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 6730,
      y: 154 - 10,
      label: 'Huyết Dương Xỉ',
      collected: false,
      herbId: 'huyet_duong_xi',
      quantity: 1,
    },
    {
      id: 'tram_thuy_herb_huyet_duong_xi_3',
      mapId: 'act2_tram_thuy',
      kind: 'herb_drop',
      x: 7345,
      y: ACT2_Z2_DRY_GROUND_Y - 10,
      label: 'Huyết Dương Xỉ',
      collected: false,
      herbId: 'huyet_duong_xi',
      quantity: 1,
    },
    {
      id: 'iron_chest_act2_manh_bau_ruou',
      mapId: 'act2_tram_thuy',
      kind: 'ruong_manh_bau_ruou',
      x: 5215,
      y: 156 - 14,
      label: 'Rương Sắt Cổ Tháp Chuông Chìm (Mảnh Bầu Rượu)',
      collected: false,
    },
    {
      id: 'iron_chest_act2_hat_giong_co_thu',
      mapId: 'act2_bach_dang',
      kind: 'ruong_bach_dang_secret',
      x: ACT2_Z3_SECRET_CHEST_X,
      y: ACT2_Z3_SWAMP_FLOOR_Y - 14,
      label: 'Rương Sắt Cổ Hang Ngầm Rễ Đước (Hạt Giống Cổ Thụ & Ngọc Bội Long Vương)',
      collected: false,
    },
    {
      id: 'altar_ember_act2_loi_dinh',
      mapId: 'act2_bach_dang',
      kind: 'ruong_than_loi_dinh',
      x: 8220,
      y: ACT2_Z3_ARENA_FLOOR_Y - 14,
      label: 'Đàn Rồng Chìm Sau Ngai Thủy Tinh (Than Lôi Đình)',
      collected: false,
    },

    // =====================================================================
    // ACT 2 DISCOVERABLE 16TH-CENTURY ĐẠI VIỆT FOLK / TAOIST TALISMANS (KHU VỰC 2 & 3)
    // =====================================================================
    {
      id: 'spell_scroll_kim_cang_phu',
      mapId: 'act2_tram_thuy',
      kind: 'spell_scroll',
      spellId: 'kim_cang_phu',
      x: 5312,
      y: 42,
      label: 'Đạo Phù Cổ: Kim Cang Hộ Thể Phù',
      collected: false,
    },
    {
      id: 'spell_scroll_than_hanh_phu',
      mapId: 'act2_bach_dang',
      kind: 'spell_scroll',
      spellId: 'than_hanh_phu',
      x: 3774,
      y: 24,
      label: 'Phong Phù Cổ: Thần Hành Phong Phù',
      collected: false,
    },
    {
      id: 'spell_scroll_tran_ta_chu',
      mapId: 'act2_bach_dang',
      kind: 'spell_scroll',
      spellId: 'tran_ta_chu',
      x: 4602,
      y: 216,
      label: 'Chu Sa Ấn: Trấn Tà Chu Sa Chú',
      collected: false,
    },

    // =====================================================================
    // ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG HERBS & TREASURES
    // =====================================================================
    {
      id: 'bach_dang_herb_suong_mu_1',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 810,
      y: 106 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'bach_dang_herb_suong_mu_2',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 1640,
      y: 104 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'bach_dang_herb_suong_mu_3',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 3765,
      y: 92 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 2,
    },
    {
      id: 'bach_dang_herb_suong_mu_4',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 6015,
      y: 112 - 10,
      label: 'Sương Mù Thảo',
      collected: false,
      herbId: 'suong_mu_thao',
      quantity: 1,
    },
    {
      id: 'bach_dang_herb_thuy_lien_1',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 1120,
      y: 186 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'bach_dang_herb_thuy_lien_2',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 2980,
      y: 184 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'bach_dang_herb_thuy_lien_3',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 4820,
      y: 184 - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 2,
    },
    {
      id: 'bach_dang_herb_thuy_lien_4',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 6725,
      y: ACT2_Z3_DRY_DECK_Y - 10,
      label: 'Thủy Liên Đen',
      collected: false,
      herbId: 'thuy_lien_den',
      quantity: 1,
    },
    {
      id: 'bach_dang_herb_re_da_1',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 5440,
      y: 184 - 10,
      label: 'Rễ Đa Ngàn Năm',
      collected: false,
      herbId: 're_da_ngan_nam',
      quantity: 1,
    },
    {
      id: 'bach_dang_herb_huyet_duong_xi_1',
      mapId: 'act2_bach_dang',
      kind: 'herb_drop',
      x: 7135,
      y: ACT2_Z3_DRY_DECK_Y - 10,
      label: 'Huyết Dương Xỉ',
      collected: false,
      herbId: 'huyet_duong_xi',
      quantity: 1,
    },
    {
      id: 'bach_dang_chest_warship',
      mapId: 'act2_bach_dang',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 3985,
      y: 158 - 14,
      label: 'Rương Boong Soái Hạm Đắm (Khối Thần Thiết Lớn)',
      collected: false,
    },
    // Sub-Zone: Thạch Cầm Cổ Động hidden crystal chest & herbs
    {
      id: 'chest_thach_cam_khoi_lon',
      mapId: 'act2_thach_cam_dong',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 1320,
      y: 126 - 14,
      label: 'Rương Bệ Đá Phát Quang (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'herb_thach_cam_1',
      mapId: 'act2_thach_cam_dong',
      kind: 'herb_drop',
      herbId: 'hoa_u_lan',
      x: 710,
      y: 134 - 10,
      label: 'Hoa U Lan Động Đá',
      collected: false,
    },
    {
      id: 'herb_thach_cam_2',
      mapId: 'act2_thach_cam_dong',
      kind: 'herb_drop',
      herbId: 'thuy_lien_den',
      x: 1645,
      y: 166 - 10,
      label: 'Thủy Liên Đen Hồ Vang',
      collected: false,
    },

    // =====================================================================
    // ACT 2 - ZONE 4: RỪNG THIÊNG CHÁY RỤI — CHESTS & SCORCHED CANOPY HERBS
    // =====================================================================
    // Hidden Lower Root Cavern Heavy Iron Chest (X: 5950) — 1x Mảnh Bầu Rượu, 2x Khối Thần Thiết Lớn, Hỏa Vũ Hộ Thân Chú
    {
      id: 'iron_chest_act2_z4_manh_bau_ruou',
      mapId: 'act2_rung_thieng',
      kind: 'ruong_rung_thieng_secret',
      x: ACT2_Z4_SECRET_CHEST_X,
      y: ACT2_Z4_SECRET_CHEST_Y - 14,
      label: 'Rương Sắt Cổ Hang Rễ Cây (Mảnh Bầu Rượu · Hỏa Vũ Hộ Thân Chú)',
      collected: false,
    },
    // Lower Cavern I & II upgrade chests
    {
      id: 'chest_z4_lower1_khoi_lon',
      mapId: 'act2_rung_thieng',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 1560,
      y: ACT2_Z4_LOWER_FLOOR_Y - 14,
      label: 'Rương Rễ Đa Âm Ỉ (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'chest_z4_shrine_roof_khoi_lon',
      mapId: 'act2_rung_thieng',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 3260,
      y: 126 - 14,
      label: 'Rương Mái Miếu Cháy Sém (Khối Thần Thiết Lớn)',
      collected: false,
    },
    // Quest relic in Lower Cavern II (X: 3650) for Người Canh Miếu Hấp Hối
    {
      id: 'item_z4_ngoc_boi_tran_son',
      mapId: 'act2_rung_thieng',
      kind: 'ngoc_boi_tran_son',
      x: ACT2_Z4_NGOC_BOI_X,
      y: ACT2_Z4_LOWER_FLOOR_Y - 12,
      label: 'Ngọc Bội Trấn Sơn',
      collected: false,
    },
    // Side Treasure Bridge Chest behind Hắc Hỏa Wall at X: 5200 (unlocked via Mạch Nước Núi)
    {
      id: 'chest_z4_water_channel_treasure',
      mapId: 'act2_rung_thieng',
      kind: 'ruong_thuy_mon_z4',
      x: 5308,
      y: 198 - 14,
      label: 'Rương Thủy Môn Cổ (Mảnh Bầu Rượu · Khối Thần Thiết Lớn)',
      collected: false,
    },
    // Secret Sacrificial Hollow Chest behind Bức Tường Rễ Khô at X: 6450
    {
      id: 'chest_z4_hang_te_co_thu',
      mapId: 'act2_rung_thieng',
      kind: 'ruong_hang_te_co_thu',
      x: 6526,
      y: ACT2_Z4_FLOOR_Y - 14,
      label: 'Rương Tế Đàn Cổ Mộc (Khối Thần Thiết Lớn · Liệt Hỏa Bạo Phù)',
      collected: false,
    },
    // Upper Tier & Root Cavern herbs (Huyết Dương Xỉ, Rễ Đa Ngàn Năm, Tro Tàn, Bỉ Ngạn)
    {
      id: 'herb_z4_canopy_1',
      mapId: 'act2_rung_thieng',
      kind: 'herb_drop',
      herbId: 'huyet_duong_xi',
      x: 865,
      y: 132 - 10,
      label: 'Huyết Dương Xỉ Tán Đa',
      collected: false,
    },
    {
      id: 'herb_z4_canopy_2',
      mapId: 'act2_rung_thieng',
      kind: 'herb_drop',
      herbId: 're_da_ngan_nam',
      x: 1475,
      y: 124 - 10,
      label: 'Rễ Đa Ngàn Năm',
      collected: false,
    },
    {
      id: 'herb_z4_shrine_1',
      mapId: 'act2_rung_thieng',
      kind: 'herb_drop',
      herbId: 'tro_tan',
      x: 2610,
      y: 132 - 10,
      label: 'Tro Tàn Miếu Cổ',
      collected: false,
    },
    {
      id: 'herb_z4_lower2_1',
      mapId: 'act2_rung_thieng',
      kind: 'herb_drop',
      herbId: 'bi_ngan',
      x: 3495,
      y: ACT2_Z4_LOWER_FLOOR_Y - 10,
      label: 'Cánh Hoa Bỉ Ngạn Hang Rễ',
      collected: false,
    },
    {
      id: 'herb_z4_canopy_3',
      mapId: 'act2_rung_thieng',
      kind: 'herb_drop',
      herbId: 'huyet_duong_xi',
      x: 5790,
      y: 124 - 10,
      label: 'Huyết Dương Xỉ Cổ Thụ',
      collected: false,
    },
    {
      id: 'herb_z4_altar_1',
      mapId: 'act2_rung_thieng',
      kind: 'herb_drop',
      herbId: 're_da_ngan_nam',
      x: 6975,
      y: 176 - 10,
      label: 'Rễ Đa Tế Đàn',
      collected: false,
    },

    // =====================================================================
    // ACT 2 SECRET SUB-AREA 4B: MỘ CỔ TƯỚNG QUÂN – HẦM TRO NGÀN NĂM LOOT
    // =====================================================================
    {
      id: 'chest_mo_co_khoi_lon',
      mapId: 'act2_mo_co',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 1605,
      y: 158 - 14,
      label: 'Rương Bồi Táng Đá Ong (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'herb_mo_co_1',
      mapId: 'act2_mo_co',
      kind: 'herb_drop',
      herbId: 'tro_tan',
      x: 920,
      y: 164 - 10,
      label: 'Tro Tàn Hầm Mộ',
      collected: false,
    },
    {
      id: 'herb_mo_co_2',
      mapId: 'act2_mo_co',
      kind: 'herb_drop',
      herbId: 'huyet_duong_xi',
      x: 1995,
      y: 174 - 10,
      label: 'Huyết Dương Xỉ Cổ Mộ',
      collected: false,
    },

    // =====================================================================
    // ACT 2 - ZONE 5: ĐỈNH ĐỀN TẢN VIÊN CHESTS & HIGHLAND HERBS
    // =====================================================================
    {
      id: 'chest_z5_stage1_khoi_lon',
      mapId: 'act2_dinh_tan_vien',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 2505,
      y: 366 - 14,
      label: 'Rương Bậc Đá Rồng (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'chest_z5_tam_quan_khoi_lon',
      mapId: 'act2_dinh_tan_vien',
      kind: 'ruong_khoi_than_thiet_lon',
      x: 6185,
      y: 258 - 14,
      label: 'Rương Mái Tam Quan Đổ (Khối Thần Thiết Lớn)',
      collected: false,
    },
    {
      id: 'chest_z5_hau_dien_nguyen_khoi',
      mapId: 'act2_dinh_tan_vien',
      kind: 'ruong_than_thiet_nguyen_khoi',
      x: 9115,
      y: 170 - 14,
      label: 'Rương Cổ Hậu Điện (Thần Thiết Nguyên Khối)',
      collected: false,
    },
    {
      id: 'chest_z5_them_co_dien_nguyen_khoi',
      mapId: 'act2_dinh_tan_vien',
      kind: 'ruong_than_thiet_nguyen_khoi',
      x: 10380,
      y: 110 - 14,
      label: 'Rương Thềm Cổ Điện (Thần Thiết Nguyên Khối)',
      collected: false,
    },
    {
      id: 'herb_z5_suong_mu_1',
      mapId: 'act2_dinh_tan_vien',
      kind: 'herb_drop',
      herbId: 'suong_mu_thao',
      x: 1155,
      y: 420 - 10,
      label: 'Sương Mù Thảo Chân Dốc',
      collected: false,
      quantity: 1,
    },
    {
      id: 'herb_z5_re_da_1',
      mapId: 'act2_dinh_tan_vien',
      kind: 'herb_drop',
      herbId: 're_da_ngan_nam',
      x: 2735,
      y: 356 - 10,
      label: 'Rễ Đa Ngàn Năm Bậc Rồng',
      collected: false,
      quantity: 1,
    },
    {
      id: 'herb_z5_hoa_u_lan_1',
      mapId: 'act2_dinh_tan_vien',
      kind: 'herb_drop',
      herbId: 'hoa_u_lan',
      x: 3395,
      y: 342 - 10,
      label: 'Hoa U Lan Tam Quan',
      collected: false,
      quantity: 1,
    },
    {
      id: 'herb_z5_suong_mu_2',
      mapId: 'act2_dinh_tan_vien',
      kind: 'herb_drop',
      herbId: 'suong_mu_thao',
      x: 4765,
      y: 304 - 10,
      label: 'Sương Mù Thảo Vực Mây',
      collected: false,
      quantity: 2,
    },
    {
      id: 'herb_z5_huyet_duong_xi_1',
      mapId: 'act2_dinh_tan_vien',
      kind: 'herb_drop',
      herbId: 'huyet_duong_xi',
      x: 7805,
      y: 194 - 10,
      label: 'Huyết Dương Xỉ Hang Linh Mạch',
      collected: false,
      quantity: 1,
    },
    {
      id: 'herb_z5_tro_tan_1',
      mapId: 'act2_dinh_tan_vien',
      kind: 'herb_drop',
      herbId: 'tro_tan',
      x: 10925,
      y: 98 - 10,
      label: 'Tro Tàn Thềm Cổ Điện',
      collected: false,
      quantity: 2,
    },
  ];
}

export function createAct2Enemies(
  tranHacThuyDefeated = false,
  thuyTinhDefeated = false,
  macThanhAmDefeated = false,
  chuXichViemDefeated = false,
  mocVuongDefeated = false,
  lyThietYDefeated = false,
  hacThachDefeated = false,
  sonTinhDefeated = false,
): EnemyEntity[] {
  const list: EnemyEntity[] = [];

  // =====================================================================
  // ACT 2 - ZONE 1: BÌA RỪNG TẢN VIÊN ENEMIES (X: 0 - 1950; Sanctuary X >= 2000 is 100% peaceful!)
  // =====================================================================
  list.push(
    {
      id: 'moc_tinh_1',
      mapId: 'act2_tan_vien',
      type: 'moc_tinh',
      name: 'Mộc Tinh Ẩn Mình',
      x: 475,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 475,
      spawnY: GROUND_Y - 28,
      patrolMinX: 360,
      patrolMaxX: 600,
      hp: 135,
      maxHp: 135,
      posture: 0,
      maxPosture: 85,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 0.1,
    },
    {
      id: 'tan_binh_1',
      mapId: 'act2_tan_vien',
      type: 'tan_binh',
      name: 'Tàn Binh Nhiễm Hắc Khí',
      x: 720,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 720,
      spawnY: GROUND_Y - 28,
      patrolMinX: 590,
      patrolMaxX: 880,
      hp: 175,
      maxHp: 175,
      posture: 0,
      maxPosture: 95,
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
      id: 'cung_thu_lua_den_1',
      mapId: 'act2_tan_vien',
      type: 'cung_thu_lua_den',
      name: 'Cung Thủ Lửa Đen',
      x: 825,
      y: 152 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 825,
      spawnY: 152 - 26,
      patrolMinX: 775,
      patrolMaxX: 875,
      hp: 115,
      maxHp: 115,
      posture: 0,
      maxPosture: 60,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.6,
    },
    {
      id: 'moc_tinh_2',
      mapId: 'act2_tan_vien',
      type: 'moc_tinh',
      name: 'Mộc Tinh Ẩn Mình',
      x: 1085,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 1085,
      spawnY: GROUND_Y - 28,
      patrolMinX: 950,
      patrolMaxX: 1220,
      hp: 145,
      maxHp: 145,
      posture: 0,
      maxPosture: 90,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 0.8,
    },
    {
      id: 'tan_binh_2',
      mapId: 'act2_tan_vien',
      type: 'tan_binh',
      name: 'Tàn Binh Nhiễm Hắc Khí',
      x: 1365,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 1365,
      spawnY: GROUND_Y - 28,
      patrolMinX: 1220,
      patrolMaxX: 1540,
      hp: 195,
      maxHp: 195,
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
      isElite: false,
      animTime: 1.1,
    },
    {
      id: 'cung_thu_lua_den_2',
      mapId: 'act2_tan_vien',
      type: 'cung_thu_lua_den',
      name: 'Cung Thủ Lửa Đen',
      x: 1685,
      y: 154 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 1685,
      spawnY: 154 - 26,
      patrolMinX: 1635,
      patrolMaxX: 1740,
      hp: 120,
      maxHp: 120,
      posture: 0,
      maxPosture: 65,
      state: 'idle',
      stateTimer: 0.45,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.4,
    },
    {
      id: 'moc_tinh_3',
      mapId: 'act2_tan_vien',
      type: 'moc_tinh',
      name: 'Mộc Tinh Ẩn Mình',
      x: 1790,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 1790,
      spawnY: GROUND_Y - 28,
      patrolMinX: 1640,
      patrolMaxX: 1920,
      hp: 155,
      maxHp: 155,
      posture: 0,
      maxPosture: 95,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 1.7,
    },

    // =====================================================================
    // ACT 2 - MIDDLE SECTION: THUNG LŨNG SUỐI RÊU & PHẾ TÍCH CỔ TỰ (X: 2000 - 4320)
    // Sanctuary (X >= 4400) remains 100% peaceful!
    // =====================================================================
    {
      id: 'tan_binh_valley_1',
      mapId: 'act2_tan_vien',
      type: 'tan_binh',
      name: 'Tàn Binh Nhiễm Hắc Khí',
      x: 2145,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 2145,
      spawnY: GROUND_Y - 28,
      patrolMinX: 2030,
      patrolMaxX: 2235,
      hp: 205,
      maxHp: 205,
      posture: 0,
      maxPosture: 105,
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
      animTime: 0.3,
    },
    {
      id: 'cung_thu_lua_den_valley_1',
      mapId: 'act2_tan_vien',
      type: 'cung_thu_lua_den',
      name: 'Cung Thủ Lửa Đen',
      x: 2375,
      y: 148 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 2375,
      spawnY: 148 - 26,
      patrolMinX: 2340,
      patrolMaxX: 2425,
      hp: 130,
      maxHp: 130,
      posture: 0,
      maxPosture: 65,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.8,
    },
    {
      id: 'moc_tinh_valley_1',
      mapId: 'act2_tan_vien',
      type: 'moc_tinh',
      name: 'Mộc Tinh Ẩn Mình',
      x: 2645,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 2645,
      spawnY: GROUND_Y - 28,
      patrolMinX: 2525,
      patrolMaxX: 2830,
      hp: 165,
      maxHp: 165,
      posture: 0,
      maxPosture: 95,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bi_ngan',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 0.5,
    },
    {
      id: 'tan_binh_valley_2',
      mapId: 'act2_tan_vien',
      type: 'tan_binh',
      name: 'Tàn Binh Nhiễm Hắc Khí',
      x: 2860,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 2860,
      spawnY: GROUND_Y - 28,
      patrolMinX: 2740,
      patrolMaxX: 2965,
      hp: 215,
      maxHp: 215,
      posture: 0,
      maxPosture: 110,
      state: 'guard',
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
      id: 'tan_binh_valley_3',
      mapId: 'act2_tan_vien',
      type: 'tan_binh',
      name: 'Tàn Binh Nhiễm Hắc Khí',
      x: 3395,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 3395,
      spawnY: GROUND_Y - 28,
      patrolMinX: 3255,
      patrolMaxX: 3525,
      hp: 220,
      maxHp: 220,
      posture: 0,
      maxPosture: 110,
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
      animTime: 0.9,
    },
    {
      id: 'cung_thu_lua_den_valley_2',
      mapId: 'act2_tan_vien',
      type: 'cung_thu_lua_den',
      name: 'Cung Thủ Lửa Đen',
      x: 3685,
      y: 144 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 3685,
      spawnY: 144 - 26,
      patrolMinX: 3640,
      patrolMaxX: 3740,
      hp: 135,
      maxHp: 135,
      posture: 0,
      maxPosture: 70,
      state: 'idle',
      stateTimer: 0.45,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: 1.1,
    },
    {
      id: 'moc_tinh_valley_2',
      mapId: 'act2_tan_vien',
      type: 'moc_tinh',
      name: 'Mộc Tinh Ẩn Mình',
      x: 3930,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 3930,
      spawnY: GROUND_Y - 28,
      patrolMinX: 3830,
      patrolMaxX: 4085,
      hp: 175,
      maxHp: 175,
      posture: 0,
      maxPosture: 100,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 1.5,
    },
    {
      id: 'tan_binh_valley_4',
      mapId: 'act2_tan_vien',
      type: 'tan_binh',
      name: 'Tàn Binh Nhiễm Hắc Khí',
      x: 4225,
      y: GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 4225,
      spawnY: GROUND_Y - 28,
      patrolMinX: 4100,
      patrolMaxX: 4340,
      hp: 230,
      maxHp: 230,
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
      isElite: false,
      animTime: 0.6,
    },

    // =====================================================================
    // ACT 2 - ZONE 2: CÁNH ĐỒNG TRẦM THỦY (X: 0 - 8400) AQUATIC ENEMIES
    // =====================================================================
    // Stage 1: Đê Vỡ & Cổng Làng Ngập Lũ
    {
      id: 'z2_linh_thuy_1',
      mapId: 'act2_tram_thuy',
      type: 'linh_thuy_binh',
      name: 'Lính Thủy Binh Đắm Tàu',
      x: 1120,
      y: 174 - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 1120,
      spawnY: 174 - 28,
      patrolMinX: 1060,
      patrolMaxX: 1165,
      hp: 225,
      maxHp: 225,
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
      isElite: false,
      animTime: 0.2,
    },
    {
      id: 'z2_thuy_quy_1',
      mapId: 'act2_tram_thuy',
      type: 'thuy_quy_phuc_kich',
      name: 'Thủy Quỷ Phục Kích',
      x: 1420,
      y: ACT2_Z2_RIVERBED_Y - 26,
      vx: 0,
      vy: 0,
      w: 18,
      h: 26,
      facing: -1,
      spawnX: 1420,
      spawnY: ACT2_Z2_RIVERBED_Y - 26,
      patrolMinX: 1355,
      patrolMaxX: 1615,
      hp: 175,
      maxHp: 175,
      posture: 0,
      maxPosture: 95,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 0.4,
    },
    {
      id: 'z2_linh_thuy_2',
      mapId: 'act2_tram_thuy',
      type: 'linh_thuy_binh',
      name: 'Lính Thủy Binh Đắm Tàu',
      x: 1525,
      y: 168 - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 1525,
      spawnY: 168 - 28,
      patrolMinX: 1345,
      patrolMaxX: 1600,
      hp: 230,
      maxHp: 230,
      posture: 0,
      maxPosture: 115,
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
      animTime: 0.7,
    },

    // Stage 2: Xóm Chài Nổi & Bến Đò Sương Mù
    {
      id: 'z2_thuy_quy_2',
      mapId: 'act2_tram_thuy',
      type: 'thuy_quy_phuc_kich',
      name: 'Thủy Quỷ Phục Kích',
      x: 2150,
      y: ACT2_Z2_RIVERBED_Y - 26,
      vx: 0,
      vy: 0,
      w: 18,
      h: 26,
      facing: -1,
      spawnX: 2150,
      spawnY: ACT2_Z2_RIVERBED_Y - 26,
      patrolMinX: 1920,
      patrolMaxX: 2420,
      hp: 185,
      maxHp: 185,
      posture: 0,
      maxPosture: 100,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 1.0,
    },
    {
      id: 'z2_phu_thuy_1',
      mapId: 'act2_tram_thuy',
      type: 'phu_thuy_suong_mu',
      name: 'Phù Thủy Sương Mù',
      x: 2435,
      y: 166 - 30,
      vx: 0,
      vy: 0,
      w: 18,
      h: 30,
      facing: -1,
      spawnX: 2435,
      spawnY: 166 - 30,
      patrolMinX: 2385,
      patrolMaxX: 2490,
      hp: 160,
      maxHp: 160,
      posture: 0,
      maxPosture: 80,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.3,
    },
    {
      id: 'z2_thuy_quy_3',
      mapId: 'act2_tram_thuy',
      type: 'thuy_quy_phuc_kich',
      name: 'Thủy Quỷ Phục Kích',
      x: 3120,
      y: ACT2_Z2_RIVERBED_Y - 26,
      vx: 0,
      vy: 0,
      w: 18,
      h: 26,
      facing: -1,
      spawnX: 3120,
      spawnY: ACT2_Z2_RIVERBED_Y - 26,
      patrolMinX: 2950,
      patrolMaxX: 3360,
      hp: 190,
      maxHp: 190,
      posture: 0,
      maxPosture: 100,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'bun_lanh',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 1.4,
    },
    {
      id: 'z2_linh_thuy_3',
      mapId: 'act2_tram_thuy',
      type: 'linh_thuy_binh',
      name: 'Lính Thủy Binh Đắm Tàu',
      x: 3775,
      y: 166 - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 3775,
      spawnY: 166 - 28,
      patrolMinX: 3715,
      patrolMaxX: 3825,
      hp: 235,
      maxHp: 235,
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
      isElite: false,
      animTime: 0.9,
    },

    // Stage 3: Quần Thể Đình Cổ & Tháp Chuông Chìm
    {
      id: 'z2_linh_thuy_4',
      mapId: 'act2_tram_thuy',
      type: 'linh_thuy_binh',
      name: 'Lính Thủy Binh Đắm Tàu',
      x: 4510,
      y: 160 - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 4510,
      spawnY: 160 - 28,
      patrolMinX: 4365,
      patrolMaxX: 4595,
      hp: 240,
      maxHp: 240,
      posture: 0,
      maxPosture: 120,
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
    {
      id: 'z2_phu_thuy_2',
      mapId: 'act2_tram_thuy',
      type: 'phu_thuy_suong_mu',
      name: 'Phù Thủy Sương Mù',
      x: 4485,
      y: 116 - 30,
      vx: 0,
      vy: 0,
      w: 18,
      h: 30,
      facing: -1,
      spawnX: 4485,
      spawnY: 116 - 30,
      patrolMinX: 4425,
      patrolMaxX: 4550,
      hp: 165,
      maxHp: 165,
      posture: 0,
      maxPosture: 82,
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
      animTime: 1.1,
    },
    {
      id: 'z2_linh_thuy_5',
      mapId: 'act2_tram_thuy',
      type: 'linh_thuy_binh',
      name: 'Lính Thủy Binh Đắm Tàu',
      x: 4845,
      y: 156 - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 4845,
      spawnY: 156 - 28,
      patrolMinX: 4700,
      patrolMaxX: 4935,
      hp: 245,
      maxHp: 245,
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
      isElite: false,
      animTime: 0.2,
    },
    {
      id: 'z2_thuy_quy_4',
      mapId: 'act2_tram_thuy',
      type: 'thuy_quy_phuc_kich',
      name: 'Thủy Quỷ Phục Kích',
      x: 5290,
      y: ACT2_Z2_RIVERBED_Y - 26,
      vx: 0,
      vy: 0,
      w: 18,
      h: 26,
      facing: -1,
      spawnX: 5290,
      spawnY: ACT2_Z2_RIVERBED_Y - 26,
      patrolMinX: 5060,
      patrolMaxX: 5580,
      hp: 195,
      maxHp: 195,
      posture: 0,
      maxPosture: 105,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 0.8,
    },
    {
      id: 'z2_phu_thuy_3',
      mapId: 'act2_tram_thuy',
      type: 'phu_thuy_suong_mu',
      name: 'Phù Thủy Sương Mù',
      x: 5515,
      y: 114 - 30,
      vx: 0,
      vy: 0,
      w: 18,
      h: 30,
      facing: -1,
      spawnX: 5515,
      spawnY: 114 - 30,
      patrolMinX: 5450,
      patrolMaxX: 5590,
      hp: 175,
      maxHp: 175,
      posture: 0,
      maxPosture: 85,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: 0.6,
    },

    // Stage 4: Đập Tràn Cổ & Cửa Cống Bạch Đằng
    {
      id: 'z2_linh_thuy_6',
      mapId: 'act2_tram_thuy',
      type: 'linh_thuy_binh',
      name: 'Lính Thủy Binh Đắm Tàu',
      x: 6295,
      y: ACT2_Z2_DRY_GROUND_Y - 28,
      vx: 0,
      vy: 0,
      w: 18,
      h: 28,
      facing: -1,
      spawnX: 6295,
      spawnY: ACT2_Z2_DRY_GROUND_Y - 28,
      patrolMinX: 6185,
      patrolMaxX: 6405,
      hp: 255,
      maxHp: 255,
      posture: 0,
      maxPosture: 125,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: false,
      animTime: 0.4,
    },
    {
      id: 'z2_phu_thuy_4',
      mapId: 'act2_tram_thuy',
      type: 'phu_thuy_suong_mu',
      name: 'Phù Thủy Sương Mù',
      x: 6725,
      y: 154 - 30,
      vx: 0,
      vy: 0,
      w: 18,
      h: 30,
      facing: -1,
      spawnX: 6725,
      spawnY: 154 - 30,
      patrolMinX: 6675,
      patrolMaxX: 6785,
      hp: 180,
      maxHp: 180,
      posture: 0,
      maxPosture: 88,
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
      animTime: 1.2,
    },
    {
      id: 'z2_thuy_quy_5',
      mapId: 'act2_tram_thuy',
      type: 'thuy_quy_phuc_kich',
      name: 'Thủy Quỷ Phục Kích',
      x: 7815,
      y: ACT2_Z2_RIVERBED_Y - 26,
      vx: 0,
      vy: 0,
      w: 18,
      h: 26,
      facing: -1,
      spawnX: 7815,
      spawnY: ACT2_Z2_RIVERBED_Y - 26,
      patrolMinX: 7650,
      patrolMaxX: 8010,
      hp: 205,
      maxHp: 205,
      posture: 0,
      maxPosture: 105,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'suong_mu_thao',
      dropAwarded: false,
      isElite: false,
      ambushHidden: true,
      animTime: 0.5,
    },
  );

  if (!tranHacThuyDefeated) {
    list.push({
      id: 'boss_tran_hac_thuy',
      mapId: 'act2_tram_thuy',
      type: 'tran_hac_thuy',
      name: 'Đô Đốc Sa Ngã – Trần Hắc Thủy',
      x: ACT2_Z2_MINIBOSS_X,
      y: ACT2_Z2_DRY_GROUND_Y - 42,
      vx: 0,
      vy: 0,
      w: 22,
      h: 42,
      facing: -1,
      spawnX: ACT2_Z2_MINIBOSS_X,
      spawnY: ACT2_Z2_DRY_GROUND_Y - 42,
      patrolMinX: 6735,
      patrolMaxX: 7025,
      hp: 1720,
      maxHp: 1720,
      posture: 0,
      maxPosture: 180,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      comboSwingIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'duelist_combo',
      phase2Triggered: false,
      perilousWarning: false,
      animTime: 0,
    });
  }

  // =====================================================================
  // ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA ENEMIES
  // =====================================================================
  list.push(
    // Stage 1: Bến Cọc Bạch Đằng
    {
      id: 'z3_xa_thu_1',
      mapId: 'act2_bach_dang',
      type: 'xa_thu_ngon_coc',
      name: 'Xạ Thủ Ngọn Cọc',
      x: 810,
      y: 106 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 810,
      spawnY: 106 - 26,
      patrolMinX: 765,
      patrolMaxX: 860,
      hp: 155,
      maxHp: 155,
      posture: 0,
      maxPosture: 72,
      state: 'idle',
      stateTimer: 0.4,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'suong_mu_thao',
      dropAwarded: false,
      isElite: false,
      animTime: 0.2,
    },
    {
      id: 'z3_giao_long_1',
      mapId: 'act2_bach_dang',
      type: 'giao_long_con',
      name: 'Giao Long Con',
      x: 1120,
      y: 186 - 26,
      vx: 0,
      vy: 0,
      w: 24,
      h: 26,
      facing: -1,
      spawnX: 1120,
      spawnY: 186 - 26,
      patrolMinX: 1040,
      patrolMaxX: 1205,
      hp: 210,
      maxHp: 210,
      posture: 0,
      maxPosture: 105,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: false,
      animTime: 0.6,
    },
    {
      id: 'z3_tuong_dam_tau_1',
      mapId: 'act2_bach_dang',
      type: 'tuong_dam_tau',
      name: 'Tướng Đắm Tàu Bạch Đằng',
      x: 1430,
      y: 176 - 36,
      vx: 0,
      vy: 0,
      w: 24,
      h: 36,
      facing: -1,
      spawnX: 1430,
      spawnY: 176 - 36,
      patrolMinX: 1335,
      patrolMaxX: 1510,
      hp: 320,
      maxHp: 320,
      posture: 0,
      maxPosture: 145,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: true,
      animTime: 0.3,
    },
    {
      id: 'z3_xa_thu_2',
      mapId: 'act2_bach_dang',
      type: 'xa_thu_ngon_coc',
      name: 'Xạ Thủ Ngọn Cọc',
      x: 1640,
      y: 104 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 1640,
      spawnY: 104 - 26,
      patrolMinX: 1590,
      patrolMaxX: 1690,
      hp: 160,
      maxHp: 160,
      posture: 0,
      maxPosture: 72,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'suong_mu_thao',
      dropAwarded: false,
      isElite: false,
      animTime: 0.9,
    },

    // Stage 2: Nghĩa Địa Chiến Thuyền
    {
      id: 'z3_tuong_dam_tau_2',
      mapId: 'act2_bach_dang',
      type: 'tuong_dam_tau',
      name: 'Tướng Đắm Tàu Bạch Đằng',
      x: 2330,
      y: 180 - 36,
      vx: 0,
      vy: 0,
      w: 24,
      h: 36,
      facing: -1,
      spawnX: 2330,
      spawnY: 180 - 36,
      patrolMinX: 2200,
      patrolMaxX: 2430,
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
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: true,
      animTime: 0.5,
    },
    {
      id: 'z3_xa_thu_3',
      mapId: 'act2_bach_dang',
      type: 'xa_thu_ngon_coc',
      name: 'Xạ Thủ Ngọn Cọc',
      x: 2690,
      y: 92 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 2690,
      spawnY: 92 - 26,
      patrolMinX: 2645,
      patrolMaxX: 2745,
      hp: 165,
      maxHp: 165,
      posture: 0,
      maxPosture: 75,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'suong_mu_thao',
      dropAwarded: false,
      isElite: false,
      animTime: 1.1,
    },
    {
      id: 'z3_giao_long_2',
      mapId: 'act2_bach_dang',
      type: 'giao_long_con',
      name: 'Giao Long Con',
      x: 2980,
      y: 184 - 26,
      vx: 0,
      vy: 0,
      w: 24,
      h: 26,
      facing: -1,
      spawnX: 2980,
      spawnY: 184 - 26,
      patrolMinX: 2890,
      patrolMaxX: 3085,
      hp: 225,
      maxHp: 225,
      posture: 0,
      maxPosture: 110,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: false,
      animTime: 0.4,
    },
    {
      id: 'z3_tuong_dam_tau_3',
      mapId: 'act2_bach_dang',
      type: 'tuong_dam_tau',
      name: 'Tướng Đắm Tàu Bạch Đằng',
      x: 3660,
      y: 176 - 36,
      vx: 0,
      vy: 0,
      w: 24,
      h: 36,
      facing: -1,
      spawnX: 3660,
      spawnY: 176 - 36,
      patrolMinX: 3515,
      patrolMaxX: 3775,
      hp: 355,
      maxHp: 355,
      posture: 0,
      maxPosture: 155,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: true,
      animTime: 0.8,
    },
    {
      id: 'z3_xa_thu_4',
      mapId: 'act2_bach_dang',
      type: 'xa_thu_ngon_coc',
      name: 'Xạ Thủ Ngọn Cọc',
      x: 3760,
      y: 92 - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 3760,
      spawnY: 92 - 26,
      patrolMinX: 3705,
      patrolMaxX: 3825,
      hp: 170,
      maxHp: 170,
      posture: 0,
      maxPosture: 76,
      state: 'idle',
      stateTimer: 0.4,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'suong_mu_thao',
      dropAwarded: false,
      isElite: false,
      animTime: 0.3,
    },

    // Stage 3: Rừng Đước Chằng Chịt
    {
      id: 'z3_giao_long_3',
      mapId: 'act2_bach_dang',
      type: 'giao_long_con',
      name: 'Giao Long Con',
      x: 5130,
      y: 176 - 26,
      vx: 0,
      vy: 0,
      w: 24,
      h: 26,
      facing: -1,
      spawnX: 5130,
      spawnY: 176 - 26,
      patrolMinX: 5030,
      patrolMaxX: 5220,
      hp: 235,
      maxHp: 235,
      posture: 0,
      maxPosture: 112,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: false,
      animTime: 0.7,
    },
    {
      id: 'z3_xa_thu_5',
      mapId: 'act2_bach_dang',
      type: 'xa_thu_ngon_coc',
      name: 'Xạ Thủ Ngọn Cọc',
      x: 5720,
      y: ACT2_Z3_SHORTCUT_WINCH_Y - 26,
      vx: 0,
      vy: 0,
      w: 16,
      h: 26,
      facing: -1,
      spawnX: 5720,
      spawnY: ACT2_Z3_SHORTCUT_WINCH_Y - 26,
      patrolMinX: 5640,
      patrolMaxX: 5775,
      hp: 175,
      maxHp: 175,
      posture: 0,
      maxPosture: 78,
      state: 'idle',
      stateTimer: 0.5,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'suong_mu_thao',
      dropAwarded: false,
      isElite: false,
      animTime: 0.2,
    },
    {
      id: 'z3_giao_long_cavern',
      mapId: 'act2_bach_dang',
      type: 'giao_long_con',
      name: 'Giao Long Con',
      x: 5980,
      y: ACT2_Z3_SWAMP_FLOOR_Y - 26,
      vx: 0,
      vy: 0,
      w: 24,
      h: 26,
      facing: -1,
      spawnX: 5980,
      spawnY: ACT2_Z3_SWAMP_FLOOR_Y - 26,
      patrolMinX: 5830,
      patrolMaxX: 6180,
      hp: 245,
      maxHp: 245,
      posture: 0,
      maxPosture: 115,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: false,
      animTime: 1.0,
    },
    {
      id: 'z3_tuong_dam_tau_4',
      mapId: 'act2_bach_dang',
      type: 'tuong_dam_tau',
      name: 'Tướng Đắm Tàu Bạch Đằng',
      x: 6440,
      y: 180 - 36,
      vx: 0,
      vy: 0,
      w: 24,
      h: 36,
      facing: -1,
      spawnX: 6440,
      spawnY: 180 - 36,
      patrolMinX: 6335,
      patrolMaxX: 6545,
      hp: 365,
      maxHp: 365,
      posture: 0,
      maxPosture: 160,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: true,
      animTime: 0.4,
    },
  );

  // Stage 4 Boss: THỦY TINH – LONG VƯƠNG SA ĐỌA
  if (!thuyTinhDefeated) {
    list.push({
      id: 'boss_thuy_tinh',
      mapId: 'act2_bach_dang',
      type: 'thuy_tinh',
      name: 'Thủy Tinh – Long Vương Sa Đọa',
      x: ACT2_Z3_BOSS_THRONE_X,
      y: ACT2_Z3_ARENA_FLOOR_Y - 52,
      vx: 0,
      vy: 0,
      w: 26,
      h: 48,
      facing: -1,
      spawnX: ACT2_Z3_BOSS_THRONE_X,
      spawnY: ACT2_Z3_ARENA_FLOOR_Y - 52,
      patrolMinX: ACT2_Z3_ARENA_LEFT_X + 36,
      patrolMaxX: ACT2_Z3_ARENA_RIGHT_X - 42,
      hp: 3850,
      maxHp: 3850,
      posture: 0,
      maxPosture: 240,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      comboSwingIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'thuy_lien_den',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'thuy_tinh_combo',
      phase2Triggered: false,
      perilousWarning: false,
      introPose: 'throne_idle',
      animTime: 0,
    });
  }

  // =====================================================================
  // ACT 2 SECRET SUB-ZONE: THẠCH CẦM CỔ ĐỘNG — Thạch Linh Hộ Vệ & Thạch Cầm Sư Mạc Thanh Âm
  // =====================================================================
  const stoneGuardianSpawns = [
    { id: 'thach_linh_1', x: 580, minX: 430, maxX: 780 },
    { id: 'thach_linh_2', x: 1020, minX: 860, maxX: 1210 },
    { id: 'thach_linh_3', x: 1450, minX: 1280, maxX: 1640 },
    { id: 'thach_linh_4', x: 1750, minX: 1620, maxX: 1875 },
  ];
  for (let i = 0; i < stoneGuardianSpawns.length; i++) {
    const g = stoneGuardianSpawns[i];
    list.push({
      id: g.id,
      mapId: 'act2_thach_cam_dong',
      type: 'thach_linh_ho_ve',
      name: 'Thạch Linh Hộ Vệ',
      x: g.x,
      y: THACH_CAM_FLOOR_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: g.x,
      spawnY: THACH_CAM_FLOOR_Y - 34,
      patrolMinX: g.minX,
      patrolMaxX: g.maxX,
      hp: 195,
      maxHp: 195,
      posture: 0,
      maxPosture: 118,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'hoa_u_lan' : 'thuy_lien_den',
      dropAwarded: false,
      isElite: i === 3,
      animTime: i * 0.7,
    });
  }

  if (!macThanhAmDefeated) {
    list.push({
      id: 'boss_mac_thanh_am',
      mapId: 'act2_thach_cam_dong',
      type: 'mac_thanh_am',
      name: 'Thạch Cầm Sư – Mạc Thanh Âm',
      x: THACH_CAM_BOSS_X,
      y: THACH_CAM_FLOOR_Y - 52,
      vx: 0,
      vy: 0,
      w: 26,
      h: 46,
      facing: -1,
      spawnX: THACH_CAM_BOSS_X,
      spawnY: THACH_CAM_FLOOR_Y - 52,
      patrolMinX: THACH_CAM_ARENA_LEFT_X + 34,
      patrolMaxX: THACH_CAM_ARENA_RIGHT_X - 40,
      hp: 2950,
      maxHp: 2950,
      posture: 0,
      maxPosture: 210,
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
      isBoss: true,
      bossMove: 'mac_ngu_cung',
      phase2Triggered: false,
      perilousWarning: false,
      activeNoteBar: -1,
      orbitSlabsTimer: 0,
      counterStanceTimer: 0,
      beamTelegraphTimer: 0,
      animTime: 0,
    });
  }

  // =====================================================================
  // ACT 2 - ZONE 4: RỪNG THIÊNG CHÁY RỤI (X: 0 - 8400) ENEMIES & BOSSES
  // =====================================================================
  // 1. Mộc Tinh Khô Héo (Withered Wood Spirit — Thảo Mộc, extremely vulnerable to Hỏa, resists Lôi, immune Xuất Huyết)
  const z4MocTinhSpawns = [
    { x: 640, y: 174 - 34, minX: 530, maxX: 695 },
    { x: 1460, y: ACT2_Z4_FLOOR_Y - 34, minX: 1260, maxX: 1750 },
    { x: 2590, y: 132 - 34, minX: 2490, maxX: 2720 },
    { x: 5440, y: 130 - 34, minX: 5345, maxX: 5560 },
    { x: 6940, y: ACT2_Z4_FLOOR_Y - 34, minX: 6680, maxX: 7180 },
  ];
  for (let i = 0; i < z4MocTinhSpawns.length; i++) {
    const s = z4MocTinhSpawns[i];
    list.push({
      id: `z4_moc_tinh_kho_${i + 1}`,
      mapId: 'act2_rung_thieng',
      type: 'moc_tinh_kho_heo',
      name: 'Mộc Tinh Khô Héo',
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
      hp: 155,
      maxHp: 155,
      posture: 0,
      maxPosture: 96,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 're_da_ngan_nam' : 'tro_tan',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.55,
    });
  }

  // 2. Tàn Binh Hỏa Ngục (Scorched Ash Vanguard — Huyết Nhục, burning halberd & ember bombs)
  const z4TanBinhSpawns = [
    { x: 960, y: ACT2_Z4_FLOOR_Y - 32, minX: 700, maxX: 1090 },
    { x: 2240, y: ACT2_Z4_FLOOR_Y - 32, minX: 2020, maxX: 2460 },
    { x: 2920, y: ACT2_Z4_FLOOR_Y - 32, minX: 2660, maxX: 3000 },
    { x: 5260, y: ACT2_Z4_FLOOR_Y - 32, minX: 5000, maxX: 5380 },
    { x: 6180, y: ACT2_Z4_FLOOR_Y - 32, minX: 5620, maxX: 6320 },
  ];
  for (let i = 0; i < z4TanBinhSpawns.length; i++) {
    const s = z4TanBinhSpawns[i];
    list.push({
      id: `z4_tan_binh_hoa_${i + 1}`,
      mapId: 'act2_rung_thieng',
      type: 'tan_binh_hoa_nguc',
      name: 'Tàn Binh Hỏa Ngục',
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
      hp: 170,
      maxHp: 170,
      posture: 0,
      maxPosture: 108,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'huyet_duong_xi' : 'tro_tan',
      dropAwarded: false,
      isElite: i === 2 || i === 4,
      animTime: i * 0.7,
    });
  }

  // 3. Yêu Cây Gai Độc (Root-Beast lurking in Lower Tier subterranean caverns — Thảo Mộc, thorny wood spikes & burrow)
  const z4YeuCaySpawns = [
    { x: 1410, y: ACT2_Z4_LOWER_FLOOR_Y - 28, minX: 1180, maxX: 1760 },
    { x: 3390, y: ACT2_Z4_LOWER_FLOOR_Y - 28, minX: 3140, maxX: 3610 },
    { x: 5720, y: ACT2_Z4_LOWER_FLOOR_Y - 28, minX: 5470, maxX: 5900 },
    { x: 6160, y: ACT2_Z4_LOWER_FLOOR_Y - 28, minX: 5980, maxX: 6320 },
  ];
  for (let i = 0; i < z4YeuCaySpawns.length; i++) {
    const s = z4YeuCaySpawns[i];
    list.push({
      id: `z4_yeu_cay_gai_${i + 1}`,
      mapId: 'act2_rung_thieng',
      type: 'yeu_cay_gai_doc',
      name: 'Yêu Cây Gai Độc',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 24,
      h: 28,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 165,
      maxHp: 165,
      posture: 0,
      maxPosture: 92,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'suong_mu_thao' : 'huyet_duong_xi',
      dropAwarded: false,
      isElite: false,
      burrowTimer: 0,
      animTime: i * 0.65,
    });
  }

  // 4. Mini-Boss (X: 4250): Hỏa Quỷ Tướng Quân – Chu Xích Viêm
  if (!chuXichViemDefeated) {
    list.push({
      id: 'boss_chu_xich_viem',
      mapId: 'act2_rung_thieng',
      type: 'chu_xich_viem',
      name: 'Hỏa Quỷ Tướng Quân – Chu Xích Viêm',
      x: ACT2_Z4_MINIBOSS_X,
      y: ACT2_Z4_FLOOR_Y - 46,
      vx: 0,
      vy: 0,
      w: 28,
      h: 46,
      facing: -1,
      spawnX: ACT2_Z4_MINIBOSS_X,
      spawnY: ACT2_Z4_FLOOR_Y - 46,
      patrolMinX: ACT2_Z4_MINIBOSS_LEFT_X + 26,
      patrolMaxX: ACT2_Z4_MINIBOSS_RIGHT_X - 38,
      hp: 3200,
      maxHp: 3200,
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
      dropHerb: 'huyet_duong_xi',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'cxv_flame_arc',
      phase2Triggered: false,
      perilousWarning: false,
      animTime: 0,
    });
  }

  // 5. Major Boss (X: 7920): Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc
  if (!mocVuongDefeated) {
    list.push({
      id: 'boss_moc_vuong',
      mapId: 'act2_rung_thieng',
      type: 'moc_vuong',
      name: 'Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc',
      x: ACT2_Z4_BOSS_X,
      y: ACT2_Z4_FLOOR_Y - 76,
      vx: 0,
      vy: 0,
      w: 50,
      h: 76,
      facing: -1,
      spawnX: ACT2_Z4_BOSS_X,
      spawnY: ACT2_Z4_FLOOR_Y - 76,
      patrolMinX: ACT2_Z4_ARENA_LEFT_X + 44,
      patrolMaxX: ACT2_Z4_ARENA_RIGHT_X - 72,
      hp: 4800,
      maxHp: 4800,
      posture: 0,
      maxPosture: 280,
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
      bossMove: 'mv_root_combo',
      phase2Triggered: false,
      perilousWarning: false,
      eruptSpikeX: 0,
      eruptSpikeTimer: 0,
      eruptSpikeTelegraph: 0,
      eruptSpikeWaveIndex: 0,
      eruptSpikes: [],
      canopyVines: [],
      branchTelegraphs: [],
      thornVolleySecondPending: 0,
      inhaleTimer: 0,
      animTime: 0,
    });
  }

  // =====================================================================
  // ACT 2 SECRET SUB-AREA 4B: MỘ CỔ TƯỚNG QUÂN – HẦM TRO NGÀN NĂM ENEMIES
  // =====================================================================
  const moCoGuardSpawns = [
    { x: 560, minX: 380, maxX: 730 },
    { x: 1040, minX: 860, maxX: 1260 },
    { x: 1470, minX: 1350, maxX: 1680 },
    { x: 1860, minX: 1730, maxX: 2080 },
    { x: 2340, minX: 2170, maxX: 2465 },
  ];
  for (let i = 0; i < moCoGuardSpawns.length; i++) {
    const g = moCoGuardSpawns[i];
    list.push({
      id: `mo_co_linh_gac_${i + 1}`,
      mapId: 'act2_mo_co',
      type: 'linh_gac_lang_mo',
      name: 'Lính Gác Lăng Mộ Hóa Than',
      x: g.x,
      y: MO_CO_FLOOR_Y - 34,
      vx: 0,
      vy: 0,
      w: 22,
      h: 34,
      facing: -1,
      spawnX: g.x,
      spawnY: MO_CO_FLOOR_Y - 34,
      patrolMinX: g.minX,
      patrolMaxX: g.maxX,
      hp: 260,
      maxHp: 260,
      posture: 0,
      maxPosture: 135,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'tro_tan' : 'huyet_duong_xi',
      dropAwarded: false,
      isElite: i >= 3,
      animTime: i * 0.6,
    });
  }

  if (!lyThietYDefeated) {
    list.push({
      id: 'boss_ly_thiet_y',
      mapId: 'act2_mo_co',
      type: 'ly_thiet_y',
      name: 'Hắc Giáp Cấm Vệ – Lý Thiết Y',
      x: MO_CO_BOSS_X,
      y: MO_CO_FLOOR_Y - 52,
      vx: 0,
      vy: 0,
      w: 30,
      h: 52,
      facing: -1,
      spawnX: MO_CO_BOSS_X,
      spawnY: MO_CO_FLOOR_Y - 52,
      patrolMinX: MO_CO_ARENA_LEFT_X + 28,
      patrolMaxX: MO_CO_ARENA_RIGHT_X - 42,
      hp: 3450,
      maxHp: 3450,
      posture: 0,
      maxPosture: 250,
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
      bossMove: 'lty_mace_combo',
      phase2Triggered: false,
      perilousWarning: false,
      frontalHitStreak: 0,
      animTime: 0,
    });
  }

  // =====================================================================
  // ACT 2 - ZONE 5: ĐỈNH ĐỀN TẢN VIÊN (X: 0 - 12600) ENEMIES & BOSSES
  // =====================================================================
  const z5ThachBinhSpawns = [
    { x: 1080, y: 458 - 34, minX: 960, maxX: 1230 },
    { x: 2060, y: 425 - 34, minX: 1920, maxX: 2190 },
    { x: 2980, y: 392 - 34, minX: 2880, maxX: 3190 },
    { x: 4760, y: 350 - 34, minX: 4640, maxX: 4875 },
    { x: 6980, y: 268 - 34, minX: 6840, maxX: 7095 },
    { x: 9480, y: 198 - 34, minX: 9340, maxX: 9595 },
    { x: 10380, y: 152 - 34, minX: 10240, maxX: 10515 },
  ];
  for (let i = 0; i < z5ThachBinhSpawns.length; i++) {
    const s = z5ThachBinhSpawns[i];
    list.push({
      id: `z5_thach_binh_${i + 1}`,
      mapId: 'act2_dinh_tan_vien',
      type: 'thach_binh',
      name: 'Thạch Binh Trấn Sơn',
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
      hp: 290,
      maxHp: 290,
      posture: 0,
      maxPosture: 145,
      state: 'guard',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'tro_tan' : 're_da_ngan_nam',
      dropAwarded: false,
      isElite: i >= 4,
      animTime: i * 0.5,
    });
  }

  const z5SonYeuSpawns = [
    { x: 1420, y: 447 - 34, minX: 1280, maxX: 1555 },
    { x: 2380, y: 414 - 34, minX: 2240, maxX: 2515 },
    { x: 3910, y: 374 - 34, minX: 3810, maxX: 4015 },
    { x: 5360, y: 332 - 34, minX: 5260, maxX: 5455 },
    { x: 6180, y: 304 - 34, minX: 6080, maxX: 6285 },
    { x: 10060, y: 162 - 34, minX: 9940, maxX: 10195 },
  ];
  for (let i = 0; i < z5SonYeuSpawns.length; i++) {
    const s = z5SonYeuSpawns[i];
    list.push({
      id: `z5_son_yeu_gio_den_${i + 1}`,
      mapId: 'act2_dinh_tan_vien',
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
      hp: 240,
      maxHp: 240,
      posture: 0,
      maxPosture: 115,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'suong_mu_thao' : 'hoa_u_lan',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.65,
    });
  }

  const z5DaoSiSpawns = [
    { x: 1790, y: 392 - 34, minX: 1735, maxX: 1865 },
    { x: 2720, y: 356 - 34, minX: 2675, maxX: 2790 },
    { x: 4760, y: 304 - 34, minX: 4695, maxX: 4830 },
    { x: 5640, y: 318 - 34, minX: 5540, maxX: 5735 },
    { x: 7800, y: 194 - 34, minX: 7755, maxX: 7850 },
    { x: 9760, y: 180 - 34, minX: 9640, maxX: 9895 },
    { x: 10380, y: 110 - 34, minX: 10325, maxX: 10435 },
  ];
  for (let i = 0; i < z5DaoSiSpawns.length; i++) {
    const s = z5DaoSiSpawns[i];
    list.push({
      id: `z5_dao_si_sa_doa_${i + 1}`,
      mapId: 'act2_dinh_tan_vien',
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
      hp: 250,
      maxHp: 250,
      posture: 0,
      maxPosture: 110,
      state: 'idle',
      stateTimer: 0.4,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'hoa_u_lan' : 'bi_ngan',
      dropAwarded: false,
      isElite: i === 5,
      animTime: i * 0.7,
    });
  }

  const z5LangSpawns = [
    { x: 1740, y: 436 - 26, minX: 1600, maxX: 1870 },
    { x: 2700, y: 403 - 26, minX: 2560, maxX: 2830 },
    { x: 4190, y: 362 - 26, minX: 4100, maxX: 4290 },
    { x: 7240, y: 258 - 26, minX: 7140, maxX: 7330 },
    { x: 8000, y: 226 - 26, minX: 7935, maxX: 8070 },
    { x: 9780, y: 180 - 26, minX: 9650, maxX: 9890 },
  ];
  for (let i = 0; i < z5LangSpawns.length; i++) {
    const s = z5LangSpawns[i];
    list.push({
      id: `z5_hac_linh_lang_${i + 1}`,
      mapId: 'act2_dinh_tan_vien',
      type: 'hac_linh_lang',
      name: 'Hắc Linh Lang',
      x: s.x,
      y: s.y,
      vx: 0,
      vy: 0,
      w: 36,
      h: 26,
      facing: -1,
      spawnX: s.x,
      spawnY: s.y,
      patrolMinX: s.minX,
      patrolMaxX: s.maxX,
      hp: 220,
      maxHp: 220,
      posture: 0,
      maxPosture: 105,
      state: 'patrol',
      stateTimer: 0,
      attackIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: i % 2 === 0 ? 'huyet_duong_xi' : 're_da_ngan_nam',
      dropAwarded: false,
      isElite: false,
      animTime: i * 0.55,
    });
  }

  if (!hacThachDefeated) {
    list.push({
      id: 'boss_hac_thach_dai_tuong',
      mapId: 'act2_dinh_tan_vien',
      type: 'hac_thach_dai_tuong',
      name: 'Hắc Thạch Đại Tướng',
      x: ACT2_Z5_MINIBOSS_X,
      y: ACT2_Z5_MINIBOSS_Y - 60,
      vx: 0,
      vy: 0,
      w: 38,
      h: 60,
      facing: -1,
      spawnX: ACT2_Z5_MINIBOSS_X,
      spawnY: ACT2_Z5_MINIBOSS_Y - 60,
      patrolMinX: ACT2_Z5_MINIBOSS_LEFT_X + 20,
      patrolMaxX: ACT2_Z5_MINIBOSS_RIGHT_X - 40,
      hp: 3800,
      maxHp: 3800,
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
      dropHerb: 're_da_ngan_nam',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'htdt_stone_sweep',
      phase2Triggered: false,
      perilousWarning: false,
      stuckInWallTimer: 0,
      animTime: 0,
    });
  }

  if (!sonTinhDefeated) {
    list.push({
      id: 'boss_son_tinh',
      mapId: 'act2_dinh_tan_vien',
      type: 'son_tinh',
      name: 'Sơn Tinh – Tản Viên Sơn Thánh (Tâm Ma Bộc Phát)',
      x: ACT2_Z5_BOSS_X,
      y: ACT2_Z5_SUMMIT_Y - 66,
      vx: 0,
      vy: 0,
      w: 42,
      h: 66,
      facing: -1,
      spawnX: ACT2_Z5_BOSS_X,
      spawnY: ACT2_Z5_SUMMIT_Y - 66,
      patrolMinX: ACT2_Z5_ARENA_LEFT_X + 30,
      patrolMaxX: ACT2_Z5_ARENA_RIGHT_X - 50,
      hp: 5800,
      maxHp: 5800,
      posture: 0,
      maxPosture: 320,
      state: 'idle',
      stateTimer: 0,
      attackIndex: 0,
      comboSwingIndex: 0,
      attackHasHit: false,
      hitFlashTimer: 0,
      staggerTimer: 0,
      postureDecayDelay: 0,
      dropHerb: 'tro_tan',
      dropAwarded: false,
      isElite: true,
      isBoss: true,
      bossMove: 'st_tan_vien_combo',
      phase2Triggered: false,
      perilousWarning: false,
      stonePillars: [],
      stoneWallX: 0,
      stoneWallTimer: 0,
      vortexTimer: 0,
      sonTinhPose: null,
      animTime: 0,
    });
  }

  return list;
}

export function getAct2ZoneForMapAndX(mapId: MapId, x: number) {
  if (mapId === 'act2_dinh_tan_vien') {
    if (x < ACT2_Z5_STAGE2_X) {
      return {
        name: 'Đỉnh Đền Tản Viên — Chân Dốc Tản Viên',
        subtitle: 'Hồi Hai · Bậc Đá Rồng Cổ & Lư Hương Chân Dốc Tản Viên',
      };
    }
    if (x < ACT2_Z5_STAGE3_X) {
      return {
        name: 'Đỉnh Đền Tản Viên — Sân Tam Quan & Vực Mây',
        subtitle: 'Hồi Hai · Đường Núi Sụp Đổ, Cầu Gỗ Mục & Vực Mây Đèn Hồn',
      };
    }
    if (x < ACT2_Z5_STAGE4_X) {
      return {
        name: 'Đỉnh Đền Tản Viên — Hang Linh Mạch & Hậu Điện',
        subtitle: 'Hồi Hai · Bia Đá Ký Ức, Hắc Thạch Đại Tướng & Cổng Tắt Cổ Tự',
      };
    }
    if (x < ACT2_Z5_FOG_GATE_X) {
      return {
        name: 'Đỉnh Đền Tản Viên — Thềm Cổ Điện',
        subtitle: 'Hồi Hai · Lư Hương Thềm Cổ Điện & Ấn Triệu Hồi Đồng Hành',
      };
    }
    return {
      name: 'Đỉnh Đền Tản Viên — Thượng Điện Tế Trời',
      subtitle: 'Hồi Hai · Đấu Trường Sơn Tinh – Tản Viên Sơn Thánh',
    };
  }
  if (mapId === 'act2_mo_co') {
    if (x >= MO_CO_ARENA_LEFT_X - 60) {
      return {
        name: 'Mộ Cổ Tướng Quân — Chính Điện Quan Tài',
        subtitle: 'Hồi II · Hầm Tro Ngàn Năm · Hắc Giáp Cấm Vệ – Lý Thiết Y',
      };
    }
    return {
      name: 'Mộ Cổ Tướng Quân – Hầm Tro Ngàn Năm',
      subtitle: 'Hồi II · Mật Đạo Đá Ong, Nỏ Lửa Cơ Quan & Lính Gác Hóa Than',
    };
  }
  if (mapId === 'act2_rung_thieng') {
    if (x < ACT2_Z4_STAGE2_X) {
      return {
        name: 'Rừng Thiêng Cháy Rụi — Bìa Rừng Tro Tàn',
        subtitle: 'Hồi II · Lư Hương Bìa Rừng Cháy, Tán Đa Cháy Sém & Hang Rễ Âm Ỉ',
      };
    }
    if (x < ACT2_Z4_STAGE3_X) {
      return {
        name: 'Rừng Thiêng Cháy Rụi — Miếu Thần Bị Thiêu Rụi',
        subtitle: 'Hồi II · Quần Thể Miếu Đổ & Đấu Trường Hỏa Quỷ Tướng Quân Chu Xích Viêm',
      };
    }
    if (x < ACT2_Z4_STAGE4_X) {
      return {
        name: 'Rừng Thiêng Cháy Rụi — Thung Lũng Rễ Cổ Thụ',
        subtitle: 'Hồi II · Lư Hương Thung Lũng Tro, Cầu Cây Cháy & Hang Rễ Cây Tầng Hạ',
      };
    }
    return {
      name: 'Rừng Thiêng Cháy Rụi — Cổ Mộc Tế Đàn',
      subtitle: 'Hồi II · Đấu Trường Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc',
    };
  }
  if (mapId === 'act2_thach_cam_dong') {
    if (x >= THACH_CAM_ARENA_LEFT_X - 60) {
      return {
        name: 'Thạch Cầm Cổ Động — Điện Cổ Nhạc',
        subtitle: 'Hồi II · Thạch Cầm Ngàn Năm · Thạch Cầm Sư Mạc Thanh Âm',
      };
    }
    return {
      name: 'Thạch Cầm Cổ Động',
      subtitle: 'Hồi II · Hang Thạch Nhũ Đáy Đầm & Tinh Thể Thanh Âm',
    };
  }
  if (mapId === 'act2_tan_vien') {
    if (x < ACT2_VALLEY_START_X) {
      return {
        name: 'Bìa Rừng Tản Viên',
        subtitle: 'Hồi II · Rừng Già Cổ Thụ Ba Vì & Dây Leo Hắc Linh',
      };
    }
    if (x < ACT2_SANCTUARY_START_X) {
      return {
        name: 'Thung Lũng Suối Rêu & Phế Tích Cổ Tự',
        subtitle: 'Hồi II · Cầu Treo Qua Khe Suối, Cổ Tự Rêu Phong & Lư Hương Suối Rêu',
      };
    }
    return {
      name: 'Thánh Địa Đền Tản Viên',
      subtitle: 'Hồi II · Kết Giới Kim Quang · Lão Tượng Thần & Đạo Sĩ Thủ Đền',
    };
  }
  if (mapId === 'act2_tram_thuy') {
    if (x < ACT2_Z2_STAGE2_X) {
      return {
        name: 'Cánh Đồng Trầm Thủy — Đê Vỡ & Cổng Làng Ngập Lũ',
        subtitle: 'Hồi II · Lư Hương Đầu Đê & Vũng Hắc Thủy Ăn Mòn',
      };
    }
    if (x < ACT2_Z2_STAGE3_X) {
      return {
        name: 'Cánh Đồng Trầm Thủy — Xóm Chài Nổi & Bến Đò Sương Mù',
        subtitle: 'Hồi II · Bến Đò Phong Ấn & Chòi Canh Lão Lái Đò Mù',
      };
    }
    if (x < ACT2_Z2_STAGE4_X) {
      return {
        name: 'Cánh Đồng Trầm Thủy — Quần Thể Đình Cổ & Tháp Chuông Chìm',
        subtitle: 'Hồi II · Ba Mái Đình Cổ, Lối Tắt Cầu Rút & Thủy Hành Phù',
      };
    }
    return {
      name: 'Cánh Đồng Trầm Thủy — Đập Tràn Cổ & Cửa Cống Bạch Đằng',
      subtitle: 'Hồi II · Trục Tời Thủy Lực & Lối Xuống Đầm Lầy Bạch Đằng',
    };
  }
  if (mapId === 'act2_bach_dang') {
    if (x < ACT2_Z3_STAGE2_X) {
      return {
        name: 'Đầm Lầy Bạch Đằng — Bến Cọc Bạch Đằng',
        subtitle: 'Hồi II · Lư Hương Bến Cọc, Cọc Gỗ Mũi Sắt & Ba Tầng Đầm Lầy',
      };
    }
    if (x < ACT2_Z3_STAGE3_X) {
      return {
        name: 'Đầm Lầy Bạch Đằng — Nghĩa Địa Chiến Thuyền',
        subtitle: 'Hồi II · Chiến Thuyền Cổ Đắm Nghiêng & Đàn Đá Dưới Đáy Đầm',
      };
    }
    if (x < ACT2_Z3_STAGE4_X) {
      return {
        name: 'Đầm Lầy Bạch Đằng — Rừng Đước Chằng Chịt',
        subtitle: 'Hồi II · Lư Hương Rừng Đước, Tời Gỗ Lối Tắt & Hang Ngầm Rễ Đước',
      };
    }
    return {
      name: 'Thủy Cung Sa Đọa — Điện Long Vương',
      subtitle: 'Hồi II · Cổng Rồng Chìm & Đấu Trường Thủy Tinh – Long Vương Sa Đọa',
    };
  }
  return null;
}

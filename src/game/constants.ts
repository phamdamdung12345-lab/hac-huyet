import {
  ArmorDefinition,
  ArmorId,
  BossAshDefinition,
  BossAshId,
  BossAshTransmutation,
  ConsumableDefinition,
  ConsumableId,
  Doorway,
  EnemyEntity,
  HerbDefinition,
  HerbId,
  InfusionEmberDefinition,
  InfusionEmberId,
  LavaZone,
  LightningHazard,
  MapId,
  MudZone,
  Platform,
  PlayerAttributes,
  RangedWeaponDefinition,
  RangedWeaponId,
  RecipeDefinition,
  RecipeId,
  RingDefinition,
  RingId,
  ShrineLocation,
  SpellDefinition,
  SpellId,
  SpiritLantern,
  StatKey,
  UpgradeMaterialDefinition,
  UpgradeMaterialId,
  WeaponArchetype,
  WeaponAttackMoveSpec,
  WeaponDefinition,
  WeaponId,
  WeaponInfusionDefinition,
  WeaponInfusionId,
  WorldItem,
  WorldNpcId,
  WorldState,
} from './types';

export const WORLD_WIDTH = 12720;
export const VIRTUAL_WIDTH = 480;
export const VIRTUAL_HEIGHT = 270;
export const GROUND_Y = 224;
export const BRIDGE_UPPER_Y = 132;

// Hollow Knight-style vertical camera bounds (Y: -1000 shattered heavenly gate down to Y: +2500 Abyssal Inferno)
export const CAMERA_MIN_Y = -1000;
export const CAMERA_MAX_Y = 2500;

// Exact single-jump physics constants (single source of truth shared with engine.ts)
export const PLAYER_JUMP_VELOCITY = 339; // +22% higher base jump (up from 278)
export const PLAYER_GRAVITY = 760;
export const PLAYER_MAX_JUMP_HEIGHT =
  (PLAYER_JUMP_VELOCITY * PLAYER_JUMP_VELOCITY) / (2 * PLAYER_GRAVITY); // ~75.61px
export const MAX_PLATFORM_STEP_Y = Math.floor(PLAYER_MAX_JUMP_HEIGHT * 0.65); // 49px (strictly <= 65% maxJumpHeight)
export const MAX_PLATFORM_GAP_X = 140;
export const SOMERSAULT_DURATION_SEC = 0.32; // Crisp 360° mid-air forward somersault duration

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

export const Z4_SHRINE_KEEPER_LINES_INTRO = [
  '“Khụ... khụ... Ngươi đừng lại gần đống tro kia... Mạch linh khí của Tản Viên Sơn Thánh vốn trấn giữ cả dãy rừng già này, thế mà đêm nọ Hắc Hỏa từ trời giáng xuống, chỉ trong một canh giờ đã thiêu rụi trăm dặm cổ mộc...”',
  '“Lão giữ miếu mấy mươi năm, lúc miếu sụp vẫn cố ôm chiếc Ngọc Bội Trấn Sơn mà chạy... Nào ngờ lũ Yêu Cây Gai Độc dưới hang rễ cây bên dưới kéo sập nền đá, cướp mất bảo vật lôi xuống lòng đất...”',
  '“Nếu kiếm khách còn chút khí lực... xin hãy xuống Hang Rễ Cây ngay phía dưới, tìm lại chiếc Ngọc Bội Trấn Sơn nơi góc hang phía Đông. Lão tàn hơi rồi, chẳng mang theo được nữa... xin gửi lại cho người hữu duyên...”',
];

export const Z4_SHRINE_KEEPER_LINES_ACTIVE = [
  '“Ngọc Bội Trấn Sơn bị Yêu Cây kéo xuống tầng Hang Rễ Cây ngay bên dưới... hãy cẩn trọng những bẫy rễ âm dưới lòng đất, chỉ có lướt nhanh hoặc tung móc câu mới thoát khỏi chúng.”',
];

export const Z4_SHRINE_KEEPER_LINES_REWARD = [
  '“Ồ... ánh ngọc vẫn còn nguyên vẹn... Đa tạ kiếm khách đã chẳng quản hiểm nguy thu hồi bảo vật Sơn Thánh ban cho ngôi miếu nhỏ này...”',
  '“Hãy giữ lấy tấm Hộ Mệnh Trấn Sơn kết từ chiếc ngọc ấy... Nó sẽ che chở thân thể ngươi trước ngọn lửa hung tàn của rừng thiêng, đồng thời dồn sức nặng ngàn cân vào từng nhát trọng kích...”',
];

export const Z4_SHRINE_KEEPER_LINES_DONE = [
  '“Hộ Mệnh Trấn Sơn đã nhận chủ mới... Nguyện linh khí Tản Viên Sơn Thánh phù hộ ngươi vượt qua lửa dữ, dẹp yên đại họa chốn rừng thiêng này...”',
];

export const Z4_BAO_QUYEN_LINES_INTRO = [
  '“Khoan đã, hỡi kiếm khách... May thay nơi biển tro này vẫn còn người sống bước qua. Bần đạo là Bảo Quyên, cùng sư huynh Khắc Minh phụng mệnh từ sơn môn xuống đây trấn áp hỏa khí đang trào lên dưới lòng núi.”',
  '“Đêm lửa rừng bùng phát, sư huynh mang theo Bình Đan Sa Trấn Hỏa một mình men xuống Hang Rễ Cây phía Đông để tìm cánh cửa dẫn vào Mộ Cổ Tướng Quân. Huynh ấy dặn ta chờ trên mái miếu này, thế mà đã mấy ngày chẳng thấy hồi âm...”',
  '“Nghe đồn bức tường đá nứt nơi góc Tây của Hang Rễ Cây tầng hạ phía sau Lư Hương Thung Lũng Tro che giấu bậc đá dẫn vào cổ mộ, chỉ có lửa dữ hay chum dầu hắc hỏa mới phá mở nổi. Xin ngươi hãy tìm giúp tung tích sư huynh cùng Bình Đan Sa Trấn Hỏa...”',
];

export const Z4_BAO_QUYEN_LINES_ACTIVE = [
  '“Bức tường đá cổ nứt rạn nằm ở tầng Hang Rễ Cây dưới lòng đất phía Đông Lư Hương Thung Lũng Tro... Xin kiếm khách dùng hỏa khí phá tường, tìm giúp sư huynh Khắc Minh cùng Bình Đan Sa Trấn Hỏa.”',
];

export const Z4_BAO_QUYEN_LINES_REWARD = [
  '“Bình Đan Sa Trấn Hỏa... cùng bức huyết thư tự tay sư huynh viết... Quả nhiên huynh ấy đã kiệt lực trước cửa lăng mộ của tên Hắc Giáp Cấm Vệ kia rồi...”',
  '“Đa tạ kiếm khách đã chẳng quản hiểm nguy mang di vật và lời trăn trối của sư huynh trở về. Bần đạo xin trao lại đạo pháp trấn sơn của môn phái — Thanh Tâm Tĩnh Hỏa Chú — để ngươi chế ngự hỏa độc giữa rừng cháy.”',
  '“Nơi này chẳng còn gì để quyến luyến nữa. Ta sẽ mang tro cốt tâm niệm của sư huynh về ẩn cư bên Thánh Địa Đền Tản Viên, ngày đêm luyện đan chép phù chờ tiếp sức cho bước chân ngươi.”',
];

export const Z4_BAO_QUYEN_TAN_VIEN_LINES = [
  '“Kiếm khách đã về thăm Đền Tản Viên đó sao? Nhờ hương khói linh sơn cùng Bình Đan Sa của sư huynh Khắc Minh, bần đạo đã lập xong lò luyện đan nhỏ ngay bên hiên đền.”',
  '“Mỗi khi chuẩn bị dấn thân vào biển lửa phía Đông, cứ ghé lại đây — bần đạo sẽ niệm chú thanh tâm ban cho ngươi một tầng linh khí Tĩnh Hỏa hộ thân trước khi lên đường.”',
];

export const Z4_KHAC_MINH_CORPSE_LINES = [
  '“Bên vách đá ong ám khói là di thể một vị đạo sĩ áo chàm đã hóa tro lạnh, đôi tay vẫn ôm chặt chiếc Bình Đan Sa Trấn Hỏa còn tỏa hơi mát dịu.”',
  '“Trong tay áo rơi ra một bức Thư Tuyệt Mệnh viết vội bằng son chu sa: ‘Sư muội Bảo Quyên chớ bước vào lăng mộ... Hắc Giáp Cấm Vệ Lý Thiết Y vẫn canh giữ quan tài tướng quân giữa biển lửa. Hãy mang bình đan sa về Đền Tản Viên, đừng ngoảnh đầu lại...’”',
];

export const Z4_BELL_SALUTE_DIALOGUE = {
  speaker: 'OAN HỒN CHIẾN TƯỚNG ĐẠI VIỆT',
  lines: [
    '“Ba hồi chuông đồng cổ đã thức tỉnh trọn vẹn đội cấm quân tử trận chốn rừng thiêng... Kiếm thế của ngươi quang minh lẫm liệt, đủ sức gánh vác khí phách sơn hà.”',
    '“Tàn hồn chúng ta xin cúi đầu tạ lễ và gửi lại chiếc Nhẫn Chiến Hồn Tản Viên này. Mong nó dẫn lối hồn phách tụ về và tiếp thêm sinh lực sau mỗi trận tử chiến của ngươi...”',
  ],
};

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

export const NAM_THIEN_STATUE_POEM = [
  'Cửu thiên huyền lôi giáng, bất động tức hóa trần.',
  'Đằng vân thân nạp điện, vị lạc trảm nghịch lân.',
  'Lôi quang tùy kiếm chuyển, nhất kích phá tà thần.',
  'Nhược xúc hoàng tuyền thổ, hồn tán nhập u minh.',
] as const;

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

// Súng Hỏa Mai (Flintlock Gun Parry) & Bùa Hỏa Ngục (Hellfire Talisman) Constants
export const GUN_MANA_COST = 15;
export const GUN_PARRY_WINDOW_SEC = 0.1; // Exact 100ms Gun Parry window before enemy strike hits
export const GUN_COOLDOWN_SEC = 0.55;
export const GUN_BASE_DAMAGE = 15;
export const SPELL_MANA_COST = 22;
export const SPELL_COOLDOWN_SEC = 0.72;
export const BUA_HOA_NGUC_BASE_DAMAGE = 25;

// Enemy/Boss Death Animation (1.4s = 0.5s kneeling collapse + 0.9s ash dissolution) & Sky-Summoned Lightning Reversal
export const ENEMY_DEATH_DURATION_SEC = 1.4;
export const ENEMY_DEATH_COLLAPSE_SEC = 0.5;
export const SKY_LIGHTNING_TELEGRAPH_SEC = 0.85;
export const SKY_LIGHTNING_STRIKE_SEC = 0.3;
export const LIGHTNING_BLADE_DAMAGE = 260;
export const PLAYER_LIGHTNING_CHARGE_SEC = 0.95; // 0.95s airborne lightning-catch grace state

export const PLAYER_SPAWN_X = 112;
export const PLAYER_SPAWN_Y = GROUND_Y - 26;

export const DEFLECT_WINDOW_SEC = 0.2; // 200ms Sekiro-style perfect deflect window
export const PERFECT_DODGE_WINDOW_SEC = 0.18; // 180ms Perfect Dodge window
export const PERFECT_DODGE_POSTURE_RELIEF_RATIO = 0.35; // Relieves 35% of max Posture on Perfect Dodge
export const PERFECT_DODGE_STAMINA_GAIN = 15; // Restores +15 Stamina immediately on Perfect Dodge
export const PERFECT_DODGE_HITSTOP_SEC = 0.05; // 50ms crisp hitstop on Perfect Dodge
export const STAGGER_DURATION_SEC = 2.8; // 2.8s enemy Stagger window (no 1-hit deathblow)
export const HIT_STUN_DURATION_SEC = 0.35; // 0.35s player Hit Stun on unblocked direct hit
export const HEAVY_HOLD_THRESHOLD_SEC = 0.28; // Hold J >= 0.28s (or press U) for Heavy Attack
export const HEAVY_WINDUP_SEC = 0.65; // 0.65s heavy attack wind-up stance
export const HEAVY_STRIKE_SEC = 0.36; // Heavy downward cleave duration
export const HEAVY_STAMINA_COST = 35; // Heavy Attack stamina cost
export const HEAVY_HP_MULTIPLIER = 2.5; // 250% HP damage vs base light slash
export const HEAVY_POSTURE_MULTIPLIER = 2.0; // 200% Posture damage vs base light slash
export const INCENSE_OFFERING_SEC = 1.2; // 1.2s kneeling 3-incense offering ritual at Lư Hương
export const STAND_UP_DURATION_SEC = 0.42; // Smooth stand-up & draw-blade animation when leaving Shrine
export const PICKUP_DURATION_SEC = 0.45; // 0.45s crouching/kneeling item pickup animation
export const DOOR_FADE_DURATION_SEC = 0.25; // Crisp 0.25s fade-to-black for interior doorways
export const SOUL_ORB_LINGER_SEC = 0.4; // 0.4s bounce & linger before homing into waist pouch
export const GOURD_BUFF_DURATION_SEC = 30;
export const BUFF_DURATION_SEC = GOURD_BUFF_DURATION_SEC; // 30s Gourd Infusion duration
export const MAT_DANG_BUFF_DURATION_SEC = GOURD_BUFF_DURATION_SEC; // 30s Gourd Infusion duration
export const QUEN_LANG_DURATION_SEC = 7.0; // 7s Mạnh Bà "Quên Lãng" debuff duration
export const GRAPPLE_RANGE_PX = 340;
export const GRAPPLE_DURATION_SEC = 0.34;
export const GRAPPLE_COOLDOWN_SEC = 0.38;
export const GRAPPLE_LAUNCH_VY = -520; // Strong upward release velocity to clear upper ledges effortlessly
export const GHOST_LANTERN_RESPAWN_SEC = 1.8;
export const DEATH_SLOWMO_SEC = 0.35;
export const DEATH_BANNER_DURATION_SEC = 2.8;
export const BASE_GOURD_CHARGES = 3;
export const GOURD_HEAL_AMOUNT = 48;
export const GOURD_POTENCY_BONUS_PER_LEVEL = 22;
export const GOURD_MANA_RESTORE_AMOUNT = 42; // Restored when Hoa U Lan is steeped in Bình Hồ Lô
export const DASH_COOLDOWN_SEC = 0.8; // 0.8s Soulslike dash cooldown
export const DRINK_DURATION_SEC = 1.0; // 1.0s committed gourd drinking animation
export const DRINK_SPEED_MULTIPLIER = 0.4; // 60% slower limping walk while drinking
export const MAX_UPGRADE_LEVEL = 10; // Dark Souls-style +1 to +10 unlocked across all Acts
export const REGULAR_ENEMY_HERB_DROP_CHANCE = 0.2; // 20% biome-appropriate herb drop rate from regular enemies
export const HERB_SHRINE_REGROWTH_CHANCE = 0.2; // 20% regrowth roll per harvested wild herb node when resting at a Shrine
export const SUBSEQUENT_QUY_SAI_SHARD_DROP_CHANCE = 0.05; // 5% shard drop rate after first guaranteed Quỷ Sai
export const DAMAGE_TRAIL_HOLD_SEC = 0.45; // Elden Ring-style golden-yellow damage trail hold duration
export const DAMAGE_TRAIL_SHRINK_RATIO = 0.9; // Smooth drain speed (fraction of maxHp per second)

// Combat rebalance: +35% slower Huyết Linh Đao wind-up & recovery frames + weightier hitstop
export const LIGHT_COMBO_DURATIONS: Record<1 | 2 | 3, number> = {
  1: 0.34, // +36% from 0.25s
  2: 0.36, // +44% from 0.25s
  3: 0.46, // +35% from 0.34s
};
export const LIGHT_COMBO_WINDOW_SEC = 0.78;

// 5-Stat Soulslike Character Progression (Starting Level 1, base 10 each)
export const BASE_STAT_VALUE = 10;
export const INITIAL_PLAYER_LEVEL = 1;
export const BASE_MAX_HP = 100;
export const BASE_MAX_STAMINA = 100;
export const BASE_MAX_MANA = 100;
export const HP_PER_VIGOR = 18;
export const STAMINA_PER_ENDURANCE = 8;
export const MANA_PER_INTELLIGENCE = 10;
export const BASE_MANA_REGEN_PER_SEC = 1.6;
export const MANA_REGEN_PER_INT = 0.32;
export const HUYET_LINH_DAO_LEECH_LIGHT = 3.5;
export const HUYET_LINH_DAO_LEECH_HEAVY = 6.0;
export const BASE_SPELL_SLOTS = 1;
export const MAX_SPELL_SLOTS = 8;
export const SPELL_SLOT_INT_THRESHOLDS = [14, 18, 22, 26, 30, 35, 40] as const;
export const BAO_QUYEN_RESPEC_PEARL_COST = 800;
export const BAO_QUYEN_SPELL_SLOT_COST = 650;
export const STR_HEAVY_POSTURE_PCT = 0.04; // +4% Heavy Slash & Posture damage per STR above 10
export const DEX_LIGHT_SPEED_PCT = 0.015; // +1.5% Light Combo speed per DEX above 10
export const DEX_STAGGER_CRIT_PCT = 0.03; // +3% Stagger/Crit damage per DEX above 10
export const INT_SPELL_POWER_PCT = 5; // +5% Spell Power per INT above 10

export const BASE_ATTRIBUTES: Omit<PlayerAttributes, 'level'> = {
  vigor: BASE_STAT_VALUE,
  endurance: BASE_STAT_VALUE,
  strength: BASE_STAT_VALUE,
  dexterity: BASE_STAT_VALUE,
  intelligence: BASE_STAT_VALUE,
};

export function createInitialAttributes(): PlayerAttributes {
  return {
    level: INITIAL_PLAYER_LEVEL,
    ...BASE_ATTRIBUTES,
  };
}

export const STAT_ORDER: StatKey[] = [
  'vigor',
  'endurance',
  'strength',
  'dexterity',
  'intelligence',
];

export const STAT_DEFINITIONS: Record<
  StatKey,
  {
    name: string;
    code: string;
    benefit: string;
    detail: string;
    accent: string;
  }
> = {
  vigor: {
    name: 'Sinh Mệnh',
    code: 'Vigor',
    benefit: '+18 Sinh Lực tối đa',
    detail: 'Tăng giới hạn Sinh Lực giúp trụ vững trước các chuỗi đòn nặng của Quỷ Sai và Mạnh Bà.',
    accent: '#ff7878',
  },
  endurance: {
    name: 'Bền Bỉ',
    code: 'Endurance',
    benefit: '+8 Thể Lực & Sức Mang Giáp',
    detail: 'Tăng Thể Lực tối đa và mở khóa khả năng mặc giáp nặng như Giáp Sắt Trấn Nam (Yêu cầu 14 Bền Bỉ).',
    accent: '#8ee09e',
  },
  strength: {
    name: 'Sức Mạnh',
    code: 'STR',
    benefit: '+4% Trọng Kích & Phá Nội Lực',
    detail: 'Tăng sát thương Đánh Mạnh [U] và lượng sát thương Nội Lực (Posture) gây lên kẻ địch.',
    accent: '#f5b056',
  },
  dexterity: {
    name: 'Khéo Léo',
    code: 'DEX',
    benefit: '+1.5% Tốc Đao Nhẹ · +3% Đòn Loạng Choạng',
    detail: 'Giảm thời gian thu chiêu liên kích Huyết Linh Đao và tăng sát thương chí mạng lên địch Loạng Choạng.',
    accent: '#f5d76e',
  },
  intelligence: {
    name: 'Linh Căn',
    code: 'INT',
    benefit: '+10 Linh Lực · Hồi Linh Lực · +5% Phép · Mở Ô Phép (tối đa 8)',
    detail: 'Mở rộng bể Linh Lực, gia tăng tốc độ tự hồi Linh Lực, tăng uy lực Đạo Thuật, đủ điều kiện thi triển bùa chú cao cấp và khai mở tối đa 8 Ô Phép (cùng Mảnh Khắc Phù).',
    accent: '#82c8ff',
  },
};

export const ARMOR_DEFINITIONS: Record<ArmorId, ArmorDefinition> = {
  chien_bao_lam_son: {
    id: 'chien_bao_lam_son',
    name: 'Chiến Bào Rách Lam Sơn',
    weightClass: 'Giáp Nhẹ',
    enduranceRequired: 10,
    baseDamageReduction: 0,
    baseMudResistance: 0,
    description: 'Chiến bào vải gai nhuốm tro tàn phương Nam, nhẹ bẫng theo từng bước lướt.',
    lore: 'Chiếc chiến bào vảy cá thấm khói lửa cố quốc, tà áo rách tả tơi sau trăm trận sinh tử. Đường chỉ bạc xưa nay đã phai màu, chỉ còn vương mùi mưa gió biên ải và lời thề chưa dứt của kẻ tử trận.',
  },
  giap_vai_day_hanh_gia: {
    id: 'giap_vai_day_hanh_gia',
    name: 'Giáp Vải Đay Hành Giả',
    weightClass: 'Giáp Nhẹ Linh Hoạt',
    enduranceRequired: 10,
    baseDamageReduction: 0.08,
    baseMudResistance: 0.1,
    staminaRegenBonus: 0.18,
    dodgeDurationMult: 1.22,
    price: 750,
    description:
      'Áo choàng mũ trùm dệt từ sợi đay núi nhuộm nâu đất, che chắn nhẹ nhàng mà giúp hơi thở mau phục hồi và bước lướt né thêm thanh thoát xa rộng.',
    lore: 'Dệt từ sợi đay núi nhuộm nâu đất bởi bàn tay nghệ nhân miền trung du, mũ trùm rộng che khuất gương mặt trong sương mù. Vải nhẹ mà dai bền, giúp kẻ hành giả giữ nhịp thở đều đặn giữa rừng sâu.',
  },
  giap_da_tho_san_nui_tan: {
    id: 'giap_da_tho_san_nui_tan',
    name: 'Giáp Da Thợ Săn Núi Tản',
    weightClass: 'Giáp Nhẹ – Trung',
    enduranceRequired: 10,
    baseDamageReduction: 0.14,
    baseMudResistance: 0.3,
    corrosionResistance: 0.3,
    price: 1150,
    description:
      'Giáp ngực da thú tán đinh đồng kèm nón rộng vành phường săn Ba Vì, bền bỉ trước đao thương và ngăn chặn phần lớn độc chướng Hắc Thủy.',
    lore: 'Bộ giáp da trâu thuộc thảo mộc đi kèm chiếc nón rộng vành của phường săn cổ quanh dãy Ba Vì. Lớp sáp ong và nhựa rừng phủ kín bề mặt giúp đẩy lùi chướng khí cùng nước độc vùng đầm lầy.',
  },
  giap_sat_tuan_dinh_hau_le: {
    id: 'giap_sat_tuan_dinh_hau_le',
    name: 'Giáp Sắt Tuần Đinh Hậu Lê',
    weightClass: 'Giáp Trung',
    enduranceRequired: 12,
    baseDamageReduction: 0.22,
    baseMudResistance: 0.18,
    postureResistance: 0.18,
    price: 1650,
    description:
      'Áo giáp lân phiến sắt và nón trụ chóp sắt Đại Việt thời Hậu Lê, che chở vững chãi và giữ yên Thế Đỡ trước những loạt công kích dồn dập.',
    lore: 'Chế tác theo quy thức giáp lân phiến của quân tuần đinh kinh thành Đông Kinh xưa, từng lá sắt mỏng buộc chồng lên nhau bằng dây gai dầu. Nón chóp sắt nhẹ đầu mà cứng cáp, thích hợp cho cả cận chiến lẫn hành quân đường dài.',
  },
  trong_giap_ho_ve_den_tan: {
    id: 'trong_giap_ho_ve_den_tan',
    name: 'Trọng Giáp Hộ Vệ Đền Tản',
    weightClass: 'Trọng Giáp Cực Nặng',
    enduranceRequired: 15,
    baseDamageReduction: 0.34,
    baseMudResistance: 0.25,
    postureResistance: 0.35,
    moveSpeedMult: 0.88,
    price: 2350,
    description:
      'Bản giáp đồng sắt chạm hoa văn hộ vệ đền cổ kèm mũ trụ có sừng; hộ thân kiên cố như tường đồng vách sắt và chống choáng vượt trội, song thân giáp trầm nặng khiến bước chạy chậm rãi hơn đôi phần.',
    lore: 'Bộ trọng giáp uy nghi từng đặt hai bên bậc đá điện chính Đền Tản Viên, chạm nổi họa tiết mây cuốn và cặp sừng Sơn Thần trên mũ trụ. Khoác lên thân tựa vác cả tảng đá núi, vững như bàn thạch trước cuồng phong bạo kích.',
  },
  giap_sat_tran_nam: {
    id: 'giap_sat_tran_nam',
    name: 'Giáp Sắt Trấn Nam',
    weightClass: 'Trọng Giáp',
    enduranceRequired: 14,
    baseDamageReduction: 0.18,
    baseMudResistance: 0.2,
    postureResistance: 0.15,
    description: 'Trọng giáp đúc từ thiết trụ biên ải, vững chãi trước đao thương và bùn lạnh Vong Xuyên.',
    lore: 'Bộ trọng giáp của tiền quân Trấn Nam từng đứng chắn nơi cửa ải phương Nam giữa mưa tên lửa đạn. Từng phiến sắt đen lạnh lẽo đè nặng lên vai kẻ mặc, đòi hỏi thể phách bền bỉ mới giữ được bước chân thanh thoát.',
  },
  giap_vay_giao_long: {
    id: 'giap_vay_giao_long',
    name: 'Giáp Vảy Giao Long',
    weightClass: 'Giáp Nhẹ Kháng Độc',
    enduranceRequired: 10,
    baseDamageReduction: 0.1,
    baseMudResistance: 0.45,
    corrosionResistance: 0.65,
    price: 1650,
    description:
      'Giáp nhẹ ghép từ vảy giao long sông Hồng, đẩy lùi mạnh mẽ tà tính ăn mòn của Hắc Thủy và giúp bước chân nhẹ nhõm trên vùng đầm sâu.',
    lore: 'Từng phiến vảy xanh biếc ánh ngọc được Lão Lái Đò Mù vớt lên từ xác giao long dạt vào bãi bồi sau trận đại hồng thủy. Khoác lên người nhẹ tựa áo tơi sương, ngăn chặn phần lớn độc tính ăn mòn của dòng Hắc Thủy.',
  },
  y_phuc_manh_ba: {
    id: 'y_phuc_manh_ba',
    name: 'Áo Choàng Sương Lục Mạnh Bà',
    weightClass: 'Giáp Nhẹ U Minh',
    enduranceRequired: 10,
    baseDamageReduction: 0.14,
    baseMudResistance: 0.35,
    staminaRegenBonus: 0.16,
    dodgeDurationMult: 1.15,
    price: 1400,
    requiredBoss: 'manh_ba',
    bossOriginLabel: 'Chiến Công · Mạnh Bà (Biến Dị)',
    description:
      'Áo choàng lụa xanh lục vương mùi khói canh Vong Tình, nhẹ bẫng theo làn sương âm giúp bước né uyển chuyển và giữ hơi thở bền bỉ giữa bùn lầy.',
    lore: 'Lão Tượng Thần phỏng theo tà áo rách phấp phới bên vạc canh cổ nơi bờ Vong Xuyên mà dệt nên. Sợi tơ nhuộm tro hương lạnh khiến kẻ mặc thoắt ẩn thoắt hiện như bóng khói trên mặt nước âm u.',
  },
  huyet_ma_chien_giap: {
    id: 'huyet_ma_chien_giap',
    name: 'Huyết Ma Liệt Diễm Chiến Giáp',
    weightClass: 'Giáp Trung Hỏa Ngục',
    enduranceRequired: 12,
    baseDamageReduction: 0.24,
    baseMudResistance: 0.22,
    postureResistance: 0.22,
    staminaRegenBonus: 0.08,
    price: 1850,
    requiredBoss: 'huyet_ma',
    bossOriginLabel: 'Chiến Công · Huyết Mã Địa Ngục',
    description:
      'Chiến giáp thiết đen rạn nứt ánh hồng hỏa, mang uy thế xung trận giúp thân thủ vững vàng trước những đòn đánh nặng nề mà chẳng mất đi sức bền.',
    lore: 'Rèn từ mảnh sắt nung đỏ gợi nhớ dáng vẻ chiến mã bốc cháy nơi đáy Sông Lửa Âm Ti. Đường vân đỏ sẫm chạy dọc sống ngực như mạch nham thạch còn âm ỉ hơi nóng địa phủ.',
  },
  ho_phap_nam_thien_giap: {
    id: 'ho_phap_nam_thien_giap',
    name: 'Trọng Giáp Song Hộ Pháp Nam Thiên',
    weightClass: 'Trọng Giáp Trấn Môn',
    enduranceRequired: 15,
    baseDamageReduction: 0.36,
    baseMudResistance: 0.28,
    postureResistance: 0.38,
    moveSpeedMult: 0.9,
    price: 2600,
    requiredBoss: 'nguu_ma',
    bossOriginLabel: 'Chiến Công · Song Hộ Pháp Ngưu – Mã',
    description:
      'Bộ trọng giáp hắc kim khắc ấn trấn môn cùng mũ trụ sừng đồng uy nghiêm, che chắn kiên cố và giữ thế đứng bất động như thạch trụ trước lôi đình.',
    lore: 'Mô phỏng giáp trụ của hai vị thần tướng từng canh giữ bậc ngọc Nam Thiên Môn trước ngày sa đọa. Mỗi phiến giáp đều dày nặng trầm mặc, chứa đựng dư uy của tiếng sấm cổ nơi điện phán xét.',
  },
  chien_giap_do_doc_hac_thuy: {
    id: 'chien_giap_do_doc_hac_thuy',
    name: 'Chiến Bào Đô Đốc Trần Hắc Thủy',
    weightClass: 'Giáp Trung Thủy Quân',
    enduranceRequired: 12,
    baseDamageReduction: 0.23,
    baseMudResistance: 0.42,
    corrosionResistance: 0.45,
    staminaRegenBonus: 0.12,
    dodgeDurationMult: 1.12,
    price: 2100,
    requiredBoss: 'tran_hac_thuy',
    bossOriginLabel: 'Chiến Công · Đô Đốc Trần Hắc Thủy',
    description:
      'Giáp lân phiến thủy quân cổ phủ lớp sơn dầu kháng nước đục kèm áo choàng chàm sẫm, cân bằng giữa phòng ngự vững chãi và bước kiếm linh hoạt trên mặt đầm.',
    lore: 'Chiến bào của vị đô đốc thủy binh xưa từng giữ trọn danh dự kiếm sĩ giữa cơn đại hồng thủy. Dù thân áo vương dấu rêu xanh và muối mặn, từng đường chỉ bạc vẫn toát lên khí phách bất khuất của bậc tướng soái.',
  },
  long_vuong_thuy_cung_giap: {
    id: 'long_vuong_thuy_cung_giap',
    name: 'Long Lân Trọng Giáp Thủy Cung',
    weightClass: 'Trọng Giáp Long Vương',
    enduranceRequired: 14,
    baseDamageReduction: 0.34,
    baseMudResistance: 0.55,
    corrosionResistance: 0.8,
    postureResistance: 0.34,
    price: 3200,
    requiredBoss: 'thuy_tinh',
    bossOriginLabel: 'Chiến Công · Thủy Tinh – Long Vương Sa Đọa',
    description:
      'Trọng giáp ghép từ long lân xanh thẫm và san hô hắc thạch, gần như đẩy lùi trọn vẹn độc tính ăn mòn của Hắc Thủy đồng thời chống chịu mạnh mẽ trước bạo kích.',
    lore: 'Lão Tượng Thần lấy khí tức long vương còn vương trên thân kiếm khách làm khuôn mà đúc nên bộ giáp vảy rồng uy nghi. Ánh lam lạnh lẽo trên vai giáp tựa sóng ngầm đáy bể Bạch Đằng cuộn trào chẳng dứt.',
  },
  thach_cam_nhac_su_bao: {
    id: 'thach_cam_nhac_su_bao',
    name: 'Cẩm Bào Thạch Cầm Nhạc Sư',
    weightClass: 'Giáp Nhẹ Thanh Âm',
    enduranceRequired: 10,
    baseDamageReduction: 0.17,
    baseMudResistance: 0.3,
    staminaRegenBonus: 0.22,
    dodgeDurationMult: 1.24,
    price: 2400,
    requiredBoss: 'mac_thanh_am',
    bossOriginLabel: 'Chiến Công · Thạch Cầm Sư Mạc Thanh Âm',
    description:
      'Cẩm bào ngọc bích viền chỉ vàng đính phiến đá thanh âm nơi cầu vai, nhẹ tựa gió rừng giúp hơi thở hồi phục dồi dào và thân pháp lướt né thanh thoát tuyệt đỉnh.',
    lore: 'Y phục lễ nhạc thời cổ được khâu lại theo dáng áo của nhạc sư Mạc Thanh Âm sau ngày giải thoát chấp niệm. Mỗi khi người mặc chuyển bước tránh đòn, phiến ngọc bên hông khẽ ngân một tiếng thanh trong như giọt nước rơi trong hang đá.',
  },
  giap_xich_viem_tuong_quan: {
    id: 'giap_xich_viem_tuong_quan',
    name: 'Giáp Xích Viêm Tướng Quân',
    weightClass: 'Chiến Giáp Hỏa Đồng',
    enduranceRequired: 13,
    baseDamageReduction: 0.3,
    baseMudResistance: 0.42,
    postureResistance: 0.28,
    price: 2450,
    requiredBoss: 'chu_xich_viem',
    bossOriginLabel: 'Chiến Công · Hỏa Quỷ Tướng Quân Chu Xích Viêm',
    description:
      'Chiến giáp đồng đen nứt rạn ánh than hồng của tiên phong Đại Việt nơi rừng cháy. Lớp đồng tôi lửa chống chịu vững chãi trước đao kiếm và làm dịu hơi nóng thiêu đốt.',
    lore: 'Khi ngọn lửa rừng thiêng ập xuống trại quân xưa, vị tướng tiên phong vẫn đứng chắn trước cổng miếu cho tới lúc giáp đồng nung đỏ chảy quyện vào cốt tủy. Lão Tượng Thần rèn lại dáng giáp ấy để giữ trọn khí phách bất khuất giữa biển tro.',
  },
  giap_than_moc_co_thu: {
    id: 'giap_than_moc_co_thu',
    name: 'Giáp Thần Mộc Cổ Thụ',
    weightClass: 'Trọng Giáp Cổ Mộc',
    enduranceRequired: 15,
    baseDamageReduction: 0.36,
    baseMudResistance: 0.56,
    postureResistance: 0.38,
    price: 3400,
    requiredBoss: 'moc_vuong',
    bossOriginLabel: 'Chiến Công · Cổ Thụ Thành Tinh Mộc Vương Thần Mộc',
    description:
      'Trọng giáp ghép từ vỏ gỗ thiết mộc hóa đá thấm nhựa đỏ thẫm của đại thụ ngàn năm. Thân giáp dày tựa tường thành giúp trụ vững giữa trùng vây và bền bỉ trước lôi điện.',
    lore: 'Được đẽo gọt từ mảnh vỏ cổ thụ từng che rợp sườn núi Tản Viên trước cơn đại hỏa. Tuy dấu than cháy vẫn hằn sâu nơi bờ vai, mạch linh mộc bên trong vẫn âm ỉ truyền sức nặng trầm ổn của đại ngàn.',
  },
  giap_cam_ve_thiet_hoa: {
    id: 'giap_cam_ve_thiet_hoa',
    name: 'Giáp Cấm Vệ Thiết Hỏa',
    weightClass: 'Trọng Giáp Cấm Vệ',
    enduranceRequired: 14,
    baseDamageReduction: 0.34,
    baseMudResistance: 0.48,
    postureResistance: 0.36,
    price: 2750,
    requiredBoss: 'ly_thiet_y',
    bossOriginLabel: 'Chiến Công · Hắc Giáp Cấm Vệ Lý Thiết Y',
    description:
      'Bộ thiết giáp cấm vệ nung đỏ từ hầm mộ cổ tướng quân. Từng phiến sắt dày nặng ngăn cản đao thương, giữ vững thế đứng bất khuất và xua dịu sức nóng thiêu đốt của biển lửa.',
    lore: 'Lão Tượng Thần dựa theo chiến giáp của vị thủ lĩnh cấm vệ Lý Thiết Y từng giữ yên hầm tro ngàn năm mà rèn lại. Dọc theo sống ngực vẫn còn vương sắc đỏ trầm của than đá ong nung qua nhiều thế kỷ.',
  },
};

export const ARMOR_ORDER: ArmorId[] = [
  'chien_bao_lam_son',
  'giap_vai_day_hanh_gia',
  'giap_da_tho_san_nui_tan',
  'giap_sat_tuan_dinh_hau_le',
  'trong_giap_ho_ve_den_tan',
  'giap_sat_tran_nam',
  'giap_vay_giao_long',
  'y_phuc_manh_ba',
  'huyet_ma_chien_giap',
  'ho_phap_nam_thien_giap',
  'chien_giap_do_doc_hac_thuy',
  'long_vuong_thuy_cung_giap',
  'thach_cam_nhac_su_bao',
  'giap_xich_viem_tuong_quan',
  'giap_than_moc_co_thu',
  'giap_cam_ve_thiet_hoa',
];

export const SHOP_ARMOR_ORDER: ArmorId[] = [
  'giap_vai_day_hanh_gia',
  'giap_da_tho_san_nui_tan',
  'giap_sat_tuan_dinh_hau_le',
  'trong_giap_ho_ve_den_tan',
];

export const BOSS_ARMOR_ORDER: ArmorId[] = [
  'y_phuc_manh_ba',
  'huyet_ma_chien_giap',
  'ho_phap_nam_thien_giap',
  'chien_giap_do_doc_hac_thuy',
  'long_vuong_thuy_cung_giap',
  'thach_cam_nhac_su_bao',
  'giap_xich_viem_tuong_quan',
  'giap_cam_ve_thiet_hoa',
  'giap_than_moc_co_thu',
];

export const RING_DEFINITIONS: Record<RingId, RingDefinition> = {
  nhan_ho_tam_dong_co: {
    id: 'nhan_ho_tam_dong_co',
    name: 'Nhẫn Hộ Tâm Đồng Cổ',
    categoryLabel: 'Nhẫn Hộ Mệnh',
    sourceLabel: 'Quà tặng của Lão Tượng Thần nơi Đền Tản Viên',
    shortEffect: 'Dưỡng mạch an tâm, gia tăng đôi phần sinh khí tối đa',
    description:
      'Chiếc nhẫn đồng thau đúc cổ khắc phù văn dưỡng mạch. Khi đeo nơi ngón tay sẽ hòa dịu huyết khí, khiến sinh mệnh người cầm đao thêm dồi dào bền bỉ.',
    lore: 'Vật hộ thân Lão Tượng Thần cất trong chiếc tráp đồng cổ truyền đời tại Đền Tản Viên. Mặt nhẫn ấm nóng theo nhịp tim kẻ đeo, giúp khí huyết bền bỉ hơn trước sát khí yêu ma.',
    accent: '#f59e0b',
  },
  nhan_hut_hon_bach_ngoc: {
    id: 'nhan_hut_hon_bach_ngoc',
    name: 'Nhẫn Hút Hồn Bạch Ngọc',
    categoryLabel: 'Nhẫn Linh Ngọc',
    sourceLabel: 'Thỉnh tại Lò Rèn Lão Tượng Thần',
    price: 1100,
    shortEffect: 'Tụ nạp tàn hồn phiêu tán, thu về nhiều Hồn Phách hơn sau mỗi trận diệt yêu',
    description:
      'Chiếc nhẫn khảm bạch ngọc trong suốt như sương sớm trên đỉnh Tản Viên. Linh khí bên trong tự khắc dẫn dụ tàn hồn kẻ bại trận tụ về, khiến Hồn Phách thu được thêm phần sung mãn.',
    lore: 'Khối bạch ngọc khai thác từ mạch suối linh khí trên đỉnh Tản Viên, có khả năng tụ hợp tàn hồn phiêu tán không để thất thoát vào gió núi.',
    accent: '#e2e8f0',
  },
  bua_tam_nhan_phan_don: {
    id: 'bua_tam_nhan_phan_don',
    name: 'Bùa Tâm Nhãn Phản Đòn',
    categoryLabel: 'Bùa Hộ Mệnh',
    sourceLabel: 'Thỉnh tại Lò Rèn Lão Tượng Thần',
    price: 1350,
    shortEffect: 'Khai mở tâm nhãn giúp dễ nắm bắt khoảnh khắc Đỡ Hoàn Hảo và bồi hồi Thể Lực',
    description:
      'Đạo bùa gỗ trầm khắc hình con mắt giữa mây sét. Người mang bùa nhìn thấu đường đao trong gang tấc, nới rộng thời khắc Đỡ Hoàn Hảo và lập tức khơi thông Thể Lực mỗi độ gạt đòn thành công.',
    lore: 'Tấm bùa gỗ trầm do các cao tăng và võ sư cổ truyền khắc chú tĩnh tâm. Đeo bên người giúp đôi mắt nhìn thấu đường đao trong chớp mắt, biến thế thủ thành nguồn sinh lực dồi dào.',
    accent: '#38bdf8',
  },
  nhan_cuong_luc_son_than: {
    id: 'nhan_cuong_luc_son_than',
    name: 'Nhẫn Cường Lực Sơn Thần',
    categoryLabel: 'Nhẫn Chiến Ý',
    sourceLabel: 'Thỉnh tại Lò Rèn Lão Tượng Thần',
    price: 1500,
    shortEffect: 'Truyền dư uy núi thiêng vào lưỡi thép, tăng cường đao lực và sức phá Thế Đỡ',
    description:
      'Chiếc nhẫn huyền thiết khắc ấn Đức Thánh Tản nặng trĩu nơi đầu ngón tay. Sức nặng uy mãnh thấm vào từng nhát chém, khiến đòn thế vật lý thêm sắc bén và dễ bề đánh vỡ Thế Đỡ đối phương.',
    lore: 'Đúc từ mảnh đá sét đánh rơi xuống sườn núi Tản Viên, nặng trĩu nơi đầu ngón tay. Tương truyền mang theo dư lực dời non lấp bể của Đức Thánh Tản.',
    accent: '#ef4444',
  },
  thuy_hanh_phu: {
    id: 'thuy_hanh_phu',
    name: 'Thủy Hành Phù',
    categoryLabel: 'Bùa Hộ Mệnh',
    sourceLabel: 'Rương Đỉnh Tháp Chuông (Cánh Đồng Trầm Thủy)',
    shortEffect: 'Rẽ sóng nhẹ bước, giảm bớt nặng nề khi lội giữa dòng Hắc Thủy',
    description:
      'Lá bùa ngọc khắc vân sóng cổ của thủy quân Đại Việt. Mang bên thân giúp bước chân bớt trì trệ nặng nề mỗi khi phải băng qua dòng Hắc Thủy sâu thẳm.',
    lore: 'Bùa hộ thân của thủy quân Đại Việt khi hành quân qua bãi lầy và cửa sông nước xiết. Dù nước lũ nhuốm Hắc Khí nặng như chì, bước chân kẻ mang phù vẫn rẽ sóng nhẹ nhàng.',
    accent: '#2dd4bf',
  },
  an_do_doc_tram_thuy: {
    id: 'an_do_doc_tram_thuy',
    name: 'Ấn Đô Đốc Trầm Thủy',
    categoryLabel: 'Tín Vật Hộ Mệnh',
    sourceLabel: 'Chiến lợi phẩm từ Đô Đốc Sa Ngã – Trần Hắc Thủy',
    shortEffect: 'Ngăn trừ độc khí Hắc Thủy và dồn thêm uy lực vào những cú Trọng Kích',
    description:
      'Con dấu đồng phủ hà biển của vị Đô Đốc sa ngã nơi đập tràn cổ. Mang theo bên mình vừa giúp hộ thể trước độc chướng Hắc Thủy, vừa truyền sát khí trầm trọng vào mỗi đòn Trọng Kích giáng xuống.',
    lore: 'Ấn tín chỉ huy hạm đội xưa bị nhấn chìm cùng chủ nhân nơi đập tràn cổ. Sát khí nặng nề còn lưu lại trong từng nét khắc khiến mỗi đòn Trọng Kích giáng xuống đều mang sức nặng ngàn cân.',
    accent: '#14b8a6',
  },
  ngoc_boi_long_vuong: {
    id: 'ngoc_boi_long_vuong',
    name: 'Ngọc Bội Long Vương',
    categoryLabel: 'Ngọc Bội Cổ',
    sourceLabel: 'Hang Ngầm Hạ Lưu (Hồi II – Khu Vực 3)',
    shortEffect: 'Hóa giải thủy lôi tà khí và khơi nguồn dòng Linh Lực lưu chuyển',
    description:
      'Miếng ngọc bội cổ chạm hình Giao Long cuộn sóng. Ánh lam thuần khiết nơi lõi ngọc làm dịu uy thế của thủy khí cùng thiên lôi, đồng thời khiến Linh Lực hồi tụ mau lẹ hơn.',
    lore: 'Bảo vật thủy cung bị sóng lớn đánh dạt vào hang ngầm hạ lưu sông Bạch Đằng. Ánh sáng xanh biếc tỏa ra từ lõi ngọc tự động điều hòa linh mạch và hóa giải lôi điện.',
    accent: '#60a5fa',
  },
  ngoc_boi_thanh_am: {
    id: 'ngoc_boi_thanh_am',
    name: 'Ngọc Bội Thanh Âm',
    categoryLabel: 'Ngọc Bội Cổ Nhạc',
    sourceLabel: 'Chiến lợi phẩm từ Thạch Cầm Sư – Mạc Thanh Âm',
    shortEffect: 'Điều hòa nhịp thở giúp Nội Lực mau chóng lắng dịu và tiếp thêm uy lực cho mọi đạo phù dân gian',
    description:
      'Miếng ngọc bội cổ khắc vân sóng âm của Nhạc Sư Mạc Thanh Âm. Mang bên thân khiến hơi thở điều hòa theo nhịp ngũ cung, Nội Lực hồi phục mau lẹ và bùa chú dân gian thêm phần linh ứng.',
    lore: 'Tín vật bằng ngọc xanh chế tác từ lõi đá vang cổ xưa dưới đáy đầm Trầm Thủy. Dù chỉ khẽ chạm vào vạt áo, miếng ngọc vẫn ngân lên thanh âm trong trẻo giúp người mang giữ vững định lực giữa trùng vây.',
    accent: '#2dd4bf',
  },
  nhan_hoa_am_ngoc_bich: {
    id: 'nhan_hoa_am_ngoc_bich',
    name: 'Nhẫn Hòa Âm Ngọc Bích',
    categoryLabel: 'Nhẫn Cổ Nhạc',
    sourceLabel: 'Lĩnh ngộ nơi Nhạc Sư Mạc Thanh Âm tại Đền Tản Viên',
    price: 1800,
    shortEffect: 'Gạt đòn đúng nhịp liền hồi tụ Linh Lực và truyền dư chấn làm lung lay sâu sắc thế thủ kẻ địch',
    description:
      'Chiếc nhẫn chạm từ mảnh đá thanh âm tinh thuần nhất của bộ đàn cổ. Mỗi khi gạt đòn chuẩn xác theo nhịp kiếm, vòng ngọc ngân vang thu nạp Linh Lực và dội ngược dư chấn nặng nề vào Nội Lực đối phương.',
    lore: 'Mạc Thanh Âm từng mài giũa suốt mấy thập kỷ để giữ lại một khúc dư âm thuần khiết trong lòng chiếc nhẫn bích ngọc. Kẻ biết nương theo nhịp đao của địch thủ sẽ nghe thấy tiếng ngân đồng vọng nơi đầu ngón tay.',
    accent: '#5eead4',
  },
  hoa_tinh_ngoc_boi: {
    id: 'hoa_tinh_ngoc_boi',
    name: 'Hỏa Tinh Ngọc Bội',
    categoryLabel: 'Ngọc Bội Hỏa Linh',
    sourceLabel: 'Chiến lợi phẩm từ Hỏa Quỷ Tướng Quân – Chu Xích Viêm',
    shortEffect: 'Hộ thân trước sức nóng thiêu đốt và tiếp thêm dương hỏa cho các đạo bùa lửa',
    description:
      'Miếng hồng ngọc kết tinh giữa trận hỏa hoạn rừng thiêng, tỏa hơi ấm nhu hòa nơi thắt lưng. Người mang ngọc bội khó bị tro nóng thiêu đốt thương tổn, đồng thời các đạo hỏa phù khi thi triển thêm phần hừng hực uy lực.',
    lore: 'Kỷ vật bên hông vị tướng tiên phong Chu Xích Viêm trước khi sa vào ngọn lửa chấp niệm. Hòn ngọc không chảy tan trong biển tro, trái lại còn gom lấy tinh hoa dương hỏa để che chở kẻ bước qua miền rừng cháy.',
    accent: '#fb923c',
  },
  ho_menh_tran_son: {
    id: 'ho_menh_tran_son',
    name: 'Hộ Mệnh Trấn Sơn',
    categoryLabel: 'Bùa Ngọc Hộ Mệnh',
    sourceLabel: 'Tâm nguyện Người Canh Miếu (Miếu Thần Bị Thiêu Rụi)',
    shortEffect: 'Hóa giải uy thế lửa dữ thiêu đốt và tiếp thêm sức nặng ngàn cân cho đòn Trọng Kích',
    description:
      'Tấm bùa ngọc cổ do người giữ miếu Tản Viên trao phó trước lúc lâm chung. Linh khí núi non kết tụ bên trong vừa làm dịu bỏng rát từ hỏa khí rừng thiêng, vừa dồn lực sơn thạch vào mỗi nhát Trọng Kích.',
    lore: 'Được chế tác từ mảnh ngọc trấn sơn từng đặt trên chính điện miếu thờ Tản Viên Sơn Thánh. Dù ngôi miếu đã tan thành tro bụi, hơi ấm bền bỉ của núi thiêng vẫn lưu giữ nguyên vẹn trong thớ ngọc xanh thẫm.',
    accent: '#34d399',
  },
  nhan_chien_hon_tan_vien: {
    id: 'nhan_chien_hon_tan_vien',
    name: 'Nhẫn Chiến Hồn Tản Viên',
    categoryLabel: 'Nhẫn Anh Linh',
    sourceLabel: 'Tiếng Chuông Chiêu Hồn Rừng Cháy (Tế Đàn Cổ Mộc)',
    shortEffect: 'Chiêu tụ thêm Hồn Phách sau mỗi trận giao tranh và khơi hồi Thể Lực mỗi khi hạ gục địch thủ',
    description:
      'Chiếc nhẫn đồng cổ đúc từ mảnh chuông trận của đội cấm quân tử trận giữa rừng thiêng. Khi mang bên mình, anh linh cổ nhân dẫn tụ thêm Hồn Phách từ kẻ bại trận và tức khắc tiếp thêm luồng hơi thở hồi phục Thể Lực ngay lúc hạ gục yêu ma.',
    lore: 'Khi ba hồi chuông đồng cổ ngân vang khắp ba tầng rừng cháy, tàn hồn các chiến sĩ triều đình xưa cùng hiện về bái tạ trước Cổ Mộc Tế Đàn rồi kết tinh thành chiếc nhẫn đồng ánh lam trầm mặc này.',
    accent: '#f59e0b',
  },
};

export const RING_ORDER: RingId[] = [
  'nhan_ho_tam_dong_co',
  'nhan_hut_hon_bach_ngoc',
  'bua_tam_nhan_phan_don',
  'nhan_cuong_luc_son_than',
  'thuy_hanh_phu',
  'an_do_doc_tram_thuy',
  'ngoc_boi_long_vuong',
  'ngoc_boi_thanh_am',
  'nhan_hoa_am_ngoc_bich',
  'hoa_tinh_ngoc_boi',
  'ho_menh_tran_son',
  'nhan_chien_hon_tan_vien',
];

export const SHOP_RING_ORDER: RingId[] = [
  'nhan_hut_hon_bach_ngoc',
  'bua_tam_nhan_phan_don',
  'nhan_cuong_luc_son_than',
];

export const GOURD_UPGRADE_ITEM_DEFINITIONS: Record<
  'manh_bau_ruou' | 'hat_giong_co_thu',
  {
    id: 'manh_bau_ruou' | 'hat_giong_co_thu';
    name: string;
    category: string;
    shortEffect: string;
    description: string;
    lore: string;
    accent: string;
  }
> = {
  manh_bau_ruou: {
    id: 'manh_bau_ruou',
    name: 'Mảnh Bầu Rượu',
    category: 'Kỳ Vật Cường Hóa Hồ Lô',
    shortEffect: 'Hiến tế tại Lư Hương để dung nạp thêm số lần uống của Bình Hồ Lô',
    description:
      'Mảnh vỏ hồ lô cổ chạm vân mây thấm đẫm linh tửu ngàn năm, cất giấu trong những chiếc Rương Sắt Cổ hiếm hoi giữa cõi u minh. Mang tới Lư Hương tế luyện có thể mở rộng dung lượng Bình Hồ Lô vĩnh viễn.',
    lore: 'Tương truyền các đạo sĩ cổ đại từng dùng quả bầu tiên mọc trên đỉnh linh sơn để chứa rượu trường sinh. Khi thiên địa phân ly, bình vỡ tan thành từng mảnh thất lạc khắp các cổ tự và phế tích phương Nam.',
    accent: '#f59e0b',
  },
  hat_giong_co_thu: {
    id: 'hat_giong_co_thu',
    name: 'Hạt Giống Cổ Thụ',
    category: 'Kỳ Vật Cường Hóa Hồ Lô',
    shortEffect: 'Hiến tế tại Lư Hương để tăng đậm dược tính hồi sinh mỗi ngụm Hồ Lô',
    description:
      'Hạt giống cổ thụ tỏa ánh ngọc vàng ấm áp, kết tinh sinh cơ bất diệt suốt bao đời. Dâng vào tro ấm Lư Hương sẽ thổi bùng dược lực bên trong Bình Hồ Lô, khiến mỗi ngụm rượu hàn gắn vết thương sâu nặng hơn bội phần.',
    lore: 'Rơi rụng từ tán cổ thụ ngàn năm từng che bóng cho những bậc tiền nhân khai sơn lập địa. Dẫu bị niêm phong trong rương sắt lạnh giữa đất chết, mầm sống bên trong vẫn âm ỉ đập nhịp cùng linh mạch sơn hà.',
    accent: '#4ade80',
  },
};

export const LINH_CHAU_HOAN_COT_DEFINITION = {
  id: 'linh_chau_hoan_cot' as const,
  name: 'Linh Châu Hoán Cốt',
  category: 'Kỳ Vật Tẩy Tủy Đạo Gia',
  shortEffect: 'Trao cho Nữ Đạo Sĩ Bảo Quyên tại Đền Tản Viên để hành lễ Tẩy Tủy Hoán Cốt, phân định lại toàn bộ căn cốt',
  description:
    'Viên ngọc linh châu trong suốt như sương sớm trên đỉnh Tản Viên, ẩn chứa tinh hoa thanh tẩy gân cốt của bậc chân nhân thượng cổ. Khi đốt hương dâng lên Nữ Đạo Sĩ Bảo Quyên, khí huyết lẫn căn cơ đều có thể hoàn nguyên như thuở sơ khai để tu luyện theo đường mới.',
  lore: 'Tương truyền đạo sĩ Thanh Tâm Môn luyện thành thứ bảo châu này từ giọt nước nguồn bất tận hòa cùng linh khí đất trời. Kẻ lầm đường giữa cõi đao binh chỉ cần nương nhờ ánh châu một phen là rũ sạch cũ kỹ, tái lập căn cơ vững chãi.',
  accent: '#67e8f9',
};

export const MANH_KHAC_PHU_DEFINITION = {
  id: 'manh_khac_phu' as const,
  name: 'Mảnh Khắc Phù · Tráp Bùa Cổ',
  category: 'Kỳ Vật Khai Mở Ô Phép',
  shortEffect: 'Khai mở vĩnh viễn thêm Ô Phép Thuật trong hành trang đạo pháp',
  description:
    'Mảnh gỗ đào cổ khắc chữ triện Đạo Gia cùng ngăn tráp bằng đồng cũ, dùng để lưu giữ thêm phù chú mà chẳng làm rối loạn tâm thần. Hiến vào lò hương hoặc nhờ Nữ Đạo Sĩ Bảo Quyên khai ấn sẽ nới rộng số đạo phù mang theo bên mình.',
  lore: 'Tráp đựng phù lục của các bậc đạo trưởng thời Lê sơ vốn chia nhiều ngăn tinh xảo, mỗi ngăn áp một tấm bùa trấn khí riêng biệt. Sau cơn binh biến, những mảnh tráp quý giá này thất lạc rải rác quanh núi Tản và đầm sâu.',
  accent: '#fde047',
};

export const MANH_BAU_RUOU_CHEST_IDS: readonly string[] = [
  'iron_chest_act1_manh_bau_ruou',
  'iron_chest_act2_manh_bau_ruou',
  'iron_chest_act2_z4_manh_bau_ruou',
  'chest_z4_water_channel_treasure',
  'boss_ly_thiet_y_manh_bau_ruou',
];

export const HAT_GIONG_CO_THU_CHEST_IDS: readonly string[] = [
  'iron_chest_act1_hat_giong_co_thu',
  'iron_chest_act2_hat_giong_co_thu',
];

export const BLACKSMITH_EMBER_UNKNOWN_REPLY =
  '“Lão phu bị giam cầm nơi lò rèn cổ tự này đã qua bao mùa trăng khuyết, chuyện thế sự ngoài kia hay tung tích những ngọn than thần bí ấy nằm ở phương trời nào, lão thực tình không hay biết... Chỉ nghe cổ thư chép rằng kẻ hữu duyên đi đến tận cùng cõi loạn tất có ngày chạm mặt lửa thiêng.”';

export const BLACKSMITH_DIALOGUE_ENTRIES: Array<{ title: string; text: string }> = [
  {
    title: 'Tráp Đồng Cổ & Nhẫn Hộ Tâm',
    text: '“Ngươi vượt qua được Nam Thiên Môn để đặt chân tới Tản Viên, quả không phải hạng tầm thường. Hãy nhận lấy chiếc Tráp Đồng Cổ cùng chiếc Nhẫn Hộ Tâm này — từ nay ngươi có thể đeo cùng lúc hai món Nhẫn hoặc Bùa Hộ Mệnh trong Túi Đồ [Tab] để gia cố khí huyết và phá giải tà chướng.”',
  },
  {
    title: 'Lời Đồn Về Ngọn Than Cổ & Rèn Linh Hồn Trùm',
    text: '“Muốn truyền nguyên tố vào lưỡi thép hay đúc Tàn Tro Linh Hồn Trùm thành thần binh, lửa than phàm tục nơi lò này chẳng thể nào nung chảy nổi. Cổ pháp nhắc tới hai thứ kỳ hỏa đã thất lạc giữa loạn thế là Than Nguyên Tố và Than Hồng Ngàn Năm. Ngươi hãy giữ kỹ Tàn Tro Trùm bên mình, chớ vội bóp nát uổng công.”',
  },
  {
    title: 'Đạo Dùng Viễn Chiến: Súng Hỏa Mai & Hỏa Khí Nặng',
    text: '“Trước khi chọn mua cung nỏ hay hỏa khí, hãy nhớ lấy điều cốt tử: khẩu Súng Hỏa Mai khởi đầu tuy lực bắn khiêm nhường nhưng lại ẩn chứa tuyệt kỹ Phản Đòn chớp nhoáng ngay khoảnh khắc địch vung đòn. Trái lại, các loại Trường Cung, Súng Nòng Dài hay Song Nòng uy lực kinh người song không thể dùng để phá chiêu.”',
  },
  {
    title: 'Săn Thảo Dược & Sinh Cơ Của Núi Rừng',
    text: '“Đừng chỉ trông chờ vào mấy bụi cỏ mọc ven lối mòn! Mỗi lần ngươi dừng chân nghỉ bên Lư Hương, linh thảo ngoài hoang dã chỉ lác đác hồi sinh một phần nhỏ. Muốn gom đủ dược liệu luyện đan, hãy chăm giao chiến cùng yêu ma từng miền — chúng thường mang theo thảo dược bản địa trên thân.”',
  },
  {
    title: 'Khinh Công Mái Đình, Cọc Gỗ & Đèn Hồn [F]',
    text: '“Cánh Đồng Trầm Thủy phía Nam ngập tràn Hắc Thủy ăn mòn xương tủy. Đừng dại lội bộ suốt quãng đường dài — hãy tận dụng các mái đình cổ, cọc gỗ nhô lên và tung Móc Câu [F] vào Đèn Hồn trên cao để vừa giữ khô chân vừa tìm thấy rương báu và lối tắt bí mật!”',
  },
];

export interface NpcWorldPresenceRule {
  npcId: WorldNpcId;
  resolve: (worldState?: WorldState) => { mapId: MapId; x: number; available: boolean };
}

export const NPC_WORLD_PRESENCE: Record<WorldNpcId, NpcWorldPresenceRule> = {
  lao_tuong_than: {
    npcId: 'lao_tuong_than',
    resolve: () => ({ mapId: 'act2_tan_vien', x: ACT2_BLACKSMITH_X, available: true }),
  },
  dao_si_thu_den: {
    npcId: 'dao_si_thu_den',
    resolve: () => ({ mapId: 'act2_tan_vien', x: ACT2_TAOIST_X, available: true }),
  },
  lao_lai_do_mu: {
    npcId: 'lao_lai_do_mu',
    resolve: () => ({ mapId: 'act2_tram_thuy', x: ACT2_Z2_FERRYMAN_X, available: true }),
  },
  mac_thanh_am: {
    npcId: 'mac_thanh_am',
    resolve: (worldState) => {
      const freed = Boolean(
        worldState?.defeatedBosses.includes('mac_thanh_am') ||
          worldState?.rescuedNpcs.includes('mac_thanh_am') ||
          worldState?.storyFlags?.mac_thanh_am_at_tan_vien,
      );
      return { mapId: 'act2_tan_vien', x: ACT2_MUSICIAN_X, available: freed };
    },
  },
  bao_quyen: {
    npcId: 'bao_quyen',
    resolve: (worldState) => {
      const moved = Boolean(
        worldState?.rescuedNpcs.includes('bao_quyen') ||
          worldState?.storyFlags?.bao_quyen_at_tan_vien,
      );
      return moved
        ? { mapId: 'act2_tan_vien', x: ACT2_BAO_QUYEN_X, available: true }
        : { mapId: 'act2_rung_thieng', x: ACT2_Z4_BAO_QUYEN_X, available: true };
    },
  },
  minh_duc: {
    npcId: 'minh_duc',
    resolve: () => ({ mapId: 'act2_tan_vien', x: ACT2_MINH_DUC_X, available: true }),
  },
};

export function getDynamicBlacksmithGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return '“Cổ thụ thành tinh nơi Rừng Thiêng Cháy Rụi đã ngã xuống rồi sao? Đường lên Cổ Điện Thượng Nguồn đã mở, hãy ghé kho giáp xem bộ chiến giáp Cổ Mộc ta vừa khắc họa.”';
  }
  if (bosses.includes('ly_thiet_y')) {
    return '“Hơi lửa trong hầm mộ cổ tướng quân vẫn còn vương trên mũi thương của ngươi đấy! Ta đã mô phỏng xong bộ Giáp Cấm Vệ Thiết Hỏa của Lý Thiết Y đặt sẵn trong kho giáp rồi.”';
  }
  if (bosses.includes('chu_xich_viem')) {
    return '“Mùi khói than trên lưỡi đao ngươi chứng tỏ Hỏa Quỷ Tướng Quân nơi Miếu Đổ đã được an nghỉ. Bộ giáp đồng Xích Viêm đã sẵn sàng nơi bễ lò.”';
  }
  if (bosses.includes('thuy_tinh') && bosses.includes('mac_thanh_am')) {
    return '“Thủy Cung đã lắng sóng, tiếng Thạch Cầm cũng vang lên ngay trước sân đền. Khí độ của ngươi giờ đã đủ sánh ngang bậc tướng lĩnh cổ xưa.”';
  }
  if (bosses.includes('thuy_tinh')) {
    return '“Ngươi thực sự đã chém gục Thủy Tinh dưới đáy Bạch Đằng! Lò rèn này đang nóng rực chờ đúc chiến giáp Long Vương và đón bước chân ngươi sang miền Rừng Thiêng Cháy Rụi.”';
  }
  if (bosses.includes('mac_thanh_am')) {
    return '“Lão nhạc sư Mạc Thanh Âm vừa dọn đàn đá về đối diện lò rèn ta đấy. Đã lâu lắm rồi sân Đền Tản Viên mới lại có tiếng ngọc ngân hòa cùng nhịp búa.”';
  }
  if (bosses.includes('tran_hac_thuy')) {
    return '“Nghe nói Đô Đốc Trần Hắc Thủy nơi Đập Tràn Cổ đã được ngươi hóa giải chấp niệm. Mực nước đen phía Nam đang dâng cao, hãy rèn chắc binh giáp trước khi xuống Bạch Đằng.”';
  }
  if (bosses.includes('nguu_ma')) {
    return '“Kẻ vượt qua Song Hộ Pháp nơi Nam Thiên Môn quả có gân cốt phi phàm. Thần thiết chạm búa rèn mới tỉnh giấc, chiến công diệt trùm sẽ khai mở thêm giáp trụ truyền thuyết nơi lò này.”';
  }
  return '“Thần thiết chạm búa rèn mới tỉnh giấc, tàn tro yêu ma vào lò lửa mới hóa thần binh.”';
}

export function getDynamicBlacksmithDialogues(
  worldState?: WorldState,
): Array<{ title: string; text: string }> {
  const entries: Array<{ title: string; text: string }> = [...BLACKSMITH_DIALOGUE_ENTRIES];
  const bosses = worldState?.defeatedBosses ?? [];
  const embers = worldState?.deliveredEmbers ?? [];

  if (bosses.includes('manh_ba')) {
    entries.push({
      title: 'Dư Âm Bờ Vong Xuyên — Mạnh Bà',
      text: '“Mùi sương lục trên vai áo ngươi chứng tỏ vạc canh Vong Tình dưới cõi âm đã tan vỡ. Ta đã dựa theo dáng áo choàng của Mạnh Bà mà khâu sẵn mẫu y phục mới trong kho giáp, nếu cần cứ việc đổi lấy.”',
    });
  }
  if (bosses.includes('huyet_ma')) {
    entries.push({
      title: 'Ngọn Lửa Đáy Sông — Huyết Mã',
      text: '“Ngươi hạ được cả con chiến mã bốc lửa dưới đáy Sông Lửa Âm Ti ư? Tốt lắm! Khí hỏa nóng rực bám theo chiến tích ấy giúp ta rèn được bộ Huyết Ma Liệt Diễm Chiến Giáp ngay tại bếp lò này.”',
    });
  }
  if (bosses.includes('nguu_ma')) {
    entries.push({
      title: 'Uy Danh Trấn Môn — Song Hộ Pháp Hồi I',
      text: '“Phá vỡ vòng vây của Ngưu Đầu và Mã Diện dưới chân Nam Thiên Môn không phải chuyện nhỏ. Bộ Trọng Giáp Song Hộ Pháp ta cất giữ bấy lâu nay cuối cùng cũng tìm được chủ nhân xứng đáng.”',
    });
  }
  if (bosses.includes('tran_hac_thuy')) {
    entries.push({
      title: 'Kiếm Sĩ Đập Tràn — Đô Đốc Trần Hắc Thủy',
      text: '“Trần Hắc Thủy ngày xưa từng ghé lò ta tu sửa trường đao trước khi ra trấn thủ cửa sông. Nay y đã yên nghỉ dưới tay ngươi, ta đã phục chế lại chiến bào thủy quân của vị đô đốc ấy để lưu truyền khí tiết.”',
    });
  }
  if (bosses.includes('thuy_tinh')) {
    entries.push({
      title: 'Thủy Cung Lặng Sóng & Đường Lên Rừng Cháy',
      text: '“Chém gục Thủy Tinh khiến cả vùng đầm lầy Bạch Đằng rung chuyển! Lối sang Rừng Thiêng Cháy Rụi ở phía Đông đã mở phong ấn, nơi Sơn Tinh đang gồng mình giữa biển tro. Hãy ghé kho giáp xem bộ Long Lân Trọng Giáp ta vừa hoàn thiện.”',
    });
  }
  if (bosses.includes('mac_thanh_am')) {
    entries.push({
      title: 'Người Bạn Già Trở Về Đền Tản Viên',
      text: '“Nhạc sư Mạc Thanh Âm đã rời khỏi hang đá đáy đầm, ngồi bên bộ Đàn Đá Cổ phía tây Lư Hương Đền Tản Viên rồi. Thi thoảng tiếng búa ta đập nghe cũng thuận tai hơn hẳn khi có cổ nhạc của lão hòa nhịp!”',
    });
  }
  if (bosses.includes('chu_xich_viem')) {
    entries.push({
      title: 'Tướng Tiên Phong Giữa Miếu Đổ — Chu Xích Viêm',
      text: '“Chu Xích Viêm từng dẫn quân giữ rừng thiêng trước khi tai hỏa giáng xuống. Ngươi giải thoát cho vị tướng ấy khỏi cơn lửa cuồng nộ, ta đã đúc lại Giáp Xích Viêm Tướng Quân đặt sẵn trong kho giáp.”',
    });
  }
  if (bosses.includes('ly_thiet_y')) {
    entries.push({
      title: 'Cấm Vệ Giữ Mộ Cổ — Lý Thiết Y',
      text: '“Ngươi phá mở được bức tường đá nứt xuống tận Hầm Tro Ngàn Năm mà hạ gục cả Hắc Giáp Cấm Vệ Lý Thiết Y ư? Cây Trường Thương Xích Long cùng bộ Giáp Cấm Vệ Thiết Hỏa trong lò ta quả xứng với bậc hảo hán.”',
    });
  }
  if (bosses.includes('moc_vuong')) {
    entries.push({
      title: 'Cổ Thụ Hóa Tro & Cổ Điện Thượng Nguồn',
      text: '“Thần Mộc ngàn năm hóa yêu cuối cùng cũng ngã gục dưới mũi đao ngươi! Hãy giữ kỹ nắm Tàn Tro Mộc Vương bên mình, chờ ngày gặp lửa cổ chân chính mới luyện được kỳ binh. Trước mắt, bộ Giáp Thần Mộc Cổ Thụ đã mở trong kho rèn rồi.”',
    });
  }
  if (embers.length > 0) {
    entries.push({
      title: 'Lửa Lò Chuyển Sắc Nhờ Than Cổ',
      text: '“Ngọn lửa trong bếp lò này đang cháy rực hơn bao giờ hết nhờ khối Than Cổ ngươi mang về. Cứ tiếp tục thu thập những mồi lửa thất lạc ở các miền đất phía trước, cổ pháp tôi luyện của tổ tiên ta sẽ ngày càng trọn vẹn.”',
    });
  }
  return entries;
}

export function getDynamicMusicianGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return '“Tiếng rên xiết của đại thụ cháy rụi phía Đông đã im bặt, chỉ còn tiếng gió đỉnh Tản Viên thổi qua bậc đá lên Cổ Điện Thượng Nguồn. Ngồi lại nghe lão gõ một khúc an hồn đã.”';
  }
  if (bosses.includes('thuy_tinh')) {
    return '“Sóng dữ Bạch Đằng đã lặng, gió từ đỉnh Tản Viên lại mang theo mùi tro cháy phía Đông. Ngồi lại đây nghe một khúc đàn đá cổ trước khi ngươi tiếp bước lên đường.”';
  }
  return '“Chấp niệm đã tan theo tiếng ngọc ngân. Lão phu đã dời đàn về Đền Tản Viên — kiếm khách muốn thưởng thức cổ khúc nào, hay lĩnh hội bí thuật đàn đá?”';
}

export function getDynamicMusicianDialogues(
  worldState?: WorldState,
): Array<{ title: string; text: string }> {
  const entries: Array<{ title: string; text: string }> = [...MUSICIAN_DIALOGUE_ENTRIES];
  const bosses = worldState?.defeatedBosses ?? [];

  if (bosses.includes('nguu_ma')) {
    entries.push({
      title: 'Khúc Nhạc Của Kẻ Phá Cổng Trời',
      text: '“Lão nghe trong bước chân ngươi còn vương tiếng sấm nơi Nam Thiên Môn. Kẻ đã bước qua hai vị hộ pháp cõi âm ắt mang trên vai vận mệnh lớn lao hơn cả một cuộc trả thù đơn lẻ.”',
    });
  }
  if (bosses.includes('tran_hac_thuy')) {
    entries.push({
      title: 'Tiếng Kiếm Của Vị Đô Đốc Cũ',
      text: '“Xưa kia Trần Hắc Thủy thường dừng thuyền nghe lão gõ đàn bên bến đò mỗi độ trăng lên. Ngươi giải thoát cho y bằng một trận đấu kiếm quang minh chính đại, hẳn linh hồn vị tướng ấy cũng được mỉm cười.”',
    });
  }
  if (bosses.includes('thuy_tinh')) {
    entries.push({
      title: 'Dư Chấn Sau Trận Chiến Thủy Cung',
      text: '“Khi Thủy Tinh gục ngã, mặt nước Hắc Thủy khắp vùng Trầm Thủy và Bạch Đằng bỗng trầm xuống một nhịp lạ kỳ. Phía sau cánh cổng Đông là Rừng Thiêng Cháy Rụi — tiếng trống chiến nơi đó đang dồn dập từng hồi, báo hiệu Hồi tiếp theo đầy giông bão.”',
    });
  }
  if (bosses.includes('moc_vuong')) {
    entries.push({
      title: 'Khúc Bi Ca Của Rừng Thiêng Cháy Rụi',
      text: '“Cổ thụ ngàn năm vốn là nơi chim muông nương náu, chỉ vì nhiễm Hắc Linh cùng lửa chiến mà hóa thành Mộc Vương cuồng bạo. Khi nó ngã xuống, lão nghe trong gió có tiếng lá khô thở phào nhẹ nhõm. Phía trên kia là Cổ Điện Thượng Nguồn rồi...”',
    });
  }
  entries.push({
    title: 'An Cư Nơi Thánh Địa Đền Tản Viên',
    text: '“Rời khỏi hang động lạnh lẽo dưới đáy đầm, được đặt lại bộ Thạch Cầm giữa sân Đền Tản Viên nghe tiếng búa rèn của Lão Tượng Thần vọng sang thật ấm lòng. Bất cứ khi nào mỏi mệt sau chặng đường dài, hãy ghé về đây nghe cổ nhạc.”',
  });
  return entries;
}

export function getDynamicFerrymanGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('mac_thanh_am')) {
    return '“Tiếng đàn đá dưới đáy bến đò bỗng tắt hẳn, thay vào đó gió núi Tản Viên lại vẳng về điệu cổ nhạc thanh tao. Ngươi đã giải thoát cho lão nhạc sư rồi phải không?”';
  }
  if (worldState?.storyFlags?.thach_cam_unsealed) {
    return '“Chà... làn nước đen bên Bến Đò Sương Mù đã tự rẽ đôi lộ bậc đá ngọc rồi! Đáy hang đó vọng lên tiếng gõ đá kỳ dị lắm, kiếm khách bước xuống nhớ cẩn trọng.”';
  }
  if (bosses.includes('thuy_tinh')) {
    return '“Mùi tanh của Hắc Thủy đã dịu bớt đôi phần... Hẳn là Long Vương dưới đáy Bạch Đằng đã gục ngã! Nghe nói tàn tro của y có thể khiến bia đá nơi Bến Đò Sương Mù cộng hưởng đấy.”';
  }
  if (bosses.includes('tran_hac_thuy')) {
    return '“Ngọn gió trên Đập Tràn Cổ đã bớt sát khí rồi. Ngươi hạ được Trần Hắc Thủy thì cửa cống xuống Đầm Lầy Bạch Đằng cũng chẳng còn xa nữa — nhớ tích thêm đan giải độc trước khi đi.”';
  }
  return '“Mắt lão đã mù vì sương đầm, nhưng mũi lão ngửi được mùi Hồn Phách lẫn vị độc dưới đáy sông...”';
}

export const MINH_DUC_INTRO_LINES: string[] = [
  '“Ái chà, gặp được người sống có khí cốt vững vàng giữa sân Đền Tản Viên thật đáng quý! Tại hạ là Minh Đức, nguyên là quan võ nhỏ ở xứ Hà Bắc.”',
  '“Từ ngày thiên địa nổi biến, sông núi ngả sắc Hắc Linh mà ngay cả thần linh cổ xưa cũng hóa cuồng loạn, tại hạ đành gác lại ấn tín chốn quê nhà, mang theo thanh trường kiếm này xuôi về Tản Viên dò tìm chân tướng.”',
  '“Trông bước chân cùng ánh mắt của huynh đài, hẳn cũng là người không chịu khuất phục trước tai họa chốn nhân gian. Huynh đài có bằng lòng cùng tại hạ kết nghĩa đồng hành, sát cánh khám phá sự thật chốn thế gian này không?”',
];

export const MINH_DUC_ACCEPT_LINES: string[] = [
  '“Haha, thống khoái lắm! Có huynh đài đồng tâm hiệp lực, chông gai phía trước nào đáng ngại gì!”',
  '“Từ nay trước cửa những chốn hung hiểm có đại yêu hay thần linh sa đọa trấn giữ, tại hạ sẽ khắc sẵn Ấn Triệu Hồi màu vàng trên thềm đá. Hễ huynh đài khai ấn, thanh kiếm xứ Hà Bắc này lập tức hiện thân sát cánh gạt đòn trảm yêu!”',
];

export const MINH_DUC_DECLINE_LINES: string[] = [
  '“Ồ, tại hạ hiểu rồi. Người mang kiếm độc hành vốn có đạo lý riêng, không muốn vướng bận ai bên cạnh — điều ấy rất đáng kính trọng.”',
  '“Tại hạ vẫn sẽ nán lại sân Đền Tản Viên nghe ngóng tin tức bốn phương. Nếu sau này huynh đài đổi ý muốn thêm một thanh kiếm kề vai, cứ tới đây gọi Minh Đức một tiếng là được!”',
];

export function getDynamicMinhDucAcceptedLines(worldState?: WorldState): string[] {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return [
      '“Cổ thụ cháy rụi nơi Rừng Thiêng đã được huynh đài hóa giải rồi! Gió từ Cổ Điện Thượng Nguồn đang thổi xuống mang theo hơi thở lạnh lẽo khác thường lắm.”',
      '“Tại hạ đang mài lại lưỡi trường kiếm chuẩn bị cho chặng đường sâu hơn phía trước. Hễ gặp đại địch nơi cửa ải mới, cứ khai ấn triệu hồi — Minh Đức tất có mặt ngay!”',
    ];
  }
  if (bosses.includes('thuy_tinh')) {
    return [
      '“Trận chiến dưới Thủy Cung thật kinh thiên động địa! Sau khi Thủy Tinh ngã xuống, cánh cổng sang Rừng Thiêng Cháy Rụi ở phương Đông đã hé mở.”',
      '“Nghe nói trong biển tro ấy có cổ thụ ngàn năm nhiễm Hắc Linh hóa thành yêu vương. Tại hạ đã khắc sẵn Ấn Triệu Hồi ngoài thềm tế đàn rồi, cần người đỡ đòn cứ gọi tại hạ!”',
    ];
  }
  if (bosses.includes('tran_hac_thuy')) {
    return [
      '“Huynh đài hạ được Đô Đốc Trần Hắc Thủy nơi Đập Tràn Cổ rồi ư? Quả nhiên nhãn lực của tại hạ không nhìn lầm người!”',
      '“Xuống tới Đầm Lầy Bạch Đằng trước cửa Thủy Cung Sa Đọa, tại hạ đã lưu sẵn Ấn Triệu Hồi bằng chân khí. Trước khi bước qua màn sương đối đầu Thủy Tinh, nhớ gọi Minh Đức cùng xông trận!”',
    ];
  }
  return [
    '“Minh Đức xin kính chào huynh đài! Lời thề kết nghĩa nơi sân đền này tại hạ luôn ghi tạc trong lòng.”',
    '“Mỗi khi huynh đài tiến tới trước đấu trường những đại địch như Thủy Cung hay Rừng Thiêng, hãy để ý Ấn Triệu Hồi màu vàng trên thềm đá — chỉ cần khai ấn, tại hạ lập tức tới kề vai tác chiến!”',
  ];
}

export function getDynamicBaoQuyenGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return '“Tà khí nơi Rừng Thiêng Cháy Rụi đã tan, nhưng lò đan sa của tiểu đạo vẫn cảm nhận được luồng âm khí sâu hơn đang trỗi dậy từ Cổ Điện Thượng Nguồn...”';
  }
  if (bosses.includes('ly_thiet_y')) {
    return '“Hầm Tro Ngàn Năm đã yên ắng, di thư sư huynh Khắc Minh cũng đã an tọa bên án hương. Đạo hữu muốn tiểu đạo luyện đan dược hay đàm đạo chuyện xưa?”';
  }
  return '“Nhờ đạo hữu thu lại Bình Đan Sa cùng di thư sư huynh, tiểu đạo đã dựng lại lò luyện đan ngay sân Đền Tản Viên để báo đáp ân tình.”';
}

export function getDynamicBaoQuyenDialogues(worldState?: WorldState): string[] {
  const bosses = worldState?.defeatedBosses ?? [];
  const lines: string[] = [
    '“Xưa kia tiểu đạo cùng sư huynh Khắc Minh rời đạo quán phương Bắc xuôi về núi Tản Viên, chỉ mong truy tìm nguồn gốc luồng Hắc Linh đang ăn mòn linh mạch sông núi.”',
    '“Nào ngờ khi đặt chân tới Rừng Thiêng Cháy Rụi, ngọn lửa đen đã thiêu trụi cả cổ tự lẫn hàng cây thiêng. Sư huynh vì che chở dân làng thoát khỏi biển tro mà dấn thân xuống Hầm Tro Ngàn Năm, để lại Bình Đan Sa cùng phong thư tuyệt mệnh.”',
    '“Khi mở Bình Đan Sa ra xem kỹ, tiểu đạo mới hay bên trong không chỉ có chu sa trấn hỏa, mà còn giấu mật phương luyện Thanh Tâm Đan và Hộ Mạch Đan mà sư huynh dày công nghiên cứu để khắc chế chướng độc Hắc Linh.”',
  ];
  if (bosses.includes('moc_vuong')) {
    lines.push(
      '“Cổ thụ thành tinh đã đổ xuống, song qua tro tàn sư huynh gửi gắm, tiểu đạo biết kẻ gieo mầm Hắc Linh vẫn ẩn mình sau Cổ Điện Thượng Nguồn và cõi âm ty sâu thẳm. Tiểu đạo sẽ giữ lửa lò Đan Sa này cháy mãi để tiếp sức cho đạo hữu trên chặng đường sắp tới!”',
    );
  } else {
    lines.push(
      '“Bất cứ khi nào đạo hữu thu hái được linh thảo ngoài chiến địa, cứ mang về lò Đan Sa này. Tiểu đạo sẽ tinh luyện Thanh Tâm Đan và Hộ Mạch Đan, lại luôn sẵn lòng ban phúc Thanh Tâm Tĩnh Hỏa trước mỗi trận đại chiến.”',
    );
  }
  return lines;
}

export const OPENING_CUTSCENE_LINES = [
  {
    speaker: 'DIÊM LA VƯƠNG',
    text: '“Trăm năm chấp niệm dưới đáy Vong Xuyên... Linh hồn ngươi vẫn chưa tan biến.”',
  },
  {
    speaker: 'DIÊM LA VƯƠNG',
    text: '“Cầm lấy Huyết Linh Đao. Thanh tẩy thần linh sa ngã, ngai vàng Trấn Thiên Đại Nguyên Soái sẽ thuộc về ngươi.”',
  },
] as const;

export const THUY_TINH_CUTSCENE_LINES = [
  {
    speaker: 'THỦY TINH · THẦN NƯỚC BỊ THA HÓA',
    text: '“Ha ha ha...! Lại một kẻ phàm trần mang thân xác mục rữa mò xuống tận Thủy Cung này sao?”',
  },
  {
    speaker: 'THỦY TINH · THẦN NƯỚC BỊ THA HÓA',
    text: '“Ngàn năm trước Tản Viên Sơn Thần cướp đoạt lễ cưới của ta, ngàn năm sau dòng Hắc Thủy đã hóa thành cuồng nộ nhấn chìm non sông. Ngươi tưởng mảnh thép nhỏ nhoi trên tay đủ sức rẽ sóng chăng?”',
  },
  {
    speaker: 'THỦY TINH · THẦN NƯỚC BỊ THA HÓA',
    text: '“Tốt lắm! Hãy để đáy sông Bạch Đằng nuốt chửng chấp niệm của ngươi cùng muôn vàn chiến thuyền xưa cũ!”',
  },
] as const;

export const INFUSION_EMBER_ORDER: InfusionEmberId[] = [
  'than_huyet_sat',
  'than_loi_dinh',
  'than_han_suong',
  'than_hoa_nguc',
  'than_tran_ma',
];

export const INFUSION_EMBER_DEFINITIONS: Record<InfusionEmberId, InfusionEmberDefinition> = {
  than_huyet_sat: {
    id: 'than_huyet_sat',
    name: 'Than Huyết Sát',
    unlocksInfusion: 'xuat_huyet',
    sourceLabel: 'Đàn Tế Ẩn Trên Mái Cổ Cầu Nại Hà (Hồi I)',
    color: '#b91c1c',
    accent: '#fca5a5',
    description:
      'Khối than đỏ thẫm nhuốm sát khí trận tiền phương Nam, ẩn giấu nơi đàn tế hoang phế chốn cõi âm. Đưa vào bếp lò giúp lưỡi thép rạch sâu mạch huyết, dồn sát khí bộc phát dữ dội.',
  },
  than_loi_dinh: {
    id: 'than_loi_dinh',
    name: 'Than Lôi Đình',
    unlocksInfusion: 'loi',
    sourceLabel: 'Đàn Rồng Chìm Sau Ngai Thủy Tinh — Thủy Cung Sa Đọa (Hồi II)',
    color: '#0ea5e9',
    accent: '#fde047',
    description:
      'Khối than cổ kết tụ từ thiên lôi giáng xuống đàn rồng trầm thủy nơi đáy sông Bạch Đằng. Trao cho Lão Tượng Thần sẽ khai mở bí thuật dẫn sấm sét vào sống thép.',
  },
  than_han_suong: {
    id: 'than_han_suong',
    name: 'Than U Minh',
    unlocksInfusion: 'han',
    sourceLabel: 'Bí Tích Chưa Khai Mở (Hồi III)',
    color: '#38bdf8',
    accent: '#bae6fd',
    description:
      'Khối than lạnh thấu xương kết tụ từ hàn khí cõi U Minh sâu thẳm. Trao cho Lão Tượng Thần giúp tôi luyện lưỡi binh khí mang sương giá làm trì trệ thân pháp.',
  },
  than_hoa_nguc: {
    id: 'than_hoa_nguc',
    name: 'Than Dương Hỏa',
    unlocksInfusion: 'hoa',
    sourceLabel: 'Bí Tích Chưa Khai Mở (Hồi IV)',
    color: '#ea580c',
    accent: '#fb923c',
    description:
      'Ngọn than rực cháy dương hỏa tinh thuần còn lưu dấu từ núi thiêng phương Bắc. Giao vào lò rèn Lão Tượng Thần để khai mở cổ pháp dẫn lửa dương cương lên binh khí.',
  },
  than_tran_ma: {
    id: 'than_tran_ma',
    name: 'Than Hồng Ngàn Năm',
    unlocksInfusion: 'tran_ma',
    sourceLabel: 'Bí Tích Chưa Khai Mở (Hồi V)',
    color: '#ca8a04',
    accent: '#fef08a',
    description:
      'Ngọn than linh thiêng cháy suốt nghìn năm chẳng tắt nơi thánh địa cổ xưa. Trao vào lò rèn để khắc ấn Kim Quang thanh tẩy tà khí nơi bóng tối.',
  },
};

export const WEAPON_INFUSION_ORDER: Array<Exclude<WeaponInfusionId, 'none'>> = [
  'huyen_minh',
  'hoa',
  'loi',
  'han',
  'xuat_huyet',
  'tran_ma',
];

export const WEAPON_INFUSION_DEFINITIONS: Record<
  Exclude<WeaponInfusionId, 'none'>,
  WeaponInfusionDefinition
> = {
  huyen_minh: {
    id: 'huyen_minh',
    name: 'Khảm Huyền Minh',
    titleLabel: 'Huyền Minh',
    soulCost: 360,
    color: '#0284c7',
    accent: '#7dd3fc',
    shortEffect: 'Chuyển hóa binh khí cộng hưởng sâu theo Linh Căn, mang hàn quang xuyên giáp',
    description:
      'Khắc phù ấn Huyền Minh của Đền Tản Viên vào sống thép, dẫn linh khí thiên thanh thay cho sức vóc thuần túy để bậc pháp sư cầm đao vẫn phát huy trọn vẹn uy lực.',
    strongAgainstLabel: 'Linh quang xuyên thấu giáp kim cùng âm linh, thích hợp với đạo sĩ trọng Linh Căn.',
  },
  hoa: {
    id: 'hoa',
    name: 'Khảm Hỏa Viêm',
    titleLabel: 'Hỏa Viêm',
    requiredEmber: 'than_hoa_nguc',
    soulCost: 350,
    color: '#ea580c',
    accent: '#fdba74',
    shortEffect: 'Ngọn lửa dương cương thiêu đốt cỏ cây cùng huyết nhục',
    description:
      'Nung chảy binh khí cùng dương hỏa tinh thuần, để mỗi nhát chém vương ngọn lửa âm ỉ chẳng tắt.',
    strongAgainstLabel: 'Lửa dương bén cỏ khô rễ mục, đốt rụi thân xác trần gian.',
  },
  loi: {
    id: 'loi',
    name: 'Khảm Lôi Điện',
    titleLabel: 'Lôi Điện',
    requiredEmber: 'than_loi_dinh',
    soulCost: 450,
    color: '#0ea5e9',
    accent: '#fef08a',
    shortEffect: 'Thiên lôi dẫn thủy phá giáp, gieo Chấn Lôi làm rạn vỡ thế thủ địch',
    description:
      'Dẫn thiên lôi vào sống thép, tạo ra xung điện lan tỏa dữ dội khiến kẻ địch trúng đòn dễ bị phá vỡ Nội Lực.',
    strongAgainstLabel: 'Sấm sét gặp nước càng thêm mãnh liệt, gieo Chấn Lôi xuyên thấu vảy giáp dày nặng.',
  },
  han: {
    id: 'han',
    name: 'Khảm Hàn Băng',
    titleLabel: 'Hàn Băng',
    requiredEmber: 'than_han_suong',
    soulCost: 400,
    color: '#38bdf8',
    accent: '#e0f2fe',
    shortEffect: 'Hàn khí làm trì trệ thân pháp, tích tụ băng sương bộc phát tê buốt',
    description:
      'Tôi thép trong sương lạnh cõi U Minh, mỗi đường đao phủ lớp băng mỏng khiến thân pháp hóa nặng nề rồi nổ vỡ hàn khí.',
    strongAgainstLabel: 'Hàn sương ghìm bước chân cuồng loạn, khắc chế khí nóng thiêu đốt.',
  },
  xuat_huyet: {
    id: 'xuat_huyet',
    name: 'Khảm Xuất Huyết',
    titleLabel: 'Xuất Huyết',
    requiredEmber: 'than_huyet_sat',
    soulCost: 420,
    color: '#dc2626',
    accent: '#fecaca',
    shortEffect: 'Rạch sâu mạch huyết, dồn sát khí bộc phát Bạo Huyết',
    description:
      'Khắc rãnh huyết lên lưỡi binh khí; những đường đao liên tiếp sẽ khiến thương tích vỡ òa dữ dội.',
    strongAgainstLabel: 'Huyết khí rỉ tràn, tàn phá mọi sinh linh mang thân xác máu thịt.',
  },
  tran_ma: {
    id: 'tran_ma',
    name: 'Khảm Trấn Ma',
    titleLabel: 'Trấn Ma',
    requiredEmber: 'than_tran_ma',
    soulCost: 380,
    color: '#d97706',
    accent: '#fef08a',
    shortEffect: 'Kim quang thanh tẩy uế khí, đẩy lùi tà linh chốn âm u',
    description:
      'Mạ phù văn Kim Quang lên lưỡi thép để thanh tẩy âm khí và chấn vỡ thế phòng ngự tà đạo.',
    strongAgainstLabel: 'Ánh dương quang rạch tan sương tối, xua đuổi bóng ma cõi âm.',
  },
};

export const ZONE3_CHEST_GIAP_TRAN_NAM_X = PIT1_CHEST_X;

export const HERB_DEFINITIONS: Record<HerbId, HerbDefinition> = {
  bi_ngan: {
    id: 'bi_ngan',
    name: 'Cánh Hoa Bỉ Ngạn',
    shortEffect: 'Nhuộm sắc huyết vào lưỡi đao, tăng sát khí mỗi nhát chém',
    description:
      'Đóa hoa đỏ thẫm chỉ nở nơi ranh giới sinh tử, hút cạn chấp niệm còn sót lại của người qua sông Quên. Ngâm vào rượu linh sẽ thổi bùng cơn khát máu âm ỉ trong Huyết Linh Đao.',
    color: '#c92a2a',
    accent: '#ff6b6b',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  bun_lanh: {
    id: 'bun_lanh',
    name: 'Bùn Lạnh Vong Xuyên',
    shortEffect: 'Lắng dịu tâm thần, giữ vững thế thủ khi đón đòn nặng',
    description:
      'Thứ bùn đen lạnh buốt lắng sâu dưới đáy sông Vong Xuyên và những hầm mộ bị lãng quên. Hơi lạnh thấm vào huyết mạch giúp người cầm đao vững tâm như thạch trụ trước cuồng phong.',
    color: '#3b5266',
    accent: '#7ea6c4',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  tro_tan: {
    id: 'tro_tan',
    name: 'Tro Tàn Nhân Gian',
    shortEffect: 'Khơi thông hơi thở, giữ thế đao bất động giữa mưa đòn',
    description:
      'Tro hương từ những nén nhang cúng tế phương Nam rơi rụng xuống tận đáy Địa Phủ. Mùi khói trầm thoang thoảng đánh thức sinh khí dương gian, khiến thân thể vững vàng không nao núng.',
    color: '#9c8c74',
    accent: '#e0d3bd',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  mat_dang: {
    id: 'mat_dang',
    name: 'Mật Đắng Mạnh Bà',
    shortEffect: 'Gột rửa mọi tà khí uế trọc và sớm định lại nội tức',
    description:
      'Tinh chất đắng chát kết tụ nơi đáy vạc Canh Vong Tình sau khi oán linh tan rã. Một ngụm đắng ngắt nơi cuống họng đủ sức xua tan màn sương lãng quên và bùn độc bám víu linh hồn.',
    color: '#2b5e4a',
    accent: '#57e3a6',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  hoa_u_lan: {
    id: 'hoa_u_lan',
    name: 'Hoa U Lan',
    shortEffect: 'Tỏa ánh lam lạnh lẽo, bồi bổ Linh Lực mỗi khi nâng bầu rượu',
    description:
      'Loài lan trắng pha sắc lam mờ ảo mọc lặng lẽ bên những bậc đá ẩm sương nơi Vong Xuyên. Sương đêm đọng trên cánh hoa ngưng tụ linh khí thanh khiết, giúp người uống rượu hồ lô hồi phục thần trí và Linh Lực.',
    color: '#2b6a94',
    accent: '#8cd8ff',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  thuy_lien_den: {
    id: 'thuy_lien_den',
    name: 'Thủy Liên Đen',
    shortEffect: 'Sen đen viền ngọc bích lọc chướng khí Hắc Thủy, bồi bổ Linh Lực',
    description:
      'Đóa sen đen tuyền nở lặng lẽ nơi rìa vũng Hắc Thủy và những mũi thuyền đắm ở Cánh Đồng Trầm Thủy. Viền cánh phát ánh lam ngọc có khả năng hút sạch độc chướng và cô đọng linh khí thanh hàn.',
    color: '#0f3d3b',
    accent: '#3bf5d0',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  re_da_ngan_nam: {
    id: 're_da_ngan_nam',
    name: 'Rễ Đa Ngàn Năm',
    shortEffect: 'Rễ cổ thụ vỏ vàng uốn lượn, dưỡng gân cốt và tăng hồi Thể Lực',
    description:
      'Chùm rễ cổ thụ kết tụ tinh hoa đất trời suốt ngàn năm dưới gốc đa cổ và phế tích đền Tản Viên. Khi nấu luyện thành đan dược giúp thông suốt kinh mạch, hồi phục gân cốt bền bỉ.',
    color: '#7a4d18',
    accent: '#f0b94a',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  suong_mu_thao: {
    id: 'suong_mu_thao',
    name: 'Sương Mù Thảo',
    shortEffect: 'Dương xỉ ánh bạc hứng sương đỉnh cao, khuếch đại uy lực Phép Thuật',
    description:
      'Loài thảo mộc lá bạc chỉ mọc trên mái đình cổ, đỉnh tháp chuông và những vách đá đón sương mù trên cao. Tinh chất thanh linh bên trong giúp tụ khí cực nhanh và tăng cường bùa chú.',
    color: '#4f6578',
    accent: '#e4f2ff',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  huyet_duong_xi: {
    id: 'huyet_duong_xi',
    name: 'Huyết Dương Xỉ',
    shortEffect: 'Dương xỉ rực sắc than đỏ bên khe đá cháy, kích phát sát khí cuồng bạo',
    description:
      'Nhánh dương xỉ mang sắc đỏ tía như than hồng mọc dọc khe vực đá và bệ thờ cháy xém ở đất Tản Viên. Thúc ép huyết khí bùng nổ mãnh liệt khi giao chiến nhưng khiến hộ thể suy yếu đôi phần.',
    color: '#75171d',
    accent: '#ff5a3c',
    duration: GOURD_BUFF_DURATION_SEC,
  },
};

export const HERB_ORDER: HerbId[] = [
  'bi_ngan',
  'bun_lanh',
  'tro_tan',
  'mat_dang',
  'hoa_u_lan',
  'thuy_lien_den',
  're_da_ngan_nam',
  'suong_mu_thao',
  'huyet_duong_xi',
];

export const CONSUMABLE_DEFINITIONS: Record<ConsumableId, ConsumableDefinition> = {
  dan_hoan_hoi_khi: {
    id: 'dan_hoan_hoi_khi',
    name: 'Đan Hoàn Hồi Khí',
    shortEffect: 'Điều hòa hơi thở tức thì, phục hồi sức lực dồi dào',
    description:
      'Viên đan ngọc luyện từ hàn khí sông Quên, vừa chạm đầu lưỡi đã hóa thành luồng thanh khí xua tan cơn mệt lả giữa trận huyết chiến.',
    herbCost: { herbId: 'bun_lanh', qty: 1 },
    soulCost: 30,
    color: '#2a4a3c',
    accent: '#6ee09c',
  },
  bot_tro_ho_than: {
    id: 'bot_tro_ho_than',
    name: 'Bột Tro Hộ Thân',
    shortEffect: 'Khoác lớp tro thiêng khiến thân thể bất động trước đòn đánh',
    description:
      'Bột tro luyện từ hương trầm cổ tự phương Nam. Xoa lên chiến bào sẽ phủ lớp linh khí trầm mặc, giữ thế kiếm không bị lay chuyển dù gươm đao chém tới.',
    herbCost: { herbId: 'tro_tan', qty: 1 },
    soulCost: 35,
    color: '#594e3f',
    accent: '#e6d3b3',
    requiredRecipe: 'bi_kip_ho_than',
  },
  huyet_dan_cap_toc: {
    id: 'huyet_dan_cap_toc',
    name: 'Huyết Đan Cấp Tốc',
    shortEffect: 'Thấm dần vào kinh mạch, từ từ cầm máu và bồi đắp sinh lực',
    description:
      'Nén tinh huyết chiết từ những cánh Bỉ Ngạn thấm sương đêm. Nuốt vội giữa trận huyết chiến để dược lực từ từ lan tỏa hàn gắn vết thương sâu mà chẳng cần nâng bình rượu.',
    herbCost: { herbId: 'bi_ngan', qty: 1 },
    soulCost: 40,
    color: '#63181e',
    accent: '#ff666e',
    requiredRecipe: 'bi_kip_huyet_dan',
  },
  linh_tuc_dan: {
    id: 'linh_tuc_dan',
    name: 'Linh Tức Đan',
    shortEffect: 'Thanh tẩy tâm trí và khơi dậy dòng Linh Lực thuần khiết',
    description:
      'Viên linh đan trong suốt như giọt sương đêm chiết từ cánh Hoa U Lan. Tan nhẹ nơi đầu lưỡi, đưa dòng khí lạnh thanh tao chảy khắp kinh mạch để nuôi dưỡng bùa chú và hỏa khí.',
    herbCost: { herbId: 'hoa_u_lan', qty: 1 },
    soulCost: 35,
    color: '#1c3c54',
    accent: '#7cd4ff',
    requiredRecipe: 'bi_kip_ho_than',
  },
  dan_giai_doc_hac_thuy: {
    id: 'dan_giai_doc_hac_thuy',
    name: 'Đan Giải Độc Hắc Thủy',
    shortEffect: 'Thanh tẩy chướng độc Hắc Thủy tức thì và dựng màn hộ thể kháng độc bền lâu',
    description:
      'Linh đan thanh bích điều chế từ Thủy Liên Đen và Hoa U Lan. Vừa nuốt vào bụng liền tẩy sạch khí ăn mòn Hắc Thủy bám trên da thịt, đồng thời kết màn linh khí ngăn trừ độc nước trong một hồi lâu.',
    herbCost: { herbId: 'thuy_lien_den', qty: 1 },
    extraHerbCosts: [{ herbId: 'hoa_u_lan', qty: 1 }],
    soulCost: 45,
    color: '#114242',
    accent: '#5eead4',
  },
  linh_dan_cuong_can: {
    id: 'linh_dan_cuong_can',
    name: 'Linh Đan Cường Cân',
    shortEffect: 'Từ từ hàn gắn thương tích và khơi thông hơi thở hồi phục Thể Lực',
    description:
      'Viên đan vàng óng luyện từ Rễ Đa Ngàn Năm kết hợp Hoa U Lan, tỏa dòng sinh khí ấm áp liên tục hàn gắn vết thương sâu nặng và khiến Thể Lực hồi phục mau lẹ hơn.',
    herbCost: { herbId: 're_da_ngan_nam', qty: 1 },
    extraHerbCosts: [{ herbId: 'hoa_u_lan', qty: 1 }],
    soulCost: 45,
    color: '#5c3c14',
    accent: '#f5c762',
  },
  tu_linh_dan: {
    id: 'tu_linh_dan',
    name: 'Tụ Linh Đan',
    shortEffect: 'Bồi bổ Linh Lực dồi dào và khuếch đại uy thế của mọi đạo bùa chú',
    description:
      'Ngọc đan ánh bạc chưng cất từ Sương Mù Thảo và Thủy Liên Đen, lập tức rót luồng thanh khí vào đan điền làm đầy Linh Lực và khiến pháp thuật phát uy mãnh liệt hơn trong thoáng chốc.',
    herbCost: { herbId: 'suong_mu_thao', qty: 1 },
    extraHerbCosts: [{ herbId: 'thuy_lien_den', qty: 1 }],
    soulCost: 50,
    color: '#1c3e59',
    accent: '#b8e8ff',
  },
  huyet_khi_tan: {
    id: 'huyet_khi_tan',
    name: 'Huyết Khí Tán',
    shortEffect: 'Thúc bùng sát khí nâng cao đao lực và Định Lực, song khiến hộ thể mong manh hơn',
    description:
      'Bột thuốc đỏ thẫm nghiền từ Huyết Dương Xỉ và Rễ Đa Ngàn Năm. Đốt cháy huyết khí giúp từng đường đao mạnh mẽ hơn hẳn và giữ vững Định Lực, đổi lại khiến thân thể dễ tổn thương hơn trước gươm giáo.',
    herbCost: { herbId: 'huyet_duong_xi', qty: 1 },
    extraHerbCosts: [{ herbId: 're_da_ngan_nam', qty: 1 }],
    soulCost: 50,
    color: '#5e1419',
    accent: '#ff6952',
  },
  thanh_tam_dan: {
    id: 'thanh_tam_dan',
    name: 'Thanh Tâm Đan',
    shortEffect: 'Thấm dần hồi phục sinh lực, đồng thời tẩy sạch lửa thiêu, độc Hắc Thủy cùng sương mê loạn',
    description:
      'Viên đan ngọc thanh lạnh do nữ đạo sĩ Bảo Quyên tinh luyện bên lò Đan Sa Đền Tản Viên. Dược tính dịu mát thấm chậm vào kinh mạch để bồi đắp sinh khí, lại lập tức xua tan hơi lửa thiêu đốt, khí ăn mòn Hắc Thủy và cơn mê loạn vương trên thân.',
    herbCost: { herbId: 'hoa_u_lan', qty: 1 },
    extraHerbCosts: [{ herbId: 'thuy_lien_den', qty: 1 }],
    soulCost: 45,
    color: '#114d4c',
    accent: '#67e8f9',
  },
  ho_mach_dan: {
    id: 'ho_mach_dan',
    name: 'Hộ Mạch Đan',
    shortEffect: 'Từ từ dưỡng huyết hồi sinh lực, kết màn chân khí kháng lửa độc và giữ vững định lực',
    description:
      'Linh đan chu sa bào chế theo mật phương giấu trong Bình Đan Sa của đạo sĩ Khắc Minh. Nuốt vào bụng liền tỏa luồng ấm áp hàn gắn thương thế từ từ, đồng thời dựng lớp chân khí che chở kinh mạch trước lửa dữ cùng chướng độc.',
    herbCost: { herbId: 're_da_ngan_nam', qty: 1 },
    extraHerbCosts: [{ herbId: 'tro_tan', qty: 1 }],
    soulCost: 50,
    color: '#6b2218',
    accent: '#fbbf24',
  },
};

export const CONSUMABLE_ORDER: ConsumableId[] = [
  'dan_hoan_hoi_khi',
  'bot_tro_ho_than',
  'huyet_dan_cap_toc',
  'linh_tuc_dan',
  'dan_giai_doc_hac_thuy',
  'linh_dan_cuong_can',
  'tu_linh_dan',
  'huyet_khi_tan',
  'thanh_tam_dan',
  'ho_mach_dan',
];

export const BAO_QUYEN_ALCHEMY_ORDER: ConsumableId[] = ['thanh_tam_dan', 'ho_mach_dan'];

export const RECIPE_DEFINITIONS: Record<RecipeId, RecipeDefinition> = {
  bi_kip_ho_than: {
    id: 'bi_kip_ho_than',
    name: 'Bí Kíp Hộ Thân',
    shortEffect: 'Khai mở công thức luyện Bột Tro Hộ Thân và Linh Tức Đan tại Lư Hương',
    description:
      'Cuộn giấy dó ố vàng ghi chép pháp luyện tro hương hộ thân và linh đan tụ khí của đạo sĩ thời cổ. Từng nét bút chu sa vẫn còn vương mùi trầm hương ấm áp giữa cõi u minh.',
    accent: '#e8cfa0',
  },
  bi_kip_huyet_dan: {
    id: 'bi_kip_huyet_dan',
    name: 'Bí Kíp Huyết Đan',
    shortEffect: 'Khai mở công thức luyện Huyết Đan Cấp Tốc tại Lư Hương',
    description:
      'Bản chép tay cũ kỹ vấy sắc đỏ hoa Bỉ Ngạn, truyền lại phương pháp cô đặc tinh huyết để cầm máu giữa vòng vây ác quỷ mà không cần dừng bước nâng bầu.',
    accent: '#ff7b82',
  },
  bi_kip_ngam_ruou_am_ty: {
    id: 'bi_kip_ngam_ruou_am_ty',
    name: 'Bí Kíp Ngâm Rượu Âm Ty',
    shortEffect: 'Khai mở toàn bộ cổ pháp ngâm dược liệu Âm Ti vào Bình Hồ Lô',
    description:
      'Thẻ tre cổ khắc mật chú luyện tửu nơi bờ sông Quên, chỉ dạy cách dung hòa huyết hoa Bỉ Ngạn, bùn lạnh Vong Xuyên, mật đắng và Hoa U Lan vào trong rượu linh.',
    accent: '#8cd8ff',
  },
  bi_kip_giai_doc_hac_thuy: {
    id: 'bi_kip_giai_doc_hac_thuy',
    name: 'Cuộn Công Thức: Đan Giải Độc Hắc Thủy',
    shortEffect: 'Khai mở công thức pha chế Đan Giải Độc Hắc Thủy tại Lư Hương',
    description:
      'Cuộn giấy dầu thấm nước lũ tìm thấy bên thi hài quân sĩ thủ đê. Ghi chép tỉ mỉ cách luyện Hoa U Lan thành linh đan thanh giải độc chướng ăn mòn của Cánh Đồng Trầm Thủy.',
    accent: '#5eead4',
  },
};

export const RECIPE_ORDER: RecipeId[] = [
  'bi_kip_ho_than',
  'bi_kip_huyet_dan',
  'bi_kip_ngam_ruou_am_ty',
  'bi_kip_giai_doc_hac_thuy',
];

export const UPGRADE_MATERIAL_DEFINITIONS: Record<UpgradeMaterialId, UpgradeMaterialDefinition> = {
  than_thiet: {
    id: 'than_thiet',
    name: 'Mảnh Vỡ Thần Thiết',
    tierLabel: 'Tầng Rèn Sơ Khởi',
    description:
      'Mảnh thiên thiết vỡ vụn rơi xuống từ Thiên Đình khi chiến hỏa bùng nổ, vẫn còn tỏa hơi nóng rực. Dùng để tôi luyện binh khí và chiến bào những bậc đầu tiên.',
    accent: '#f0be7a',
  },
  khoi_than_thiet_lon: {
    id: 'khoi_than_thiet_lon',
    name: 'Khối Thần Thiết Lớn',
    tierLabel: 'Tầng Rèn Trung Cấp',
    description:
      'Khối thiên thiết nặng trịch thấm đẫm tinh hỏa âm ty, ẩn giấu trong các tầng tháp cổ và vực sâu. Khi nung đỏ dưới tro Lư Hương sẽ thổi bùng uy lực sắc bén vượt bậc.',
    accent: '#ff9d5c',
  },
  manh_than_thiet_co: {
    id: 'manh_than_thiet_co',
    name: 'Mảnh Thần Thiết Cổ',
    tierLabel: 'Tầng Rèn Thượng Cấp',
    description:
      'Mảnh thần thiết cổ xưa còn in dấu thiên lôi từ thời khai thiên lập địa. Thứ kim thạch hiếm gặp nơi đáy khe nứt sâu thẳm, đủ sức tôi rèn thần binh gần chạm cực cảnh.',
    accent: '#d6a6ff',
  },
  than_thiet_nguyen_khoi: {
    id: 'than_thiet_nguyen_khoi',
    name: 'Thần Thiết Nguyên Khối',
    tierLabel: 'Tầng Rèn Cực Cảnh',
    description:
      'Tấm thần thiết nguyên vẹn hiếm có bậc nhất tam giới, ngưng kết thiên uy bất diệt. Chỉ một lần dung luyện cũng đủ đưa thanh đao và giáp trụ bước tới đỉnh cao tuyệt đối.',
    accent: '#ffe88a',
  },
  than_hong_ngan_nam: {
    id: 'than_hong_ngan_nam',
    name: 'Than Hồng Ngàn Năm',
    tierLabel: 'Kỳ Hỏa Thất Lạc',
    description:
      'Khối than thiêng cháy âm ỉ suốt nghìn năm trong cổ thư truyền lại, tung tích mờ mịt giữa cõi loạn. Là ngọn lửa thần bí bắt buộc để Lão Tượng Thần luyện hóa Tàn Tro Linh Hồn Trùm thành Thần Binh hoặc Bí Thuật.',
    accent: '#ff6b35',
  },
};

export const UPGRADE_MATERIAL_ORDER: UpgradeMaterialId[] = [
  'than_thiet',
  'khoi_than_thiet_lon',
  'manh_than_thiet_co',
  'than_thiet_nguyen_khoi',
  'than_hong_ngan_nam',
];

export const WEAPON_DEFINITIONS: Record<WeaponId, WeaponDefinition> = {
  huyet_linh_dao: {
    id: 'huyet_linh_dao',
    name: 'Huyết Linh Đao',
    weaponClass: 'Huyết Đao Cổ',
    damageMult: 0.84,
    postureMult: 0.9,
    reqStr: 10,
    reqDex: 10,
    scaleStr: 'E',
    scaleDex: 'E',
    maxScaleStr: 'C',
    maxScaleDex: 'C',
    reachBonus: 0,
    speedMult: 1.0,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    slashColor: '#ef4444',
    accent: '#ef4444',
    description: 'Thanh cổ đao đỏ thẫm thấm đẫm chấp niệm, cân bằng giữa tốc độ vung đao và lực phá nội lực. Sở hữu bí tính Hấp Linh, mỗi nhát chém trúng yêu tà đều âm thầm hút lấy một tia linh khí bồi hoàn cho chủ nhân.',
    lore: 'Vốn là thanh đoản đao gắn liền với lời thề dưới đáy Vong Xuyên. Sắc đỏ âm ỉ trên thân sắt không phải sơn son mà là dấu tích của bao linh hồn bất khuất từng chém xuyên màn sương Địa Phủ, nay vẫn khát khao hấp thu linh khí từ tà ma.',
  },
  muoi_dong_vong_tinh: {
    id: 'muoi_dong_vong_tinh',
    name: 'Muôi Đồng Vong Tình',
    weaponClass: 'Trọng Chùy Cổ Đồng',
    damageMult: 1.18,
    postureMult: 1.52,
    reqStr: 16,
    reqDex: 10,
    reqInt: 14,
    scaleStr: 'A',
    scaleDex: 'D',
    scaleInt: 'C',
    reachBonus: 6,
    speedMult: 0.9,
    gripStyle: 'two_hand_heavy',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'boss',
    slowOnHitSec: 2.5,
    slashColor: '#10b981',
    accent: '#10b981',
    description: 'Trọng binh đúc từ Tàn Tro Mạnh Bà: phá mạnh Nội Lực và gieo chướng khí Vong Tình khiến bước chân cùng nhịp vung đao của địch hóa nên trì trệ nặng nề.',
    lore: 'Lão Tượng Thần dùng lửa thiêng Tản Viên nung chảy chiếc muôi đồng bên vạc canh Vong Tình rồi trui cùng oán niệm bờ sông Quên. Mỗi nhịp vung tỏa ánh lục bích làm rã rời gân cốt và khí thế đối phương.',
  },
  huyet_nha_dao: {
    id: 'huyet_nha_dao',
    name: 'Huyết Nha Đao',
    weaponClass: 'Huyết Nhận Loan Đao',
    damageMult: 1.12,
    postureMult: 1.05,
    reqStr: 12,
    reqDex: 15,
    reqInt: 13,
    scaleStr: 'C',
    scaleDex: 'A',
    scaleInt: 'C',
    reachBonus: 4,
    speedMult: 1.08,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'boss',
    lifestealPerHit: 6,
    slashColor: '#dc2626',
    accent: '#dc2626',
    description: 'Loan đao răng cưa luyện từ Tàn Tro Huyết Mã: lưỡi cong bén ngọt hút ngược tinh huyết đối thủ về bồi đắp sinh cơ cho người cầm đao mỗi nhát chém trúng đích.',
    lore: 'Lưỡi đao cong uốn tựa răng nanh của chiến mã địa ngục, dọc sống thép luôn rỉ ra làn sương đỏ rực. Người cầm đao càng chém sâu vào trận địch, huyết khí càng trào ngược về nuôi dưỡng sinh mệnh bản thân.',
  },
  song_phu_loi_nguc: {
    id: 'song_phu_loi_nguc',
    name: 'Song Phủ Lôi Ngục',
    weaponClass: 'Trọng Phủ Thiên Lôi',
    damageMult: 1.28,
    postureMult: 1.38,
    reqStr: 18,
    reqDex: 12,
    reqInt: 15,
    scaleStr: 'A',
    scaleDex: 'C',
    scaleInt: 'B',
    reachBonus: 8,
    speedMult: 0.88,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'boss',
    lightningBonus: 14,
    heavyLightningBurst: true,
    slashColor: '#a855f7',
    accent: '#a855f7',
    description: 'Đại phủ song nhận rèn từ Tàn Tro Song Hộ Pháp: Đánh Mạnh [U] giáng luồng Thiên Lôi Chấn Động gây sát thương lôi phụ và choáng nặng.',
    lore: 'Búa sắt Ngưu Đầu và trường thương Mã Diện được Lão Tượng Thần hợp nhất dưới búa thần Tản Viên. Hai lưỡi phủ nặng nề rít lên tiếng sấm u minh, mỗi cú bổ mạnh đều triệu gọi cột điện tử kim chấn động sơn lâm.',
  },

  // =====================================================================
  // A. BINH KHÍ CẬN CHIẾN CỔ TRUYỀN ĐẠI VIỆT (10 MÓN TẠI LÒ RÈN LÃO TƯỢNG THẦN)
  // =====================================================================
  truong_con_go_lim: {
    id: 'truong_con_go_lim',
    name: 'Trường Côn Gỗ Lim',
    weaponClass: 'Trường Côn Hai Tay',
    damageMult: 0.92,
    postureMult: 1.28,
    reqStr: 11,
    reqDex: 11,
    scaleStr: 'C',
    scaleDex: 'D',
    maxScaleStr: 'B',
    maxScaleDex: 'C',
    reachBonus: 14,
    speedMult: 1.06,
    gripStyle: 'two_hand_staff',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'dai_viet',
    price: 950,
    slashColor: '#d99a4e',
    accent: '#d99a4e',
    description: 'Côn dài tiện từ lõi gỗ lim trăm năm khắc vòng đồng, tầm quét rộng và lực chấn phá nội lực dẻo dai.',
    lore: 'Lõi gỗ lim xanh khai thác trên sườn núi Ba Vì, ngâm dầu trẩu ba mùa rồi tiện gọt tỉ mỉ. Tuy không mang lưỡi sắt bén nhưng một cú vụt ngang đủ làm vỡ thế phòng thủ của kẻ địch mặc giáp nặng.',
  },
  te_mi_con_boc_dong: {
    id: 'te_mi_con_boc_dong',
    name: 'Tề Mi Côn Bọc Đồng',
    weaponClass: 'Tề Mi Côn Hai Tay',
    damageMult: 1.02,
    postureMult: 1.22,
    reqStr: 10,
    reqDex: 15,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 12,
    speedMult: 1.18,
    gripStyle: 'two_hand_staff',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'dai_viet',
    price: 1350,
    slashColor: '#f5c762',
    accent: '#f5c762',
    description: 'Côn gỗ cứng thon gọn bọc hai đầu bịt đồng vàng óng, liên hoàn xoay côn cực nhanh và linh hoạt.',
    lore: 'Thứ binh khí chuẩn mực của võ sinh đất Kinh Kỳ, chiều dài vừa ngang chân mày. Hai đầu bịt đồng đúc nguyên khối giúp mỗi nhịp xoay côn tạo ra lực văng sắc gọn tựa gió cuốn.',
  },
  truong_kiem_thang_long: {
    id: 'truong_kiem_thang_long',
    name: 'Trường Kiếm Thăng Long',
    weaponClass: 'Trường Kiếm Cổ Truyền',
    damageMult: 1.08,
    postureMult: 1.08,
    reqStr: 13,
    reqDex: 13,
    scaleStr: 'C',
    scaleDex: 'C',
    reachBonus: 7,
    speedMult: 1.04,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    price: 1400,
    slashColor: '#e2e8f0',
    accent: '#e2c278',
    description: 'Kiếm thẳng hai lưỡi rèn theo kiểu quan quân Thăng Long, hộ thủ chạm rồng mạ vàng và tua chỉ đỏ.',
    lore: 'Đúc tại phường rèn cổ phía Nam thành Thăng Long, thân kiếm thẳng tắp sáng ánh bạc lạnh. Ngọn kiếm cân bằng hoàn hảo cho cả đâm lẫn chém, mang khí độ đường hoàng của võ tướng Đại Việt.',
  },
  sieu_truong_kiem_tran_quoc: {
    id: 'sieu_truong_kiem_tran_quoc',
    name: 'Siêu Trường Kiếm Trấn Quốc',
    weaponClass: 'Siêu Trọng Kiếm Hai Tay',
    damageMult: 1.58,
    postureMult: 1.62,
    reqStr: 21,
    reqDex: 12,
    scaleStr: 'A',
    scaleDex: 'D',
    reachBonus: 20,
    speedMult: 0.76,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'dai_viet',
    price: 2800,
    slashColor: '#fbbf24',
    accent: '#fbbf24',
    description: 'Đại kiếm bản cực rộng và dài đồ sộ cầm hai tay, rãnh máu khắc đồng cổ và lực bổ nứt đá long trời.',
    lore: 'Thanh trọng kiếm khổng lồ vốn đặt trước miếu thờ Trấn Quốc để trấn áp yêu ma biên ải. Chỉ những võ giả mang sức mạnh phi phàm mới vác nổi sống thép nặng như đá tảng này lên vai.',
  },
  dao_cong_hau_le: {
    id: 'dao_cong_hau_le',
    name: 'Đao Cong Hậu Lê',
    weaponClass: 'Đơn Đao Cong',
    damageMult: 1.06,
    postureMult: 1.02,
    reqStr: 11,
    reqDex: 14,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 5,
    speedMult: 1.12,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    price: 1300,
    slashColor: '#f87171',
    accent: '#e59866',
    description: 'Chiến đao một lưỡi uốn cong chuẩn mực thời Hậu Lê, chắn tay hình đĩa đồng và chuôi quấn dây đỏ.',
    lore: 'Binh khí phổ biến nhất của kỵ binh và bộ binh thời Lê sơ. Độ cong mềm mại gần mũi đao giúp nhát chém lướt ngọt qua giáp da, rút đao và thu đao chỉ trong chớp mắt.',
  },
  dai_dao_cong_lam_son: {
    id: 'dai_dao_cong_lam_son',
    name: 'Đại Đao Cong Lam Sơn',
    weaponClass: 'Đại Đao Chiến Trận',
    damageMult: 1.44,
    postureMult: 1.48,
    reqStr: 18,
    reqDex: 13,
    scaleStr: 'B',
    scaleDex: 'C',
    reachBonus: 14,
    speedMult: 0.85,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'dai_viet',
    price: 2400,
    slashColor: '#f97316',
    accent: '#f97316',
    description: 'Đại đao bản rộng bụng cong khắc khía sống đao cùng vòng đồng sau chuôi, chém quét tàn bạo.',
    lore: 'Rèn theo mẫu đao phá trận của nghĩa quân núi Lam Sơn năm xưa. Bản thép dày mở rộng ở phần mũi dồn trọn trọng lượng vào điểm va chạm, chém đứt cả cán giáo sắt.',
  },
  truong_dao_can_dai: {
    id: 'truong_dao_can_dai',
    name: 'Trường Đao Cán Dài',
    weaponClass: 'Trường Đao Cán Dài',
    damageMult: 1.22,
    postureMult: 1.32,
    reqStr: 15,
    reqDex: 14,
    scaleStr: 'C',
    scaleDex: 'C',
    reachBonus: 18,
    speedMult: 0.92,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    price: 1850,
    slashColor: '#ef4444',
    accent: '#e07a5f',
    description: 'Cán gỗ sơn then dài nối lưỡi đao thép cong rộng kèm chùm lông ngựa đỏ thẫm, khống chế tầm trung vượt trội.',
    lore: 'Binh khí trứ danh của đội cận vệ cấm quân. Chùm tua đỏ dưới cổ đao không chỉ để nhận diện giữa khói lửa mà còn che khuất hướng ra đòn khiến địch thủ khó lòng đỡ gạt.',
  },
  dai_phu_son_cuoc: {
    id: 'dai_phu_son_cuoc',
    name: 'Đại Phủ Sơn Cước',
    weaponClass: 'Chiến Phủ Hai Tay',
    damageMult: 1.52,
    postureMult: 1.65,
    reqStr: 19,
    reqDex: 9,
    scaleStr: 'A',
    scaleDex: 'D',
    reachBonus: 10,
    speedMult: 0.8,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'dai_viet',
    price: 2200,
    slashColor: '#cbd5e1',
    accent: '#94a3b8',
    description: 'Rìu chiến bán nguyệt đầu sắt đen dày đặc gắn cán gỗ tần bì gia cố đai sắt, chuyên nghiền nát nội lực.',
    lore: 'Lưỡi phủ nặng trịch rèn từ sắt núi vùng Tây Bắc, vốn dùng để đốn hạ cổ mộc hóa tinh trong rừng sâu. Một cú bổ từ trên cao đủ khiến yêu ma khổng lồ phải quỵ gối.',
  },
  truong_thuong_bach_dang: {
    id: 'truong_thuong_bach_dang',
    name: 'Trường Thương Bạch Đằng',
    weaponClass: 'Trường Thương Hai Tay',
    damageMult: 1.12,
    postureMult: 1.14,
    reqStr: 11,
    reqDex: 16,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 24,
    speedMult: 1.08,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    price: 1650,
    slashColor: '#fca5a5',
    accent: '#f87171',
    description: 'Ngọn thương siêu dài mũi lá liễu thép sáng, cổ bọc đồng vàng và tua đỏ rực, đâm xuyên từ khoảng cách cực xa.',
    lore: 'Phỏng theo binh khí thủy quân trên dòng Bạch Đằng giang. Thân thương dài thẳng tắp và dẻo dai, cho phép võ giả tung mũi đâm chí mạng trước khi đối thủ kịp áp sát.',
  },
  song_chuy_dong_co: {
    id: 'song_chuy_dong_co',
    name: 'Song Chùy Đồng Cổ',
    weaponClass: 'Song Chùy Hai Tay',
    damageMult: 1.18,
    postureMult: 1.38,
    reqStr: 16,
    reqDex: 11,
    scaleStr: 'B',
    scaleDex: 'D',
    reachBonus: 2,
    speedMult: 0.94,
    gripStyle: 'dual_wield',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'dai_viet',
    price: 1900,
    slashColor: '#eab308',
    accent: '#eab308',
    description: 'Cặp chùy đồng cổ có múi khía cầm đủ cả hai tay trái và phải, dồn dập đập nát giáp trụ và thế phòng thủ.',
    lore: 'Đúc từ đồng thau pha thiếc theo cổ pháp Đông Sơn, trên đầu chùy còn hằn hoa văn tia mặt trời. Khi vung cả song chùy liên tiếp, từng hồi va đập vang rền tựa trống trận.',
  },

  // =====================================================================
  // B. BINH KHÍ NGOẠI BANG DU NHẬP (4 MÓN TẠI LÒ RÈN LÃO TƯỢNG THẦN)
  // =====================================================================
  trong_kiem_claymore: {
    id: 'trong_kiem_claymore',
    name: 'Trọng Kiếm Claymore',
    weaponClass: 'Trọng Kiếm Âu Châu',
    damageMult: 1.32,
    postureMult: 1.44,
    reqStr: 18,
    reqDex: 12,
    scaleStr: 'B',
    scaleDex: 'C',
    reachBonus: 16,
    speedMult: 0.86,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'ngoai_bang',
    price: 2500,
    slashColor: '#cbd5e1',
    accent: '#93c5fd',
    description: 'Đại kiếm hai tay xứ Bắc Âu với chắn tay chữ V chếch xuống kết thúc bằng bốn lá sắt và đốc quấn da.',
    lore: 'Trôi dạt vào thương cảng Phố Hiến theo một chiến thuyền gặp bão phương Tây rồi được Lão Tượng Thần phục chế. Tầm chém quét rộng và đòn đâm thẳng đều uy mãnh phi thường.',
  },
  doan_kiem_rapier: {
    id: 'doan_kiem_rapier',
    name: 'Đoản Kiếm Rapier',
    weaponClass: 'Thích Kiếm Âu Châu',
    damageMult: 1.04,
    postureMult: 0.94,
    reqStr: 9,
    reqDex: 17,
    scaleStr: 'D',
    scaleDex: 'A',
    reachBonus: 11,
    speedMult: 1.24,
    gripStyle: 'rapier',
    archetype: 'rapier',
    archetypeLabel: 'Đoản Kiếm',
    origin: 'ngoai_bang',
    price: 1950,
    slashColor: '#e0f2fe',
    accent: '#7dd3fc',
    description: 'Lưỡi thích kiếm mảnh như kim cùng hộ thủ lồng sắt uốn lượn tinh xảo, tung loạt đâm xuyên chớp nhoáng.',
    lore: 'Bảo kiếm hộ thân của một kiếm khách Tây Dương lưu lạc đất Nam. Thân thép mảnh khảnh nhưng đàn hồi lạ thường, chuyên tìm kẽ hở giáp trụ mà đâm xuyên trong tích tắc.',
  },
  thai_dao_uchigatana: {
    id: 'thai_dao_uchigatana',
    name: 'Thái Đao Uchigatana',
    weaponClass: 'Thái Đao Đông Doanh',
    damageMult: 1.14,
    postureMult: 1.08,
    reqStr: 11,
    reqDex: 16,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 10,
    speedMult: 1.16,
    gripStyle: 'one_hand',
    archetype: 'katana',
    archetypeLabel: 'Thái Đao',
    origin: 'ngoai_bang',
    price: 2100,
    slashColor: '#f1f5f9',
    accent: '#e2e8f0',
    description: 'Thái đao Đông Doanh lưỡi thon cong sắc lạnh, chuôi quấn dây đen hình trám và chắn tay tròn bằng sắt.',
    lore: 'Được rèn gấp thép nhiều lớp theo bí pháp xứ Phù Tang, đường vân tôi lửa chạy dọc lưỡi đao sắc như nước thu. Nhịp chém nhanh gọn, lạnh lùng và đầy chuẩn xác.',
  },
  truong_thai_dao_washing_pole: {
    id: 'truong_thai_dao_washing_pole',
    name: 'Trường Thái Đao Washing Pole',
    weaponClass: 'Trường Thái Đao (Nodachi)',
    damageMult: 1.22,
    postureMult: 1.18,
    reqStr: 14,
    reqDex: 19,
    scaleStr: 'D',
    scaleDex: 'A',
    reachBonus: 26,
    speedMult: 1.04,
    gripStyle: 'long_katana',
    archetype: 'katana',
    archetypeLabel: 'Thái Đao',
    origin: 'ngoai_bang',
    price: 2900,
    slashColor: '#f8fafc',
    accent: '#fde68a',
    description: 'Thanh Trường Thái Đao dài dị thường tựa cây sào phơi, lưỡi mảnh vươn xa vượt trội mọi đao kiếm thông thường.',
    lore: 'Kỳ binh huyền thoại đến từ phương Đông, dài quá thân người đến mức tưởng chừng không thể vung nổi. Nhưng trong tay bậc thầy Khéo Léo, mỗi nhát chém kéo dài quét sạch kẻ thù từ xa tít.',
  },
  than_kich_tran_thuy: {
    id: 'than_kich_tran_thuy',
    name: 'Thần Kích Trấn Thủy',
    weaponClass: 'Thần Kích Đinh Ba · Đúc Linh Hồn',
    damageMult: 1.17,
    postureMult: 1.12,
    reqStr: 15,
    reqDex: 17,
    reqInt: 16,
    scaleStr: 'C',
    scaleDex: 'B',
    scaleInt: 'B',
    reachBonus: 22,
    speedMult: 0.98,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    slashColor: '#22d3ee',
    accent: '#67e8f9',
    description:
      'Thần kích đinh ba đúc từ Tàn Tro Thủy Tinh, ba mũi thương đồng ngọc bích cuộn trào thủy khí thâm trầm có thể xẻ đôi cuồng lưu và chấn vỡ thế thủ kẻ địch từ tầm xa.',
    lore: 'Tương truyền là binh khí trấn hải của vị Long Vương vùng cửa biển trước khi sa vào hắc ám. Qua tay Lão Tượng Thần tôi luyện cùng Than Hồng Ngàn Năm, tà khí đã lắng xuống chỉ còn lại uy lực khuấy biển dời sông.',
  },
  truong_thuong_thiet_hoa: {
    id: 'truong_thuong_thiet_hoa',
    name: 'Trường Thương Thiết Hỏa – Xích Long',
    weaponClass: 'Trường Thương Hỏa Thép',
    damageMult: 1.09,
    postureMult: 1.06,
    reqStr: 15,
    reqDex: 16,
    scaleStr: 'C',
    scaleDex: 'A',
    reachBonus: 24,
    speedMult: 1.0,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    slashColor: '#f97316',
    accent: '#fb923c',
    description:
      'Ngọn trường thương thiết hỏa trấn giữ Mộ Cổ Tướng Quân, mũi thương chạm hình Xích Long luôn nung đỏ dương hỏa khiến từng đường đâm xuyên để lại tàn lửa thiêu đốt.',
    lore: 'Binh khí bảo vệ lăng tẩm của vị danh tướng Đại Việt xưa trong Hầm Tro Ngàn Năm. Sau bao thế kỷ nằm cạnh lò than đá ong, cốt thép thân thương đã thấm trọn hỏa khí thuần dương, mỗi nhát đâm vút đi tựa rồng đỏ phóng lửa giữa màn đêm.',
  },
  thien_thanh_phap_kiem: {
    id: 'thien_thanh_phap_kiem',
    name: 'Thiên Thanh Pháp Kiếm',
    weaponClass: 'Pháp Kiếm Linh Căn',
    damageMult: 1.06,
    postureMult: 1.0,
    reqStr: 9,
    reqDex: 10,
    reqInt: 18,
    scaleStr: 'E',
    scaleDex: 'D',
    scaleInt: 'A',
    maxScaleInt: 'S',
    reachBonus: 9,
    speedMult: 1.08,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    price: 1600,
    slashColor: '#38bdf8',
    accent: '#7dd3fc',
    description:
      'Thanh pháp kiếm rèn từ ngọc thạch thiên thanh và hàn thiết núi Tản, cộng hưởng trực tiếp theo Linh Căn mà chẳng hao Linh Lực khi đánh thường [J]; Đánh Mạnh [U] phóng luồng kiếm khí thiên thanh cắt ngang tầm trung.',
    lore: 'Tương truyền được đạo gia phương Nam luyện thành trên đỉnh Ba Vì dưới ánh trăng thu để trừ tà mà không cần nặng nề binh giáp. Thân kiếm nhẹ bẫng như sương mai, hễ người cầm hội tụ linh khí liền tỏa hàn quang xanh biếc.',
  },
};

export function getWeaponArchetype(weaponId: WeaponId): WeaponArchetype {
  return WEAPON_DEFINITIONS[weaponId]?.archetype ?? 'balanced_blade';
}

// 6 Distinct Weapon Archetype Movesets (Combo J1->J2->J3 + Heavy [U])
export function getWeaponAttackMoveSpec(
  weaponId: WeaponId,
  comboStep: 1 | 2 | 3,
  isHeavy: boolean,
): WeaponAttackMoveSpec {
  const archetype = getWeaponArchetype(weaponId);
  const isWashingPole = weaponId === 'truong_thai_dao_washing_pole';
  const isSpear =
    weaponId === 'truong_thuong_bach_dang' ||
    weaponId === 'than_kich_tran_thuy' ||
    weaponId === 'truong_thuong_thiet_hoa';

  switch (archetype) {
    case 'katana': {
      const washingPoleReach = isWashingPole ? 1.45 : 1.08;
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'dash_horizontal',
          moveLabel: 'Lướt Chém Ngang Tầm Xa',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: isWashingPole ? 255 : 235,
          staminaCost: 30,
          reachMult: washingPoleReach,
          damageMult: 1.12,
          postureMult: 1.1,
          knockbackX: 115,
          spawnAfterimage: true,
          windupDurationSec: 0.46,
          strikeDurationSec: 0.36,
        };
      }
      if (comboStep === 1) {
        return {
          archetype,
          moveKind: 'iaijutsu_draw',
          moveLabel: 'Cư Hợp Trảm',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 98,
          staminaCost: 12,
          reachMult: isWashingPole ? 1.38 : 1.05,
          damageMult: 1.04,
          postureMult: 1.0,
        };
      }
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'vertical_down',
          moveLabel: 'Trực Trảm Bổ Dọc',
          slashStyle: 'vertical_arc',
          stepImpulseX: 60,
          staminaCost: 13,
          reachMult: isWashingPole ? 1.32 : 1.0,
          damageMult: 1.06,
          postureMult: 1.05,
        };
      }
      return {
        archetype,
        moveKind: 'double_cross',
        moveLabel: 'Song Trảm Chéo Ngang',
        slashStyle: 'horizontal_double',
        stepImpulseX: 92,
        staminaCost: 17,
        reachMult: isWashingPole ? 1.42 : 1.08,
        damageMult: 0.62, // Hits TWICE for 1.24x total rapid double cross-slash!
        postureMult: 0.68,
        doubleHit: true,
      };
    }

    case 'greatsword': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'earth_smash',
          moveLabel: 'Bổ Chấn Địa Long Trời',
          slashStyle: 'vertical_arc',
          stepImpulseX: 118,
          staminaCost: 38,
          reachMult: 1.22,
          damageMult: 1.18,
          postureMult: 1.55,
          knockbackX: 165,
          groundSlamDust: true,
          windupDurationSec: 0.68,
          strikeDurationSec: 0.44,
        };
      }
      if (comboStep === 1) {
        return {
          archetype,
          moveKind: 'horizontal_slash',
          moveLabel: 'Quét Ngang Trọng Lực',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 56,
          staminaCost: 16,
          reachMult: 1.16,
          damageMult: 1.05,
          postureMult: 1.18,
        };
      }
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'horizontal_reverse',
          moveLabel: 'Quét Ngang Nghịch Đao',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 64,
          staminaCost: 17,
          reachMult: 1.18,
          damageMult: 1.08,
          postureMult: 1.22,
        };
      }
      return {
        archetype,
        moveKind: 'overhead_slam',
        moveLabel: 'Bổ Dọc Nghiền Nát',
        slashStyle: 'vertical_arc',
        stepImpulseX: 88,
        staminaCost: 22,
        reachMult: 1.14,
        damageMult: 1.14,
        postureMult: 1.38,
        groundSlamDust: true,
      };
    }

    case 'polearm': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'spin_360_sweep',
          moveLabel: 'Quét Ngang 360° Toàn Vòng',
          slashStyle: 'spin_360',
          stepImpulseX: 55,
          staminaCost: 34,
          reachMult: 1.24,
          damageMult: 1.08,
          postureMult: 1.28,
          is360: true,
          knockbackX: 215,
          windupDurationSec: 0.52,
          strikeDurationSec: 0.42,
        };
      }
      if (isSpear) {
        // Trường Thương Bạch Đằng: 3 Long-Range Horizontal Thrusts!
        return {
          archetype,
          moveKind: 'thrust',
          moveLabel:
            comboStep === 1
              ? 'Trường Thương Đâm Thẳng'
              : comboStep === 2
                ? 'Liên Hoàn Đâm Xuyên'
                : 'Độc Long Phá Trận',
          slashStyle: 'thrust_cone',
          stepImpulseX: comboStep === 3 ? 112 : 68,
          staminaCost: comboStep === 3 ? 18 : 12,
          reachMult: comboStep === 3 ? 1.34 : 1.22,
          damageMult: comboStep === 3 ? 1.1 : 1.0,
          postureMult: 1.06,
        };
      }
      // Trường Đao Cán Dài: Wide Horizontal Pole-Sweeps & Thrusts!
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'thrust',
          moveLabel: 'Trường Đao Đâm Xuyên',
          slashStyle: 'thrust_cone',
          stepImpulseX: 84,
          staminaCost: 14,
          reachMult: 1.25,
          damageMult: 1.06,
          postureMult: 1.08,
        };
      }
      return {
        archetype,
        moveKind: comboStep === 1 ? 'horizontal_slash' : 'horizontal_reverse',
        moveLabel: comboStep === 1 ? 'Quét Ngang Cán Dài' : 'Hồi Mã Quét Ngang',
        slashStyle: 'horizontal_ellipse',
        stepImpulseX: comboStep === 3 ? 96 : 64,
        staminaCost: comboStep === 3 ? 19 : 14,
        reachMult: 1.2,
        damageMult: 1.05,
        postureMult: 1.15,
      };
    }

    case 'blunt_flurry': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'leap_blunt_slam',
          moveLabel: 'Nhảy Bổ Đập Choáng',
          slashStyle: 'vertical_arc',
          stepImpulseX: 158,
          leapVy: -178,
          staminaCost: 34,
          reachMult: 1.12,
          damageMult: 1.1,
          postureMult: 1.52,
          knockbackX: 135,
          stunSec: 0.95,
          groundSlamDust: true,
          windupDurationSec: 0.44,
          strikeDurationSec: 0.46,
        };
      }
      if (comboStep === 1) {
        return {
          archetype,
          moveKind: 'horizontal_slash',
          moveLabel: 'Vụt Ngang Phá Thế',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 66,
          staminaCost: 12,
          reachMult: 1.06,
          damageMult: 0.98,
          postureMult: 1.35,
        };
      }
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'horizontal_reverse',
          moveLabel: 'Vụt Ngược Chấn Lực',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 74,
          staminaCost: 12,
          reachMult: 1.08,
          damageMult: 1.0,
          postureMult: 1.38,
        };
      }
      return {
        archetype,
        moveKind: 'double_cross',
        moveLabel: 'Liên Hoàn Vụt Ngang',
        slashStyle: 'horizontal_double',
        stepImpulseX: 92,
        staminaCost: 16,
        reachMult: 1.1,
        damageMult: 0.62, // 2 rapid blunt strikes draining massive posture!
        postureMult: 0.88,
        doubleHit: true,
      };
    }

    case 'rapier': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'counter_piercing_lunge',
          moveLabel: 'Đột Kích Xuyên Phá',
          slashStyle: 'thrust_cone',
          stepImpulseX: 252,
          staminaCost: 24,
          reachMult: 1.34,
          damageMult: 1.12,
          postureMult: 1.05,
          guardPierceBonus: 0.3,
          counterDamageMult: 1.45,
          spawnAfterimage: true,
          windupDurationSec: 0.38,
          strikeDurationSec: 0.34,
        };
      }
      return {
        archetype,
        moveKind: 'needle_thrust',
        moveLabel:
          comboStep === 1
            ? 'Nhất Châm Xuyên Giáp'
            : comboStep === 2
              ? 'Nhị Châm Liên Kích'
              : 'Tam Châm Phá Tuyệt',
        slashStyle: 'thrust_cone',
        stepImpulseX: comboStep === 3 ? 98 : 66,
        staminaCost: comboStep === 3 ? 11 : 8, // Ultra-low stamina cost!
        reachMult: comboStep === 3 ? 1.24 : 1.14,
        damageMult: comboStep === 3 ? 1.06 : 0.96,
        postureMult: 0.92,
      };
    }

    case 'balanced_blade':
    default: {
      if (isHeavy) {
        return {
          archetype: 'balanced_blade',
          moveKind: 'armor_piercing_thrust',
          moveLabel: 'Đâm Xuyên Phá Giáp',
          slashStyle: 'thrust_cone',
          stepImpulseX: 198,
          staminaCost: 32,
          reachMult: 1.22,
          damageMult: 1.14,
          postureMult: 1.22,
          guardPierceBonus: 0.32,
          knockbackX: 130,
          windupDurationSec: 0.54,
          strikeDurationSec: 0.38,
        };
      }
      if (comboStep === 1) {
        return {
          archetype: 'balanced_blade',
          moveKind: 'horizontal_slash',
          moveLabel: 'Hoành Trảm (Chém Ngang)',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 64,
          staminaCost: 13,
          reachMult: 1.06,
          damageMult: 1.0,
          postureMult: 1.0,
        };
      }
      if (comboStep === 2) {
        return {
          archetype: 'balanced_blade',
          moveKind: 'diagonal_up',
          moveLabel: 'Chém Chéo Hất Ngược',
          slashStyle: 'diagonal_up',
          stepImpulseX: 58,
          staminaCost: 13,
          reachMult: 1.02,
          damageMult: 1.02,
          postureMult: 1.04,
        };
      }
      return {
        archetype: 'balanced_blade',
        moveKind: 'spin_horizontal',
        moveLabel: 'Xoay Người Chém Ngang',
        slashStyle: 'spin_360',
        stepImpulseX: 112,
        staminaCost: 19,
        reachMult: 1.18,
        damageMult: 1.08,
        postureMult: 1.16,
      };
    }
  }
}

export const WEAPON_ORDER: WeaponId[] = [
  'huyet_linh_dao',
  'muoi_dong_vong_tinh',
  'huyet_nha_dao',
  'song_phu_loi_nguc',
  'truong_con_go_lim',
  'te_mi_con_boc_dong',
  'truong_kiem_thang_long',
  'sieu_truong_kiem_tran_quoc',
  'dao_cong_hau_le',
  'dai_dao_cong_lam_son',
  'truong_dao_can_dai',
  'dai_phu_son_cuoc',
  'truong_thuong_bach_dang',
  'song_chuy_dong_co',
  'trong_kiem_claymore',
  'doan_kiem_rapier',
  'thai_dao_uchigatana',
  'truong_thai_dao_washing_pole',
  'than_kich_tran_thuy',
  'truong_thuong_thiet_hoa',
  'thien_thanh_phap_kiem',
];

export const SHOP_WEAPON_ORDER: WeaponId[] = [
  'thien_thanh_phap_kiem',
  'truong_con_go_lim',
  'te_mi_con_boc_dong',
  'truong_kiem_thang_long',
  'sieu_truong_kiem_tran_quoc',
  'dao_cong_hau_le',
  'dai_dao_cong_lam_son',
  'truong_dao_can_dai',
  'dai_phu_son_cuoc',
  'truong_thuong_bach_dang',
  'song_chuy_dong_co',
  'trong_kiem_claymore',
  'doan_kiem_rapier',
  'thai_dao_uchigatana',
  'truong_thai_dao_washing_pole',
];

export const RANGED_WEAPON_DEFINITIONS: Record<RangedWeaponId, RangedWeaponDefinition> = {
  sung_hoa_mai: {
    id: 'sung_hoa_mai',
    name: 'Súng Hỏa Mai',
    weaponClass: 'Hỏa Khí Nhẹ · Phản Đòn',
    rangedKind: 'flintlock',
    canGunParry: true,
    manaCost: GUN_MANA_COST,
    cooldown: GUN_COOLDOWN_SEC,
    baseDamage: GUN_BASE_DAMAGE,
    postureDamage: 16,
    projectileKind: 'flintlock_bullet',
    projectileSpeed: 560,
    reqStr: 10,
    reqDex: 10,
    scaleStr: '-',
    scaleDex: 'C',
    scaleInt: 'C',
    accent: '#ffd27d',
    description:
      'Binh khí viễn chiến duy nhất có thể khai hỏa Phản Đòn trong chớp mắt, đánh choáng tức thì kẻ địch đang vung đòn; cộng hưởng cùng Khéo Léo lẫn Linh Căn và chấn phá mạnh Nội Lực khi bắn cắt đòn địch.',
    lore: 'Khẩu hỏa mai nòng sắt ngắn rèn theo kiểu Đại Việt do Linh Hồn Kỵ Sĩ Vô Danh trao lại. Viên đạn linh hỏa bắn ra gọn ghẽ theo nhịp tâm ý, sinh ra để cắt đứt thế tấn công hung hãn của yêu tà.',
  },
  cung_sung_trau: {
    id: 'cung_sung_trau',
    name: 'Cung Sừng Trâu Đại Việt',
    weaponClass: 'Chiến Cung · Không Phản Đòn',
    rangedKind: 'bow',
    canGunParry: false,
    manaCost: 20,
    cooldown: 0.68,
    baseDamage: 66,
    postureDamage: 26,
    projectileKind: 'player_arrow',
    projectileSpeed: 420,
    projectileGravity: 280,
    reqStr: 11,
    reqDex: 14,
    scaleStr: 'D',
    scaleDex: 'B',
    price: 1450,
    accent: '#f5b041',
    description:
      'Không Thể Phản Đòn · Phóng mũi tên gỗ bọc thép theo đường cong sắc bén, uy lực vượt xa hỏa mai thông thường và đặc biệt tương hợp với bậc cao thủ Khéo Léo.',
    lore: 'Cánh cung ghép từ sừng trâu nước đàn hồi kết hợp gân hươu rừng Tản Viên. Từng tiếng dây cung bật lên gọn ghẽ, phóng mũi tên bay vút xé gió xuyên thủng giáp địch.',
  },
  truong_cung_san_yeu: {
    id: 'truong_cung_san_yeu',
    name: 'Trường Cung Săn Yêu',
    weaponClass: 'Trọng Cung Xuyên Thấu · Không Phản Đòn',
    rangedKind: 'bow',
    canGunParry: false,
    manaCost: 24,
    cooldown: 0.86,
    baseDamage: 88,
    postureDamage: 40,
    projectileKind: 'player_heavy_arrow',
    projectileSpeed: 490,
    projectileGravity: 210,
    piercing: true,
    knockback: 45,
    reqStr: 16,
    reqDex: 16,
    scaleStr: 'C',
    scaleDex: 'B',
    price: 2250,
    accent: '#6ee7b7',
    description:
      'Không Thể Phản Đòn · Bắn tiễn thép lớn xuyên thấu nhiều kẻ địch liên tiếp theo quỹ đạo vòng cung căng mạnh, sức xuyên phá kinh người.',
    lore: 'Cây trường cung cao quá đầu người của thợ săn yêu thú núi Ba Vì. Lực kéo nặng nề đòi hỏi cả Sức Mạnh lẫn Khéo Léo, nhưng mũi tên rèn thép phóng ra có thể xuyên liền hai thân giáp.',
  },
  sung_hoa_mai_nong_dai: {
    id: 'sung_hoa_mai_nong_dai',
    name: 'Súng Hỏa Mai Nòng Dài (Thần Công Cá Nhân)',
    weaponClass: 'Trọng Hỏa Mai · Không Phản Đòn',
    rangedKind: 'arquebus',
    canGunParry: false,
    manaCost: 26,
    cooldown: 1.05,
    baseDamage: 102,
    postureDamage: 54,
    projectileKind: 'heavy_slug',
    projectileSpeed: 540,
    knockback: 95,
    reqStr: 15,
    reqDex: 14,
    scaleStr: 'C',
    scaleDex: 'B',
    price: 2600,
    accent: '#fb923c',
    description:
      'Không Thể Phản Đòn · Nòng hỏa mai siêu dài bắn viên đạn chì hạng nặng kéo vệt khói dày, đẩy lùi mãnh liệt và mang sức công phá kinh thiên động địa.',
    lore: 'Cải tiến từ thần cơ hỏa sang thời Hồ – Lê, nòng đồng dài gần sáu thước nén gấp đôi thuốc súng. Mỗi phát nổ rung chuyển mặt đất, thổi bay hàng phòng ngự của tà binh từ tầm xa.',
  },
  sung_hai_nong_tay_duong: {
    id: 'sung_hai_nong_tay_duong',
    name: 'Súng Hỏa Mai Hai Nòng Tây Dương',
    weaponClass: 'Song Nòng Hạng Nặng · Không Phản Đòn',
    rangedKind: 'arquebus',
    canGunParry: false,
    manaCost: 30,
    cooldown: 1.25,
    baseDamage: 62,
    postureDamage: 38,
    projectileKind: 'heavy_slug',
    projectileSpeed: 510,
    projectileCount: 2,
    knockback: 115,
    reqStr: 17,
    reqDex: 15,
    scaleStr: 'C',
    scaleDex: 'B',
    price: 3200,
    accent: '#f87171',
    description:
      'Không Thể Phản Đòn · Song nòng đồng thời khai hỏa loạt đạn chì hạng nặng cùng luồng khói lửa cuồng bạo, sức công phá hủy diệt kèm lực hất văng kinh hồn.',
    lore: 'Khẩu súng hai nòng hạng nặng chế tác bởi thợ súng Bồ Đào Nha từng ghé thương cảng Đại Việt, được Lão Tượng Thần gia cố thêm nòng thép thần thiết để bắn đạn chì phá giáp yêu ma.',
  },
};

export const RANGED_WEAPON_ORDER: RangedWeaponId[] = [
  'sung_hoa_mai',
  'cung_sung_trau',
  'truong_cung_san_yeu',
  'sung_hoa_mai_nong_dai',
  'sung_hai_nong_tay_duong',
];

export const SHOP_RANGED_ORDER: RangedWeaponId[] = [
  'cung_sung_trau',
  'truong_cung_san_yeu',
  'sung_hoa_mai_nong_dai',
  'sung_hai_nong_tay_duong',
];

export const SPELL_DEFINITIONS: Record<SpellId, SpellDefinition> = {
  bua_hoa_nguc: {
    id: 'bua_hoa_nguc',
    name: 'Bùa Hỏa Ngục',
    school: 'Hỏa Đạo Phù Lục',
    reqInt: 0,
    manaCost: 28,
    cooldown: 0.95,
    baseDamage: 16,
    postureDamage: 12,
    accent: '#ff6a2b',
    description:
      'Phóng lá phù chu sa cháy nhẹ theo gió, gieo ngọn lửa dương cương âm ỉ đốt cháy cỏ cây khô cùng huyết nhục.',
    lore: 'Lá bùa giấy vàng vẽ bằng chu sa cổ do Ông Lão Quét Lá bí ẩn trao lại nơi bậc thềm Nam Thiên Môn. Lửa phù tuy khiêm nhường, chẳng sánh nổi liệt diễm thiên đình, song đủ sức bén vào cành khô rễ mục giữa chốn u minh.',
  },
  bua_vong_tinh: {
    id: 'bua_vong_tinh',
    name: 'Bùa Vong Tình',
    school: 'U Minh Sương Thuật',
    reqInt: 16,
    manaCost: 24,
    cooldown: 0.9,
    baseDamage: 26,
    postureDamage: 62,
    accent: '#4ade80',
    description: 'Thả làn sương lục bích Vong Tình làm kẻ địch trì trệ và sụp đổ thế phòng ngự nhanh chóng.',
    lore: 'Luyện hóa từ làn khói lạnh nơi vạc canh Mạnh Bà. Kẻ trúng phải màn sương lục sẽ rơi vào cơn mê man thoáng chốc, tay chân rã rời không còn giữ nổi thế thủ trước lưỡi đao.',
  },
  hoa_nguc_xung_kich: {
    id: 'hoa_nguc_xung_kich',
    name: 'Hỏa Ngục Xung Kích',
    school: 'Huyết Hỏa Độn Pháp',
    reqInt: 18,
    manaCost: 28,
    cooldown: 1.05,
    baseDamage: 52,
    postureDamage: 38,
    accent: '#fb7185',
    description: 'Hóa thân thành vệt huyết hỏa lao vút về phía trước, thiêu rụi mọi yêu tà chắn lối.',
    lore: 'Bí thuật mô phỏng bước phi nước đại rực lửa của Huyết Mã nơi đáy sông Địa Ngục. Trong chớp mắt, kiếm sĩ bọc mình trong liệt diễm đỏ thẫm rồi xuyên thủng hàng ngũ địch như mũi tên lửa.',
  },
  thien_loi_giang_the: {
    id: 'thien_loi_giang_the',
    name: 'Thiên Lôi Giáng Thế',
    school: 'Hắc Kim Lôi Pháp',
    reqInt: 20,
    manaCost: 34,
    cooldown: 1.35,
    baseDamage: 72,
    postureDamage: 56,
    accent: '#c084fc',
    description: 'Triệu gọi cột hắc kim thiên lôi từ tầng mây giáng thẳng xuống đầu kẻ địch phía trước.',
    lore: 'Thần lôi từng trấn giữ Nam Thiên Môn nay bị phong ấn vào phù ấn hắc kim bởi bàn tay Lão Tượng Thần. Khi niệm chú, tầng không lập tức rền vang và một tia sét đen vàng xé mây bổ xuống.',
  },
  thuy_long_cuong_no: {
    id: 'thuy_long_cuong_no',
    name: 'Thủy Long Cuồng Nộ',
    school: 'Hải Triều Long Pháp',
    reqInt: 22,
    manaCost: 34,
    cooldown: 1.25,
    baseDamage: 76,
    postureDamage: 60,
    accent: '#22d3ee',
    description:
      'Triệu gọi thủy long ngọc bích cuộn trào lao vút về phía trước, càn quét yêu tà và đánh tan thế thủ trong luồng sóng dữ.',
    lore: 'Đạo pháp cổ xưa kết tụ từ Tàn Tro Thủy Tinh dưới lòng đầm Bạch Đằng. Dòng linh thủy mang theo cơn thịnh nộ nghìn năm của Long Vương, hóa thành đầu rồng nước nuốt chửng kẻ cản đường.',
  },
  kim_cang_phu: {
    id: 'kim_cang_phu',
    name: 'Kim Cang Hộ Thể Phù',
    school: 'Đạo Gia Hộ Thể Phù',
    reqInt: 12,
    manaCost: 24,
    cooldown: 1.1,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#f5b83d',
    description:
      'Tụng quyết khai mở chuông vàng Kim Cang bao bọc quanh thân, tiêu giảm đáng kể trọng thương từ đòn đánh của yêu ma và giữ vững thân pháp không bị xô ngã trước những cú chém thường.',
    lore: 'Đạo phù vẽ bằng phấn vàng trên lụa mộc của bậc chân nhân thời Lê trung hưng, cất giấu nơi gác chuông cổ trầm mình giữa biển nước. Hễ dẫn chân khí niệm chú, hư ảnh chuông đồng Kim Cang lập tức hiện hình che chở nhục thân trước đao kiếm.',
  },
  than_hanh_phu: {
    id: 'than_hanh_phu',
    name: 'Thần Hành Phong Phù',
    school: 'Dân Gian Độn Phong Phù',
    reqInt: 11,
    manaCost: 20,
    cooldown: 0.95,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#34d399',
    description:
      'Dán lá phong phù vào ống chân để mượn ngọn gió ngàn sơn cước, khiến bước chạy nhẹ tênh như chim én, thân pháp né tránh linh hoạt vượt bậc và phục hồi thể lực mau lẹ.',
    lore: 'Lá phù cổ truyền trong giới đạo sĩ và nghĩa binh đất Bắc, vẽ bằng mực tùng yên pha sương mai trên giấy dó mỏng. Tương truyền kẻ dán phù này dưới gót giày có thể đạp sóng lướt gió, băng qua bãi cọc trùng điệp trong chớp mắt.',
  },
  tran_ta_chu: {
    id: 'tran_ta_chu',
    name: 'Trấn Tà Chu Sa Chú',
    school: 'Chu Sa Trừ Tà Phù',
    reqInt: 16,
    manaCost: 24,
    cooldown: 0.85,
    baseDamage: 34,
    postureDamage: 72,
    accent: '#ef4444',
    description:
      'Phóng đạo ấn chu sa rực đỏ xé tan màn âm khí, giáng lực chấn động cực mạnh làm sụp đổ Nội Lực địch thủ và khu trục dữ dội các loài Âm Linh, Oan Hồn cùng tà ma cõi tối.',
    lore: 'Pháp ấn trừ tà lâu đời của pháp sư Đại Việt, điểm mực chu sa trộn tro hương miếu cổ lên lá phù đỏ thắm. Khi xuất ấn giữa chốn đầm lầy âm u, luồng chính khí đỏ rực nổ vang khiến oan hồn tán loạn, thế thủ tan tành.',
  },
  thach_cam_chan_hon: {
    id: 'thach_cam_chan_hon',
    name: 'Thạch Cầm Chấn Hồn Khúc',
    school: 'Cổ Nhạc Ngũ Cung',
    reqInt: 18,
    manaCost: 26,
    cooldown: 1.05,
    baseDamage: 38,
    postureDamage: 82,
    accent: '#2dd4bf',
    description:
      'Khởi phát luồng sóng âm đàn đá lan tỏa bốn phía, đẩy lùi mọi kẻ địch áp sát, đánh rúng động nặng nề Nội Lực đối phương đồng thời gột sạch độc khí Ăn Mòn Hắc Thủy quanh thân.',
    lore: 'Tuyệt khúc trấn thủy truyền từ bàn tay Mạc Thanh Âm nơi hang đá cổ. Tiếng vang thuần khiết của thanh đá ngàn năm không chỉ làm tan tác đội hình yêu ma mà còn khuấy sạch lớp chướng thủy bám lấy gân cốt.',
  },
  thanh_tam_tinh_thuy: {
    id: 'thanh_tam_tinh_thuy',
    name: 'Thanh Tâm Tĩnh Thủy Khúc',
    school: 'Cổ Nhạc Dưỡng Linh',
    reqInt: 11,
    manaCost: 18,
    cooldown: 1.25,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#67e8f9',
    description:
      'Ngân lên khúc cầm tĩnh lặng giúp tức thì hóa giải mọi tai ách độc chướng, bỏng lửa hay mù mờ tâm trí đang đeo bám, đồng thời khơi dòng linh khí ngọc bích hồi tụ Linh Lực dồi dào.',
    lore: 'Khúc nhạc cung đình từng được tấu lên bên hồ sen trước buổi chầu sớm để gột rửa bụi trần. Giữa cõi dương gian ngập tràn tà khí, một hồi thanh âm trong trẻo đủ sức đưa tâm thần trở lại an nhiên.',
  },
  thiet_bo_sam_phu: {
    id: 'thiet_bo_sam_phu',
    name: 'Thiết Bố Sam Đạo Phù',
    school: 'Đạo Gia Trấn Thế Phù',
    reqInt: 12,
    manaCost: 24,
    cooldown: 1.15,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#fbbf24',
    description:
      'Dán lá cổ phù luyện cốt giúp thân hình vững chãi như bàn thạch, củng cố thế phòng ngự bền bỉ, giảm mạnh hao tổn Nội Lực khi đỡ đòn và trụ vững trước những cú đánh dồn dập.',
    lore: 'Bí phù hộ thân được các võ sư và nhạc quan giữ miếu truyền lại từ thời thịnh trị. Khi linh khí thấm vào cân cốt, người cầm đao có thể đứng sừng sững giữa cơn sóng dữ chẳng mảy may lay chuyển.',
  },
  hoa_vu_ho_than_chu: {
    id: 'hoa_vu_ho_than_chu',
    name: 'Hỏa Vũ Hộ Thân Chú',
    school: 'Đạo Gia Hộ Hỏa Pháp',
    reqInt: 13,
    manaCost: 24,
    cooldown: 1.4,
    baseDamage: 18,
    postureDamage: 12,
    accent: '#fb923c',
    description:
      'Triệu hồi vòng tia lửa dương hỏa xoay quanh thân thể, tự khắc thiêu đốt kẻ thù áp sát trong chớp mắt và xua tan hơi lạnh xâm nhập gân cốt.',
    lore: 'Đạo chú cổ truyền của những đạo sĩ canh giữ sơn lâm mỗi mùa sương muối và yêu khí tràn về. Chùm hoa lửa quấn quanh vạt áo tựa đàn đom đóm đỏ rực, vừa sưởi ấm khí huyết vừa biến kẻ manh động tới gần thành đuốc sống.',
  },
  liet_hoa_bao_phu: {
    id: 'liet_hoa_bao_phu',
    name: 'Liệt Hỏa Bạo Phù',
    school: 'Đạo Gia Bạo Hỏa Phù',
    reqInt: 19,
    manaCost: 30,
    cooldown: 1.05,
    baseDamage: 54,
    postureDamage: 68,
    accent: '#f97316',
    description:
      'Phóng lá bùa hỏa lôi nén chặt về phía trước, nổ tung thành vòng lửa dữ dội xé toạc khiên gỗ, đánh sập thế thủ và trừng phạt nặng nề kẻ địch đang lảo đảo.',
    lore: 'Bí phù khắc bằng son chu sa trộn tinh dầu hắc hỏa trong hốc tế cổ thụ, vốn dùng để phá tan chướng ngại rừng thiêng và trấn áp mộc tinh thành tinh giữa biển tro tàn.',
  },
  thanh_tam_tinh_hoa_chu: {
    id: 'thanh_tam_tinh_hoa_chu',
    name: 'Thanh Tâm Tĩnh Hỏa Chú',
    school: 'Đạo Gia Tĩnh Hỏa Pháp',
    reqInt: 11,
    manaCost: 18,
    cooldown: 1.2,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#38bdf8',
    description:
      'Tụng niệm đạo chú thanh tâm do Nữ Đạo Sĩ Bảo Quyên truyền thụ, tức thì dập tắt hoàn toàn cơn bỏng rát Thiêu Đốt quanh thân và kết thành lớp linh khí mát dịu hộ thể trước hơi nóng cùng biển lửa trong chốc lát.',
    lore: 'Tâm pháp trấn hỏa tương truyền của sơn môn nơi sườn núi Ba Vì, hòa khí sương sớm cùng tinh chất đan sa để bình ổn huyết mạch. Giữa rừng thiêng rực cháy tro tàn, một hồi chú ngữ đủ hóa giải sức nóng nung người.',
  },
};

export const SPELL_ORDER: SpellId[] = [
  'bua_hoa_nguc',
  'kim_cang_phu',
  'than_hanh_phu',
  'tran_ta_chu',
  'thach_cam_chan_hon',
  'thanh_tam_tinh_thuy',
  'thiet_bo_sam_phu',
  'hoa_vu_ho_than_chu',
  'liet_hoa_bao_phu',
  'thanh_tam_tinh_hoa_chu',
  'bua_vong_tinh',
  'hoa_nguc_xung_kich',
  'thien_loi_giang_the',
  'thuy_long_cuong_no',
];

export const MUSICIAN_DIALOGUE_ENTRIES = [
  {
    title: 'Tiếng Đàn Đá Dưới Đáy Đầm',
    text: 'Đa tạ kiếm khách đã phá tan lớp chấp niệm trói buộc lão phu suốt bao mùa nước nổi. Bộ Thạch Cầm này vốn được các nghệ nhân cổ khắc từ mạch đá thiêng thời Hùng Vương dựng nước, dùng để hòa giải sóng gió giữa núi Tản và cửa bể.',
  },
  {
    title: 'Mối Hận Sơn Tinh – Thủy Tinh',
    text: 'Thế nhân cứ ngỡ Thủy Tinh hóa điên vì mối thù xưa, nào ngờ y hoàn toàn tỉnh táo khi dang tay đón lấy Hắc Khí để cười cợt thiên mệnh. Còn trên đỉnh non cao kia, Sơn Tinh đang gồng mình giữa biển lửa tro tàn mà chẳng hay tai ương mới chỉ bắt đầu.',
  },
  {
    title: 'Dư Âm Cõi Xa',
    text: 'Mắt lão phu tuy mù lòa từ thuở rời cung khuyết, nhưng tai vẫn nghe rõ tiếng rền vang từ những miền đất khuất nẻo phía trước. Có tiếng trống trận vọng về từ rừng cháy, tiếng chuông băng lạnh buốt phương Bắc, và cả hồi sấm cổ xưa nơi hoàng thành hoang phế.',
  },
  {
    title: 'Đạo Của Người Nghe Nhịp',
    text: 'Kiếm pháp cũng tựa như cổ nhạc vậy: kẻ nóng vội đánh sai tiết tấu tự khắc lộ sơ hở. Hãy lắng nghe khoảnh khắc lưỡi đao chạm nhau như dùi ngọc gõ lên thanh đá — chính lúc thanh âm vang lên trong trẻo nhất là lúc địch thủ suy tàn.',
  },
] as const;

export interface MusicianShopItem {
  id: 'thanh_tam_tinh_thuy' | 'thiet_bo_sam_phu' | 'nhan_hoa_am_ngoc_bich';
  kind: 'spell' | 'ring';
  soulCost: number;
}

export const MUSICIAN_SHOP_ITEMS: readonly MusicianShopItem[] = [
  { id: 'thanh_tam_tinh_thuy', kind: 'spell', soulCost: 1200 },
  { id: 'thiet_bo_sam_phu', kind: 'spell', soulCost: 1400 },
  { id: 'nhan_hoa_am_ngoc_bich', kind: 'ring', soulCost: 1800 },
];

export interface JukeboxTrackEntry {
  trackId:
    | 'hub_menu'
    | 'act1_nam_thien'
    | 'boss_act1'
    | 'act2_tan_vien'
    | 'act2_tram_thuy'
    | 'boss_tran_hac_thuy'
    | 'act2_bach_dang'
    | 'boss_thuy_tinh'
    | 'thach_cam_dong'
    | 'boss_mac_thanh_am'
    | 'boss_mac_thanh_am_p2'
    | 'act2_rung_thieng'
    | 'boss_chu_xich_viem'
    | 'boss_moc_vuong'
    | 'act2_mo_co'
    | 'boss_ly_thiet_y';
  title: string;
  subtitle: string;
  mood: string;
}

export const JUKEBOX_TRACKS: readonly JukeboxTrackEntry[] = [
  {
    trackId: 'boss_mac_thanh_am',
    title: 'Khúc Bi Ca Thạch Cầm (Nhịp Đầu)',
    subtitle: 'Thạch Cầm Sư – Mạc Thanh Âm · Song Tấu Đàn Đá & Sáo Trúc',
    mood: 'Du dương · Bi tráng',
  },
  {
    trackId: 'boss_mac_thanh_am_p2',
    title: 'Tuyệt Khúc Trấn Thủy (Nhịp Cao Trào)',
    subtitle: 'Thạch Cầm Sư – Mạc Thanh Âm · Đàn Đá, Sáo Trúc & Đàn Bầu Đối Âm',
    mood: 'Da diết · Hào hùng',
  },
  {
    trackId: 'thach_cam_dong',
    title: 'Thạch Cầm Cổ Động',
    subtitle: 'Động Đàn Đá Đáy Đầm · Giọt Nước & Thanh Đá Ngân Vang',
    mood: 'Tĩnh lặng · Huyền ảo',
  },
  {
    trackId: 'hub_menu',
    title: 'Hương Khói Đền Tản Viên',
    subtitle: 'Thánh Địa Đền Tản Viên · Đàn Tranh, Sáo Trúc & Chuông Chùa',
    mood: 'An nhiên · Hoài niệm',
  },
  {
    trackId: 'act1_nam_thien',
    title: 'Chân Cổng Nam Thiên Môn',
    subtitle: 'Hồi I · Đàn Bầu Trầm Hùng & Trống Trận Hành Quân',
    mood: 'Trang nghiêm · Kiên định',
  },
  {
    trackId: 'boss_act1',
    title: 'Huyết Chiến Cõi Âm Ti',
    subtitle: 'Nhạc Trùm Hồi I · Chiêng Đồng, Trống Trận & Kèn Cổ',
    mood: 'Oai hùng · Khốc liệt',
  },
  {
    trackId: 'act2_tan_vien',
    title: 'Gió Ngàn Bìa Rừng Tản Viên',
    subtitle: 'Hồi II · Ngũ Cung Sơn Cước · Sáo Trúc & Đàn Tranh',
    mood: 'Linh thiêng · Phóng khoáng',
  },
  {
    trackId: 'act2_tram_thuy',
    title: 'Khúc Ai Điếu Trầm Thủy',
    subtitle: 'Cánh Đồng Trầm Thủy · Đàn Bầu Ai Oán & Chiêng Đồng Ngập Lũ',
    mood: 'Bi ai · Sâu lắng',
  },
  {
    trackId: 'boss_tran_hac_thuy',
    title: 'Độc Kiếm Bến Đập Cổ',
    subtitle: 'Đô Đốc Trần Hắc Thủy · Đàn Tranh Dồn Dập & Song Loan',
    mood: 'Kịch tính · Bi tráng',
  },
  {
    trackId: 'act2_bach_dang',
    title: 'Trống Trận Đầm Lầy Bạch Đằng',
    subtitle: 'Bãi Cọc Cổ · Trống Bạch Đằng & Đàn Nguyệt Trầm Đục',
    mood: 'Căng thẳng · Hào khí',
  },
  {
    trackId: 'boss_thuy_tinh',
    title: 'Long Vương Cuồng Nộ',
    subtitle: 'Thủy Tinh – Long Vương Sa Đọa · Sóng Dữ & Kèn Trận',
    mood: 'Cuồng bạo · Bão tố',
  },
  {
    trackId: 'act2_rung_thieng',
    title: 'Bi Ca Rừng Thiêng Cháy Rụi',
    subtitle: 'Rừng Thiêng Cháy Rụi · Đàn Bầu Ai Oán & Trống Trận Trầm Hùng',
    mood: 'Thê lương · Tro tàn',
  },
  {
    trackId: 'boss_chu_xich_viem',
    title: 'Hỏa Trận Miếu Đổ',
    subtitle: 'Hỏa Quỷ Tướng Quân Chu Xích Viêm · Trống Lửa & Đàn Nguyệt Dồn Dập',
    mood: 'Dữ dội · Hừng hực',
  },
  {
    trackId: 'boss_moc_vuong',
    title: 'Cổ Mộc Nổi Giận',
    subtitle: 'Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc · Trống Đại Ngàn & Đàn Bầu Bi Tráng',
    mood: 'Hùng vĩ · Cổ đại',
  },
  {
    trackId: 'act2_mo_co',
    title: 'Hầm Tro Ngàn Năm',
    subtitle: 'Mộ Cổ Tướng Quân · Trống Đồng Trầm Mặc & Sáo Trúc Đáy Mộ',
    mood: 'Trang nghiêm · U trầm',
  },
  {
    trackId: 'boss_ly_thiet_y',
    title: 'Thiết Giáp Thủ Mộ',
    subtitle: 'Hắc Giáp Cấm Vệ Lý Thiết Y · Trống Đồng Dồn Dập & Chiêng Thiết Hỏa',
    mood: 'Uy mãnh · Nung đỏ',
  },
];

export const BOSS_ASH_DEFINITIONS: Record<BossAshId, BossAshDefinition> = {
  tan_tro_manh_ba: {
    id: 'tan_tro_manh_ba',
    name: 'Tàn Tro Mạnh Bà',
    bossName: 'Mạnh Bà (Biến Dị)',
    flameLabel: 'Hỏa Diễm Lục Bích',
    flameColor: '#4ade80',
    flameCore: '#bbf7d0',
    soulValue: 400,
    description: 'Nắm tro linh hồn cháy âm ỉ ánh lửa xanh ma mị, có thể bóp nát hấp thụ hồn phách hoặc mang tới Lão Tượng Thần nơi Đền Tản Viên để đúc thần binh và bí thuật.',
    lore: 'Phần chấp niệm cuối cùng còn sót lại sau khi người coi vạc Canh Vong Tình gục ngã bên đầu cầu Nại Hà. Ngọn lửa xanh lục lạnh lẽo không thiêu cháy da thịt, chỉ khẽ thì thầm những ký ức bị vùi lấp giữa màn sương.',
  },
  tan_tro_huyet_ma: {
    id: 'tan_tro_huyet_ma',
    name: 'Tàn Tro Huyết Mã',
    bossName: 'Huyết Mã (Quỷ Hút Máu)',
    flameLabel: 'Huyết Hỏa Đỏ Rực',
    flameColor: '#ef4444',
    flameCore: '#fecaca',
    soulValue: 400,
    description: 'Đốm tàn tro bùng cháy huyết hỏa đỏ thẫm, có thể bóp nát lấy hồn phách hoặc đúc luyện thành Huyết Nha Đao và Hỏa Ngục Xung Kích tại Đền Tản Viên.',
    lore: 'Kết tụ từ trái tim rực cháy của con chiến mã từng một thời trung thành trước khi sa xuống Huyết Hỏa Địa Ngục. Dẫu thân xác đã hóa thành tro bụi, hơi nóng hừng hực bên trong vẫn chực chờ bùng lên lần nữa.',
  },
  tan_tro_nguu_ma: {
    id: 'tan_tro_nguu_ma',
    name: 'Tàn Tro Song Hộ Pháp Ngưu – Mã',
    bossName: 'Ngưu Đầu – Mã Diện (Hắc Hóa)',
    flameLabel: 'U Minh Tử Hỏa',
    flameColor: '#a855f7',
    flameCore: '#e9d5ff',
    soulValue: 1000,
    description: 'Khối tàn tro uy nghiêm cuộn xoáy hắc tử lôi hỏa, mang tới bễ rèn Lão Tượng Thần sẽ hóa thành Song Phủ Lôi Ngục hoặc Thiên Lôi Giáng Thế.',
    lore: 'Hai luồng oán khí mạnh mẽ nhất Hồi đầu giao hòa thành một khối tro đen lấp lánh ánh tím u minh. Chỉ bễ rèn thần bí nơi Đền Tản Viên mới đủ sức khuất phục luồng thiên lôi đang gầm thét bên trong.',
  },
  tan_tro_thuy_tinh: {
    id: 'tan_tro_thuy_tinh',
    name: 'Tàn Tro Thủy Tinh',
    bossName: 'Thủy Tinh – Long Vương Sa Đọa',
    flameLabel: 'Hàn Triều Bích Hỏa',
    flameColor: '#22d3ee',
    flameCore: '#cffafe',
    soulValue: 1200,
    description:
      'Khối tàn tro ẩm lạnh cuộn sóng ngọc bích giữa màn hắc khí, kết tinh từ chấp niệm ngàn năm của vị Long Vương vùng cửa biển. Có thể bóp nát hấp thụ hồn phách hoặc dâng tới bễ rèn Lão Tượng Thần nơi Đền Tản Viên để đúc thành Thần Kích Trấn Thủy hay bí thuật Thủy Long Cuồng Nộ.',
    lore: 'Thủy Tinh không hóa điên như lời đồn chốn nhân gian — y đã tỉnh táo chọn lấy hắc ám từ thuở xa xưa để cười nhạo thiên mệnh. Dẫu thân thần đã tan vào dòng Hắc Thủy, nắm tro xanh lạnh buốt này vẫn ngân vang tiếng triều cường bất khuất.',
  },
  tan_tro_moc_vuong: {
    id: 'tan_tro_moc_vuong',
    name: 'Tàn Tro Mộc Vương',
    bossName: 'Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc',
    flameLabel: 'Huyết Nhựa Cổ Mộc',
    flameColor: '#f43f5e',
    flameCore: '#fda4af',
    soulValue: 1500,
    description:
      'Nắm tro cổ thụ đỏ thẫm quyện ánh nhựa tím thẫm, thoảng mùi trầm hương cháy dở. Có thể bóp nát thu nạp Hồn Phách hoặc giữ lại chờ ngày luyện hóa thần binh nơi các miền đất sau.',
    lore: 'Tinh túy cuối cùng của gốc đa thần ngàn năm trên sườn núi Tản Viên sau khi hóa thành tro tàn. Trong lòng nắm tro vẫn vang vọng tiếng gió rít qua ngàn tán lá xưa và nỗi uất hận của đại ngàn bị thiêu rụi.',
  },
};

export const BOSS_ASH_ORDER: BossAshId[] = [
  'tan_tro_manh_ba',
  'tan_tro_huyet_ma',
  'tan_tro_nguu_ma',
  'tan_tro_thuy_tinh',
  'tan_tro_moc_vuong',
];

export const BOSS_ASH_TRANSMUTATIONS: Partial<Record<BossAshId, BossAshTransmutation>> = {
  tan_tro_manh_ba: {
    ashId: 'tan_tro_manh_ba',
    soulCost: 200,
    weaponId: 'muoi_dong_vong_tinh',
    spellId: 'bua_vong_tinh',
  },
  tan_tro_huyet_ma: {
    ashId: 'tan_tro_huyet_ma',
    soulCost: 220,
    weaponId: 'huyet_nha_dao',
    spellId: 'hoa_nguc_xung_kich',
  },
  tan_tro_nguu_ma: {
    ashId: 'tan_tro_nguu_ma',
    soulCost: 350,
    weaponId: 'song_phu_loi_nguc',
    spellId: 'thien_loi_giang_the',
  },
  tan_tro_thuy_tinh: {
    ashId: 'tan_tro_thuy_tinh',
    soulCost: 420,
    weaponId: 'than_kich_tran_thuy',
    spellId: 'thuy_long_cuong_no',
  },
};

export const SHRINE_LOCATIONS: ShrineLocation[] = [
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
];

export interface WeaponUpgradeTier {
  level: number;
  hpMult: number;
  postureMult: number;
  soulCost: number;
  materialId: UpgradeMaterialId | null;
  materialCost: number;
  thanThietCost: number;
  bladeNote: string;
}

export interface ArmorUpgradeTier {
  level: number;
  damageReduction: number;
  mudResistance: number;
  soulCost: number;
  materialId: UpgradeMaterialId | null;
  materialCost: number;
  thanThietCost: number;
  armorNote: string;
}

export const WEAPON_UPGRADE_TIERS: readonly WeaponUpgradeTier[] = [
  {
    level: 0,
    hpMult: 1.0,
    postureMult: 1.0,
    soulCost: 0,
    materialId: null,
    materialCost: 0,
    thanThietCost: 0,
    bladeNote: 'Ánh huyết mờ ảo trên sống thép đen',
  },
  {
    level: 1,
    hpMult: 1.15,
    postureMult: 1.12,
    soulCost: 100,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    bladeNote: 'Vân máu đỏ rực bừng sáng dọc sống đao',
  },
  {
    level: 2,
    hpMult: 1.3,
    postureMult: 1.24,
    soulCost: 180,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    bladeNote: 'Huyết quang thấm sâu khiến lưỡi thép ngân vang',
  },
  {
    level: 3,
    hpMult: 1.45,
    postureMult: 1.36,
    soulCost: 260,
    materialId: 'than_thiet',
    materialCost: 2,
    thanThietCost: 2,
    bladeNote: 'Mũi đao rực lửa oan hồn, chém tan xiềng sắt',
  },
  {
    level: 4,
    hpMult: 1.62,
    postureMult: 1.48,
    soulCost: 380,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 1,
    thanThietCost: 0,
    bladeNote: 'Tinh thiết lớn dung hòa cùng huyết mạch trường đao',
  },
  {
    level: 5,
    hpMult: 1.8,
    postureMult: 1.6,
    soulCost: 520,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 2,
    thanThietCost: 0,
    bladeNote: 'Sát khí cuộn trào như sóng dữ sông Vong Xuyên',
  },
  {
    level: 6,
    hpMult: 1.98,
    postureMult: 1.72,
    soulCost: 680,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 3,
    thanThietCost: 0,
    bladeNote: 'Vân đao đỏ thẫm rạch nát màn sương âm phủ',
  },
  {
    level: 7,
    hpMult: 2.18,
    postureMult: 1.85,
    soulCost: 860,
    materialId: 'manh_than_thiet_co',
    materialCost: 1,
    thanThietCost: 0,
    bladeNote: 'Cổ thiết đánh thức tiếng gầm của chiến thần phương Nam',
  },
  {
    level: 8,
    hpMult: 2.38,
    postureMult: 1.98,
    soulCost: 1080,
    materialId: 'manh_than_thiet_co',
    materialCost: 2,
    thanThietCost: 0,
    bladeNote: 'Huyết lôi quấn quanh lưỡi thép đen không dứt',
  },
  {
    level: 9,
    hpMult: 2.6,
    postureMult: 2.12,
    soulCost: 1350,
    materialId: 'manh_than_thiet_co',
    materialCost: 3,
    thanThietCost: 0,
    bladeNote: 'Thần binh gần chạm cực cảnh, khiến quỷ thần kinh sợ',
  },
  {
    level: 10,
    hpMult: 2.9,
    postureMult: 2.3,
    soulCost: 1800,
    materialId: 'than_thiet_nguyen_khoi',
    materialCost: 1,
    thanThietCost: 0,
    bladeNote: 'Huyết Linh Đao đạt tuyệt đỉnh thần khí, rực sáng giữa cõi u minh',
  },
];

export const ARMOR_UPGRADE_TIERS: readonly ArmorUpgradeTier[] = [
  {
    level: 0,
    damageReduction: 0,
    mudResistance: 0,
    soulCost: 0,
    materialId: null,
    materialCost: 0,
    thanThietCost: 0,
    armorNote: 'Chiến bào sờn vết kiếm, còn mang phong trần năm tháng',
  },
  {
    level: 1,
    damageReduction: 0.05,
    mudResistance: 0.08,
    soulCost: 90,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    armorNote: 'Gia cố vảy sắt Lam Sơn, cản gió hàn Vong Xuyên',
  },
  {
    level: 2,
    damageReduction: 0.1,
    mudResistance: 0.15,
    soulCost: 160,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    armorNote: 'Khâu thêm chỉ đồng cổ, bền bỉ trước đao thương',
  },
  {
    level: 3,
    damageReduction: 0.14,
    mudResistance: 0.22,
    soulCost: 240,
    materialId: 'than_thiet',
    materialCost: 2,
    thanThietCost: 2,
    armorNote: 'Khắc ấn trừ tà cổ bằng Thần Thiết, giữ vững tâm thần',
  },
  {
    level: 4,
    damageReduction: 0.19,
    mudResistance: 0.28,
    soulCost: 340,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 1,
    thanThietCost: 0,
    armorNote: 'Đúc thêm phiến thiết lớn nơi vai giáp, trầm nặng vững vàng',
  },
  {
    level: 5,
    damageReduction: 0.23,
    mudResistance: 0.34,
    soulCost: 460,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 2,
    thanThietCost: 0,
    armorNote: 'Lớp hộ tâm rực ánh đồng thiêng giữa lửa địa ngục',
  },
  {
    level: 6,
    damageReduction: 0.27,
    mudResistance: 0.4,
    soulCost: 600,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 3,
    thanThietCost: 0,
    armorNote: 'Bất động trước mưa tên và hơi lạnh đáy sông Quên',
  },
  {
    level: 7,
    damageReduction: 0.31,
    mudResistance: 0.46,
    soulCost: 780,
    materialId: 'manh_than_thiet_co',
    materialCost: 1,
    thanThietCost: 0,
    armorNote: 'Cổ thiết bao bọc tà áo, đẩy lùi oán khí trăm năm',
  },
  {
    level: 8,
    damageReduction: 0.35,
    mudResistance: 0.52,
    soulCost: 980,
    materialId: 'manh_than_thiet_co',
    materialCost: 2,
    thanThietCost: 0,
    armorNote: 'Chiến bào ánh lên sắc thép huyền bí của cổ tướng',
  },
  {
    level: 9,
    damageReduction: 0.39,
    mudResistance: 0.58,
    soulCost: 1240,
    materialId: 'manh_than_thiet_co',
    materialCost: 3,
    thanThietCost: 0,
    armorNote: 'Kiên cố tựa tường thành phương Nam khó bề lay chuyển',
  },
  {
    level: 10,
    damageReduction: 0.44,
    mudResistance: 0.65,
    soulCost: 1650,
    materialId: 'than_thiet_nguyen_khoi',
    materialCost: 1,
    thanThietCost: 0,
    armorNote: 'Thánh giáp cực cảnh bất hoại trước thiên lôi và âm hỏa',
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

// Floating Spirit Lanterns (Đèn Hồn) for Grappling Hook [F] / [Q] — uncluttered, generously spaced open-air chains
export const SPIRIT_LANTERNS: SpiritLantern[] = [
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

export function getPlatformsForMap(
  mapId: MapId,
  drawbridgeDropped = false,
  bachDangShortcutDropped = false,
  rungThiengShortcutDropped = false,
): Platform[] {
  if (mapId === 'watchtower') return WATCHTOWER_PLATFORMS;
  if (mapId === 'crypt') return CRYPT_PLATFORMS;
  if (mapId === 'act2_tan_vien') return ACT2_PLATFORMS;
  if (mapId === 'act2_tram_thuy') {
    return drawbridgeDropped
      ? [...ACT2_Z2_PLATFORMS, ACT2_Z2_DRAWBRIDGE_PLATFORM]
      : ACT2_Z2_PLATFORMS;
  }
  if (mapId === 'act2_bach_dang') {
    return bachDangShortcutDropped
      ? [...ACT2_Z3_PLATFORMS, ...ACT2_Z3_SHORTCUT_PLATFORMS]
      : ACT2_Z3_PLATFORMS;
  }
  if (mapId === 'act2_thach_cam_dong') {
    return THACH_CAM_PLATFORMS;
  }
  if (mapId === 'act2_rung_thieng') {
    return rungThiengShortcutDropped
      ? [...ACT2_Z4_PLATFORMS, ACT2_Z4_SHORTCUT_BRIDGE]
      : ACT2_Z4_PLATFORMS;
  }
  if (mapId === 'act2_mo_co') {
    return MO_CO_PLATFORMS;
  }
  return PLATFORMS;
}

export function getLanternsForMap(mapId: MapId): SpiritLantern[] {
  return SPIRIT_LANTERNS.filter((l) => (l.mapId ?? 'main') === mapId);
}

export function getMapWidth(mapId: MapId): number {
  if (mapId === 'watchtower') return WATCHTOWER_WIDTH;
  if (mapId === 'crypt') return CRYPT_WIDTH;
  if (mapId === 'act2_tan_vien') return ACT2_WIDTH;
  if (mapId === 'act2_tram_thuy') return ACT2_Z2_WIDTH;
  if (mapId === 'act2_bach_dang') return ACT2_Z3_WIDTH;
  if (mapId === 'act2_thach_cam_dong') return THACH_CAM_WIDTH;
  if (mapId === 'act2_rung_thieng') return ACT2_Z4_WIDTH;
  if (mapId === 'act2_mo_co') return MO_CO_WIDTH;
  return WORLD_WIDTH;
}

export function getMapProjectileBoundsY(mapId: MapId): { minY: number; maxY: number } {
  if (mapId === 'main') {
    return { minY: -1200, maxY: INFERNO_FLOOR_Y + 260 };
  }
  if (mapId === 'watchtower') {
    return { minY: -140, maxY: WATCHTOWER_FLOOR_Y + 180 };
  }
  if (mapId === 'crypt') {
    return { minY: -140, maxY: CRYPT_FLOOR_Y + 180 };
  }
  if (mapId === 'act2_thach_cam_dong') {
    return { minY: -160, maxY: 360 };
  }
  return { minY: -320, maxY: 460 };
}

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

export const OPENING_DIALOGUE = {
  speaker: 'DIÊM LA VƯƠNG',
  lines: [
    '“Xiềng Kim Quang khóa ta nơi Đài Phán Xét... Nam Thiên Môn đã bị phong ấn bởi kẻ phản thần.”',
    '“Cầm lấy Huyết Linh Đao. Lệnh Bài Âm Ti vẫn còn rơi dưới chân ngai đá, mang nó mở Cổng Sắt tiến về Bờ Bỉ Ngạn và Cầu Nại Hà.”',
    '“Hãy vượt qua Mạnh Bà và Vực Vạn Trượng tăm tối để đoạt Chìa Khóa Nam Thiên Môn, rồi định đoạt số phận trước cổng trời đổ nát.”',
  ],
};

export const KNIGHT_QUEST_START_DIALOGUE = {
  speaker: 'LINH HỒN KỴ SĨ VÔ DANH',
  lines: [
    '“Dừng bước, hỡi kiếm sĩ... Phía dưới Sông Lửa Âm Ti kia là chiến mã xưa của ta — Huyết Mã.”',
    '“Uống phải huyết thủy Địa Ngục, nó đã hóa thành quỷ hút máu điên loạn, giẫm nát mọi vong hồn rơi xuống tầng vực sâu nhất.”',
    '“Xin ngươi hãy xuống tận đáy Hỏa Vực giải thoát cho nó, rồi mang Vòng Cương Huyết Mã về đây. Khẩu Súng Hỏa Mai tổ truyền của ta sẽ thuộc về ngươi.”',
  ],
};

export const KNIGHT_QUEST_REMINDER_DIALOGUE = {
  speaker: 'LINH HỒN KỴ SĨ VÔ DANH',
  lines: [
    '“Huyết Mã vẫn đang gầm rú dưới đáy Huyết Hỏa Địa Ngục. Coi chừng ngọn lửa quét ngược lên trời và cú cắn hút máu của nó...”',
    '“Đoạt lấy Vòng Cương Huyết Mã rồi trở lên đây bằng những ngọn Đèn Hồn treo dọc vách đá. Ta vẫn đợi ngươi.”',
  ],
};

export const KNIGHT_QUEST_COMPLETE_DIALOGUE = {
  speaker: 'LINH HỒN KỴ SĨ VÔ DANH',
  lines: [
    '“Vòng Cương Huyết Mã... Ngươi thực sự đã chấm dứt cơn điên loạn của chiến mã ta rồi. Đa tạ, hỡi kẻ mang Huyết Linh Đao.”',
    '“Ta trao lại ngươi khẩu Súng Hỏa Mai tổ truyền của quân Đại Việt. Nay hồn ta đã có thể thanh thản tan vào tro bụi...”',
    '“Chỉ cần nổ súng đúng khoảnh khắc kẻ địch vung đao tới, tiếng hỏa mai sẽ làm chấn động tâm thần, khiến chúng lập tức lộ sơ hở chết người.”',
  ],
};

export const OLD_MAN_DISGUISED_DIALOGUE = {
  speaker: 'ÔNG LÃO QUÉT LÁ',
  lines: [
    '“Kiếm pháp khá lắm, kẻ lữ hành vô danh. Cánh cổng này đã đóng chặt từ khi trời đất nổi cơn binh lửa...”',
    '“Con đường lên Đỉnh Tản Viên phía sau Nam Thiên Môn vẫn còn vùi trong mây mù và binh đao. Cầm lấy lá bùa cũ kỹ này để phòng thân giữa chốn hỗn mang.”',
    '“Ngọn lửa Địa Ngục chỉ chịu thuần phục trước kẻ mang trí tuệ sáng suốt. Ta sẽ còn gặp lại ngươi khi cánh cổng trời mở lối...”',
  ],
};

export const DAO_SI_THU_DEN_DIALOGUE = {
  speaker: 'ĐẠO SĨ THỦ ĐỀN',
  lines: [
    '“Bần đạo kính chào kiếm khách từ cõi Âm Ty giáng lâm. Cổng kết giới kim quang này là bức tường cuối cùng bảo vệ Thánh Địa Đền Tản Viên.”',
    '“Kể từ khi màn sương Hắc Linh tràn xuống dương gian, mối thù ngàn năm giữa Sơn Tinh và Thủy Tinh đã bị tà khí khuấy động đến mất hết thần trí.”',
    '“Phía đông ngôi đền, Cánh Đồng Trầm Thủy chìm sâu trong dòng lũ độc chướng do Thủy Tinh điên loạn dâng lên, còn đỉnh núi Tản Viên thì hóa thành lò hỏa ngục phun trào tro lửa.”',
    '“Ngươi hãy ghé qua bễ rèn của Lão Tượng Thần để tôi luyện binh khí và đúc Tàn Tro Linh Hồn, trước khi bước qua cổng đá tiến vào Cánh Đồng Trầm Thủy.”',
  ],
};

export const ACT2_EXIT_GATE_DIALOGUE = {
  speaker: 'CỔNG ĐÁ ĐÔNG SƠN',
  lines: [
    '“Bên dưới bậc đá cổ là Cánh Đồng Trầm Thủy — nơi dòng nước lũ đen kịt của Thủy Tinh đang nuốt chửng từng mái đình cổ.”',
  ],
};

export const SEALED_DOCK_DIALOGUE = {
  speaker: 'BIA ĐÁ PHONG ẤN BẾN ĐÒ',
  lines: [
    '“Từ dưới đáy bến đò mịt mù vọng lên tiếng đàn đá cổ ngân nga từng hồi u huyền.”',
    '“Trên mặt bia khắc dòng cổ tự đã mòn: Chỉ khi mang tín vật của vị Long Vương ngã xuống — Tàn Tro Thủy Tinh — mặt nước đen mới chịu rẽ lối khai mở động đá ngàn năm.”',
  ],
};

export const BACH_DANG_EXIT_DIALOGUE = {
  speaker: 'CỬA CỐNG ĐẦM LẦY BẠCH ĐẰNG',
  lines: [
    '“Cánh cổng sắt nặng nề đã được kéo lên khỏi mặt Hắc Thủy. Bên dưới cửa cống là Đầm Lầy Bạch Đằng mịt mù cọc sắt cổ và sương độc.”',
  ],
};

export const DAN_DA_SEALED_DIALOGUE = {
  speaker: 'ĐÀN ĐÁ DƯỚI ĐÁY ĐẦM',
  lines: [
    '“Tiếng đàn đá vọng lên từ đáy đầm bị phong ấn.”',
    '“Những vòng sóng lam u huyền rung nhẹ theo nhịp cổ nhạc dưới lòng Hắc Thủy, tựa hồ đang chờ một khóa âm từ thế gian đánh thức.”',
  ],
};

export const ZONE4_EXIT_DIALOGUE = {
  speaker: 'LỐI LÊN RỪNG THIÊNG CHÁY RỤI',
  lines: [
    '“Phía trên bậc đá rồng là Rừng Thiêng Cháy Rụi — nơi sườn núi Tản Viên rực cháy tro lửa và dư uy Sơn Tinh vẫn còn vang vọng.”',
    '“Khu Vực 4 của Hồi II sẽ mở lối ở chương kế tiếp. Ngươi có thể trở về Lư Hương Đền Tản Viên để đúc Tàn Tro Thủy Tinh thành thần binh hoặc bí thuật trước khi tiến bước.”',
  ],
};

export const ZONE5_EXIT_DIALOGUE = {
  speaker: 'CỔNG NÚI TẢN VIÊN — ĐƯỜNG LÊN ĐỈNH THIÊNG',
  lines: [
    '“Cổ Thụ Thành Tinh đã hóa thành tro tàn, những tầng rễ phong ấn bậc đá cổ cũng theo đó rạn vỡ.”',
    '“Phía trên mây mù kia là Đỉnh Tản Viên — Khu Vực 5 của Hồi II sẽ mở lối ở chương tiếp theo. Ngươi có thể trở về Lư Hương Đền Tản Viên để đúc Tàn Tro Mộc Vương cùng Lão Tượng Thần.”',
  ],
};

export const THUY_TINH_INTRO_LINES = [
  {
    speaker: 'THỦY TINH – LONG VƯƠNG SA ĐỌA',
    text: '“Ha ha ha... Lại thêm một con rối tro tàn đi thu gom Ngũ Linh Ấn cho lũ thần linh mục nát trên đỉnh Tản Viên kia sao?”',
  },
  {
    speaker: 'THỦY TINH – LONG VƯƠNG SA ĐỌA',
    text: '“Ngàn năm trước ta đã sớm chọn hắc ám để nhìn thấu trò hề này rồi. Lại đây, để bản vương dìm tắt thứ tàn hỏa đáng thương của ngươi!”',
  },
] as const;

export function createInitialWorldItems(): WorldItem[] {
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
    // =====================================================================
    // 4 HEAVY IRON CHESTS (RƯƠNG SẮT CỔ) — STRICTLY 1 MẢNH BẦU RƯỢU & 1 HẠT GIỐNG CỔ THỤ PER ACT
    // =====================================================================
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

    // =====================================================================
    // STRICT 1 SACRED EMBER PER ACT — HIDDEN ANCIENT ALTARS (HỒI I & HỒI II)
    // =====================================================================
    {
      id: 'altar_ember_act1_huyet_sat',
      mapId: 'main',
      kind: 'ruong_than_huyet_sat',
      x: 6205,
      y: -38 - 14,
      label: 'Đàn Tế Ẩn Mái Cầu Nại Hà (Than Huyết Sát)',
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
  ];
}

export function createInitialEnemies(
  manhBaDefeated = false,
  duoBossDefeated = false,
  huyetMaDefeated = false,
  tranHacThuyDefeated = false,
  thuyTinhDefeated = false,
  macThanhAmDefeated = false,
  chuXichViemDefeated = false,
  mocVuongDefeated = false,
  lyThietYDefeated = false,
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

  return list;
}

export function getZoneForMapAndX(mapId: MapId, x: number, y?: number) {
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

export function getZoneForX(x: number) {
  return getZoneForMapAndX('main', x);
}

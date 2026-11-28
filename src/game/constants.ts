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
  LavaZone,
  LightningHazard,
  MapId,
  MudZone,
  Platform,
  PlayerAttributes,
  RecipeDefinition,
  RecipeId,
  ShrineLocation,
  SpellDefinition,
  SpellId,
  SpiritLantern,
  StatKey,
  UpgradeMaterialDefinition,
  UpgradeMaterialId,
  WeaponDefinition,
  WeaponId,
  WorldItem,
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

// =====================================================================
// ACT 2 - ZONE 1: BÌA RỪNG TẢN VIÊN & THÁNH ĐỊA ĐỀN TẢN VIÊN (X: 0 - 4200)
// =====================================================================
export const ACT2_WIDTH = 4200;
export const ACT2_SPAWN_X = 210;
export const ACT2_CHEST_KHOI_LON_X = 1480; // Overgrown forest ruin chest with first Khối Thần Thiết Lớn
export const ACT2_SANCTUARY_START_X = 2000; // Golden protective barrier boundary of Đền Tản Viên
export const ACT2_SHRINE_X = 2600; // Lư Hương Đền Tản Viên
export const ACT2_BLACKSMITH_X = 2950; // NPC Lão Tượng Thần (Blacksmith & Boss Soul Ash Forge)
export const ACT2_TAOIST_X = 3350; // NPC Đạo Sĩ Thủ Đền (Sơn Tinh – Thủy Tinh – Hắc Linh Lore)
export const ACT2_EXIT_GATE_X = 4135; // Stone archway leading to Cánh Đồng Trầm Thủy (Zone 2)
export const AREA_BANNER_DURATION_SEC = 3.2; // Dark Souls-style Area Title Banner duration
export const BLACKSMITH_MAX_UPGRADE_LEVEL = 6; // Lão Tượng Thần reinforces gear up to +6 in Act 2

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
export const BUA_HOA_NGUC_BASE_DAMAGE = 38;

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
export const GOURD_HEAL_AMOUNT = 48;
export const GOURD_MANA_RESTORE_AMOUNT = 42; // Restored when Hoa U Lan is steeped in Bình Hồ Lô
export const DASH_COOLDOWN_SEC = 0.8; // 0.8s Soulslike dash cooldown
export const DRINK_DURATION_SEC = 1.0; // 1.0s committed gourd drinking animation
export const DRINK_SPEED_MULTIPLIER = 0.4; // 60% slower limping walk while drinking
export const MAX_UPGRADE_LEVEL = 10; // Dark Souls-style +1 to +10 unlocked across all Acts
export const REGULAR_ENEMY_HERB_DROP_CHANCE = 0.22; // Balanced 20%-25% standard herb drop rate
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
export const STR_HEAVY_POSTURE_PCT = 0.04; // +4% Heavy Slash & Posture damage per STR above 10
export const DEX_LIGHT_SPEED_PCT = 0.015; // +1.5% Light Combo speed per DEX above 10
export const DEX_STAGGER_CRIT_PCT = 0.03; // +3% Stagger/Crit damage per DEX above 10
export const INT_SPELL_POWER_PCT = 5; // +5% Spell Power per INT above 10

export function createInitialAttributes(): PlayerAttributes {
  return {
    level: INITIAL_PLAYER_LEVEL,
    vigor: BASE_STAT_VALUE,
    endurance: BASE_STAT_VALUE,
    strength: BASE_STAT_VALUE,
    dexterity: BASE_STAT_VALUE,
    intelligence: BASE_STAT_VALUE,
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
    name: 'Trí Tuệ',
    code: 'INT',
    benefit: '+10 Linh Lực (Mana) · +5% Phép Thuật',
    detail: 'Mở rộng bể Linh Lực và gia tăng uy lực Bùa Ngải / Thần Thuật / Hắc Thuật cho các Hồi kế tiếp.',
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
  giap_sat_tran_nam: {
    id: 'giap_sat_tran_nam',
    name: 'Giáp Sắt Trấn Nam',
    weightClass: 'Trọng Giáp',
    enduranceRequired: 14,
    baseDamageReduction: 0.18,
    baseMudResistance: 0.2,
    description: 'Trọng giáp đúc từ thiết trụ biên ải, vững chãi trước đao thương và bùn lạnh Vong Xuyên.',
    lore: 'Bộ trọng giáp của tiền quân Trấn Nam từng đứng chắn nơi cửa ải phương Nam giữa mưa tên lửa đạn. Từng phiến sắt đen lạnh lẽo đè nặng lên vai kẻ mặc, đòi hỏi thể phách bền bỉ mới giữ được bước chân thanh thoát.',
  },
};

export const ARMOR_ORDER: ArmorId[] = ['chien_bao_lam_son', 'giap_sat_tran_nam'];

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
};

export const HERB_ORDER: HerbId[] = ['bi_ngan', 'bun_lanh', 'tro_tan', 'mat_dang', 'hoa_u_lan'];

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
    shortEffect: 'Cầm máu tức khắc và tiếp thêm sinh lực trong gang tấc',
    description:
      'Nén tinh huyết chiết từ những cánh Bỉ Ngạn thấm sương đêm. Nuốt vội trong khoảnh khắc sinh tử để hàn gắn vết thương sâu mà chẳng cần nâng bình rượu.',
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
};

export const CONSUMABLE_ORDER: ConsumableId[] = [
  'dan_hoan_hoi_khi',
  'bot_tro_ho_than',
  'huyet_dan_cap_toc',
  'linh_tuc_dan',
];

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
};

export const RECIPE_ORDER: RecipeId[] = [
  'bi_kip_ho_than',
  'bi_kip_huyet_dan',
  'bi_kip_ngam_ruou_am_ty',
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
};

export const UPGRADE_MATERIAL_ORDER: UpgradeMaterialId[] = [
  'than_thiet',
  'khoi_than_thiet_lon',
  'manh_than_thiet_co',
  'than_thiet_nguyen_khoi',
];

export const WEAPON_DEFINITIONS: Record<WeaponId, WeaponDefinition> = {
  huyet_linh_dao: {
    id: 'huyet_linh_dao',
    name: 'Huyết Linh Đao',
    weaponClass: 'Huyết Đao Cổ',
    damageMult: 1.0,
    postureMult: 1.0,
    accent: '#e03546',
    description: 'Thanh cổ đao rỉ sét thấm đẫm chấp niệm, cân bằng giữa tốc độ vung đao và lực chém phá.',
    lore: 'Vốn là thanh đoản đao gắn liền với lời thề dưới đáy Vong Xuyên. Sắc đỏ âm ỉ trên thân sắt không phải sơn son mà là dấu tích của bao linh hồn bất khuất từng chém xuyên màn sương Địa Phủ.',
  },
  muoi_dong_vong_tinh: {
    id: 'muoi_dong_vong_tinh',
    name: 'Muôi Đồng Vong Tình',
    weaponClass: 'Trọng Chùy Cổ Đồng',
    damageMult: 1.18,
    postureMult: 1.48,
    accent: '#4ade80',
    description: 'Trọng binh đúc từ Tàn Tro Mạnh Bà, mỗi cú giáng xuống nghiền nát thế thủ và nội lực kẻ địch.',
    lore: 'Lão Tượng Thần dùng lửa thiêng Tản Viên nung chảy chiếc muôi đồng bên vạc canh Vong Tình rồi trui cùng oán niệm bờ sông Quên. Mỗi nhịp vung nặng trịch đều vang lên âm thanh trầm đục làm tiêu tan khí thế đối phương.',
  },
  huyet_nha_dao: {
    id: 'huyet_nha_dao',
    name: 'Huyết Nha Đao',
    weaponClass: 'Huyết Nhận Loan Đao',
    damageMult: 1.12,
    postureMult: 1.05,
    lifestealPerHit: 5,
    accent: '#f43f5e',
    description: 'Loan đao răng cưa luyện từ Tàn Tro Huyết Mã, hấp thụ sinh lực từ mỗi nhát chém trúng đích.',
    lore: 'Lưỡi đao cong uốn tựa răng nanh của chiến mã địa ngục, dọc sống thép luôn rỉ ra làn sương đỏ rực. Người cầm đao càng chém sâu vào trận địch, huyết khí càng trào ngược về nuôi dưỡng sinh mệnh bản thân.',
  },
  song_phu_loi_nguc: {
    id: 'song_phu_loi_nguc',
    name: 'Song Phủ Lôi Ngục',
    weaponClass: 'Trọng Phủ Thiên Lôi',
    damageMult: 1.28,
    postureMult: 1.38,
    lightningBonus: 14,
    accent: '#c084fc',
    description: 'Đại phủ song nhận rèn từ Tàn Tro Song Hộ Pháp, giáng kèm tia hắc kim thiên lôi xé gió.',
    lore: 'Búa sắt Ngưu Đầu và trường thương Mã Diện được Lão Tượng Thần hợp nhất dưới búa thần Tản Viên. Hai lưỡi phủ nặng nề rít lên tiếng sấm u minh, mỗi cú bổ xuống đều phóng ra dòng điện tử kim chấn động sơn lâm.',
  },
};

export const WEAPON_ORDER: WeaponId[] = [
  'huyet_linh_dao',
  'muoi_dong_vong_tinh',
  'huyet_nha_dao',
  'song_phu_loi_nguc',
];

export const SPELL_DEFINITIONS: Record<SpellId, SpellDefinition> = {
  bua_hoa_nguc: {
    id: 'bua_hoa_nguc',
    name: 'Bùa Hỏa Ngục',
    school: 'Hỏa Đạo Phù Lục',
    manaCost: 22,
    cooldown: 0.72,
    baseDamage: 38,
    postureDamage: 28,
    accent: '#ff6a2b',
    description: 'Phóng lá phù chu sa rực cháy xuyên qua đội hình tà linh, thiêu đốt sinh lực lẫn nội lực.',
    lore: 'Lá bùa giấy vàng vẽ bằng chu sa cổ do Ông Lão Quét Lá bí ẩn trao lại nơi bậc thềm Nam Thiên Môn. Chỉ cần dẫn linh lực vào đầu ngón tay, ngọn lửa âm phủ lập tức bùng cháy không gì cản nổi.',
  },
  bua_vong_tinh: {
    id: 'bua_vong_tinh',
    name: 'Bùa Vong Tình',
    school: 'U Minh Sương Thuật',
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
    manaCost: 34,
    cooldown: 1.35,
    baseDamage: 72,
    postureDamage: 56,
    accent: '#c084fc',
    description: 'Triệu gọi cột hắc kim thiên lôi từ tầng mây giáng thẳng xuống đầu kẻ địch phía trước.',
    lore: 'Thần lôi từng trấn giữ Nam Thiên Môn nay bị phong ấn vào phù ấn hắc kim bởi bàn tay Lão Tượng Thần. Khi niệm chú, tầng không lập tức rền vang và một tia sét đen vàng xé mây bổ xuống.',
  },
};

export const SPELL_ORDER: SpellId[] = [
  'bua_hoa_nguc',
  'bua_vong_tinh',
  'hoa_nguc_xung_kich',
  'thien_loi_giang_the',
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
};

export const BOSS_ASH_ORDER: BossAshId[] = [
  'tan_tro_manh_ba',
  'tan_tro_huyet_ma',
  'tan_tro_nguu_ma',
];

export const BOSS_ASH_TRANSMUTATIONS: Record<BossAshId, BossAshTransmutation> = {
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
    id: 'vong_huong_dai',
    act: 2,
    mapId: 'act2_tan_vien',
    name: 'Cánh Đồng Trầm Thủy',
    zoneLabel: 'Hồi 2 · Khu Vực 2 (Sắp Khai Mở)',
    description: 'Vùng đồng bằng chìm trong hồng thủy độc chướng dưới chân núi Tản Viên.',
    targetX: ACT2_EXIT_GATE_X - 30,
    targetY: GROUND_Y - 26,
    shrineX: ACT2_SHRINE_X,
    shrineY: GROUND_Y,
    actAvailable: false,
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

// ACT 2 - ZONE 1 PLATFORMS: BÌA RỪNG TẢN VIÊN (0..2000) & THÁNH ĐỊA ĐỀN TẢN VIÊN (2000..4200)
export const ACT2_PLATFORMS: Platform[] = [
  // Continuous lush mossy forest earth & stone temple courtyard floor
  { x: 0, y: GROUND_Y, w: ACT2_WIDTH, h: 64, kind: 'ground' },
  // Wooden footbridge & elevated moss-covered bamboo ledges in Bìa Rừng Tản Viên
  { x: 520, y: 182, w: 120, h: 10, kind: 'bridge' }, // Mossy wooden log bridge
  { x: 760, y: 152, w: 130, h: 10, kind: 'bridge' }, // Elevated bamboo sniper platform #1 (Cung Thủ Lửa Đen #1)
  { x: 960, y: 184, w: 110, h: 10, kind: 'stone' }, // Ancient moss-draped mossy altar step
  { x: 1185, y: 168, w: 125, h: 10, kind: 'bridge' }, // High wooden forest canopy bridge
  { x: 1380, y: 144, w: 185, h: 12, kind: 'stone' }, // Overgrown forest ruin terrace (Chest: Khối Thần Thiết Lớn!)
  { x: 1620, y: 154, w: 135, h: 10, kind: 'bridge' }, // Elevated bamboo sniper platform #2 (Cung Thủ Lửa Đen #2)
  { x: 1825, y: 188, w: 105, h: 10, kind: 'stone' }, // Stepping stone toward Đền Tản Viên golden barrier
  // Đền Tản Viên Sanctuary courtyard stone steps & temple eaves
  { x: 2470, y: 214, w: 260, h: 10, kind: 'stone' }, // Lư Hương Đền Tản Viên raised stone dais
  { x: 2880, y: 216, w: 160, h: 8, kind: 'stone' }, // Lão Tượng Thần forge hearth dais
  { x: 3285, y: 216, w: 140, h: 8, kind: 'stone' }, // Đạo Sĩ Thủ Đền meditation terrace
];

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

  // ACT 2 — Bìa Rừng Tản Viên high bamboo canopy lanterns
  { id: 'act2_lantern_1', x: 685, y: 88, label: 'Đèn Lồng Rừng Trúc I', mapId: 'act2_tan_vien', kind: 'red' },
  { id: 'act2_lantern_2', x: 1320, y: 78, label: 'Đèn Lồng Phế Tích', mapId: 'act2_tan_vien', kind: 'red' },
  { id: 'act2_lantern_3', x: 1765, y: 92, label: 'Đèn Lồng Cửa Đền', mapId: 'act2_tan_vien', kind: 'bell' },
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

export function getPlatformsForMap(mapId: MapId): Platform[] {
  if (mapId === 'watchtower') return WATCHTOWER_PLATFORMS;
  if (mapId === 'crypt') return CRYPT_PLATFORMS;
  if (mapId === 'act2_tan_vien') return ACT2_PLATFORMS;
  return PLATFORMS;
}

export function getLanternsForMap(mapId: MapId): SpiritLantern[] {
  return SPIRIT_LANTERNS.filter((l) => (l.mapId ?? 'main') === mapId);
}

export function getMapWidth(mapId: MapId): number {
  if (mapId === 'watchtower') return WATCHTOWER_WIDTH;
  if (mapId === 'crypt') return CRYPT_WIDTH;
  if (mapId === 'act2_tan_vien') return ACT2_WIDTH;
  return WORLD_WIDTH;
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
    '“Hành trình sang Khu Vực 2 của Hồi II đã sẵn sàng khai mở ở chương tiếp theo. Hiện tại ngươi có thể rèn binh khí tại Lão Tượng Thần hoặc chu du giữa Hồi I và Đền Tản Viên.”',
  ],
};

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
      label: 'Rương Phế Tích Rừng Trúc (Khối Thần Thiết Lớn)',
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
  ];
}

export function createInitialEnemies(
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
      hp: 920,
      maxHp: 920,
      posture: 0,
      maxPosture: 190,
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
      hp: 1100,
      maxHp: 1100,
      posture: 0,
      maxPosture: 224,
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
        hp: 780,
        maxHp: 780,
        posture: 0,
        maxPosture: 180,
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
        hp: 700,
        maxHp: 700,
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
      isElite: true,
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
  );

  return list;
}

export function getZoneForMapAndX(mapId: MapId, x: number, y?: number) {
  if (mapId === 'act2_tan_vien') {
    if (x < ACT2_SANCTUARY_START_X) {
      return {
        name: 'Bìa Rừng Tản Viên',
        subtitle: 'Hồi II · Rừng Trúc Sương Vàng & Rễ Hắc Linh',
      };
    }
    return {
      name: 'Thánh Địa Đền Tản Viên',
      subtitle: 'Hồi II · Kết Giới Kim Quang · Lão Tượng Thần & Đạo Sĩ Thủ Đền',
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

import {
  Doorway,
  EnemyEntity,
  MapId,
  Platform,
  PlayerAttributes,
  ShrineLocation,
  SpiritLantern,
  StatKey,
  WorldItem,
} from './types';
import {
  ACT1_SHRINE_LOCATIONS,
  ACT1_SPIRIT_LANTERNS,
  CRYPT_PLATFORMS,
  CRYPT_WIDTH,
  CRYPT_FLOOR_Y,
  DOORWAYS as ACT1_DOORWAYS,
  INFERNO_FLOOR_Y,
  PLATFORMS,
  WATCHTOWER_FLOOR_Y,
  WATCHTOWER_PLATFORMS,
  WATCHTOWER_WIDTH,
  WORLD_WIDTH,
  createAct1Enemies,
  createAct1WorldItems,
  getAct1ZoneForMapAndX,
} from './data/act1WorldData';
import {
  ACT2_DOORWAYS,
  ACT2_PLATFORMS,
  ACT2_SHRINE_LOCATIONS,
  ACT2_SPIRIT_LANTERNS,
  ACT2_WIDTH,
  ACT2_Z2_DRAWBRIDGE_PLATFORM,
  ACT2_Z2_PLATFORMS,
  ACT2_Z2_WIDTH,
  ACT2_Z3_PLATFORMS,
  ACT2_Z3_SHORTCUT_PLATFORMS,
  ACT2_Z3_WIDTH,
  ACT2_Z4_PLATFORMS,
  ACT2_Z4_SHORTCUT_BRIDGE,
  ACT2_Z4_WIDTH,
  ACT2_Z5_PLATFORMS,
  ACT2_Z5_WIDTH,
  MO_CO_PLATFORMS,
  MO_CO_WIDTH,
  THACH_CAM_PLATFORMS,
  THACH_CAM_WIDTH,
  createAct2Enemies,
  createAct2WorldItems,
  getAct2ZoneForMapAndX,
} from './data/act2WorldData';
import {
  ACT3_DOORWAYS,
  ACT3_SHRINE_LOCATIONS,
  ACT3_SPIRIT_LANTERNS,
  ACT3_Z1_PLATFORMS,
  ACT3_Z1_WIDTH,
  ACT3_Z2_PLATFORMS,
  ACT3_Z2_WIDTH,
  createAct3Enemies,
  createAct3WorldItems,
  getAct3ZoneForMapAndX,
} from './data/act3WorldData';
import { GOURD_BUFF_DURATION_SEC } from './data/equipmentCatalog';

export * from './data/equipmentCatalog';
export * from './data/dialoguesAndLore';
export * from './data/act1WorldData';
export * from './data/act2WorldData';
export * from './data/act3WorldData';

export const DOORWAYS: Doorway[] = [...ACT1_DOORWAYS, ...ACT2_DOORWAYS, ...ACT3_DOORWAYS];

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

// Súng Hỏa Mai (Flintlock Gun Parry) & Bùa Hỏa Ngục (Hellfire Talisman) Constants
export const GUN_PARRY_WINDOW_SEC = 0.1; // Exact 100ms Gun Parry window before enemy strike hits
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

export const SHRINE_LOCATIONS: ShrineLocation[] = [
  ...ACT1_SHRINE_LOCATIONS,
  ...ACT2_SHRINE_LOCATIONS,
  ...ACT3_SHRINE_LOCATIONS,
];

export const SPIRIT_LANTERNS: SpiritLantern[] = [
  ...ACT1_SPIRIT_LANTERNS,
  ...ACT2_SPIRIT_LANTERNS,
  ...ACT3_SPIRIT_LANTERNS,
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
  if (mapId === 'act2_dinh_tan_vien') {
    return ACT2_Z5_PLATFORMS;
  }
  if (mapId === 'act3_thon_nho') {
    return ACT3_Z1_PLATFORMS;
  }
  if (mapId === 'act3_ngoai_vi') {
    return ACT3_Z2_PLATFORMS;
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
  if (mapId === 'act2_dinh_tan_vien') return ACT2_Z5_WIDTH;
  if (mapId === 'act3_thon_nho') return ACT3_Z1_WIDTH;
  if (mapId === 'act3_ngoai_vi') return ACT3_Z2_WIDTH;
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
  if (mapId === 'act2_dinh_tan_vien') {
    return { minY: -220, maxY: 620 };
  }
  if (mapId === 'act3_thon_nho') {
    return { minY: -180, maxY: 620 };
  }
  if (mapId === 'act3_ngoai_vi') {
    return { minY: -240, maxY: 540 };
  }
  return { minY: -320, maxY: 460 };
}

export function createInitialWorldItems(): WorldItem[] {
  return [...createAct1WorldItems(), ...createAct2WorldItems(), ...createAct3WorldItems()];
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
  hacThachDefeated = false,
  sonTinhDefeated = false,
  doiTruongDefeated = false,
  thietGiapDefeated = false,
  leThanhHaDuelWon = false,
): EnemyEntity[] {
  return [
    ...createAct1Enemies(manhBaDefeated, duoBossDefeated, huyetMaDefeated),
    ...createAct2Enemies(
      tranHacThuyDefeated,
      thuyTinhDefeated,
      macThanhAmDefeated,
      chuXichViemDefeated,
      mocVuongDefeated,
      lyThietYDefeated,
      hacThachDefeated,
      sonTinhDefeated,
    ),
    ...createAct3Enemies(doiTruongDefeated, thietGiapDefeated, leThanhHaDuelWon),
  ];
}

export function getZoneForMapAndX(mapId: MapId, x: number, y?: number) {
  return (
    getAct3ZoneForMapAndX(mapId, x) ??
    getAct2ZoneForMapAndX(mapId, x) ??
    getAct1ZoneForMapAndX(mapId, x, y)
  );
}

export function getZoneForX(x: number) {
  return getZoneForMapAndX('main', x);
}

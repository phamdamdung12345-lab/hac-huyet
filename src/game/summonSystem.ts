import {
  ACT2_Z3_DRY_DECK_Y,
  ACT2_Z4_ARENA_LEFT_X,
  ACT2_Z4_FLOOR_Y,
  ACT2_Z5_ARENA_LEFT_X,
  ACT2_Z5_ARENA_RIGHT_X,
  ACT2_Z5_SUMMIT_Y,
  ACT2_Z5_SUMMON_X,
} from './constants';
import { EnemyType, MapId, WorldBossId, WorldNpcId, WorldState } from './types';

export type SummonCompanionId =
  | 'minh_duc_thuy_cung'
  | 'minh_duc_moc_vuong'
  | 'minh_duc_son_tinh';

export type SummonRigStyle = 'ha_bac_officer' | 'taoist_maiden' | 'lithophone_sage';

export type SummonWeaponType = 'ha_bac_sword' | 'peach_sword' | 'jade_baton';

export type SummonSpellType = 'ha_bac_sword_wave' | 'tinh_hoa_seal' | 'acoustic_burst';

export type SummonUnlockFlag = 'minh_duc_companion_accepted';

export interface SummonCompanionConfig {
  id: SummonCompanionId;
  npcId: WorldNpcId;
  name: string;
  title: string;
  /** Classical archaic Vietnamese lore displayed on the confirmation prompt (strictly ZERO numbers). */
  lore: string;
  arenaZoneId: MapId;
  arenaX: number;
  arenaFloorY: number;
  arenaBounds: { minX: number; maxX: number };
  bossTypes: readonly EnemyType[];
  bossWorldId: WorldBossId;
  unlockFlag: SummonUnlockFlag;
  rigStyle: SummonRigStyle;
  weaponType: SummonWeaponType;
  spellType: SummonSpellType;
  maxHp: number;
  attackPower: number;
  posturePower: number;
  moveSpeed: number;
  meleeRange: number;
  spellCooldown: number;
  summonLine: string;
  victoryLine: string;
  fallLine: string;
}

export interface SummonUnlockFlags {
  minhDucCompanionAccepted: boolean;
  mocVuongDefeated: boolean;
  lyThietYDefeated: boolean;
  thuyTinhDefeated: boolean;
  sonTinhDefeated?: boolean;
}

export interface SummonSignView {
  companionId: SummonCompanionId;
  name: string;
  title: string;
  x: number;
  floorY: number;
  highlighted: boolean;
}

export interface PendingSummonPrompt {
  companionId: SummonCompanionId;
  name: string;
  title: string;
  lore: string;
}

export interface ActiveCompanionHud {
  id: SummonCompanionId;
  name: string;
  title: string;
  hp: number;
  maxHp: number;
  rigStyle: SummonRigStyle;
}

export type SummonCompanionState =
  | 'summoning'
  | 'follow'
  | 'engage'
  | 'attack'
  | 'cast'
  | 'deflect'
  | 'dodge'
  | 'hurt'
  | 'dissipating';

export interface SummonCompanionEntity {
  configId: SummonCompanionId;
  name: string;
  title: string;
  mapId: MapId;
  rigStyle: SummonRigStyle;
  weaponType: SummonWeaponType;
  spellType: SummonSpellType;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: 1 | -1;
  onGround: boolean;
  hp: number;
  maxHp: number;
  attackPower: number;
  posturePower: number;
  moveSpeed: number;
  meleeRange: number;
  state: SummonCompanionState;
  stateTimer: number;
  animTime: number;
  comboStep: number;
  attackCooldown: number;
  attackHasHit: boolean;
  spellCooldown: number;
  dodgeCooldown: number;
  deflectCooldown: number;
  invulnTimer: number;
  hitFlashTimer: number;
  wardPulseCooldown: number;
  bossTypes: readonly EnemyType[];
  arenaBounds: { minX: number; maxX: number };
}

/**
 * Extensible NPC Boss-Summon Companion Registry.
 * Bảo Quyên & Mạc Thanh Âm are non-combatant sanctuary scholars; Quan Võ Minh Đức (Xứ Hà Bắc)
 * is the sworn martial comrade available outside major boss arenas (and ready for future Acts).
 */
export const SUMMON_COMPANIONS: readonly SummonCompanionConfig[] = [
  {
    id: 'minh_duc_thuy_cung',
    npcId: 'minh_duc',
    name: 'Quan Võ Minh Đức'.normalize('NFC'),
    title: 'Võ Quan Xứ Hà Bắc · Đồng Hành Kết Nghĩa'.normalize('NFC'),
    lore: 'Võ quan trẻ rời quê hương xứ Hà Bắc lên đường truy tìm nguồn cơn thế sự rối ren cùng biến cố thần linh sa đọa. Giữ trọn lời thề kết nghĩa nơi sân Đền Tản Viên, y khắc ấn triệu hồi trước thềm Thủy Cung, nguyện rút trường kiếm sát cánh cùng huynh đài phá tan sóng dữ.'.normalize('NFC'),
    arenaZoneId: 'act2_bach_dang',
    arenaX: 7238,
    arenaFloorY: ACT2_Z3_DRY_DECK_Y,
    arenaBounds: { minX: 7316, maxX: 8306 },
    bossTypes: ['thuy_tinh'],
    bossWorldId: 'thuy_tinh',
    unlockFlag: 'minh_duc_companion_accepted',
    rigStyle: 'ha_bac_officer',
    weaponType: 'ha_bac_sword',
    spellType: 'ha_bac_sword_wave',
    maxHp: 640,
    attackPower: 15,
    posturePower: 12,
    moveSpeed: 146,
    meleeRange: 46,
    spellCooldown: 6.8,
    summonLine: 'Minh Đức có mặt! Sóng dữ Thủy Cung có lớn mấy cũng chẳng ngăn nổi lưỡi kiếm huynh đệ ta!'.normalize('NFC'),
    victoryLine: 'Sóng dữ đã lắng, chân tướng càng rõ thêm một phần. Hẹn gặp lại huynh đài nơi Đền Tản Viên!'.normalize('NFC'),
    fallLine: 'Khí lực đã cạn... Huynh đài hãy vững tay kiếm, tại hạ tạm rút về sơn môn!'.normalize('NFC'),
  },
  {
    id: 'minh_duc_moc_vuong',
    npcId: 'minh_duc',
    name: 'Quan Võ Minh Đức'.normalize('NFC'),
    title: 'Võ Quan Xứ Hà Bắc · Đồng Hành Kết Nghĩa'.normalize('NFC'),
    lore: 'Võ quan xứ Hà Bắc tinh thông kiếm pháp cổ truyền, tâm tính khẳng khái và trọng nghĩa khí. Trước cổ mộc tế đàn chìm trong tro lửa, y lưu lại ấn vàng trên thềm đá để ứng lời hẹn kết nghĩa, sẵn sàng sát cánh cùng huynh đài tìm ra sự thật chốn thế gian.'.normalize('NFC'),
    arenaZoneId: 'act2_rung_thieng',
    arenaX: ACT2_Z4_ARENA_LEFT_X - 52,
    arenaFloorY: ACT2_Z4_FLOOR_Y,
    arenaBounds: { minX: ACT2_Z4_ARENA_LEFT_X + 18, maxX: 8336 },
    bossTypes: ['moc_vuong'],
    bossWorldId: 'moc_vuong',
    unlockFlag: 'minh_duc_companion_accepted',
    rigStyle: 'ha_bac_officer',
    weaponType: 'ha_bac_sword',
    spellType: 'ha_bac_sword_wave',
    maxHp: 680,
    attackPower: 16,
    posturePower: 13,
    moveSpeed: 148,
    meleeRange: 46,
    spellCooldown: 6.8,
    summonLine: 'Đã hẹn kết nghĩa đồng hành, biển tro cổ thụ này há để huynh đài gánh một mình!'.normalize('NFC'),
    victoryLine: 'Cổ mộc tà yêu đã ngã xuống! Đường lên thượng nguồn mở rồi, tại hạ xin về Đền Tản Viên chờ huynh đài!'.normalize('NFC'),
    fallLine: 'Thương thế quá nặng... Huynh đài nhớ bảo trọng, tại hạ tạm thu ấn về đền!'.normalize('NFC'),
  },
  {
    id: 'minh_duc_son_tinh',
    npcId: 'minh_duc',
    name: 'Quan Võ Minh Đức'.normalize('NFC'),
    title: 'Võ Quan Xứ Hà Bắc · Đồng Hành Kết Nghĩa'.normalize('NFC'),
    lore: 'Võ quan xứ Hà Bắc theo chân huynh đài vượt qua trùng điệp mây mù lên tận Thượng Điện Tế Trời. Đứng trước vị Tản Viên Sơn Thánh bị Hắc Linh ăn mòn tâm trí, y dồn trọn chân khí khắc ấn vàng trên thềm đá cổ, thề cùng huynh đài gạt đòn mở lối giữa thiên lôi và thạch trụ.'.normalize('NFC'),
    arenaZoneId: 'act2_dinh_tan_vien',
    arenaX: ACT2_Z5_SUMMON_X,
    arenaFloorY: ACT2_Z5_SUMMIT_Y,
    arenaBounds: { minX: ACT2_Z5_ARENA_LEFT_X + 20, maxX: ACT2_Z5_ARENA_RIGHT_X - 20 },
    bossTypes: ['son_tinh'],
    bossWorldId: 'son_tinh',
    unlockFlag: 'minh_duc_companion_accepted',
    rigStyle: 'ha_bac_officer',
    weaponType: 'ha_bac_sword',
    spellType: 'ha_bac_sword_wave',
    maxHp: 760,
    attackPower: 18,
    posturePower: 15,
    moveSpeed: 152,
    meleeRange: 46,
    spellCooldown: 6.5,
    summonLine: 'Minh Đức ứng ấn! Ngay cả Đức Thánh Tản Viên cũng bị Hắc Linh vấy bẩn sao — huynh đệ ta quyết chém tan cơn mê sảng này!'.normalize('NFC'),
    victoryLine: 'Sơn Thánh đã hồi tỉnh trước khi tan vào linh khí... Lời người căn dặn về Ngũ Linh Ấn và cõi âm ty thật khiến lòng người rúng động!'.normalize('NFC'),
    fallLine: 'Uy áp non thiêng quá nặng nề... Huynh đài hãy giữ vững nghĩa khí, tại hạ xin tạm lui dưỡng thương!'.normalize('NFC'),
  },
];

export function getSummonCompanionById(
  id: SummonCompanionId,
): SummonCompanionConfig | undefined {
  return SUMMON_COMPANIONS.find((c) => c.id === id);
}

export function isSummonCompanionUnlocked(
  cfg: SummonCompanionConfig,
  worldState: WorldState,
  flags: SummonUnlockFlags,
): boolean {
  if (cfg.unlockFlag === 'minh_duc_companion_accepted') {
    return Boolean(
      flags.minhDucCompanionAccepted ||
        worldState.minhDucCompanionAccepted ||
        worldState.storyFlags?.minh_duc_companion_accepted,
    );
  }
  return false;
}

export function isSummonArenaBossDefeated(
  cfg: SummonCompanionConfig,
  worldState: WorldState,
  flags: SummonUnlockFlags,
): boolean {
  if (worldState.defeatedBosses.includes(cfg.bossWorldId)) return true;
  if (cfg.bossWorldId === 'moc_vuong') return flags.mocVuongDefeated;
  if (cfg.bossWorldId === 'ly_thiet_y') return flags.lyThietYDefeated;
  if (cfg.bossWorldId === 'thuy_tinh') return flags.thuyTinhDefeated;
  if (cfg.bossWorldId === 'son_tinh') return Boolean(flags.sonTinhDefeated);
  return false;
}

export function getAvailableSummonSignsForMap(
  mapId: MapId,
  worldState: WorldState,
  flags: SummonUnlockFlags,
  activeCompanionId: SummonCompanionId | null,
  playerCenterX: number,
  playerFootY: number,
): SummonSignView[] {
  const result: SummonSignView[] = [];
  for (const cfg of SUMMON_COMPANIONS) {
    if (cfg.arenaZoneId !== mapId) continue;
    if (activeCompanionId === cfg.id) continue;
    if (!isSummonCompanionUnlocked(cfg, worldState, flags)) continue;
    if (isSummonArenaBossDefeated(cfg, worldState, flags)) continue;
    const highlighted =
      Math.abs(playerCenterX - cfg.arenaX) < 52 &&
      Math.abs(playerFootY - cfg.arenaFloorY) < 46;
    result.push({
      companionId: cfg.id,
      name: cfg.name,
      title: cfg.title,
      x: cfg.arenaX,
      floorY: cfg.arenaFloorY,
      highlighted,
    });
  }
  return result;
}

export function createSummonCompanionEntity(
  cfg: SummonCompanionConfig,
  spawnX: number,
  spawnFloorY: number,
): SummonCompanionEntity {
  const w = 16;
  const h = 30;
  return {
    configId: cfg.id,
    name: cfg.name,
    title: cfg.title,
    mapId: cfg.arenaZoneId,
    rigStyle: cfg.rigStyle,
    weaponType: cfg.weaponType,
    spellType: cfg.spellType,
    x: spawnX - w / 2,
    y: spawnFloorY - h,
    vx: 0,
    vy: 0,
    w,
    h,
    facing: 1,
    onGround: true,
    hp: cfg.maxHp,
    maxHp: cfg.maxHp,
    attackPower: cfg.attackPower,
    posturePower: cfg.posturePower,
    moveSpeed: cfg.moveSpeed,
    meleeRange: cfg.meleeRange,
    state: 'summoning',
    stateTimer: 0.72,
    animTime: 0,
    comboStep: 0,
    attackCooldown: 0.32,
    attackHasHit: false,
    spellCooldown: 2.0,
    dodgeCooldown: 0,
    deflectCooldown: 0,
    invulnTimer: 0.85,
    hitFlashTimer: 0,
    wardPulseCooldown: 4.5,
    bossTypes: cfg.bossTypes,
    arenaBounds: { ...cfg.arenaBounds },
  };
}

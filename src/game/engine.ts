import { BgmTrackId, SoundEngine } from './audio';
import { getWeaponVfxPalette, resolveWeaponMoveVfxKey, vfxManager, VfxKey, VfxSpawnOpts } from './vfx';
import {
  ACT2_Z5_ACT3_GATE_X,
  ACT2_Z5_ARENA_LEFT_X,
  ACT2_Z5_ARENA_RIGHT_X,
  ACT2_Z5_BIA_DA_X,
  ACT2_Z5_BOSS_X,
  ACT2_Z5_FOG_GATE_X,
  ACT2_Z5_FOOT_Y,
  ACT2_Z5_MINIBOSS_LEFT_X,
  ACT2_Z5_MINIBOSS_RIGHT_X,
  ACT2_Z5_MINIBOSS_X,
  ACT2_Z5_MINIBOSS_Y,
  ACT2_Z5_PLATFORMS,
  ACT2_Z5_SHORTCUT_GATE_X,
  ACT2_Z5_SHORTCUT_RETURN_X,
  ACT2_Z5_SHRINE1_X,
  ACT2_Z5_SHRINE2_X,
  ACT2_Z5_SHRINE2_Y,
  ACT2_Z5_SPAWN_X,
  ACT2_Z5_STAGE2_X,
  ACT2_Z5_STAGE3_X,
  ACT2_Z5_STAGE4_X,
  ACT2_Z5_SUMMIT_Y,
  ACT2_Z5_WIDTH,
  getAct2Z5BaseY,
} from './data/act2WorldData';
import {
  MINH_DUC_Z5_PRE_BOSS_LINES,
  SON_TINH_DEFEAT_LINE,
  SON_TINH_INTRO_LINE,
  Z5_ACT3_THON_NHO_TEASER_LINES,
  Z5_BIA_DA_KY_UC_LINES,
  ACT3_Z1_GATE_LOCKED_LINE,
  ACT3_Z2_COLOA_GATE_TEASER_LINES,
  DUC_TRI_DONE_LINES,
  DUC_TRI_INTRO_LINES,
  DUC_TRI_NEED_CLEANSE_LINES,
  DUC_TRI_REWARD_LINES,
  HUY_HOANG_ACTIVE_LINES,
  HUY_HOANG_INTRO_LINES,
  HUY_HOANG_MINH_DUC_HINT_LINES,
  HUY_HOANG_REWARD_LINES,
  LE_THANH_HA_IDLE_LINES,
  LE_THANH_HA_POST_DUEL_LINES,
  LE_THANH_HA_PRE_DUEL_LINES,
  MINH_DUC_ACT3_PENSIVE_LINES,
} from './data/dialoguesAndLore';
import {
  ACT3_DUC_TRI_X,
  ACT3_HUY_HOANG_X,
  ACT3_MINH_DUC_X,
  ACT3_Z1_EXIT_GATE_X,
  ACT3_Z1_HUB_FLOOR_Y,
  ACT3_Z1_HUB_START_X,
  ACT3_Z1_PLATFORMS,
  ACT3_Z1_SHRINE_X,
  ACT3_Z1_SPAWN_X,
  ACT3_Z1_SPAWN_Y,
  ACT3_Z1_WIDTH,
  ACT3_Z2_COLOA_GATE_X,
  ACT3_Z2_FLOOR_Y,
  ACT3_Z2_LE_THANH_HA_LEFT_X,
  ACT3_Z2_LE_THANH_HA_RIGHT_X,
  ACT3_Z2_LE_THANH_HA_X,
  ACT3_Z2_MINIBOSS1_LEFT_X,
  ACT3_Z2_MINIBOSS1_RIGHT_X,
  ACT3_Z2_MINIBOSS2_LEFT_X,
  ACT3_Z2_MINIBOSS2_RIGHT_X,
  ACT3_Z2_PLATFORMS,
  ACT3_Z2_SHRINE1_X,
  ACT3_Z2_SHRINE2_X,
  ACT3_Z2_SPAWN_X,
  ACT3_Z2_TRENCH_Y,
  ACT3_Z2_WIDTH,
  getAct3Z1BaseY,
} from './data/act3WorldData';
import {
  ACT2_BAO_QUYEN_X,
  ACT2_BLACKSMITH_X,
  ACT2_EXIT_GATE_X,
  ACT2_MINH_DUC_X,
  ACT2_MUSICIAN_X,
  ACT2_SANCTUARY_START_X,
  ACT2_SHRINE_SUOI_REU_X,
  ACT2_SHRINE_X,
  ACT2_SPAWN_X,
  ACT2_TAOIST_X,
  ACT2_VALLEY_START_X,
  ACT2_WIDTH,
  ACT2_Z2_BELL_CHAIN_X,
  ACT2_Z2_BELL_CHAIN_Y,
  ACT2_Z2_DRY_GROUND_Y,
  ACT2_Z2_EXIT_PORTAL_X,
  ACT2_Z2_FERRYMAN_X,
  ACT2_Z2_FERRYMAN_Y,
  ACT2_Z2_SEALED_DOCK_X,
  ACT2_Z2_SHRINE1_X,
  ACT2_Z2_SHRINE2_X,
  ACT2_Z2_SHRINE2_Y,
  ACT2_Z2_SLUICE_GATE_X,
  ACT2_Z2_SPAWN_X,
  ACT2_Z2_WATER_SURFACE_Y,
  ACT2_Z2_WIDTH,
  ACT2_Z2_WINCH_X,
  ACT2_Z3_ARENA_FLOOR_Y,
  ACT2_Z3_ARENA_LEFT_PILLAR,
  ACT2_Z3_ARENA_LEFT_X,
  ACT2_Z3_ARENA_RIGHT_PILLAR,
  ACT2_Z3_ARENA_RIGHT_X,
  ACT2_Z3_BOSS_THRONE_X,
  ACT2_Z3_BOSS_TRIGGER_X,
  ACT2_Z3_DAN_DA_X,
  ACT2_Z3_DRY_DECK_Y,
  ACT2_Z3_EXIT_GATE_X,
  ACT2_Z3_SHORTCUT_WINCH_X,
  ACT2_Z3_SHORTCUT_WINCH_Y,
  ACT2_Z3_SHRINE1_X,
  ACT2_Z3_SHRINE2_X,
  ACT2_Z3_SHRINE2_Y,
  ACT2_Z3_SHRINE3_X,
  ACT2_Z3_SPAWN_X,
  ACT2_Z3_SWAMP_FLOOR_Y,
  ACT2_Z3_WATER_SURFACE_Y,
  ACT2_Z3_WIDTH,
  ACT2_Z4_ARENA_LEFT_X,
  ACT2_Z4_ARENA_RIGHT_X,
  ACT2_Z4_ASH_BEDS,
  ACT2_Z4_BAO_QUYEN_X,
  ACT2_Z4_BAO_QUYEN_Y,
  ACT2_Z4_BELL_ALTAR_X,
  ACT2_Z4_BELL_LOCATIONS,
  ACT2_Z4_BOSS_X,
  ACT2_Z4_BURNABLE_WALL_X,
  ACT2_Z4_EXIT_GATE_X,
  ACT2_Z4_FLOOR_Y,
  ACT2_Z4_HOLLOW_REAR_X,
  ACT2_Z4_LOWER_FLOOR_Y,
  ACT2_Z4_MINIBOSS_LEFT_X,
  ACT2_Z4_MINIBOSS_RIGHT_X,
  ACT2_Z4_MINIBOSS_X,
  ACT2_Z4_NGOC_BOI_X,
  ACT2_Z4_OIL_JAR_SPAWNS,
  ACT2_Z4_ROOT_TRAPS,
  ACT2_Z4_SHORTCUT_X,
  ACT2_Z4_SHORTCUT_Y,
  ACT2_Z4_SHRINE1_X,
  ACT2_Z4_SHRINE2_X,
  ACT2_Z4_SHRINE3_X,
  ACT2_Z4_SHRINE_KEEPER_X,
  ACT2_Z4_SPAWN_X,
  ACT2_Z4_STAGE2_X,
  ACT2_Z4_STAGE3_X,
  ACT2_Z4_STAGE4_X,
  ACT2_Z4_TOMB_ENTRANCE_X,
  ACT2_Z4_WATER_CHANNEL_X,
  ACT2_Z4_WATER_CHANNEL_Y,
  ACT2_Z4_WATER_WALL_X,
  ACT2_Z4_WIDTH,
  ALTAR_X,
  AREA_BANNER_DURATION_SEC,
  ARMOR_DEFINITIONS,
  BACH_DANG_EXIT_DIALOGUE,
  BAO_QUYEN_RESPEC_PEARL_COST,
  BAO_QUYEN_SPELL_SLOT_COST,
  BLACKSMITH_EMBER_UNKNOWN_REPLY,
  BLACKSMITH_MAX_UPGRADE_LEVEL,
  BOSS_ASH_DEFINITIONS,
  BRIDGE_GATE_X,
  BRIDGE_UPPER_Y,
  CONSUMABLE_DEFINITIONS,
  createInitialAttributes,
  createInitialEnemies,
  createInitialWorldItems,
  CRYPT_FLOOR_Y,
  CRYPT_MUD_ZONES,
  DAN_DA_SEALED_DIALOGUE,
  DAO_SI_THU_DEN_DIALOGUE,
  DASH_COOLDOWN_SEC,
  DEATH_BANNER_DURATION_SEC,
  DEATH_SLOWMO_SEC,
  DEFLECT_WINDOW_SEC,
  DIEN_PHAN_XET_SHRINE_X,
  DOOR_FADE_DURATION_SEC,
  DOORWAYS,
  DRINK_DURATION_SEC,
  DRINK_SPEED_MULTIPLIER,
  ENEMY_DEATH_COLLAPSE_SEC,
  ENEMY_DEATH_DURATION_SEC,
  FOG_GATE_LEFT_X,
  FOG_GATE_RIGHT_X,
  GATE_X,
  getDynamicBaoQuyenDialogues,
  getDynamicBlacksmithDialogues,
  getDynamicMinhDucAcceptedLines,
  getDynamicMusicianDialogues,
  getHacThuySurfaceY,
  getLanternsForMap,
  getMapProjectileBoundsY,
  getMapWidth,
  getPlatformsForMap,
  getWeaponAttackMoveSpec,
  getZoneForMapAndX,
  GHOST_LANTERN_RESPAWN_SEC,
  GOURD_HEAL_AMOUNT,
  GOURD_UPGRADE_ITEM_DEFINITIONS,
  GRAPPLE_COOLDOWN_SEC,
  GRAPPLE_DURATION_SEC,
  GRAPPLE_LAUNCH_VY,
  GROUND_Y,
  GUN_BASE_DAMAGE,
  GUN_COOLDOWN_SEC,
  GUN_MANA_COST,
  HEAVY_HOLD_THRESHOLD_SEC,
  HEAVY_STAMINA_COST,
  HEAVY_STRIKE_SEC,
  HEAVY_WINDUP_SEC,
  HERB_DEFINITIONS,
  HERB_SHRINE_REGROWTH_CHANCE,
  HIT_STUN_DURATION_SEC,
  HUYET_MA_ARENA_MAX_X,
  HUYET_MA_ARENA_MIN_X,
  HUYET_MA_BITE_HEAL,
  HUYET_LINH_DAO_LEECH_HEAVY,
  HUYET_LINH_DAO_LEECH_LIGHT,
  INCENSE_OFFERING_SEC,
  INFERNO_FLOOR_Y,
  INFUSION_EMBER_DEFINITIONS,
  JUKEBOX_TRACKS,
  KNIGHT_NPC_X,
  KNIGHT_NPC_Y,
  KNIGHT_QUEST_COMPLETE_DIALOGUE,
  KNIGHT_QUEST_REMINDER_DIALOGUE,
  KNIGHT_QUEST_START_DIALOGUE,
  LAVA_ZONES,
  LIGHT_COMBO_WINDOW_SEC,
  LIGHTNING_BLADE_DAMAGE,
  LIGHTNING_HAZARDS,
  LINH_CHAU_HOAN_COT_DEFINITION,
  MANH_KHAC_PHU_DEFINITION,
  MAX_SPELL_SLOTS,
  MINH_DUC_ACCEPT_LINES,
  MINH_DUC_DECLINE_LINES,
  MINH_DUC_INTRO_LINES,
  MO_CO_ARENA_LEFT_X,
  MO_CO_ARENA_RIGHT_X,
  MO_CO_CROSSBOW_TRAPS,
  MO_CO_FLOOR_Y,
  MO_CO_KHAC_MINH_X,
  MO_CO_RETURN_X,
  MO_CO_SHRINE_X,
  MO_CO_WIDTH,
  MUD_ZONES,
  MUSICIAN_SHOP_ITEMS,
  NAM_THIEN_ARENA_Y,
  NAM_THIEN_GATE_X,
  NAM_THIEN_PORTAL_X,
  OLD_MAN_DISGUISED_DIALOGUE,
  OLD_MAN_NPC_X,
  OPENING_CUTSCENE_LINES,
  OPENING_DIALOGUE,
  PERFECT_DODGE_HITSTOP_SEC,
  PERFECT_DODGE_WINDOW_SEC,
  PICKUP_DURATION_SEC,
  PIT2_LEVER_X,
  PIT2_LEVER_Y,
  PLAYER_GRAVITY,
  PLAYER_JUMP_VELOCITY,
  PLAYER_LIGHTNING_CHARGE_SEC,
  PLAYER_SPAWN_X,
  PLAYER_SPAWN_Y,
  POETRY_STATUE_X,
  PORTAL_ZONE3_X,
  QUEN_LANG_DURATION_SEC,
  RANGED_WEAPON_DEFINITIONS,
  RANGED_WEAPON_ORDER,
  RECIPE_DEFINITIONS,
  RING_DEFINITIONS,
  SEALED_DOCK_DIALOGUE,
  SHRINE_LOCATIONS,
  SHRINE_X,
  SHRINE2_X,
  SHRINE3_X,
  SHRINE3_Y,
  SKY_LIGHTNING_STRIKE_SEC,
  SKY_LIGHTNING_TELEGRAPH_SEC,
  SOMERSAULT_DURATION_SEC,
  SOUL_ORB_LINGER_SEC,
  SPELL_DEFINITIONS,
  SPELL_ORDER,
  STAGGER_DURATION_SEC,
  STAND_UP_DURATION_SEC,
  STAT_DEFINITIONS,
  THACH_CAM_ARENA_LEFT_X,
  THACH_CAM_ARENA_RIGHT_X,
  THACH_CAM_FLOOR_Y,
  THACH_CAM_RETURN_X,
  THACH_CAM_SHRINE_X,
  THACH_CAM_WIDTH,
  THUY_TINH_CUTSCENE_LINES,
  UPGRADE_MATERIAL_DEFINITIONS,
  UPPER_BRIDGE_GATE_X,
  VIRTUAL_HEIGHT,
  VIRTUAL_WIDTH,
  WATCHTOWER_LEVER_X,
  WATCHTOWER_LEVER_Y,
  WATCHTOWER_WIDTH,
  WEAPON_DEFINITIONS,
  WEAPON_INFUSION_DEFINITIONS,
  WEAPON_ORDER,
  WORLD_WIDTH,
  ZONE3_FOG_LEFT_X,
  ZONE3_FOG_RIGHT_X,
  ZONE4_EXIT_DIALOGUE,
  ZONE5_EXIT_DIALOGUE,
  Z4_BAO_QUYEN_LINES_ACTIVE,
  Z4_BAO_QUYEN_LINES_INTRO,
  Z4_BAO_QUYEN_LINES_REWARD,
  Z4_BELL_SALUTE_DIALOGUE,
  Z4_KHAC_MINH_CORPSE_LINES,
  Z4_SHRINE_KEEPER_LINES_ACTIVE,
  Z4_SHRINE_KEEPER_LINES_DONE,
  Z4_SHRINE_KEEPER_LINES_INTRO,
  Z4_SHRINE_KEEPER_LINES_REWARD,
} from './constants';
import {
  Afterimage,
  FloatingText,
  Particle,
  renderWorld,
} from './pixelSprites';
import {
  createSummonCompanionEntity,
  getAvailableSummonSignsForMap,
  getSummonCompanionById,
  SummonCompanionEntity,
  SummonCompanionId,
  SummonSignView,
  SummonUnlockFlags,
} from './summonSystem';
import {
  applyEnemyDamageTrail,
  applyGourdDrink,
  brewGourdPotion,
  buyFerrymanItem,
  buyShopArmor,
  buyShopRangedWeapon,
  buyShopRing,
  buyShopWeapon,
  canEquipArmor,
  canUnlockBridgeGate,
  canUnlockIronGate,
  canUnlockNamThienGate,
  clampDt,
  computeHacThuyEffects,
  computeVerticalCameraTarget,
  consumeBossSoulAsh,
  craftConsumableItem,
  cycleEquippedSpell,
  cycleSelectedConsumable,
  distributeSoulOrbs,
  equipRingInSlot,
  equipSpellInMemorySlots,
  evaluateManhBaEstusPunish,
  FerrymanGoodId,
  findNearestGrappleLantern,
  forgeArmorUpgrade,
  forgeWeaponUpgrade,
  getArmorStats,
  getBossDamageNegation,
  getBuffDodgeAgilityMultiplier,
  getBuffMoveSpeedMultiplier,
  getBurnResistanceMultiplier,
  getDashStaminaMultiplier,
  getDeflectManaRestore,
  getDeflectPostureBonusMultiplier,
  getDeflectStaminaRestore,
  getDeflectWindowSec,
  getDerivedPlayerStats,
  getDuoBossSpeedMultiplier,
  getGourdHealAmount,
  getItemUpgradeLevel,
  getKillStaminaRestore,
  getLightComboDuration,
  getManaRegenMultiplier,
  getManhBaSpeedMultiplier,
  getMaxGourdCharges,
  getMaxHpWithRings,
  getPassiveManaRegenPerSec,
  getPlayerAttackDamage,
  getPostureRecoveryMultiplier,
  getRangedShotDamage,
  getSoulGainMultiplier,
  getSpellDamage,
  getSpellSlotLimit,
  getStaminaRegenMultiplier,
  getWeaponInfusion,
  handInEmberToBlacksmith,
  infuseWeaponInInventory,
  isActionLockedByQuenLang,
  isArmorOverencumbered,
  isBleedImmuneEnemy,
  isFireVulnerableEnemy,
  isLethalLightningGrounding,
  isManhBaPhase2,
  isSpiritOrUndeadEnemy,
  levelUpPlayerStat,
  meetsSpellRequirements,
  meetsWeaponRequirements,
  normalizeItemUpgrades,
  resolveElementalMatchup,
  resolveEnemyDrop,
  resolveFlintlockShot,
  resolveIncomingEnemyHit,
  resolveLavaFall,
  resolveLethalLightningContact,
  resolvePlayerSlashOnEnemy,
  resolveSkyLightningStrike,
  resolveSonTinhWeaponMatchup,
  stepEnemyDamageTrail,
  stepTramLuan,
  syncEquippedSpells,
  syncSelectedConsumable,
  transmuteBossSoulAsh,
  unequipRingSlot,
  unequipSpellFromMemorySlots,
  upgradeGourdChargesInInventory,
  upgradeGourdPotencyInInventory,
  validateAndApplyRespec,
} from './rules';
import {
  buildAct1ResetSaveData,
  buildSaveFromState,
  clearSaveData,
  clearSeenTutorials,
  deriveWorldState,
  getSaveSummary,
  loadSaveData,
  loadSeenTutorials,
  markTutorialSeen,
  reconcileGourdRelicsFromChests,
  SaveDataV1,
  SaveSummary,
  writeSaveData,
} from './saveSystem';
import {
  AreaBannerState,
  ArmorId,
  BossAshId,
  BossMoveType,
  ConsumableId,
  ContextPrompt,
  CutsceneState,
  DialogueState,
  Doorway,
  DroppedSouls,
  EnemyEntity,
  FireTrailHazard,
  GamePhase,
  HerbId,
  HudSnapshot,
  InfusionEmberId,
  InspectItemId,
  InventoryState,
  KnightQuestState,
  MapId,
  MemoryBossId,
  PickupBanner,
  PlayerAttributes,
  PlayerState,
  Projectile,
  RangedWeaponId,
  RecipeId,
  RingId,
  ShrineLocationId,
  SkyLightningPillar,
  SoulOrb,
  SpellId,
  SpiritLantern,
  SpiritLanternKind,
  StatKey,
  ToastNotice,
  TutorialId,
  UpgradeMaterialId,
  WaterRipple,
  WeaponId,
  WeaponInfusionId,
  WeaponShockBurst,
  WorldItem,
  WorldState,
} from './types';

const PARTICLE_POOL_SIZE = 240;
const FLOAT_TEXT_POOL_SIZE = 24;
const AFTERIMAGE_POOL_SIZE = 16;
const SOUL_ORB_POOL_SIZE = 48;

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private onHudUpdate: (snap: HudSnapshot) => void;
  private sound = new SoundEngine();

  private rafId: number | null = null;
  private lastTs = 0;
  private elapsedTime = 0;
  private runElapsedSec = 0;
  private hudThrottle = 0;

  private phase: GamePhase = 'title';
  private hitstopTimer = 0;
  private shakeTrauma = 0;
  private deflectFlashTimer = 0;
  private perfectDodgeFlashTimer = 0;
  private playerPunishSignalTimer = 0;
  private shrineWaveTimer = 0;
  private shrine2WaveTimer = 0;
  private shrine3WaveTimer = 0;
  private shrineSuoiReuWaveTimer = 0;
  private shrineTanVienWaveTimer = 0;

  private currentMap: MapId = 'main';
  private cameraX = 0;
  private cameraY = 0;
  private cameraZoom = 1;
  private cutsceneShockwaveTimer = 0;
  private cutsceneKind: CutsceneState['kind'] = 'opening';
  private cutsceneStage: CutsceneState['stage'] = 'zoom_in';
  private cutsceneTimer = 0;
  private cutsceneTypedChars = 0;
  private cutsceneLineIndex = 0;
  private cutsceneBarProgress = 0;
  private cutsceneDrawTriggered = false;
  private skyRiftAlpha = 0;
  private gateUnlocked = false;
  private gateOpenProgress = 0;
  private bridgeGateUnlocked = false;
  private bridgeGateOpenProgress = 0;
  private upperBridgeGateUnlocked = false;
  private upperBridgeGateOpenProgress = 0;
  private namThienGateUnlocked = false;
  private namThienGateOpenProgress = 0;
  private watchtowerLeverPulled = false;
  private pit2LeverPulled = false;
  private chestOpened = false;
  private shrineLit = false;
  private shrine2Lit = false;
  private shrine3Lit = false;
  private shrineDienPhanXetLit = false;
  private shrineDienPhanXetWaveTimer = 0;
  private shrineSuoiReuLit = false;
  private shrineTanVienLit = false;
  private shrineDauDeLit = false;
  private shrineDauDeWaveTimer = 0;
  private shrineDinhNgapNuocLit = false;
  private shrineDinhNgapNuocWaveTimer = 0;
  private shrineBenCocLit = false;
  private shrineBenCocWaveTimer = 0;
  private shrineRungDuocLit = false;
  private shrineRungDuocWaveTimer = 0;
  private shrineThuyCungLit = false;
  private shrineThuyCungWaveTimer = 0;
  private shrineThachCamLit = false;
  private shrineThachCamWaveTimer = 0;
  private shrineBiaRungChayLit = false;
  private shrineBiaRungChayWaveTimer = 0;
  private shrineThungLungTroLit = false;
  private shrineThungLungTroWaveTimer = 0;
  private shrineRungThiengLit = false;
  private shrineRungThiengWaveTimer = 0;
  private shrineMoCoLit = false;
  private shrineMoCoWaveTimer = 0;
  private shrineChanDocTanVienLit = false;
  private shrineChanDocTanVienWaveTimer = 0;
  private shrineThemCoDienLit = false;
  private shrineThemCoDienWaveTimer = 0;
  private shrineEmergeTimers: Record<string, number> = {};
  private thachCamDongUnsealed = false;
  private macThanhAmDefeated = false;
  private thachCamFogGatesActive = false;
  private lyThietYDefeated = false;
  private lyThietYFogGatesActive = false;
  private hacThachDefeated = false;
  private hacThachFogGatesActive = false;
  private sonTinhDefeated = false;
  private sonTinhIntroSeen = false;
  private sonTinhFogGatesActive = false;
  private z5ShortcutUnlocked = false;
  // Act III Zone 1 & Zone 2 state
  private shrineDauThonLit = false;
  private shrineDauThonWaveTimer = 0;
  private shrineNgoaiViLit = false;
  private shrineNgoaiViWaveTimer = 0;
  private shrinePhaoDaiLit = false;
  private shrinePhaoDaiWaveTimer = 0;
  private doiTruongHoaMaiDefeated = false;
  private doiTruongFogGatesActive = false;
  private thietGiapThuThanhDefeated = false;
  private thietGiapFogGatesActive = false;
  private ducTriQuestState: KnightQuestState = 'not_started';
  private huyHoangQuestState: KnightQuestState = 'not_started';
  private leThanhHaDuelWon = false;
  private leThanhHaQuestStarted = false;
  private hasCongThanhCoKey = false;
  private act3Entered = false;
  private jukeboxTrack: BgmTrackId | null = null;
  private tramThuyDrawbridgeDropped = false;
  private tramThuySluiceOpen = false;
  private tramThuySluiceProgress = 0;
  private bachDangShortcutDropped = false;
  private rungThiengShortcutDropped = false;
  private ferrymanMet = false;
  private winchAmbushSpawned = false;
  private act2Unlocked = false;
  private daoSiMet = false;
  private visitedAreaBanners = new Set<string>();
  private areaBanner: AreaBannerState | null = null;
  private areaBannerSeq = 1;
  private gourdHealSeq = 0;
  private activeShrineId: ShrineLocationId = 'bo_song_vong_xuyen';
  private manhBaDefeated = false;
  private duoBossDefeated = false;
  private huyetMaDefeated = false;
  private tranHacThuyDefeated = false;
  private thuyTinhDefeated = false;
  private thuyTinhIntroSeen = false;
  private thuyTinhFogGatesActive = false;
  private chuXichViemDefeated = false;
  private chuXichViemFogGatesActive = false;
  private mocVuongDefeated = false;
  private mocVuongFogGatesActive = false;
  private arenaWaterElectrifiedTimer = 0;
  private arenaShockTickCooldown = 0;
  private blacksmithTalked = false;
  private knightQuestState: KnightQuestState = 'not_started';
  private oldManMet = false;
  private fogGatesActive = false;
  private zone3FogGatesActive = false;
  private unlockedShrines: ShrineLocationId[] = ['dai_phan_xet'];
  private savedWorldState?: WorldState;
  private teleportFadeTimer = 0;
  private teleportTarget: ShrineLocationId | null = null;
  private teleportSwitched = false;
  private doorFadeTimer = 0;
  private pendingDoorway: Doorway | null = null;
  private doorSwitched = false;

  // Soulslike Death Screen & Dropped Souls state
  private deathSlowMoTimer = 0;
  private deathSequenceTimer = 0;
  private droppedSouls: DroppedSouls | null = null;

  // Ký Ức Chiến (Isolated Boss Rematch Mode — zero campaign side effects)
  private isMemoryRematch = false;
  private memoryBossId: MemoryBossId | null = null;
  private memorySnapshot: {
    currentMap: MapId;
    activeShrineId: ShrineLocationId;
    player: PlayerState;
    inventory: InventoryState;
    selectedConsumable: ConsumableId | null;
    droppedSouls: DroppedSouls | null;
    enemies: EnemyEntity[];
    items: WorldItem[];
    cameraX: number;
    cameraY: number;
    fogGatesActive: boolean;
    zone3FogGatesActive: boolean;
    thuyTinhFogGatesActive: boolean;
    thachCamFogGatesActive: boolean;
    chuXichViemFogGatesActive: boolean;
    mocVuongFogGatesActive: boolean;
    lyThietYFogGatesActive: boolean;
    hacThachFogGatesActive: boolean;
    sonTinhFogGatesActive: boolean;
    doiTruongFogGatesActive: boolean;
    thietGiapFogGatesActive: boolean;
    activeCompanion: SummonCompanionEntity | null;
    stats: { kills: number; perfectDeflects: number; perfectDodges: number };
    runElapsedSec: number;
  } | null = null;

  // Zone 3 Advanced Spirit Lanterns, Lightning Hazards, Inferno Trails & Duo Boss Coordinator
  private ghostLanternCooldowns = new Map<string, number>();
  private bellSwingPhases = new Map<string, number>();
  private activeGrappleKind: SpiritLanternKind = 'red';
  private lightningDamageCooldown = 0;
  private duoAggroTurn: 'nguu_dau' | 'ma_dien' = 'nguu_dau';
  private duoAggroTimer = 2.6;
  private fireTrails: FireTrailHazard[] = [];
  private skyPillars: SkyLightningPillar[] = [];
  private weaponShockBursts: WeaponShockBurst[] = [];

  // Zone 4 Interactive Environmental Hazards, Water-Channel Puzzle & Shrine Keeper Quest
  private z4ShrineKeeperState: KnightQuestState = 'not_started';
  private z4HasNgocBoiTranSon = false;
  private z4WaterChannelOpened = false;
  private z4BurnableWallBroken = false;
  private z4BurnableWallHp = 5;
  private z4WaterfallTimer = 0;
  private z4EmberGaleTimer = 0;
  private z4EmberGaleCooldown = 26;
  private z4GaleBranchSpawnTimer = 0;
  private z4GaleTelegraphs: Array<{ x: number; telegraph: number; spawned: boolean }> = [];
  private z4RootSnareTimer = 0;
  private z4RootTrapCooldown = 0;
  private z4OilJars: Array<{ id: string; x: number; y: number; broken: boolean }> =
    ACT2_Z4_OIL_JAR_SPAWNS.map((j) => ({ ...j, broken: false }));
  // Sub-Area 4B (Mộ Cổ Tướng Quân) & Zone 4 Side Quests (Bảo Quyên & 3 Chuông Chiêu Hồn)
  private z4TombWallBroken = false;
  private z4BaoQuyenState: KnightQuestState = 'not_started';
  private z4HasKhacMinhRelics = false;
  private z4BellsCleared: number[] = [];
  private z4BellRewardClaimed = false;
  private minhDucCompanionAccepted = false;
  private moCoCrossbowTimers = new Map<string, number>();
  private activeCompanion: SummonCompanionEntity | null = null;
  private pendingSummonId: SummonCompanionId | null = null;

  private player: PlayerState;
  private enemies: EnemyEntity[] = [];
  private items: WorldItem[] = [];
  private projectiles: Projectile[] = [];
  private projectileSeq = 1;
  private soulOrbs: SoulOrb[] = [];
  private soulOrbCursor = 0;
  private soulChimeCounter = 0;
  private inventory: InventoryState;
  private dialogue: DialogueState | null = null;
  private toast: ToastNotice | null = null;
  private toastTimer = 0;
  private toastSeq = 1;
  private pickupBanner: PickupBanner | null = null;
  private pickupBannerTimer = 0;
  private pickupBannerSeq = 1;

  private combatTimer = 0;
  private saveSummary: SaveSummary | null = null;
  private lastSafeLedgeX = PLAYER_SPAWN_X;
  private lastSafeLedgeY = PLAYER_SPAWN_Y;
  private lastSafeLedgeMap: MapId = 'main';
  private seenTutorials: Set<TutorialId> = loadSeenTutorials();
  private activeTutorial: TutorialId | null = null;
  private pendingTutorialAfterDialogue: TutorialId | null = null;
  private selectedConsumable: ConsumableId | null = null;
  private quickSlotSwapSeq = 0;
  private spellSwapSeq = 0;
  private firstQuySaiShardDropped = false;
  private stats = {
    kills: 0,
    perfectDeflects: 0,
    perfectDodges: 0,
  };

  // Unified input state (held + edge-triggered + simultaneous multi-touch virtual state)
  private held = new Set<string>();
  private justPressed = new Set<string>();
  private mouseLeftHeld = false;
  private mouseRightHeld = false;
  private virtualMoveDir: -1 | 0 | 1 = 0;
  private virtualDeflectHeld = false;
  private virtualAttackHeld = false;

  // Zero-GC pre-allocated pools
  private particles: Particle[] = [];
  private particleCursor = 0;
  private floatingTexts: FloatingText[] = [];
  private floatTextCursor = 0;
  private afterimages: Afterimage[] = [];
  private afterimageCursor = 0;
  private waterRipples: WaterRipple[] = [];
  private waterRippleCursor = 0;
  private wadeRippleCooldown = 0;
  private ashSpawnTimer = 0;
  private emberSpawnTimer = 0;

  constructor(canvas: HTMLCanvasElement, onHudUpdate: (snap: HudSnapshot) => void) {
    this.canvas = canvas;
    this.canvas.width = VIRTUAL_WIDTH * 2;
    this.canvas.height = VIRTUAL_HEIGHT * 2;
    const ctx =
      canvas.getContext('2d', { alpha: false }) ?? canvas.getContext('2d');
    if (!ctx) throw new Error('Không thể khởi tạo khung vẽ 2D trên trình duyệt này.');
    this.ctx = ctx;
    this.ctx.imageSmoothingEnabled = false;
    this.onHudUpdate = onHudUpdate;

    // Pre-allocate pools
    for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 1,
        size: 2,
        color: '#ffffff',
        gravity: 0,
        kind: 'ash',
      });
    }
    for (let i = 0; i < FLOAT_TEXT_POOL_SIZE; i++) {
      this.floatingTexts.push({
        active: false,
        x: 0,
        y: 0,
        vy: -18,
        text: '',
        color: '#fff',
        life: 0,
        maxLife: 1,
      });
    }
    for (let i = 0; i < AFTERIMAGE_POOL_SIZE; i++) {
      this.afterimages.push({
        active: false,
        x: 0,
        y: 0,
        facing: 1,
        life: 0,
        maxLife: 0.25,
        tone: 'crimson',
      });
    }
    for (let i = 0; i < 48; i++) {
      this.waterRipples.push({
        active: false,
        x: 0,
        y: 0,
        radius: 2,
        maxRadius: 18,
        life: 0,
        maxLife: 0.7,
        color: '#99f6e4',
      });
    }
    for (let i = 0; i < SOUL_ORB_POOL_SIZE; i++) {
      this.soulOrbs.push({
        active: false,
        mapId: 'main',
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        value: 0,
        lingerTimer: 0,
        age: 0,
        floorY: GROUND_Y,
        hue: 'cyan',
      });
    }

    this.inventory = {
      hasLenhBai: false,
      hasChiaKhoaCauNaiHa: false,
      hasChiaKhoaNamThienMon: false,
      hasAnTinNamThienMon: false,
      hasVongCuongHuyetMa: false,
      hasSungHoaMai: false,
      hasThuyHanhPhu: false,
      ownedRangedWeapons: [],
      equippedRanged: null,
      hasBuaHoaNguc: false,
      ownedSpells: [],
      equippedSpells: [],
      equippedSpell: null,
      herbs: {
        bi_ngan: 0,
        bun_lanh: 0,
        tro_tan: 1,
        hoa_u_lan: 0,
        mat_dang: 0,
        thuy_lien_den: 0,
        re_da_ngan_nam: 0,
        suong_mu_thao: 0,
        huyet_duong_xi: 0,
        thao_duoc_bach_cot: 0,
      },
      steepedHerbs: [],
      consumables: {
        dan_hoan_hoi_khi: 0,
        bot_tro_ho_than: 0,
        huyet_dan_cap_toc: 0,
        linh_tuc_dan: 0,
        dan_giai_doc_hac_thuy: 0,
        linh_dan_cuong_can: 0,
        tu_linh_dan: 0,
        huyet_khi_tan: 0,
        thanh_tam_dan: 0,
        ho_mach_dan: 0,
        thanh_hon_tan: 0,
      },
      unlockedRecipes: [],
      bossAshes: {
        tan_tro_manh_ba: 0,
        tan_tro_huyet_ma: 0,
        tan_tro_nguu_ma: 0,
        tan_tro_thuy_tinh: 0,
        tan_tro_moc_vuong: 0,
        tan_tro_son_tinh: 0,
      },
      honPhach: 120,
      thanThiet: 0,
      upgradeMaterials: {
        than_thiet: 0,
        khoi_than_thiet_lon: 0,
        manh_than_thiet_co: 0,
        than_thiet_nguyen_khoi: 0,
        than_hong_ngan_nam: 0,
      },
      weaponLevel: 0,
      ownedWeapons: ['huyet_linh_dao'],
      equippedWeapon: 'huyet_linh_dao',
      weaponInfusions: {},
      ownedEmbers: [],
      unlockedEmbers: [],
      armorLevel: 0,
      ownedArmors: ['chien_bao_lam_son'],
      equippedArmor: 'chien_bao_lam_son',
      ringSlotsUnlocked: false,
      ownedRings: [],
      equippedRings: [null, null],
      manhBauRuou: 0,
      hatGiongCoThu: 0,
      gourdChargeUpgrades: 0,
      gourdPotencyUpgrades: 0,
      linhChauHoanCot: 0,
      manhKhacPhu: 0,
      spellSlotUpgrades: 0,
      baoQuyenRespecPearlBought: false,
      baoQuyenSpellSlotBought: false,
      itemUpgrades: {
        huyet_linh_dao: 0,
        chien_bao_lam_son: 0,
      },
      attributes: createInitialAttributes(),
    };
    this.player = this.createInitialPlayer(false);
    this.enemies = this.createAllEnemies(true);
    this.items = createInitialWorldItems();

    // Seed initial ambient ash across Zone 1
    for (let i = 0; i < 36; i++) {
      this.spawnParticle(
        Math.random() * VIRTUAL_WIDTH,
        Math.random() * GROUND_Y,
        -6 - Math.random() * 8,
        10 + Math.random() * 14,
        2.5 + Math.random() * 3,
        Math.random() > 0.7 ? 2 : 1,
        Math.random() > 0.35 ? '#8f8488' : '#b83c3c',
        0,
        'ash',
      );
    }

    try {
      this.saveSummary = getSaveSummary(loadSaveData());
    } catch {
      this.saveSummary = null;
    }
    this.bindEvents();
    this.pushHud();
  }

  private createInitialPlayer(hasDrawnBlade: boolean): PlayerState {
    const derived = getDerivedPlayerStats(
      this.inventory.attributes,
      this.inventory.spellSlotUpgrades ?? 0,
    );
    const effectiveMaxHp = getMaxHpWithRings(derived.maxHp, this.inventory.equippedRings);
    return {
      x: PLAYER_SPAWN_X,
      y: PLAYER_SPAWN_Y,
      vx: 0,
      vy: 0,
      w: 14,
      h: 26,
      facing: 1,
      onGround: true,
      airJumpsLeft: 1,
      somersaultTimer: 0,
      somersaultDuration: SOMERSAULT_DURATION_SEC,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      attackBufferTimer: 0,
      dashBufferTimer: 0,
      hp: effectiveMaxHp,
      maxHp: effectiveMaxHp,
      stamina: derived.maxStamina,
      maxStamina: derived.maxStamina,
      mana: derived.maxMana,
      maxMana: derived.maxMana,
      staminaRegenDelay: 0,
      posture: 0,
      maxPosture: 100,
      postureDecayDelay: 0,
      tramLuan: 0,
      maxTramLuan: 100,
      inMud: false,
      inHacThuy: false,
      hacThuyCorrosionTimer: 0,
      hacThuyResistTimer: 0,
      quenLangTimer: 0,
      gourdCharges: getMaxGourdCharges(this.inventory),
      maxGourdCharges: getMaxGourdCharges(this.inventory),
      steepedHerbs: [...this.inventory.steepedHerbs],
      activeBuffs: [],
      weaponLevel: this.inventory.weaponLevel,
      equippedWeapon: this.inventory.equippedWeapon ?? 'huyet_linh_dao',
      equippedRanged: this.inventory.equippedRanged,
      rangedAimTimer: 0,
      armorLevel: this.inventory.armorLevel,
      equippedArmor: this.inventory.equippedArmor,
      grappleTargetX: 0,
      grappleTargetY: 0,
      grappleStartX: 0,
      grappleStartY: 0,
      grappleCooldown: 0,
      action: hasDrawnBlade ? 'idle' : 'kneel',
      actionTimer: 0,
      actionDuration: 0,
      comboStep: 0,
      comboWindowTimer: 0,
      attackHitIds: [],
      dashCooldown: 0,
      invulnTimer: 0,
      perfectDodgeWindowTimer: 0,
      heavyAttackBufferTimer: 0,
      heavyChargeHoldTimer: 0,
      heavySlamDustSpawned: false,
      deflectTimer: 0,
      deflectCooldown: 0,
      hitFlashTimer: 0,
      scaleX: 1,
      scaleY: 1,
      walkDist: 0,
      hasDrawnBlade,
      wallSlideDir: 0,
      gunCooldown: 0,
      spellCooldown: 0,
      lavaBurnCooldown: 0,
      blackFireBurnTimer: 0,
      inAshBed: false,
      ashBedBurnCooldown: 0,
      emberWardTimer: 0,
      emberWardTickCooldown: 0,
      fireWardTimer: 0,
      muzzleFlashTimer: 0,
      lightningChargeTimer: 0,
    };
  }

  private createAllEnemies(forceAllAlive = false): EnemyEntity[] {
    const list = forceAllAlive
      ? createInitialEnemies(
          false,
          false,
          false,
          false,
          false,
          false,
          false,
          false,
          false,
          false,
          false,
          false,
          false,
          false,
        )
      : createInitialEnemies(
          this.manhBaDefeated,
          this.duoBossDefeated,
          this.huyetMaDefeated,
          this.tranHacThuyDefeated,
          this.thuyTinhDefeated,
          this.macThanhAmDefeated,
          this.chuXichViemDefeated,
          this.mocVuongDefeated,
          this.lyThietYDefeated,
          this.hacThachDefeated,
          this.sonTinhDefeated,
          this.doiTruongHoaMaiDefeated,
          this.thietGiapThuThanhDefeated,
          this.leThanhHaDuelWon,
        );
    for (const en of list) {
      if (en.type === 'thach_binh' && en.state === 'guard') {
        en.ambushHidden = true;
      }
      if (en.type === 'le_thanh_ha') {
        en.duelSparring = false;
        en.duelYielded = forceAllAlive ? false : this.leThanhHaDuelWon;
        en.isBoss = false;
        en.state = 'idle';
        en.vx = 0;
      }
    }
    return list;
  }

  private spawnBossVfx(key: string, worldX: number, worldY: number, opts?: VfxSpawnOpts) {
    vfxManager.spawn(key as VfxKey, worldX, worldY, opts);
  }

  private getActiveShrineX(): number {
    if (this.activeShrineId === 'phao_dai_da_ong') return ACT3_Z2_SHRINE2_X;
    if (this.activeShrineId === 'ngoai_vi_chien_hao') return ACT3_Z2_SHRINE1_X;
    if (this.activeShrineId === 'dau_thon') return ACT3_Z1_SHRINE_X;
    if (this.activeShrineId === 'them_co_dien') return ACT2_Z5_SHRINE2_X;
    if (this.activeShrineId === 'chan_doc_tan_vien') return ACT2_Z5_SHRINE1_X;
    if (this.activeShrineId === 'mo_co_tuong_quan') return MO_CO_SHRINE_X;
    if (this.activeShrineId === 'rung_thieng') return ACT2_Z4_SHRINE3_X;
    if (this.activeShrineId === 'thung_lung_tro') return ACT2_Z4_SHRINE2_X;
    if (this.activeShrineId === 'bia_rung_chay') return ACT2_Z4_SHRINE1_X;
    if (this.activeShrineId === 'thach_cam_dong') return THACH_CAM_SHRINE_X;
    if (this.activeShrineId === 'thuy_cung') return ACT2_Z3_SHRINE3_X;
    if (this.activeShrineId === 'rung_duoc') return ACT2_Z3_SHRINE2_X;
    if (this.activeShrineId === 'ben_coc_bach_dang') return ACT2_Z3_SHRINE1_X;
    if (this.activeShrineId === 'dinh_ngap_nuoc') return ACT2_Z2_SHRINE2_X;
    if (this.activeShrineId === 'dau_de') return ACT2_Z2_SHRINE1_X;
    if (this.activeShrineId === 'den_tan_vien') return ACT2_SHRINE_X;
    if (this.activeShrineId === 'suoi_reu') return ACT2_SHRINE_SUOI_REU_X;
    if (this.activeShrineId === 'dien_phan_xet') return DIEN_PHAN_XET_SHRINE_X;
    if (this.activeShrineId === 'chan_cong_troi') return SHRINE3_X;
    if (this.activeShrineId === 'cau_nai_ha') return SHRINE2_X;
    return SHRINE_X;
  }

  private getActiveShrineY(): number {
    if (this.activeShrineId === 'phao_dai_da_ong' || this.activeShrineId === 'ngoai_vi_chien_hao') {
      return ACT3_Z2_FLOOR_Y;
    }
    if (this.activeShrineId === 'dau_thon') return ACT3_Z1_HUB_FLOOR_Y;
    if (this.activeShrineId === 'them_co_dien') return ACT2_Z5_SHRINE2_Y;
    if (this.activeShrineId === 'chan_doc_tan_vien') return ACT2_Z5_FOOT_Y;
    if (this.activeShrineId === 'mo_co_tuong_quan') return MO_CO_FLOOR_Y;
    if (
      this.activeShrineId === 'bia_rung_chay' ||
      this.activeShrineId === 'thung_lung_tro' ||
      this.activeShrineId === 'rung_thieng'
    ) {
      return ACT2_Z4_FLOOR_Y;
    }
    if (this.activeShrineId === 'thach_cam_dong') return THACH_CAM_FLOOR_Y;
    if (this.activeShrineId === 'thuy_cung') return ACT2_Z3_ARENA_FLOOR_Y;
    if (this.activeShrineId === 'rung_duoc') return ACT2_Z3_SHRINE2_Y;
    if (this.activeShrineId === 'ben_coc_bach_dang') return ACT2_Z3_DRY_DECK_Y;
    if (this.activeShrineId === 'dinh_ngap_nuoc') return ACT2_Z2_SHRINE2_Y;
    if (this.activeShrineId === 'dau_de') return ACT2_Z2_DRY_GROUND_Y;
    if (this.activeShrineId === 'dien_phan_xet') return NAM_THIEN_ARENA_Y;
    if (this.activeShrineId === 'chan_cong_troi') return SHRINE3_Y;
    return GROUND_Y;
  }

  private getActiveShrineMapId(): MapId {
    if (this.activeShrineId === 'ngoai_vi_chien_hao' || this.activeShrineId === 'phao_dai_da_ong') {
      return 'act3_ngoai_vi';
    }
    if (this.activeShrineId === 'dau_thon') {
      return 'act3_thon_nho';
    }
    if (this.activeShrineId === 'chan_doc_tan_vien' || this.activeShrineId === 'them_co_dien') {
      return 'act2_dinh_tan_vien';
    }
    if (this.activeShrineId === 'mo_co_tuong_quan') {
      return 'act2_mo_co';
    }
    if (
      this.activeShrineId === 'bia_rung_chay' ||
      this.activeShrineId === 'thung_lung_tro' ||
      this.activeShrineId === 'rung_thieng'
    ) {
      return 'act2_rung_thieng';
    }
    if (this.activeShrineId === 'thach_cam_dong') {
      return 'act2_thach_cam_dong';
    }
    if (
      this.activeShrineId === 'ben_coc_bach_dang' ||
      this.activeShrineId === 'rung_duoc' ||
      this.activeShrineId === 'thuy_cung'
    ) {
      return 'act2_bach_dang';
    }
    if (this.activeShrineId === 'dau_de' || this.activeShrineId === 'dinh_ngap_nuoc') {
      return 'act2_tram_thuy';
    }
    return this.activeShrineId === 'den_tan_vien' || this.activeShrineId === 'suoi_reu'
      ? 'act2_tan_vien'
      : 'main';
  }

  private getDisabledLanternIds(): Set<string> {
    const disabled = new Set<string>();
    for (const [id, cd] of this.ghostLanternCooldowns.entries()) {
      if (cd > 0) disabled.add(id);
    }
    if (!this.pit2LeverPulled) {
      for (const lantern of getLanternsForMap('main')) {
        if (lantern.requiresLever) disabled.add(lantern.id);
      }
    }
    return disabled;
  }

  public debugTeleport(
    x: number,
    y = GROUND_Y - 26,
    unlockAll = false,
    mapId: MapId = 'main',
  ) {
    this.currentMap = mapId;
    const mapW = getMapWidth(mapId);
    this.player.x = Math.max(28, Math.min(mapW - 40, x));
    this.player.y = y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.hasDrawnBlade = true;
    this.player.action = 'idle';
    if (unlockAll) {
      this.inventory.hasLenhBai = true;
      this.inventory.hasChiaKhoaCauNaiHa = true;
      this.inventory.hasChiaKhoaNamThienMon = true;
      this.gateUnlocked = true;
      this.gateOpenProgress = 1;
      this.bridgeGateUnlocked = true;
      this.bridgeGateOpenProgress = 1;
      this.upperBridgeGateUnlocked = true;
      this.upperBridgeGateOpenProgress = 1;
      this.namThienGateUnlocked = true;
      this.namThienGateOpenProgress = 1;
      this.watchtowerLeverPulled = true;
      this.pit2LeverPulled = true;
      this.manhBaDefeated = true;
      this.shrineLit = true;
      this.shrine2Lit = true;
      this.shrine3Lit = true;
      if (!this.inventory.ownedArmors.includes('giap_sat_tran_nam')) {
        this.inventory.ownedArmors.push('giap_sat_tran_nam');
      }
      for (const sid of ['bo_song_vong_xuyen', 'cau_nai_ha', 'chan_cong_troi'] as ShrineLocationId[]) {
        if (!this.unlockedShrines.includes(sid)) {
          this.unlockedShrines.push(sid);
        }
      }
    }
    this.cameraX = Math.max(0, Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), this.player.x - VIRTUAL_WIDTH * 0.42));
    this.cameraY = computeVerticalCameraTarget(
      this.currentMap,
      this.player.x,
      this.player.y + this.player.h / 2,
    );
    this.pushHud();
  }

  public startLoop() {
    if (this.rafId !== null) return;
    this.lastTs = performance.now();
    let modalFrameCount = 0;
    const tick = (now: number) => {
      if (this.rafId === null) return;
      // Schedule next frame first so an unexpected frame error can never permanently freeze the game loop
      this.rafId = requestAnimationFrame(tick);
      const rawDt = (now - this.lastTs) / 1000;
      this.lastTs = now;
      const dt = Math.min(clampDt(rawDt), 0.033);
      const isModalOverlay =
        this.phase === 'inventory' ||
        this.phase === 'guide' ||
        this.phase === 'blacksmith' ||
        this.phase === 'ferryman' ||
        this.phase === 'musician' ||
        this.phase === 'summon_confirm' ||
        this.phase === 'paused';

      try {
        if (isModalOverlay) {
          // Render once on modal entry then idle so DOM modals stay silky smooth
          if (modalFrameCount < 1) {
            this.render();
            modalFrameCount += 1;
          }
        } else {
          modalFrameCount = 0;
          this.update(dt);
          this.render();
        }
      } catch (err) {
        console.error('[HuyetLeEngine] Frame error recovered:', err);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.unbindEvents();
    this.sound.destroy();
  }

  // --- GLOBAL / UI PUBLIC ACTIONS ---

  private getWorldState(): WorldState {
    return deriveWorldState({
      existing: this.savedWorldState,
      manhBaDefeated: this.manhBaDefeated,
      huyetMaDefeated: this.huyetMaDefeated,
      duoBossDefeated: this.duoBossDefeated,
      tranHacThuyDefeated: this.tranHacThuyDefeated,
      thuyTinhDefeated: this.thuyTinhDefeated,
      macThanhAmDefeated: this.macThanhAmDefeated,
      chuXichViemDefeated: this.chuXichViemDefeated,
      lyThietYDefeated: this.lyThietYDefeated,
      mocVuongDefeated: this.mocVuongDefeated,
      hacThachDefeated: this.hacThachDefeated,
      sonTinhDefeated: this.sonTinhDefeated,
      doiTruongHoaMaiDefeated: this.doiTruongHoaMaiDefeated,
      thietGiapThuThanhDefeated: this.thietGiapThuThanhDefeated,
      ducTriQuestState: this.ducTriQuestState,
      huyHoangQuestState: this.huyHoangQuestState,
      leThanhHaDuelWon: this.leThanhHaDuelWon,
      leThanhHaQuestStarted: this.leThanhHaQuestStarted,
      hasCongThanhCoKey: this.hasCongThanhCoKey,
      act3Entered: this.act3Entered,
      z5ShortcutUnlocked: this.z5ShortcutUnlocked,
      z4TombWallBroken: this.z4TombWallBroken,
      z4BaoQuyenCompleted: this.z4BaoQuyenState === 'completed',
      minhDucCompanionAccepted: this.minhDucCompanionAccepted,
      act2Unlocked: this.act2Unlocked,
      unlockedEmbers: this.inventory.unlockedEmbers ?? [],
      thachCamDongUnsealed: this.thachCamDongUnsealed,
      tramThuySluiceOpen: this.tramThuySluiceOpen,
      ferrymanMet: this.ferrymanMet,
      daoSiMet: this.daoSiMet,
      blacksmithTalked: this.blacksmithTalked,
    });
  }

  public saveProgress(): SaveDataV1 {
    const collectedItemIds = this.items.filter((i) => i.collected).map((i) => i.id);
    if (this.lyThietYDefeated && !collectedItemIds.includes('boss_ly_thiet_y_manh_bau_ruou')) {
      collectedItemIds.push('boss_ly_thiet_y_manh_bau_ruou');
    }
    const liveWorldState = this.getWorldState();
    this.savedWorldState = liveWorldState;
    const data = buildSaveFromState({
      inventory: this.inventory,
      unlockedShrines: this.unlockedShrines,
      activeShrineId: this.activeShrineId,
      shrineLit: this.shrineLit,
      shrine2Lit: this.shrine2Lit,
      shrine3Lit: this.shrine3Lit,
      shrineDienPhanXetLit: this.shrineDienPhanXetLit,
      shrineSuoiReuLit: this.shrineSuoiReuLit,
      shrineTanVienLit: this.shrineTanVienLit,
      shrineDauDeLit: this.shrineDauDeLit,
      shrineDinhNgapNuocLit: this.shrineDinhNgapNuocLit,
      shrineBenCocLit: this.shrineBenCocLit,
      shrineRungDuocLit: this.shrineRungDuocLit,
      shrineThuyCungLit: this.shrineThuyCungLit,
      shrineThachCamLit: this.shrineThachCamLit,
      shrineBiaRungChayLit: this.shrineBiaRungChayLit,
      shrineThungLungTroLit: this.shrineThungLungTroLit,
      shrineRungThiengLit: this.shrineRungThiengLit,
      shrineMoCoLit: this.shrineMoCoLit,
      shrineChanDocTanVienLit: this.shrineChanDocTanVienLit,
      shrineThemCoDienLit: this.shrineThemCoDienLit,
      shrineDauThonLit: this.shrineDauThonLit,
      shrineNgoaiViLit: this.shrineNgoaiViLit,
      shrinePhaoDaiLit: this.shrinePhaoDaiLit,
      doiTruongHoaMaiDefeated: this.doiTruongHoaMaiDefeated,
      thietGiapThuThanhDefeated: this.thietGiapThuThanhDefeated,
      ducTriQuestState: this.ducTriQuestState,
      huyHoangQuestState: this.huyHoangQuestState,
      leThanhHaDuelWon: this.leThanhHaDuelWon,
      leThanhHaQuestStarted: this.leThanhHaQuestStarted,
      hasCongThanhCoKey: this.hasCongThanhCoKey,
      thachCamDongUnsealed: this.thachCamDongUnsealed,
      macThanhAmDefeated: this.macThanhAmDefeated,
      tramThuyDrawbridgeDropped: this.tramThuyDrawbridgeDropped,
      tramThuySluiceOpen: this.tramThuySluiceOpen,
      bachDangShortcutDropped: this.bachDangShortcutDropped,
      rungThiengShortcutDropped: this.rungThiengShortcutDropped,
      z5ShortcutUnlocked: this.z5ShortcutUnlocked,
      ferrymanMet: this.ferrymanMet,
      act2Unlocked: this.act2Unlocked,
      daoSiMet: this.daoSiMet,
      visitedAreaBanners: Array.from(this.visitedAreaBanners),
      gateUnlocked: this.gateUnlocked,
      upperBridgeGateUnlocked: this.upperBridgeGateUnlocked,
      watchtowerLeverPulled: this.watchtowerLeverPulled,
      bridgeGateUnlocked: this.bridgeGateUnlocked,
      namThienGateUnlocked: this.namThienGateUnlocked,
      pit2LeverPulled: this.pit2LeverPulled,
      chestOpened: this.chestOpened,
      collectedItemIds,
      manhBaDefeated: this.manhBaDefeated,
      huyetMaDefeated: this.huyetMaDefeated,
      duoBossDefeated: this.duoBossDefeated,
      tranHacThuyDefeated: this.tranHacThuyDefeated,
      thuyTinhDefeated: this.thuyTinhDefeated,
      thuyTinhIntroSeen: this.thuyTinhIntroSeen,
      chuXichViemDefeated: this.chuXichViemDefeated,
      lyThietYDefeated: this.lyThietYDefeated,
      mocVuongDefeated: this.mocVuongDefeated,
      hacThachDefeated: this.hacThachDefeated,
      sonTinhDefeated: this.sonTinhDefeated,
      sonTinhIntroSeen: this.sonTinhIntroSeen,
      blacksmithTalked: this.blacksmithTalked,
      knightQuestState: this.knightQuestState,
      oldManMet: this.oldManMet,
      z4ShrineKeeperState: this.z4ShrineKeeperState,
      z4HasNgocBoiTranSon: this.z4HasNgocBoiTranSon,
      z4WaterChannelOpened: this.z4WaterChannelOpened,
      z4BurnableWallBroken: this.z4BurnableWallBroken,
      z4TombWallBroken: this.z4TombWallBroken,
      z4BaoQuyenState: this.z4BaoQuyenState,
      z4HasKhacMinhRelics: this.z4HasKhacMinhRelics,
      z4BellsCleared: [...this.z4BellsCleared],
      z4BellRewardClaimed: this.z4BellRewardClaimed,
      minhDucCompanionAccepted: this.minhDucCompanionAccepted,
      firstQuySaiShardDropped: this.firstQuySaiShardDropped,
      worldState: liveWorldState,
    });
    if (!this.isMemoryRematch) {
      writeSaveData(data);
      this.saveSummary = getSaveSummary(data);
    }
    return data;
  }

  private applySaveData(data: SaveDataV1, startPlaying: boolean) {
    const validWeapons: WeaponId[] = [...WEAPON_ORDER];
    const validRanged: RangedWeaponId[] = [...RANGED_WEAPON_ORDER];
    const validSpells: SpellId[] = [...SPELL_ORDER];
    const savedOwnedWeapons: WeaponId[] = Array.isArray(data.ownedWeapons)
      ? Array.from(
          new Set<WeaponId>([
            'huyet_linh_dao',
            ...data.ownedWeapons.filter((w): w is WeaponId => validWeapons.includes(w)),
          ]),
        )
      : ['huyet_linh_dao'];
    const savedEquippedWeapon: WeaponId =
      data.equippedWeapon && savedOwnedWeapons.includes(data.equippedWeapon)
        ? data.equippedWeapon
        : 'huyet_linh_dao';
    const rawSavedRanged: RangedWeaponId[] = Array.isArray(data.ownedRangedWeapons)
      ? data.ownedRangedWeapons.filter((r): r is RangedWeaponId => validRanged.includes(r))
      : [];
    if (data.hasSungHoaMai && !rawSavedRanged.includes('sung_hoa_mai')) {
      rawSavedRanged.unshift('sung_hoa_mai');
    }
    const savedOwnedRanged = Array.from(new Set(rawSavedRanged));
    const savedEquippedRanged: RangedWeaponId | null =
      data.equippedRanged && savedOwnedRanged.includes(data.equippedRanged)
        ? data.equippedRanged
        : savedOwnedRanged[0] ?? null;
    const rawSavedSpells: SpellId[] = Array.isArray(data.ownedSpells)
      ? data.ownedSpells.filter((s): s is SpellId => validSpells.includes(s))
      : [];
    if (data.hasBuaHoaNguc && !rawSavedSpells.includes('bua_hoa_nguc')) {
      rawSavedSpells.unshift('bua_hoa_nguc');
    }
    const savedOwnedSpells = Array.from(new Set(rawSavedSpells));
    const syncedSpells = syncEquippedSpells({
      ownedSpells: savedOwnedSpells,
      equippedSpells: data.equippedSpells,
      equippedSpell: data.equippedSpell,
      intelligence: data.attributes.intelligence,
      spellSlotUpgrades: data.spellSlotUpgrades ?? 0,
    });

    const savedItemUpgrades = normalizeItemUpgrades({
      itemUpgrades: data.itemUpgrades,
      weaponLevel: data.weaponLevel,
      armorLevel: data.armorLevel,
      equippedWeapon: savedEquippedWeapon,
      equippedArmor: data.equippedArmor,
    });
    const activeWeaponLevel = getItemUpgradeLevel(
      { itemUpgrades: savedItemUpgrades, equippedWeapon: savedEquippedWeapon },
      savedEquippedWeapon,
    );
    const activeArmorLevel = getItemUpgradeLevel(
      { itemUpgrades: savedItemUpgrades, equippedArmor: data.equippedArmor },
      data.equippedArmor,
    );

    this.inventory = {
      hasLenhBai: data.hasLenhBai,
      hasChiaKhoaCauNaiHa: data.hasChiaKhoaCauNaiHa,
      hasChiaKhoaNamThienMon: data.hasChiaKhoaNamThienMon,
      hasAnTinNamThienMon: data.hasAnTinNamThienMon,
      hasVongCuongHuyetMa: data.hasVongCuongHuyetMa,
      hasSungHoaMai: savedOwnedRanged.includes('sung_hoa_mai') || data.hasSungHoaMai,
      hasThuyHanhPhu: Boolean(data.hasThuyHanhPhu),
      ownedRangedWeapons: savedOwnedRanged,
      equippedRanged: savedEquippedRanged,
      hasBuaHoaNguc: savedOwnedSpells.includes('bua_hoa_nguc') || data.hasBuaHoaNguc,
      ownedSpells: savedOwnedSpells,
      equippedSpells: syncedSpells.equippedSpells,
      equippedSpell: syncedSpells.equippedSpell,
      herbs: {
        bi_ngan: data.herbs.bi_ngan ?? 0,
        bun_lanh: data.herbs.bun_lanh ?? 0,
        tro_tan: data.herbs.tro_tan ?? 0,
        hoa_u_lan: data.herbs.hoa_u_lan ?? 0,
        mat_dang: data.herbs.mat_dang ?? 0,
        thuy_lien_den: data.herbs.thuy_lien_den ?? 0,
        re_da_ngan_nam: data.herbs.re_da_ngan_nam ?? 0,
        suong_mu_thao: data.herbs.suong_mu_thao ?? 0,
        huyet_duong_xi: data.herbs.huyet_duong_xi ?? 0,
        thao_duoc_bach_cot: data.herbs.thao_duoc_bach_cot ?? 0,
      },
      steepedHerbs: [...data.steepedHerbs],
      consumables: {
        dan_hoan_hoi_khi: data.consumables.dan_hoan_hoi_khi ?? 0,
        bot_tro_ho_than: data.consumables.bot_tro_ho_than ?? 0,
        huyet_dan_cap_toc: data.consumables.huyet_dan_cap_toc ?? 0,
        linh_tuc_dan: data.consumables.linh_tuc_dan ?? 0,
        dan_giai_doc_hac_thuy: data.consumables.dan_giai_doc_hac_thuy ?? 0,
        linh_dan_cuong_can: data.consumables.linh_dan_cuong_can ?? 0,
        tu_linh_dan: data.consumables.tu_linh_dan ?? 0,
        huyet_khi_tan: data.consumables.huyet_khi_tan ?? 0,
        thanh_tam_dan: data.consumables.thanh_tam_dan ?? 0,
        ho_mach_dan: data.consumables.ho_mach_dan ?? 0,
        thanh_hon_tan: data.consumables.thanh_hon_tan ?? 0,
      },
      unlockedRecipes: [...(data.unlockedRecipes ?? [])],
      bossAshes: {
        tan_tro_manh_ba: data.bossAshes?.tan_tro_manh_ba ?? 0,
        tan_tro_huyet_ma: data.bossAshes?.tan_tro_huyet_ma ?? 0,
        tan_tro_nguu_ma: data.bossAshes?.tan_tro_nguu_ma ?? 0,
        tan_tro_thuy_tinh: data.bossAshes?.tan_tro_thuy_tinh ?? 0,
        tan_tro_moc_vuong: data.bossAshes?.tan_tro_moc_vuong ?? 0,
        tan_tro_son_tinh: data.bossAshes?.tan_tro_son_tinh ?? 0,
      },
      honPhach: data.honPhach,
      thanThiet: data.upgradeMaterials?.than_thiet ?? data.thanThiet ?? 0,
      upgradeMaterials: {
        than_thiet: data.upgradeMaterials?.than_thiet ?? data.thanThiet ?? 0,
        khoi_than_thiet_lon: data.upgradeMaterials?.khoi_than_thiet_lon ?? 0,
        manh_than_thiet_co: data.upgradeMaterials?.manh_than_thiet_co ?? 0,
        than_thiet_nguyen_khoi: data.upgradeMaterials?.than_thiet_nguyen_khoi ?? 0,
        than_hong_ngan_nam: data.upgradeMaterials?.than_hong_ngan_nam ?? 0,
      },
      weaponLevel: activeWeaponLevel,
      ownedWeapons: savedOwnedWeapons,
      equippedWeapon: savedEquippedWeapon,
      weaponInfusions: { ...(data.weaponInfusions ?? {}) },
      ownedEmbers: [...(data.ownedEmbers ?? [])],
      unlockedEmbers: [...(data.unlockedEmbers ?? [])],
      armorLevel: activeArmorLevel,
      ownedArmors: [...data.ownedArmors],
      equippedArmor: data.equippedArmor,
      ringSlotsUnlocked: Boolean(data.ringSlotsUnlocked || data.blacksmithTalked),
      ownedRings: Array.from(
        new Set<RingId>([
          ...(data.ownedRings ?? []),
          ...(data.hasThuyHanhPhu ? (['thuy_hanh_phu'] as RingId[]) : []),
        ]),
      ),
      equippedRings: [
        data.equippedRings?.[0] ?? null,
        data.equippedRings?.[1] ?? null,
      ],
      manhBauRuou: reconcileGourdRelicsFromChests(
        data.collectedItemIds,
        data.manhBauRuou ?? 0,
        data.hatGiongCoThu ?? 0,
        data.gourdChargeUpgrades ?? 0,
        data.gourdPotencyUpgrades ?? 0,
      ).manhBauRuou,
      hatGiongCoThu: reconcileGourdRelicsFromChests(
        data.collectedItemIds,
        data.manhBauRuou ?? 0,
        data.hatGiongCoThu ?? 0,
        data.gourdChargeUpgrades ?? 0,
        data.gourdPotencyUpgrades ?? 0,
      ).hatGiongCoThu,
      gourdChargeUpgrades: data.gourdChargeUpgrades ?? 0,
      gourdPotencyUpgrades: data.gourdPotencyUpgrades ?? 0,
      linhChauHoanCot: data.linhChauHoanCot ?? 0,
      manhKhacPhu: data.manhKhacPhu ?? 0,
      spellSlotUpgrades: data.spellSlotUpgrades ?? 0,
      baoQuyenRespecPearlBought: Boolean(data.baoQuyenRespecPearlBought),
      baoQuyenSpellSlotBought: Boolean(data.baoQuyenSpellSlotBought),
      itemUpgrades: savedItemUpgrades,
      attributes: { ...data.attributes },
    };

    this.unlockedShrines = [...data.unlockedShrines];
    this.activeShrineId = data.activeShrineId;
    this.shrineLit = data.shrineLit;
    this.shrine2Lit = data.shrine2Lit;
    this.shrine3Lit = data.shrine3Lit;
    this.shrineDienPhanXetLit = Boolean(data.shrineDienPhanXetLit) && Boolean(data.duoBossDefeated);
    this.shrineSuoiReuLit = Boolean(data.shrineSuoiReuLit);
    this.shrineTanVienLit = Boolean(data.shrineTanVienLit);
    this.shrineDauDeLit = Boolean(data.shrineDauDeLit);
    this.shrineDinhNgapNuocLit = Boolean(data.shrineDinhNgapNuocLit);
    this.shrineBenCocLit = Boolean(data.shrineBenCocLit);
    this.shrineRungDuocLit = Boolean(data.shrineRungDuocLit);
    this.shrineThuyCungLit = Boolean(data.shrineThuyCungLit) && Boolean(data.thuyTinhDefeated);
    this.shrineThachCamLit = Boolean(data.shrineThachCamLit) && Boolean(data.macThanhAmDefeated);
    this.shrineBiaRungChayLit = Boolean(data.shrineBiaRungChayLit);
    this.shrineThungLungTroLit = Boolean(data.shrineThungLungTroLit);
    this.shrineRungThiengLit = Boolean(data.shrineRungThiengLit) && Boolean(data.mocVuongDefeated);
    this.shrineMoCoLit = Boolean(data.shrineMoCoLit) && Boolean(data.lyThietYDefeated);
    this.shrineChanDocTanVienLit = Boolean(data.shrineChanDocTanVienLit);
    this.shrineThemCoDienLit = Boolean(data.shrineThemCoDienLit);
    this.shrineDauThonLit = Boolean(data.shrineDauThonLit);
    this.shrineNgoaiViLit = Boolean(data.shrineNgoaiViLit);
    this.shrinePhaoDaiLit = Boolean(data.shrinePhaoDaiLit);
    this.doiTruongHoaMaiDefeated = Boolean(data.doiTruongHoaMaiDefeated);
    this.doiTruongFogGatesActive = false;
    this.thietGiapThuThanhDefeated = Boolean(data.thietGiapThuThanhDefeated);
    this.thietGiapFogGatesActive = false;
    this.ducTriQuestState = data.ducTriQuestState ?? 'not_started';
    this.huyHoangQuestState = data.huyHoangQuestState ?? 'not_started';
    this.leThanhHaDuelWon = Boolean(data.leThanhHaDuelWon);
    this.leThanhHaQuestStarted = Boolean(data.leThanhHaQuestStarted || data.leThanhHaDuelWon);
    this.hasCongThanhCoKey = Boolean(data.hasCongThanhCoKey || data.ducTriQuestState === 'completed');
    this.act3Entered = Boolean(
      data.worldState?.storyFlags?.act3_entered ||
        data.shrineDauThonLit ||
        data.shrineNgoaiViLit ||
        data.shrinePhaoDaiLit ||
        data.doiTruongHoaMaiDefeated ||
        data.thietGiapThuThanhDefeated ||
        data.ducTriQuestState === 'active' ||
        data.ducTriQuestState === 'completed' ||
        data.huyHoangQuestState === 'active' ||
        data.huyHoangQuestState === 'completed' ||
        data.leThanhHaDuelWon ||
        data.leThanhHaQuestStarted ||
        data.hasCongThanhCoKey,
    );
    this.shrineEmergeTimers = {};
    this.thachCamDongUnsealed = Boolean(data.thachCamDongUnsealed || data.macThanhAmDefeated);
    this.macThanhAmDefeated = Boolean(data.macThanhAmDefeated);
    this.thachCamFogGatesActive = false;
    this.lyThietYDefeated = Boolean(data.lyThietYDefeated);
    this.lyThietYFogGatesActive = false;
    this.hacThachDefeated = Boolean(data.hacThachDefeated);
    this.hacThachFogGatesActive = false;
    this.sonTinhDefeated = Boolean(data.sonTinhDefeated);
    this.sonTinhIntroSeen = Boolean(data.sonTinhIntroSeen || data.sonTinhDefeated);
    this.sonTinhFogGatesActive = false;
    this.z5ShortcutUnlocked = Boolean(data.z5ShortcutUnlocked || data.hacThachDefeated);
    this.tramThuyDrawbridgeDropped = Boolean(data.tramThuyDrawbridgeDropped);
    this.tramThuySluiceOpen = Boolean(data.tramThuySluiceOpen);
    this.tramThuySluiceProgress = this.tramThuySluiceOpen ? 1 : 0;
    this.bachDangShortcutDropped = Boolean(data.bachDangShortcutDropped);
    this.rungThiengShortcutDropped = Boolean(data.rungThiengShortcutDropped);
    this.ferrymanMet = Boolean(data.ferrymanMet);
    this.winchAmbushSpawned = this.tramThuySluiceOpen;
    this.act2Unlocked = Boolean(
      data.act2Unlocked ||
        data.shrineTanVienLit ||
        data.shrineSuoiReuLit ||
        data.shrineDauDeLit ||
        data.shrineDinhNgapNuocLit ||
        data.shrineBenCocLit ||
        data.shrineRungDuocLit ||
        data.shrineThuyCungLit ||
        data.shrineThachCamLit ||
        data.shrineBiaRungChayLit ||
        data.shrineThungLungTroLit ||
        data.shrineRungThiengLit ||
        data.shrineMoCoLit ||
        data.shrineChanDocTanVienLit ||
        data.shrineThemCoDienLit,
    );
    this.daoSiMet = Boolean(data.daoSiMet);
    this.visitedAreaBanners = new Set(data.visitedAreaBanners ?? []);
    this.areaBanner = null;
    this.skyRiftAlpha = 0;
    this.gateUnlocked = data.gateUnlocked;
    this.gateOpenProgress = data.gateUnlocked ? 1 : 0;
    this.upperBridgeGateUnlocked = data.upperBridgeGateUnlocked;
    this.upperBridgeGateOpenProgress = data.upperBridgeGateUnlocked ? 1 : 0;
    this.watchtowerLeverPulled = data.watchtowerLeverPulled;
    this.bridgeGateUnlocked = data.bridgeGateUnlocked;
    this.bridgeGateOpenProgress = data.bridgeGateUnlocked ? 1 : 0;
    this.namThienGateUnlocked = data.namThienGateUnlocked;
    this.namThienGateOpenProgress = data.namThienGateUnlocked ? 1 : 0;
    this.pit2LeverPulled = data.pit2LeverPulled;
    this.chestOpened = data.chestOpened;
    this.manhBaDefeated = data.manhBaDefeated;
    this.huyetMaDefeated = data.huyetMaDefeated;
    this.duoBossDefeated = data.duoBossDefeated;
    this.tranHacThuyDefeated = Boolean(data.tranHacThuyDefeated);
    this.thuyTinhDefeated = Boolean(data.thuyTinhDefeated);
    this.thuyTinhIntroSeen = Boolean(data.thuyTinhIntroSeen || data.thuyTinhDefeated);
    this.thuyTinhFogGatesActive = false;
    this.chuXichViemDefeated = Boolean(data.chuXichViemDefeated);
    this.chuXichViemFogGatesActive = false;
    this.mocVuongDefeated = Boolean(data.mocVuongDefeated);
    this.mocVuongFogGatesActive = false;
    this.z4ShrineKeeperState = data.z4ShrineKeeperState ?? 'not_started';
    this.z4HasNgocBoiTranSon = Boolean(data.z4HasNgocBoiTranSon);
    this.z4WaterChannelOpened = Boolean(data.z4WaterChannelOpened);
    this.z4BurnableWallBroken = Boolean(data.z4BurnableWallBroken);
    this.z4TombWallBroken = Boolean(data.z4TombWallBroken || data.lyThietYDefeated);
    this.z4BaoQuyenState = data.z4BaoQuyenState ?? 'not_started';
    this.z4HasKhacMinhRelics = Boolean(data.z4HasKhacMinhRelics);
    this.z4BellsCleared = Array.isArray(data.z4BellsCleared) ? [...data.z4BellsCleared] : [];
    this.z4BellRewardClaimed = Boolean(data.z4BellRewardClaimed);
    this.minhDucCompanionAccepted = Boolean(
      data.minhDucCompanionAccepted ||
        data.worldState?.minhDucCompanionAccepted ||
        data.worldState?.storyFlags?.minh_duc_companion_accepted,
    );
    this.resetZone4EphemeralHazards();
    this.arenaWaterElectrifiedTimer = 0;
    this.arenaShockTickCooldown = 0;
    this.blacksmithTalked = Boolean(data.blacksmithTalked || data.ringSlotsUnlocked);
    this.knightQuestState = data.knightQuestState;
    this.oldManMet = data.oldManMet;
    this.firstQuySaiShardDropped = Boolean(data.firstQuySaiShardDropped);
    this.savedWorldState = data.worldState;
    this.syncQuickSlot();

    const collectedSet = new Set(data.collectedItemIds);
    this.items = createInitialWorldItems().map((it) => ({
      ...it,
      collected: it.kind === 'herb_drop' ? false : collectedSet.has(it.id),
    }));
    const relicCheck = reconcileGourdRelicsFromChests(
      data.collectedItemIds,
      data.manhBauRuou ?? 0,
      data.hatGiongCoThu ?? 0,
      data.gourdChargeUpgrades ?? 0,
      data.gourdPotencyUpgrades ?? 0,
    );
    if (relicCheck.recovered) {
      this.saveProgress();
    }
    this.enemies = this.createAllEnemies();

    const usePhaoDai = this.activeShrineId === 'phao_dai_da_ong' && this.shrinePhaoDaiLit;
    const useNgoaiVi = this.activeShrineId === 'ngoai_vi_chien_hao' && this.shrineNgoaiViLit;
    const useDauThon = this.activeShrineId === 'dau_thon' && this.shrineDauThonLit;
    const useThemCoDien = this.activeShrineId === 'them_co_dien' && this.shrineThemCoDienLit;
    const useChanDocTanVien =
      this.activeShrineId === 'chan_doc_tan_vien' && this.shrineChanDocTanVienLit;
    const useMoCo = this.activeShrineId === 'mo_co_tuong_quan' && this.shrineMoCoLit;
    const useRungThieng = this.activeShrineId === 'rung_thieng' && this.shrineRungThiengLit;
    const useThungLungTro = this.activeShrineId === 'thung_lung_tro' && this.shrineThungLungTroLit;
    const useBiaRungChay = this.activeShrineId === 'bia_rung_chay' && this.shrineBiaRungChayLit;
    const useThachCam = this.activeShrineId === 'thach_cam_dong' && this.shrineThachCamLit;
    const useThuyCung = this.activeShrineId === 'thuy_cung' && this.shrineThuyCungLit;
    const useRungDuoc = this.activeShrineId === 'rung_duoc' && this.shrineRungDuocLit;
    const useBenCoc = this.activeShrineId === 'ben_coc_bach_dang' && this.shrineBenCocLit;
    const useDinhNgapNuoc = this.activeShrineId === 'dinh_ngap_nuoc' && this.shrineDinhNgapNuocLit;
    const useDauDe = this.activeShrineId === 'dau_de' && this.shrineDauDeLit;
    const useTanVien = this.activeShrineId === 'den_tan_vien' && this.shrineTanVienLit;
    const useSuoiReu = this.activeShrineId === 'suoi_reu' && this.shrineSuoiReuLit;
    this.currentMap =
      usePhaoDai || useNgoaiVi
        ? 'act3_ngoai_vi'
        : useDauThon
          ? 'act3_thon_nho'
          : useThemCoDien || useChanDocTanVien
            ? 'act2_dinh_tan_vien'
            : useMoCo
              ? 'act2_mo_co'
              : useRungThieng || useThungLungTro || useBiaRungChay
                ? 'act2_rung_thieng'
                : useThachCam
                  ? 'act2_thach_cam_dong'
                  : useThuyCung || useRungDuoc || useBenCoc
                    ? 'act2_bach_dang'
                    : useDinhNgapNuoc || useDauDe
                      ? 'act2_tram_thuy'
                      : useTanVien || useSuoiReu
                        ? 'act2_tan_vien'
                        : 'main';
    this.fogGatesActive = false;
    this.zone3FogGatesActive = false;
    this.projectiles = [];
    this.fireTrails = [];
    this.skyPillars = [];
    this.clearSoulOrbs();
    this.droppedSouls = null;
    this.ghostLanternCooldowns.clear();
    this.bellSwingPhases.clear();
    this.dialogue = null;
    this.activeTutorial = null;
    this.pendingTutorialAfterDialogue = null;
    this.deathSlowMoTimer = 0;
    this.deathSequenceTimer = 0;

    const useAnyAct2 =
      usePhaoDai ||
      useNgoaiVi ||
      useDauThon ||
      useThemCoDien ||
      useChanDocTanVien ||
      useMoCo ||
      useRungThieng ||
      useThungLungTro ||
      useBiaRungChay ||
      useThachCam ||
      useThuyCung ||
      useRungDuoc ||
      useBenCoc ||
      useDinhNgapNuoc ||
      useDauDe ||
      useTanVien ||
      useSuoiReu;
    const useDienPhanXet = !useAnyAct2 && this.activeShrineId === 'dien_phan_xet' && this.shrineDienPhanXetLit;
    const useShrine3 = !useAnyAct2 && this.activeShrineId === 'chan_cong_troi' && this.shrine3Lit;
    const useShrine2 = !useAnyAct2 && this.activeShrineId === 'cau_nai_ha' && this.shrine2Lit;
    const useShrine1 = !useAnyAct2 && this.activeShrineId === 'bo_song_vong_xuyen' && this.shrineLit;
    const spawnX = usePhaoDai
      ? ACT3_Z2_SHRINE2_X - 28
      : useNgoaiVi
        ? ACT3_Z2_SHRINE1_X - 28
        : useDauThon
          ? ACT3_Z1_SHRINE_X - 28
          : useThemCoDien
      ? ACT2_Z5_SHRINE2_X - 28
      : useChanDocTanVien
        ? ACT2_Z5_SHRINE1_X - 28
        : useMoCo
          ? MO_CO_SHRINE_X - 28
      : useRungThieng
        ? ACT2_Z4_SHRINE3_X - 28
        : useThungLungTro
          ? ACT2_Z4_SHRINE2_X - 28
          : useBiaRungChay
            ? ACT2_Z4_SHRINE1_X - 28
            : useThachCam
              ? THACH_CAM_SHRINE_X - 28
              : useThuyCung
                ? ACT2_Z3_SHRINE3_X - 28
                : useRungDuoc
                  ? ACT2_Z3_SHRINE2_X - 28
                  : useBenCoc
                    ? ACT2_Z3_SHRINE1_X - 28
                    : useDinhNgapNuoc
                      ? ACT2_Z2_SHRINE2_X - 30
                      : useDauDe
                        ? ACT2_Z2_SHRINE1_X - 30
                        : useTanVien
                          ? ACT2_SHRINE_X - 32
                          : useSuoiReu
                            ? ACT2_SHRINE_SUOI_REU_X - 32
                            : useDienPhanXet
                              ? DIEN_PHAN_XET_SHRINE_X - 28
                              : useShrine3
                                ? SHRINE3_X - 32
                                : useShrine2
                                  ? SHRINE2_X - 32
                                  : useShrine1
                                    ? SHRINE_X - 32
                                    : PLAYER_SPAWN_X;
    const spawnGroundY = usePhaoDai || useNgoaiVi
      ? ACT3_Z2_FLOOR_Y
      : useDauThon
        ? ACT3_Z1_HUB_FLOOR_Y
        : useThemCoDien
      ? ACT2_Z5_SHRINE2_Y
      : useChanDocTanVien
        ? ACT2_Z5_FOOT_Y
        : useMoCo
          ? MO_CO_FLOOR_Y
      : useRungThieng || useThungLungTro || useBiaRungChay
        ? ACT2_Z4_FLOOR_Y
        : useThachCam
          ? THACH_CAM_FLOOR_Y
          : useThuyCung
            ? ACT2_Z3_ARENA_FLOOR_Y
            : useRungDuoc
              ? ACT2_Z3_SHRINE2_Y
              : useBenCoc
                ? ACT2_Z3_DRY_DECK_Y
                : useDinhNgapNuoc
                  ? ACT2_Z2_SHRINE2_Y
                  : useDauDe
                    ? ACT2_Z2_DRY_GROUND_Y
                    : useDienPhanXet
                      ? NAM_THIEN_ARENA_Y
                      : useShrine3
                        ? SHRINE3_Y
                        : GROUND_Y;
    const mapW = getMapWidth(this.currentMap);

    this.player = this.createInitialPlayer(true);
    this.player.steepedHerbs = [...this.inventory.steepedHerbs];
    this.player.x = spawnX;
    this.player.y = spawnGroundY - this.player.h;
    this.lastSafeLedgeX = this.player.x;
    this.lastSafeLedgeY = this.player.y;
    this.lastSafeLedgeMap = this.currentMap;
    this.cameraZoom = 1;
    this.cameraX = Math.max(0, Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), spawnX - VIRTUAL_WIDTH * 0.42));
    this.cameraY = computeVerticalCameraTarget(this.currentMap, spawnX, this.player.y + this.player.h / 2);

    this.phase = startPlaying ? 'playing' : 'title';
    this.saveSummary = getSaveSummary(data);
    this.syncBgm();
    this.syncBodyState();
    if (startPlaying) this.focusCanvas();
    this.pushHud();
  }

  public continueFromSave(): boolean {
    this.sound.unlock();
    this.clearInputs();
    const saved = loadSaveData();
    if (!saved) {
      this.startGame(false);
      return false;
    }
    this.applySaveData(saved, true);
    this.showToast(
      `TIẾP TỤC HÀNH TRÌNH — CẤP ${saved.attributes.level}`,
      'Đã tải dữ liệu lưu tự động gần nhất',
      'gold',
    );
    this.pushHud();
    return true;
  }

  public startNewGame() {
    this.sound.unlock();
    this.clearInputs();
    this.fullReset(false);
    this.beginOpeningCutscene();
  }

  /**
   * Đặt Lại Hồi 1 (Act 1 Reset):
   * Resets all Act 1 bosses, mini-bosses, quests, gates, levers, chests, world items, key items, and shrines,
   * placing the player back at Đài Phán Xét Đổ Nát while KEEPING Level, 5 Stats, Hồn Phách, Thần Thiết,
   * Weapon/Armor levels, Owned/Equipped Armor, Herbs/Consumables, and Unlocked Weapons/Spells!
   */
  public resetAct1(startPlaying = true): boolean {
    this.sound.unlock();
    this.clearInputs();
    const currentData =
      this.phase === 'title' ? (loadSaveData() ?? this.saveProgress()) : this.saveProgress();
    const resetData = buildAct1ResetSaveData(currentData);
    writeSaveData(resetData);
    this.applySaveData(resetData, startPlaying);
    this.showToast(
      'ĐÃ ĐẶT LẠI HỒI 1 — GIỮ NGUYÊN CẤP & TRANG BỊ',
      'Toàn bộ Trùm, Rương, Cổng và Nhiệm Vụ Hồi 1 đã được khởi tạo lại từ Đài Phán Xét',
      'gold',
    );
    this.pushHud();
    return true;
  }

  /**
   * Xóa Toàn Bộ Dữ Liệu (Hard Reset):
   * Clears huyet_le_nam_thien_save_v1 from localStorage and returns cleanly to a fresh run.
   */
  public hardResetSave(startPlaying = false): boolean {
    this.sound.unlock();
    this.clearInputs();
    clearSaveData();
    clearSeenTutorials();
    this.seenTutorials = new Set();
    this.activeTutorial = null;
    this.pendingTutorialAfterDialogue = null;
    this.saveSummary = null;
    this.fullReset(startPlaying);
    this.showToast(
      'ĐÃ XÓA TOÀN BỘ DỮ LIỆU LƯU',
      'Trò chơi đã trở về trạng thái khởi đầu mới hoàn toàn',
      'crimson',
    );
    this.pushHud();
    return true;
  }

  public startGame(skipIntroCutscene = false) {
    this.sound.unlock();
    this.clearInputs();

    if (this.phase === 'title' || this.phase === 'gameover' || this.phase === 'victory') {
      if (this.phase === 'gameover' || this.phase === 'victory') {
        this.fullReset(true);
      } else if (!skipIntroCutscene) {
        this.beginOpeningCutscene();
        return;
      } else {
        this.finishOpeningCutscene(true);
        return;
      }
    } else if (this.phase === 'cutscene') {
      this.skipCutscene();
      return;
    } else {
      this.phase = 'playing';
      this.syncBgm();
    }

    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  private triggerAreaBanner(key: string, title: string, subtitle?: string) {
    if (this.visitedAreaBanners.has(key)) return;
    this.visitedAreaBanners.add(key);
    this.areaBanner = {
      id: this.areaBannerSeq++,
      title,
      subtitle,
      elapsed: 0,
      duration: AREA_BANNER_DURATION_SEC,
    };
    this.sound.playAreaBannerSting();
    this.saveProgress();
    this.pushHud();
  }

  private beginOpeningCutscene() {
    this.currentMap = 'main';
    this.cameraX = 0;
    this.cameraY = 0;
    this.cameraZoom = 1.0;
    this.cutsceneShockwaveTimer = 0;
    this.cutsceneKind = 'opening';
    this.cutsceneStage = 'zoom_in';
    this.cutsceneTimer = 0;
    this.cutsceneTypedChars = 0;
    this.cutsceneBarProgress = 0;
    this.cutsceneDrawTriggered = false;
    this.dialogue = null;

    this.player.x = ALTAR_X - 24;
    this.player.y = GROUND_Y - this.player.h;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.facing = 1;
    this.player.hasDrawnBlade = false;
    this.player.action = 'kneel';
    this.player.actionTimer = 0;
    this.player.actionDuration = 0;

    this.phase = 'cutscene';
    this.sound.setBgmMode('ambient');
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public beginAct2SkyFallCutscene() {
    this.sound.unlock();
    this.clearInputs();
    this.act2Unlocked = true;
    this.currentMap = 'act2_tan_vien';
    this.fogGatesActive = false;
    this.zone3FogGatesActive = false;
    this.thuyTinhFogGatesActive = false;
    this.arenaWaterElectrifiedTimer = 0;
    this.projectiles = [];
    this.fireTrails = [];
    this.skyPillars = [];
    this.clearSoulOrbs();
    this.enemies = this.createAllEnemies();
    this.replenishMapHerbs('act2_tan_vien');

    this.cutsceneKind = 'act2_sky_fall';
    this.cutsceneStage = 'sky_rift';
    this.cutsceneTimer = 0;
    this.cutsceneTypedChars = 0;
    this.cutsceneBarProgress = 1;
    this.cutsceneDrawTriggered = false;
    this.skyRiftAlpha = 1;
    this.dialogue = null;

    this.player.x = ACT2_SPAWN_X;
    this.player.y = -132;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.facing = 1;
    this.player.hasDrawnBlade = true;
    this.player.action = 'idle';
    this.player.onGround = false;
    this.player.somersaultTimer = 0;

    this.cameraZoom = 1.08;
    this.cameraX = 0;
    this.cameraY = -165;
    this.phase = 'cutscene';
    this.sound.playSkyRiftTear();
    this.sound.setBgmMode('ambient');
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  private beginThuyTinhCutscene() {
    this.clearInputs();
    this.thuyTinhIntroSeen = true;
    this.thuyTinhFogGatesActive = true;
    this.syncBossSummonScaling();
    this.cutsceneKind = 'thuy_tinh_intro';
    this.cutsceneStage = 'zoom_in';
    this.cutsceneTimer = 0;
    this.cutsceneTypedChars = 0;
    this.cutsceneLineIndex = 0;
    this.cutsceneBarProgress = 0;
    this.cutsceneDrawTriggered = false;
    this.dialogue = null;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.facing = 1;
    this.player.action = 'idle';

    const boss = this.enemies.find(
      (en) => en.type === 'thuy_tinh' && en.mapId === 'act2_bach_dang' && en.state !== 'dead',
    );
    if (boss) {
      boss.x = ACT2_Z3_BOSS_THRONE_X;
      boss.y = ACT2_Z3_ARENA_FLOOR_Y - 78;
      boss.facing = -1;
      boss.state = 'idle';
      boss.introPose = 'throne_laugh';
    }
    this.phase = 'cutscene';
    this.sound.playBossMockingLaugh();
    this.sound.setBgmMode('boss');
    this.syncBodyState();
    this.pushHud();
  }

  private startThuyTinhLeapStage() {
    this.cutsceneStage = 'thuy_tinh_leap';
    this.cutsceneTimer = 0;
    this.cutsceneDrawTriggered = false;
    const boss = this.enemies.find(
      (en) => en.type === 'thuy_tinh' && en.mapId === 'act2_bach_dang' && en.state !== 'dead',
    );
    if (boss) {
      boss.introPose = 'leap_down';
    }
    this.sound.playTsunamiRoar();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.52);
    this.pushHud();
  }

  private finishThuyTinhCutscene(wasSkipped: boolean) {
    this.cameraZoom = 1.0;
    this.cutsceneBarProgress = 0;
    this.thuyTinhIntroSeen = true;
    this.thuyTinhFogGatesActive = true;
    this.syncBossSummonScaling();
    const boss = this.enemies.find(
      (en) => en.type === 'thuy_tinh' && en.mapId === 'act2_bach_dang' && en.state !== 'dead',
    );
    if (boss) {
      boss.x = ACT2_Z3_BOSS_THRONE_X - 96;
      boss.y = ACT2_Z3_ARENA_FLOOR_Y - boss.h;
      boss.spawnY = ACT2_Z3_ARENA_FLOOR_Y - boss.h;
      boss.facing = -1;
      boss.introPose = null;
      boss.state = 'chase';
      boss.stateTimer = 0;
    }
    this.phase = 'playing';
    if (wasSkipped) {
      this.sound.playTsunamiRoar();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
    }
    this.triggerAreaBanner(
      'act2_thuy_tinh_boss',
      'THỦY TINH – LONG VƯƠNG SA ĐỌA',
      'Thủy Cung Sa Đọa · Kẻ Thù Truyền Kiếp Của Tản Viên Sơn Thánh',
    );
    this.saveProgress();
    this.syncBgm();
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  private updateThuyTinhCutscene(dt: number) {
    this.cutsceneTimer += dt;
    const mapW = getMapWidth('act2_bach_dang');
    const throneCamX = Math.max(
      0,
      Math.min(mapW - VIRTUAL_WIDTH, ACT2_Z3_BOSS_THRONE_X - VIRTUAL_WIDTH * 0.56),
    );
    const boss = this.enemies.find(
      (en) => en.type === 'thuy_tinh' && en.mapId === 'act2_bach_dang' && en.state !== 'dead',
    );
    if (boss) boss.animTime += dt;

    if (this.cutsceneStage === 'zoom_in') {
      const t = Math.min(1, this.cutsceneTimer / 1.1);
      const ease = t * t * (3 - 2 * t);
      this.cutsceneBarProgress = ease;
      this.cameraZoom = 1.0 + 0.24 * ease;
      this.cameraX += (throneCamX - this.cameraX) * Math.min(1, dt * 4.2);
      this.cameraY += (-12 - this.cameraY) * Math.min(1, dt * 4);
      if (t >= 1) {
        this.cutsceneStage = 'dialogue_1';
        this.cutsceneLineIndex = 0;
        this.cutsceneTimer = 0;
        this.cutsceneTypedChars = 0;
      }
    } else if (this.cutsceneStage === 'dialogue_1' || this.cutsceneStage === 'dialogue_2') {
      const lineObj = THUY_TINH_CUTSCENE_LINES[this.cutsceneLineIndex] ?? THUY_TINH_CUTSCENE_LINES[0];
      const fullText = lineObj.text;
      this.cutsceneBarProgress = 1;
      this.cameraZoom += (1.26 - this.cameraZoom) * Math.min(1, dt * 1.6);
      this.cameraX += (throneCamX - this.cameraX) * Math.min(1, dt * 3.8);
      this.cutsceneTypedChars = Math.min(fullText.length, this.cutsceneTypedChars + dt * 42);
      if (boss) {
        boss.introPose = this.cutsceneLineIndex === 0 ? 'throne_laugh' : 'throne_idle';
      }
      if (this.cutsceneTimer >= 5.2 && this.cutsceneTypedChars >= fullText.length) {
        if (this.cutsceneLineIndex + 1 < THUY_TINH_CUTSCENE_LINES.length) {
          this.cutsceneLineIndex += 1;
          this.cutsceneStage = this.cutsceneLineIndex % 2 === 1 ? 'dialogue_2' : 'dialogue_1';
          this.cutsceneTimer = 0;
          this.cutsceneTypedChars = 0;
        } else {
          this.startThuyTinhLeapStage();
        }
      }
    } else if (this.cutsceneStage === 'thuy_tinh_leap') {
      this.cutsceneBarProgress = 1;
      const t = Math.min(1, this.cutsceneTimer / 1.15);
      if (boss) {
        const startX = ACT2_Z3_BOSS_THRONE_X;
        const endX = ACT2_Z3_BOSS_THRONE_X - 96;
        const startY = ACT2_Z3_ARENA_FLOOR_Y - 78;
        const endY = ACT2_Z3_ARENA_FLOOR_Y - boss.h;
        if (t < 0.62) {
          const lt = t / 0.62;
          boss.x = startX + (endX - startX) * lt;
          boss.y = startY + (endY - startY) * (lt * lt) - Math.sin(lt * Math.PI) * 34;
          boss.introPose = 'leap_down';
        } else {
          boss.x = endX;
          boss.y = endY;
          boss.introPose = 'point_trident';
          if (!this.cutsceneDrawTriggered) {
            this.cutsceneDrawTriggered = true;
            this.shakeTrauma = Math.max(this.shakeTrauma, 0.78);
            this.sound.playHeavyLandingImpact();
            this.spawnWaterSplash(boss.x + boss.w / 2, ACT2_Z3_ARENA_FLOOR_Y, 2.2);
          }
        }
      }
      const combatCamX = Math.max(
        0,
        Math.min(mapW - VIRTUAL_WIDTH, this.player.x - VIRTUAL_WIDTH * 0.25),
      );
      this.cameraX += (combatCamX - this.cameraX) * Math.min(1, dt * 3.2);
      this.cameraZoom += (1.0 - this.cameraZoom) * Math.min(1, dt * 2.5);
      if (t >= 1) {
        this.cutsceneStage = 'pan_out';
        this.cutsceneTimer = 0;
      }
    } else if (this.cutsceneStage === 'pan_out') {
      const t = Math.min(1, this.cutsceneTimer / 0.65);
      this.cutsceneBarProgress = 1 - t;
      this.cameraZoom = 1.0;
      if (t >= 1) {
        this.finishThuyTinhCutscene(false);
        return;
      }
    }

    this.hudThrottle += dt;
    if (this.hudThrottle >= 0.04) {
      this.hudThrottle = 0;
      this.pushHud();
    }
  }

  private beginSonTinhIntroCutscene() {
    this.clearInputs();
    this.sonTinhIntroSeen = true;
    this.sonTinhFogGatesActive = true;
    this.syncBossSummonScaling();
    this.cutsceneKind = 'son_tinh_intro';
    this.cutsceneStage = 'st_kneel_agony';
    this.cutsceneTimer = 0;
    this.cutsceneTypedChars = 0;
    this.cutsceneLineIndex = 0;
    this.cutsceneBarProgress = 0;
    this.cutsceneDrawTriggered = false;
    this.dialogue = null;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.facing = 1;
    this.player.action = 'idle';

    const boss = this.enemies.find(
      (en) => en.type === 'son_tinh' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
    );
    if (boss) {
      boss.x = ACT2_Z5_BOSS_X;
      boss.y = ACT2_Z5_SUMMIT_Y - boss.h;
      boss.spawnY = ACT2_Z5_SUMMIT_Y - boss.h;
      boss.facing = -1;
      boss.state = 'idle';
      boss.sonTinhPose = 'kneel_agony';
    }
    this.phase = 'cutscene';
    this.sound.setBgmMode('boss_moc_vuong');
    this.syncBodyState();
    this.pushHud();
  }

  private startSonTinhRoarStage() {
    this.cutsceneStage = 'st_roar_rise';
    this.cutsceneTimer = 0;
    this.cutsceneDrawTriggered = false;
    const boss = this.enemies.find(
      (en) => en.type === 'son_tinh' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
    );
    if (boss) {
      boss.sonTinhPose = 'roar_rise';
      this.spawnBossVfx('st_black_thunder_wrath', boss.x + boss.w * 0.5, boss.y + boss.h, {
        flip: boss.facing === -1,
        scale: 1.15,
      });
    }
    this.sound.playBossEnrage();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
    this.pushHud();
  }

  private finishSonTinhIntroCutscene(wasSkipped: boolean) {
    this.cameraZoom = 1.0;
    this.cutsceneBarProgress = 0;
    this.sonTinhIntroSeen = true;
    this.sonTinhFogGatesActive = true;
    this.syncBossSummonScaling();
    const boss = this.enemies.find(
      (en) => en.type === 'son_tinh' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
    );
    if (boss) {
      boss.x = ACT2_Z5_BOSS_X;
      boss.y = ACT2_Z5_SUMMIT_Y - boss.h;
      boss.spawnY = ACT2_Z5_SUMMIT_Y - boss.h;
      boss.facing = -1;
      boss.sonTinhPose = null;
      boss.state = 'chase';
      boss.stateTimer = 0.5;
      if (wasSkipped) {
        this.spawnBossVfx('st_black_thunder_wrath', boss.x + boss.w * 0.5, boss.y + boss.h, {
          flip: true,
          scale: 1.05,
        });
      }
    }
    this.phase = 'playing';
    if (wasSkipped) {
      this.sound.playBossEnrage();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.5);
    }
    this.triggerAreaBanner(
      'act2_son_tinh_boss',
      'SƠN TINH – TẢN VIÊN SƠN THÁNH',
      'Thượng Điện Tế Trời · Trùm Cuối Hồi II',
    );
    this.saveProgress();
    this.syncBgm();
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  private updateSonTinhIntroCutscene(dt: number) {
    this.cutsceneTimer += dt;
    const mapW = getMapWidth('act2_dinh_tan_vien');
    const bossCamX = Math.max(
      0,
      Math.min(mapW - VIRTUAL_WIDTH, ACT2_Z5_BOSS_X - VIRTUAL_WIDTH * 0.58),
    );
    const boss = this.enemies.find(
      (en) => en.type === 'son_tinh' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
    );
    if (boss) boss.animTime += dt;

    if (this.cutsceneStage === 'st_kneel_agony') {
      const t = Math.min(1, this.cutsceneTimer / 0.85);
      this.cutsceneBarProgress = Math.max(this.cutsceneBarProgress, t);
      this.cameraZoom += (1.22 - this.cameraZoom) * Math.min(1, dt * 2.8);
      this.cameraX += (bossCamX - this.cameraX) * Math.min(1, dt * 3.8);
      this.cameraY += (computeVerticalCameraTarget('act2_dinh_tan_vien', ACT2_Z5_BOSS_X, ACT2_Z5_SUMMIT_Y - 24) - this.cameraY) * Math.min(1, dt * 3.8);
      this.cutsceneTypedChars = Math.min(SON_TINH_INTRO_LINE.length, this.cutsceneTypedChars + dt * 42);
      if (this.cutsceneTimer >= 5.2 && this.cutsceneTypedChars >= SON_TINH_INTRO_LINE.length) {
        this.startSonTinhRoarStage();
      }
    } else if (this.cutsceneStage === 'st_roar_rise') {
      this.cutsceneBarProgress = 1;
      const t = Math.min(1, this.cutsceneTimer / 1.1);
      if (boss) {
        boss.sonTinhPose = 'roar_rise';
        if (Math.random() < dt * 28) {
          this.spawnParticle(
            boss.x + boss.w * 0.5 + (Math.random() - 0.5) * 28,
            boss.y + boss.h * 0.45,
            (Math.random() - 0.5) * 90,
            -40 - Math.random() * 80,
            0.35,
            2,
            Math.random() > 0.4 ? '#a855f7' : '#fde68a',
            60,
            'spark',
          );
        }
      }
      const combatCamX = Math.max(0, Math.min(mapW - VIRTUAL_WIDTH, this.player.x - VIRTUAL_WIDTH * 0.25));
      this.cameraX += (combatCamX - this.cameraX) * Math.min(1, dt * 3.2);
      this.cameraZoom += (1.0 - this.cameraZoom) * Math.min(1, dt * 2.8);
      if (t >= 1) {
        this.cutsceneStage = 'pan_out';
        this.cutsceneTimer = 0;
      }
    } else if (this.cutsceneStage === 'pan_out') {
      const t = Math.min(1, this.cutsceneTimer / 0.55);
      this.cutsceneBarProgress = 1 - t;
      this.cameraZoom = 1.0;
      if (t >= 1) {
        this.finishSonTinhIntroCutscene(false);
        return;
      }
    }

    this.hudThrottle += dt;
    if (this.hudThrottle >= 0.04) {
      this.hudThrottle = 0;
      this.pushHud();
    }
  }

  private beginSonTinhDefeatCutscene(boss: EnemyEntity) {
    this.clearInputs();
    boss.hp = 1;
    boss.vx = 0;
    boss.vy = 0;
    boss.perilousWarning = false;
    boss.aerialLeap = undefined;
    boss.stonePillars = [];
    boss.stoneWallTimer = 0;
    boss.stoneWallX = undefined;
    boss.vortexTimer = 0;
    boss.state = 'idle';
    boss.stateTimer = 999;
    boss.y = ACT2_Z5_SUMMIT_Y - boss.h;
    boss.spawnY = boss.y;
    boss.sonTinhPose = 'kneel_lucid';
    this.projectiles = this.projectiles.filter((pr) => pr.mapId !== 'act2_dinh_tan_vien');
    this.skyPillars = this.skyPillars.filter((sp) => sp.mapId !== 'act2_dinh_tan_vien');
    this.fireTrails = this.fireTrails.filter((ft) => ft.mapId !== 'act2_dinh_tan_vien');

    this.cutsceneKind = 'son_tinh_defeat';
    this.cutsceneStage = 'st_defeat_lucid';
    this.cutsceneTimer = 0;
    this.cutsceneTypedChars = 0;
    this.cutsceneLineIndex = 0;
    this.cutsceneBarProgress = 0;
    this.cutsceneDrawTriggered = false;
    this.dialogue = null;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.action = 'idle';
    this.phase = 'cutscene';
    this.sound.setBgmMode('act2_tan_vien');
    this.syncBodyState();
    this.pushHud();
  }

  private startSonTinhDissolveStage() {
    this.cutsceneStage = 'st_dissolve';
    this.cutsceneTimer = 0;
    const boss = this.enemies.find(
      (en) => en.type === 'son_tinh' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
    );
    if (boss) {
      boss.sonTinhPose = 'dissolve';
    }
    this.sound.playShrineKindle();
    this.pushHud();
  }

  private finishSonTinhDefeatCutscene(_wasSkipped: boolean) {
    this.cameraZoom = 1.0;
    this.cutsceneBarProgress = 0;
    const boss = this.enemies.find(
      (en) => en.type === 'son_tinh' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
    );
    if (boss) {
      boss.state = 'dying';
      boss.stateTimer = ENEMY_DEATH_DURATION_SEC;
      boss.hp = 0;
      boss.dropAwarded = true;
    }

    this.sonTinhDefeated = true;
    this.sonTinhIntroSeen = true;
    this.sonTinhFogGatesActive = false;

    const soulMult = getSoulGainMultiplier(this.inventory.equippedRings);
    const bossSouls = Math.round(3200 * soulMult);
    const dropX = boss ? boss.x + boss.w * 0.5 : ACT2_Z5_BOSS_X;
    const dropY = boss ? boss.y + boss.h * 0.45 : ACT2_Z5_SUMMIT_Y - 30;
    this.spawnSoulOrbs(dropX, dropY, bossSouls, 'act2_dinh_tan_vien');

    const bossAshes =
      this.inventory.bossAshes ??
      (this.inventory.bossAshes = {
        tan_tro_manh_ba: 0,
        tan_tro_huyet_ma: 0,
        tan_tro_nguu_ma: 0,
        tan_tro_thuy_tinh: 0,
        tan_tro_moc_vuong: 0,
        tan_tro_son_tinh: 0,
      });
    bossAshes.tan_tro_son_tinh = (bossAshes.tan_tro_son_tinh ?? 0) + 1;
    this.grantUpgradeMaterial('than_thiet_nguyen_khoi', 2);

    const baseWorld = this.getWorldState();
    const nextRelics = Array.from(new Set([...(baseWorld.storyRelics ?? []), 'manh_ngu_linh_an_1']));
    this.savedWorldState = {
      ...baseWorld,
      storyFlags: {
        ...baseWorld.storyFlags,
        son_tinh_intro_seen: true,
        act2_son_tinh_cleared: true,
      },
      storyRelics: nextRelics,
    };

    if (
      this.activeCompanion &&
      this.activeCompanion.state !== 'dissipating' &&
      this.activeCompanion.bossTypes.includes('son_tinh')
    ) {
      this.dissipateCompanion('victory');
    }

    this.phase = 'playing';
    this.sound.playShrineKindle();
    this.sound.playAreaBannerSting();
    this.triggerAreaBanner(
      'son_tinh_cleared',
      'TẢN VIÊN SƠN THÁNH GIẢI THOÁT',
      'Thu Nhận Mảnh Ngũ Linh Ấn Thứ Nhất · Hồi II Khép Lại',
    );
    this.showPickupBanner(
      'manh_ngu_linh_an_1',
      'Mảnh Ngũ Linh Ấn Thứ Nhất',
      1,
      `Tàn Tro Sơn Tinh (+${bossSouls} Hồn · +2 Thần Thiết Nguyên Khối)`,
      'Mảnh ấn linh sơn thứ nhất trong Ngũ Linh Ấn. Lối xuống Thôn Nhỏ phía Đông Thượng Điện đã khai mở!',
      'gold',
    );
    this.showToast(
      'HẠ GỤC SƠN TINH — ĐÃ THU MẢNH NGŨ LINH ẤN THỨ NHẤT!',
      'Tiến sang phía Đông Thượng Điện tới Đường Xuống Thôn Nhỏ để mở chương tiếp theo!',
      'gold',
    );
    this.saveProgress();
    this.syncBgm();
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  private updateSonTinhDefeatCutscene(dt: number) {
    this.cutsceneTimer += dt;
    const mapW = getMapWidth('act2_dinh_tan_vien');
    const boss = this.enemies.find(
      (en) => en.type === 'son_tinh' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
    );
    if (boss) boss.animTime += dt;
    const focusX = boss ? boss.x + boss.w * 0.5 : ACT2_Z5_BOSS_X;
    const bossCamX = Math.max(0, Math.min(mapW - VIRTUAL_WIDTH, focusX - VIRTUAL_WIDTH * 0.55));

    if (this.cutsceneStage === 'st_defeat_lucid') {
      const t = Math.min(1, this.cutsceneTimer / 0.85);
      this.cutsceneBarProgress = Math.max(this.cutsceneBarProgress, t);
      this.cameraZoom += (1.22 - this.cameraZoom) * Math.min(1, dt * 2.6);
      this.cameraX += (bossCamX - this.cameraX) * Math.min(1, dt * 3.6);
      this.cutsceneTypedChars = Math.min(SON_TINH_DEFEAT_LINE.length, this.cutsceneTypedChars + dt * 38);
      if (this.cutsceneTimer >= 6.4 && this.cutsceneTypedChars >= SON_TINH_DEFEAT_LINE.length) {
        this.startSonTinhDissolveStage();
      }
    } else if (this.cutsceneStage === 'st_dissolve') {
      this.cutsceneBarProgress = 1;
      const t = Math.min(1, this.cutsceneTimer / 1.35);
      if (boss && Math.random() < dt * 34) {
        this.spawnParticle(
          boss.x + boss.w * 0.5 + (Math.random() - 0.5) * 24,
          boss.y + boss.h * (0.2 + Math.random() * 0.7),
          (Math.random() - 0.5) * 26,
          -36 - Math.random() * 58,
          0.65,
          2,
          Math.random() > 0.35 ? '#fde68a' : '#d8b4fe',
          -18,
          'spirit',
        );
      }
      this.cameraZoom += (1.0 - this.cameraZoom) * Math.min(1, dt * 2.4);
      if (t >= 1) {
        this.cutsceneBarProgress = 0;
        this.finishSonTinhDefeatCutscene(false);
        return;
      }
    }

    this.hudThrottle += dt;
    if (this.hudThrottle >= 0.04) {
      this.hudThrottle = 0;
      this.pushHud();
    }
  }

  public advanceCutscene() {
    if (this.phase !== 'cutscene') return;
    if (this.cutsceneKind === 'act2_sky_fall') return;
    if (this.cutsceneKind === 'thuy_tinh_intro') {
      if (this.cutsceneStage === 'dialogue_1' || this.cutsceneStage === 'dialogue_2') {
        const lineObj = THUY_TINH_CUTSCENE_LINES[this.cutsceneLineIndex] ?? THUY_TINH_CUTSCENE_LINES[0];
        if (this.cutsceneTypedChars < lineObj.text.length) {
          this.cutsceneTypedChars = lineObj.text.length;
        } else if (this.cutsceneLineIndex + 1 < THUY_TINH_CUTSCENE_LINES.length) {
          this.cutsceneLineIndex += 1;
          this.cutsceneStage = this.cutsceneLineIndex % 2 === 1 ? 'dialogue_2' : 'dialogue_1';
          this.cutsceneTimer = 0;
          this.cutsceneTypedChars = 0;
        } else {
          this.startThuyTinhLeapStage();
        }
        this.pushHud();
      }
      return;
    }
    if (this.cutsceneKind === 'son_tinh_intro') {
      if (this.cutsceneStage === 'st_kneel_agony') {
        if (this.cutsceneTypedChars < SON_TINH_INTRO_LINE.length) {
          this.cutsceneTypedChars = SON_TINH_INTRO_LINE.length;
        } else {
          this.startSonTinhRoarStage();
        }
        this.pushHud();
      }
      return;
    }
    if (this.cutsceneKind === 'son_tinh_defeat') {
      if (this.cutsceneStage === 'st_defeat_lucid') {
        if (this.cutsceneTypedChars < SON_TINH_DEFEAT_LINE.length) {
          this.cutsceneTypedChars = SON_TINH_DEFEAT_LINE.length;
        } else {
          this.startSonTinhDissolveStage();
        }
        this.pushHud();
      }
      return;
    }
    if (this.cutsceneStage === 'dialogue_1') {
      const fullLen = OPENING_CUTSCENE_LINES[0].text.length;
      if (this.cutsceneTypedChars < fullLen) {
        this.cutsceneTypedChars = fullLen;
      } else {
        this.cutsceneStage = 'dialogue_2';
        this.cutsceneTimer = 0;
        this.cutsceneTypedChars = 0;
      }
      this.pushHud();
    } else if (this.cutsceneStage === 'dialogue_2') {
      const fullLen = OPENING_CUTSCENE_LINES[1].text.length;
      if (this.cutsceneTypedChars < fullLen) {
        this.cutsceneTypedChars = fullLen;
      } else {
        this.startCutsceneBladeDraw();
      }
      this.pushHud();
    }
  }

  private startCutsceneBladeDraw() {
    this.cutsceneStage = 'draw_blade';
    this.cutsceneTimer = 0;
    this.cutsceneDrawTriggered = false;
    this.player.x = ALTAR_X - 20;
    this.player.facing = 1;
    this.player.action = 'draw_blade';
    this.player.actionDuration = 2.1;
    this.player.actionTimer = 2.1;
    this.pushHud();
  }

  public skipCutscene() {
    if (this.phase !== 'cutscene') return;
    if (this.cutsceneKind === 'act2_sky_fall') {
      this.finishAct2Cutscene(true);
    } else if (this.cutsceneKind === 'thuy_tinh_intro') {
      this.finishThuyTinhCutscene(true);
    } else if (this.cutsceneKind === 'son_tinh_intro') {
      this.finishSonTinhIntroCutscene(true);
    } else if (this.cutsceneKind === 'son_tinh_defeat') {
      this.finishSonTinhDefeatCutscene(true);
    } else {
      this.finishOpeningCutscene(true);
    }
  }

  private finishAct2Cutscene(wasSkipped: boolean) {
    this.cameraZoom = 1.0;
    this.cutsceneBarProgress = 0;
    this.currentMap = 'act2_tan_vien';
    this.player.x = ACT2_SPAWN_X;
    this.player.y = GROUND_Y - this.player.h;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.facing = 1;
    this.player.onGround = true;
    this.player.action = 'idle';
    this.player.somersaultTimer = 0;
    this.lastSafeLedgeX = this.player.x;
    this.lastSafeLedgeY = this.player.y;
    this.lastSafeLedgeMap = 'act2_tan_vien';
    this.cameraX = 0;
    this.cameraY = 0;
    this.phase = 'playing';
    if (wasSkipped) {
      this.sound.playHeavyLandingImpact();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.55);
      this.spawnAct2LandingShockwave();
    }
    this.triggerAreaBanner('act2_bia_rung', 'BÌA RỪNG TẢN VIÊN', 'Hồi II · Rừng Trúc Sương Vàng');
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  private spawnAct2LandingShockwave() {
    const fx = this.player.x + this.player.w / 2;
    const fy = GROUND_Y - 2;
    for (let i = 0; i < 34; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const spd = 45 + Math.random() * 140;
      const col = i % 4 === 0 ? '#facc15' : i % 4 === 1 ? '#fb923c' : i % 4 === 2 ? '#65a30d' : '#a8a29e';
      this.spawnParticle(
        fx + (Math.random() - 0.5) * 14,
        fy - Math.random() * 6,
        side * spd,
        -25 - Math.random() * 95,
        0.55 + Math.random() * 0.45,
        i % 3 === 0 ? 3 : 2,
        col,
        150,
        'dust',
      );
    }
  }

  private updateAct2Cutscene(dt: number) {
    this.cutsceneTimer += dt;
    if (this.cutsceneStage === 'sky_rift') {
      this.cutsceneBarProgress = 1;
      this.skyRiftAlpha = Math.min(1, 0.35 + this.cutsceneTimer * 1.1);
      this.cameraY += (-155 - this.cameraY) * Math.min(1, dt * 4);
      if (Math.random() < dt * 28) {
        this.spawnParticle(
          ACT2_SPAWN_X + 8 + (Math.random() - 0.5) * 64,
          -110 + (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 60,
          (Math.random() - 0.5) * 50,
          0.35,
          2,
          Math.random() > 0.5 ? '#c084fc' : '#fde047',
          40,
          'spark',
        );
      }
      if (this.cutsceneTimer >= 0.95) {
        this.cutsceneStage = 'falling';
        this.cutsceneTimer = 0;
        this.player.y = -112;
        this.player.vy = 95;
        this.player.somersaultTimer = SOMERSAULT_DURATION_SEC * 1.4;
      }
    } else if (this.cutsceneStage === 'falling') {
      this.player.vy = Math.min(460, this.player.vy + 460 * dt);
      this.player.y += this.player.vy * dt;
      if (this.player.somersaultTimer > 0) {
        this.player.somersaultTimer = Math.max(0, this.player.somersaultTimer - dt);
      } else if (this.player.y > 40) {
        this.player.somersaultTimer = SOMERSAULT_DURATION_SEC;
      }
      // Trailing crimson scarf & wind sparks during plunge
      if (Math.random() < dt * 45) {
        this.spawnParticle(
          this.player.x + this.player.w / 2 + (Math.random() - 0.5) * 8,
          this.player.y + 8,
          (Math.random() - 0.5) * 28,
          -40 - Math.random() * 55,
          0.35,
          2,
          Math.random() > 0.35 ? '#dc2626' : '#facc15',
          -15,
          'ember',
        );
      }
      const targetCamY = Math.max(-165, Math.min(0, this.player.y - VIRTUAL_HEIGHT * 0.48));
      this.cameraY += (targetCamY - this.cameraY) * Math.min(1, dt * 8);
      if (this.player.y + this.player.h >= GROUND_Y) {
        this.player.y = GROUND_Y - this.player.h;
        this.player.vy = 0;
        this.player.onGround = true;
        this.player.somersaultTimer = 0;
        this.player.action = 'kneel';
        this.cutsceneStage = 'impact';
        this.cutsceneTimer = 0;
        this.shakeTrauma = 0.88;
        this.sound.playHeavyLandingImpact();
        this.spawnAct2LandingShockwave();
      }
    } else if (this.cutsceneStage === 'impact') {
      const t = Math.min(1, this.cutsceneTimer / 0.9);
      this.cameraY += (0 - this.cameraY) * Math.min(1, dt * 8);
      this.cameraZoom = 1.08 * (1 - t) + 1.0 * t;
      this.cutsceneBarProgress = 1 - t;
      this.skyRiftAlpha = Math.max(0, 1 - t * 0.85);
      if (t >= 1) {
        this.finishAct2Cutscene(false);
        return;
      }
    }
    this.hudThrottle += dt;
    if (this.hudThrottle >= 0.04) {
      this.hudThrottle = 0;
      this.pushHud();
    }
  }

  private finishOpeningCutscene(wasSkipped: boolean) {
    this.cameraZoom = 1.0;
    this.cutsceneBarProgress = 0;
    this.player.hasDrawnBlade = true;
    this.player.action = 'idle';
    this.player.actionTimer = 0;
    this.player.x = ALTAR_X - 18;
    this.player.y = GROUND_Y - this.player.h;
    this.player.facing = 1;
    this.phase = 'playing';
    this.dialogue = null;
    if (wasSkipped) {
      this.sound.playCutsceneBladeDraw();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.35);
      this.cutsceneShockwaveTimer = 0.7;
      for (let i = 0; i < 20; i++) {
        const ang = (Math.PI * 2 * i) / 20;
        this.spawnParticle(
          ALTAR_X,
          GROUND_Y - 22,
          Math.cos(ang) * (40 + Math.random() * 55),
          Math.sin(ang) * (40 + Math.random() * 55) - 20,
          0.45 + Math.random() * 0.3,
          2,
          i % 2 === 0 ? '#e62e38' : '#ffd27d',
          90,
          'spark',
        );
      }
    }
    this.sound.setBgmMode('ambient');
    this.lastSafeLedgeX = this.player.x;
    this.lastSafeLedgeY = this.player.y;
    this.lastSafeLedgeMap = 'main';
    this.triggerAreaBanner('act1_am_phu', 'ÂM PHỦ', 'Hồi I · Bờ Sông Vong Xuyên');
    this.showToast('ĐÃ NHẬN HUYẾT LINH ĐAO', 'Nhặt Lệnh Bài Âm Ti cạnh Diêm Vương [E]', 'crimson');
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  private updateCutscene(dt: number) {
    if (this.cutsceneKind === 'act2_sky_fall') {
      this.updateAct2Cutscene(dt);
      return;
    }
    if (this.cutsceneKind === 'thuy_tinh_intro') {
      this.updateThuyTinhCutscene(dt);
      return;
    }
    if (this.cutsceneKind === 'son_tinh_intro') {
      this.updateSonTinhIntroCutscene(dt);
      return;
    }
    if (this.cutsceneKind === 'son_tinh_defeat') {
      this.updateSonTinhDefeatCutscene(dt);
      return;
    }
    this.cutsceneTimer += dt;
    const targetCamX = Math.max(0, ALTAR_X - VIRTUAL_WIDTH * 0.42);

    if (this.cutsceneStage === 'zoom_in') {
      const t = Math.min(1, this.cutsceneTimer / 1.15);
      const ease = t * t * (3 - 2 * t);
      this.cutsceneBarProgress = ease;
      this.cameraZoom = 1.0 + 0.36 * ease;
      this.cameraX += (targetCamX - this.cameraX) * Math.min(1, dt * 4.5);
      this.cameraY = 0;
      if (t >= 1) {
        this.cutsceneStage = 'dialogue_1';
        this.cutsceneTimer = 0;
        this.cutsceneTypedChars = 0;
      }
    } else if (this.cutsceneStage === 'dialogue_1' || this.cutsceneStage === 'dialogue_2') {
      const lineIdx = this.cutsceneStage === 'dialogue_1' ? 0 : 1;
      const fullText = OPENING_CUTSCENE_LINES[lineIdx].text;
      this.cutsceneBarProgress = 1;
      this.cameraZoom += (1.38 - this.cameraZoom) * Math.min(1, dt * 1.4);
      this.cameraX += (targetCamX - this.cameraX) * Math.min(1, dt * 4);
      this.cutsceneTypedChars = Math.min(fullText.length, this.cutsceneTypedChars + dt * 36);
      const autoDelay = lineIdx === 0 ? 4.8 : 5.6;
      if (this.cutsceneTimer >= autoDelay && this.cutsceneTypedChars >= fullText.length) {
        if (lineIdx === 0) {
          this.cutsceneStage = 'dialogue_2';
          this.cutsceneTimer = 0;
          this.cutsceneTypedChars = 0;
        } else {
          this.startCutsceneBladeDraw();
        }
      }
    } else if (this.cutsceneStage === 'draw_blade') {
      this.cutsceneBarProgress = 1;
      this.player.actionTimer = Math.max(0, this.player.actionTimer - dt);
      const prog = 1 - this.player.actionTimer / Math.max(0.01, this.player.actionDuration);
      if (!this.cutsceneDrawTriggered && prog >= 0.52) {
        this.cutsceneDrawTriggered = true;
        this.player.hasDrawnBlade = true;
        this.cutsceneShockwaveTimer = 1.15;
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
        this.sound.playCutsceneBladeDraw();
        for (let i = 0; i < 36; i++) {
          const ang = (Math.PI * 2 * i) / 36;
          const spd = 48 + Math.random() * 88;
          this.spawnParticle(
            ALTAR_X,
            GROUND_Y - 22,
            Math.cos(ang) * spd,
            Math.sin(ang) * spd - 30,
            0.55 + Math.random() * 0.45,
            i % 3 === 0 ? 2 : 1,
            i % 3 === 0 ? '#ff2a3c' : i % 3 === 1 ? '#ffd27d' : '#ffffff',
            85,
            'spark',
          );
        }
      }
      if (this.player.actionTimer <= 0) {
        this.cutsceneStage = 'pan_out';
        this.cutsceneTimer = 0;
        this.player.action = 'idle';
      }
    } else if (this.cutsceneStage === 'pan_out') {
      const t = Math.min(1, this.cutsceneTimer / 0.95);
      const ease = t * t * (3 - 2 * t);
      this.cameraZoom = 1.38 * (1 - ease) + 1.0 * ease;
      this.cutsceneBarProgress = 1 - ease;
      if (t >= 1) {
        this.finishOpeningCutscene(false);
        return;
      }
    }

    this.hudThrottle += dt;
    if (this.hudThrottle >= 0.04) {
      this.hudThrottle = 0;
      this.pushHud();
    }
  }

  private getCutsceneSnapshot(): CutsceneState | null {
    if (this.phase !== 'cutscene') return null;
    if (this.cutsceneKind === 'act2_sky_fall') {
      return {
        active: true,
        kind: 'act2_sky_fall',
        stage: this.cutsceneStage,
        speaker: '',
        fullText: '',
        visibleText: '',
        lineIndex: 0,
        totalLines: 0,
        barProgress: this.cutsceneBarProgress,
        canAdvance: false,
      };
    }
    if (this.cutsceneKind === 'son_tinh_intro') {
      const isDialogue = this.cutsceneStage === 'st_kneel_agony';
      const fullText = isDialogue ? SON_TINH_INTRO_LINE : '';
      const visibleText = isDialogue ? fullText.slice(0, Math.floor(this.cutsceneTypedChars)) : '';
      return {
        active: true,
        kind: 'son_tinh_intro',
        stage: this.cutsceneStage,
        speaker: isDialogue ? 'Sơn Tinh – Tản Viên Sơn Thánh' : '',
        fullText,
        visibleText,
        lineIndex: 0,
        totalLines: 1,
        barProgress: this.cutsceneBarProgress,
        canAdvance: isDialogue,
      };
    }
    if (this.cutsceneKind === 'son_tinh_defeat') {
      const isDialogue = this.cutsceneStage === 'st_defeat_lucid';
      const fullText = isDialogue ? SON_TINH_DEFEAT_LINE : '';
      const visibleText = isDialogue ? fullText.slice(0, Math.floor(this.cutsceneTypedChars)) : '';
      return {
        active: true,
        kind: 'son_tinh_defeat',
        stage: this.cutsceneStage,
        speaker: isDialogue ? 'Sơn Tinh – Tản Viên Sơn Thánh' : '',
        fullText,
        visibleText,
        lineIndex: 0,
        totalLines: 1,
        barProgress: this.cutsceneBarProgress,
        canAdvance: isDialogue,
      };
    }
    if (this.cutsceneKind === 'thuy_tinh_intro') {
      const isDialogue =
        this.cutsceneStage === 'dialogue_1' || this.cutsceneStage === 'dialogue_2';
      const lineObj = isDialogue
        ? (THUY_TINH_CUTSCENE_LINES[this.cutsceneLineIndex] ?? THUY_TINH_CUTSCENE_LINES[0])
        : null;
      const fullText = lineObj ? lineObj.text : '';
      const visibleText = lineObj ? fullText.slice(0, Math.floor(this.cutsceneTypedChars)) : '';
      return {
        active: true,
        kind: 'thuy_tinh_intro',
        stage: this.cutsceneStage,
        speaker: lineObj ? lineObj.speaker : '',
        fullText,
        visibleText,
        lineIndex: this.cutsceneLineIndex,
        totalLines: THUY_TINH_CUTSCENE_LINES.length,
        barProgress: this.cutsceneBarProgress,
        canAdvance: isDialogue,
      };
    }
    const isLine1 = this.cutsceneStage === 'dialogue_1';
    const isLine2 = this.cutsceneStage === 'dialogue_2';
    const lineIdx = isLine2 ? 1 : 0;
    const lineObj = isLine1 || isLine2 ? OPENING_CUTSCENE_LINES[lineIdx] : null;
    const fullText = lineObj ? lineObj.text : '';
    const visibleText = lineObj ? fullText.slice(0, Math.floor(this.cutsceneTypedChars)) : '';
    return {
      active: true,
      kind: 'opening',
      stage: this.cutsceneStage,
      speaker: lineObj ? lineObj.speaker : '',
      fullText,
      visibleText,
      lineIndex: lineIdx,
      totalLines: OPENING_CUTSCENE_LINES.length,
      barProgress: this.cutsceneBarProgress,
      canAdvance: isLine1 || isLine2,
    };
  }

  private syncBgm() {
    // 1. Menu & Title screen: serene melancholic solo Đàn Tranh & Sáo Trúc
    if (this.phase === 'title') {
      this.sound.setBgmMode('hub_menu');
      return;
    }

    // Optional Jukebox Override chosen with Nhạc Sư Mạc Thanh Âm
    if (this.jukeboxTrack) {
      this.sound.setBgmMode(this.jukeboxTrack);
      return;
    }

    // 12. Nhạc Trùm & Tỷ Thí Hồi III
    if (this.doiTruongFogGatesActive && (!this.doiTruongHoaMaiDefeated || this.isMemoryRematch)) {
      const dthm = this.enemies.find(
        (e) => e.type === 'doi_truong_hoa_mai' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (dthm) {
        this.sound.setBgmMode('boss_tran_hac_thuy');
        return;
      }
    }
    if (this.thietGiapFogGatesActive && (!this.thietGiapThuThanhDefeated || this.isMemoryRematch)) {
      const tgtt = this.enemies.find(
        (e) => e.type === 'thiet_giap_thu_thanh' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (tgtt) {
        this.sound.setBgmMode('boss_moc_vuong');
        return;
      }
    }
    if (this.currentMap === 'act3_ngoai_vi') {
      const lth = this.enemies.find(
        (e) => e.type === 'le_thanh_ha' && e.duelSparring && e.state !== 'dead' && e.state !== 'dying',
      );
      if (lth) {
        this.sound.setBgmMode('boss_ly_thiet_y');
        return;
      }
    }

    // 11. Nhạc Trùm Khu Vực 5 — Sơn Tinh & Hắc Thạch Đại Tướng
    if (this.sonTinhFogGatesActive && (!this.sonTinhDefeated || this.isMemoryRematch)) {
      const st = this.enemies.find(
        (e) => e.type === 'son_tinh' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (st) {
        this.sound.setBgmMode(st.phase2Triggered ? 'boss_moc_vuong_p2' : 'boss_moc_vuong');
        return;
      }
    }
    if (this.hacThachFogGatesActive && (!this.hacThachDefeated || this.isMemoryRematch)) {
      const htdt = this.enemies.find(
        (e) => e.type === 'hac_thach_dai_tuong' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (htdt) {
        this.sound.setBgmMode('boss_tran_hac_thuy');
        return;
      }
    }

    // 10. Nhạc Trùm Khu Vực 4 — Cổ Thụ Thành Tinh Mộc Vương & Hỏa Quỷ Tướng Quân Chu Xích Viêm
    if (this.mocVuongFogGatesActive && (!this.mocVuongDefeated || this.isMemoryRematch)) {
      const mv = this.enemies.find(
        (e) => e.type === 'moc_vuong' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (mv) {
        this.sound.setBgmMode(mv.phase2Triggered ? 'boss_moc_vuong_p2' : 'boss_moc_vuong');
        return;
      }
    }
    if (this.lyThietYFogGatesActive && (!this.lyThietYDefeated || this.isMemoryRematch)) {
      const lty = this.enemies.find(
        (e) => e.type === 'ly_thiet_y' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (lty) {
        this.sound.setBgmMode('boss_ly_thiet_y');
        return;
      }
    }
    if (this.chuXichViemFogGatesActive && (!this.chuXichViemDefeated || this.isMemoryRematch)) {
      const cxv = this.enemies.find(
        (e) => e.type === 'chu_xich_viem' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (cxv) {
        this.sound.setBgmMode('boss_tran_hac_thuy');
        return;
      }
    }

    // 9. Nhạc Trùm Ẩn Hồi 2 — Thạch Cầm Sư Mạc Thanh Âm (2 phases)
    if (this.thachCamFogGatesActive && (!this.macThanhAmDefeated || this.isMemoryRematch)) {
      const mac = this.enemies.find(
        (e) => e.type === 'mac_thanh_am' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (mac) {
        this.sound.setBgmMode(mac.phase2Triggered ? 'boss_mac_thanh_am_p2' : 'boss_mac_thanh_am');
        return;
      }
    }

    // 8. Nhạc Trùm Hồi 2 — Thủy Tinh – Long Vương Sa Đọa (2 phases)
    if (this.thuyTinhFogGatesActive && (!this.thuyTinhDefeated || this.isMemoryRematch)) {
      const thuyTinh = this.enemies.find(
        (e) => e.type === 'thuy_tinh' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (thuyTinh) {
        this.sound.setBgmMode(thuyTinh.phase2Triggered ? 'boss_thuy_tinh_p2' : 'boss_thuy_tinh');
        return;
      }
    }

    // 7. Nhạc Tiểu Trùm — Đô Đốc Sa Ngã Trần Hắc Thủy (Duelist theme)
    if (this.currentMap === 'act2_tram_thuy' && (!this.tranHacThuyDefeated || this.isMemoryRematch)) {
      const admiral = this.enemies.find(
        (e) =>
          e.type === 'tran_hac_thuy' &&
          e.mapId === 'act2_tram_thuy' &&
          e.state !== 'dead' &&
          e.state !== 'dying',
      );
      if (admiral && Math.abs(this.player.x - admiral.x) < 540) {
        this.sound.setBgmMode('boss_tran_hac_thuy');
        return;
      }
    }

    // 6. Nhạc Trùm Hồi 1 (Song Hộ Pháp Ngưu – Mã / Mạnh Bà / Huyết Mã)
    if (this.zone3FogGatesActive && (!this.duoBossDefeated || this.isMemoryRematch)) {
      const aliveDuo = this.enemies.filter(
        (e) =>
          (e.type === 'nguu_dau' || e.type === 'ma_dien') &&
          e.state !== 'dead' &&
          e.state !== 'dying',
      );
      if (aliveDuo.length > 0) {
        const anyPhase2 = aliveDuo.some((b) => b.phase2Triggered);
        this.sound.setBgmMode(anyPhase2 ? 'boss_act1_p2' : 'boss_act1');
        return;
      }
    }
    if (this.fogGatesActive && (!this.manhBaDefeated || this.isMemoryRematch)) {
      const boss = this.enemies.find(
        (e) => e.type === 'manh_ba' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (boss) {
        this.sound.setBgmMode(isManhBaPhase2(boss.hp, boss.maxHp) ? 'boss_act1_p2' : 'boss_act1');
        return;
      }
    }
    if (this.currentMap === 'main' && (!this.huyetMaDefeated || this.isMemoryRematch)) {
      const horse = this.enemies.find(
        (e) => e.type === 'huyet_ma' && e.mapId === 'main' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (
        horse &&
        this.player.x >= HUYET_MA_ARENA_MIN_X - 70 &&
        this.player.x <= HUYET_MA_ARENA_MAX_X + 70 &&
        Math.abs(this.player.x - horse.x) < 520
      ) {
        this.sound.setBgmMode(horse.hp <= horse.maxHp * 0.5 ? 'boss_act1_p2' : 'boss_act1');
        return;
      }
    }

    // Zone & Hub Exploration Tracks
    if (this.currentMap === 'act3_thon_nho') {
      if (this.player.x <= 1760) {
        this.sound.setBgmMode('hub_menu');
      } else {
        this.sound.setBgmMode('act2_tan_vien');
      }
      return;
    }
    if (this.currentMap === 'act3_ngoai_vi') {
      this.sound.setBgmMode('act2_mo_co');
      return;
    }
    if (this.currentMap === 'act2_dinh_tan_vien') {
      this.sound.setBgmMode('act2_tan_vien');
      return;
    }
    if (this.currentMap === 'act2_mo_co') {
      this.sound.setBgmMode('act2_mo_co');
      return;
    }
    if (this.currentMap === 'act2_rung_thieng') {
      this.sound.setBgmMode('act2_rung_thieng');
      return;
    }
    if (this.currentMap === 'act2_thach_cam_dong') {
      this.sound.setBgmMode('thach_cam_dong');
      return;
    }
    if (this.currentMap === 'act2_tan_vien') {
      // Đền Tản Viên Sanctuary Hub vs Bìa Rừng Tản Viên
      if (this.player.x >= ACT2_SANCTUARY_START_X - 40) {
        this.sound.setBgmMode('hub_menu');
      } else {
        this.sound.setBgmMode('act2_tan_vien');
      }
      return;
    }
    if (this.currentMap === 'act2_tram_thuy') {
      this.sound.setBgmMode('act2_tram_thuy');
      return;
    }
    if (this.currentMap === 'act2_bach_dang') {
      this.sound.setBgmMode('act2_bach_dang');
      return;
    }
    // Act 1 — Chân Cổng Nam Thiên Môn (main, watchtower, crypt)
    this.sound.setBgmMode('act1_nam_thien');
  }

  public toggleInventory() {
    this.clearInputs();
    if (this.phase === 'playing') {
      this.phase = 'inventory';
    } else if (this.phase === 'inventory') {
      this.phase = 'playing';
      this.focusCanvas();
    }
    this.syncBodyState();
    this.pushHud();
  }

  public toggleGuide() {
    this.clearInputs();
    if (this.phase === 'playing') {
      this.phase = 'guide';
    } else if (this.phase === 'guide') {
      this.phase = 'playing';
      this.focusCanvas();
    }
    this.syncBodyState();
    this.pushHud();
  }

  public triggerTutorial(id: TutorialId): boolean {
    if (this.seenTutorials.has(id)) return false;
    this.seenTutorials.add(id);
    markTutorialSeen(id);
    this.activeTutorial = id;
    this.phase = 'tutorial';
    this.clearInputs();
    this.syncBodyState();
    this.pushHud();
    return true;
  }

  public dismissTutorial() {
    if (this.phase !== 'tutorial') return;
    this.activeTutorial = null;
    this.phase = 'playing';
    this.clearInputs();
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public closeStatueModal() {
    if (this.phase !== 'statue') return;
    this.phase = 'playing';
    this.clearInputs();
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public closeBlacksmith() {
    if (this.phase !== 'blacksmith') return;
    this.phase = 'playing';
    this.clearInputs();
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public togglePause() {
    this.clearInputs();
    if (this.phase === 'playing') {
      this.phase = 'paused';
    } else if (this.phase === 'shrine') {
      this.closeShrine();
      return;
    } else if (this.phase === 'blacksmith') {
      this.closeBlacksmith();
      return;
    } else if (this.phase === 'ferryman') {
      this.closeFerryman();
      return;
    } else if (this.phase === 'musician') {
      this.closeMusician();
      return;
    } else if (this.phase === 'bao_quyen') {
      this.closeBaoQuyen();
      return;
    } else if (this.phase === 'summon_confirm') {
      this.cancelSummonCompanion();
      return;
    } else if (this.phase === 'tutorial') {
      this.dismissTutorial();
      return;
    } else if (this.phase === 'statue') {
      this.closeStatueModal();
      return;
    } else if (
      this.phase === 'paused' ||
      this.phase === 'inventory' ||
      this.phase === 'guide'
    ) {
      this.phase = 'playing';
      this.focusCanvas();
    }
    this.syncBodyState();
    this.pushHud();
  }

  public closeFerryman() {
    this.clearInputs();
    if (this.phase === 'ferryman') {
      this.phase = 'playing';
      this.syncBodyState();
      this.focusCanvas();
      this.pushHud();
    }
  }

  public closeMusician() {
    this.clearInputs();
    if (this.phase === 'musician') {
      this.phase = 'playing';
      this.syncBodyState();
      this.focusCanvas();
      this.pushHud();
    }
  }

  public closeBaoQuyen() {
    this.clearInputs();
    if (this.phase === 'bao_quyen') {
      this.phase = 'playing';
      this.syncBodyState();
      this.focusCanvas();
      this.pushHud();
    }
  }

  public startBlacksmithDialogue() {
    this.sound.unlock();
    this.clearInputs();
    if (this.phase === 'blacksmith') {
      this.phase = 'playing';
    }
    const talkRes = this.talkToBlacksmith();
    const entries = getDynamicBlacksmithDialogues(this.getWorldState());
    const lines = entries.map((entry) => entry.text);
    if (talkRes.unlockedJustNow) {
      lines.unshift(
        '“Lần đầu gặp mặt mà khí cốt ngươi đã vững như thép rèn! Lão trao chiếc tráp đồng cổ này — từ nay ngươi có thể đeo cùng lúc hai món Nhẫn hay Bùa Hộ Mệnh, cầm thêm chiếc Nhẫn Hộ Tâm Đồng Cổ phòng thân đi.”',
      );
    }
    lines.push(BLACKSMITH_EMBER_UNKNOWN_REPLY);
    this.dialogue = {
      speaker: 'LÃO TƯỢNG THẦN',
      lines,
      index: 0,
      active: true,
    };
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public startMusicianDialogue() {
    this.sound.unlock();
    this.clearInputs();
    if (this.phase === 'musician') {
      this.phase = 'playing';
    }
    this.sound.playLithophoneNote(4, 0.85);
    const entries = getDynamicMusicianDialogues(this.getWorldState());
    const lines = entries.map((entry) => entry.text);
    this.dialogue = {
      speaker: 'NHẠC SƯ MẠC THANH ÂM',
      lines,
      index: 0,
      active: true,
    };
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public startBaoQuyenDialogue() {
    this.sound.unlock();
    this.clearInputs();
    if (this.phase === 'bao_quyen') {
      this.phase = 'playing';
    }
    this.sound.playBronzeBellChime();
    const lines = getDynamicBaoQuyenDialogues(this.getWorldState());
    this.dialogue = {
      speaker: 'NỮ ĐẠO SĨ BẢO QUYÊN',
      lines,
      index: 0,
      active: true,
    };
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public receiveBaoQuyenBlessing() {
    this.sound.unlock();
    const p = this.player;
    p.blackFireBurnTimer = 0;
    p.ashHeatAccum = 0;
    p.hacThuyCorrosionTimer = 0;
    p.quenLangTimer = 0;
    p.tramLuan = 0;
    p.fireWardTimer = Math.max(p.fireWardTimer ?? 0, 30);
    const ownedSpells = this.inventory.ownedSpells ?? [];
    if (!ownedSpells.includes('thanh_tam_tinh_hoa_chu')) {
      this.inventory.ownedSpells = [...ownedSpells, 'thanh_tam_tinh_hoa_chu'];
    }
    this.sound.playBronzeBellChime();
    this.sound.playShrineKindle();
    this.spawnFloatingText(p.x + p.w / 2, p.y - 22, 'BAN PHÚC TĨNH HỎA!', '#38bdf8');
    this.showToast(
      'ĐÃ THỌ PHÚC THANH TÂM TĨNH HỎA',
      'Tẩy sạch lửa thiêu, độc Hắc Thủy và kết màn chân khí Tĩnh Hỏa hộ thân.',
      'jade',
    );
    this.saveProgress();
    this.pushHud();
  }

  public buyBaoQuyenRespecPearl(): boolean {
    this.sound.unlock();
    if (this.inventory.baoQuyenRespecPearlBought) {
      this.sound.playLockedRattle();
      this.showToast(
        'ĐÃ THỈNH LINH CHÂU',
        'Bảo Quyên chỉ cất giữ duy nhất một viên Linh Châu Hoán Cốt tại Đền Tản Viên.',
        'ash',
      );
      this.pushHud();
      return false;
    }
    if (this.inventory.honPhach < BAO_QUYEN_RESPEC_PEARL_COST) {
      this.sound.playLockedRattle();
      this.showToast(
        'CHƯA ĐỦ HỒN PHÁCH',
        `Cần ${BAO_QUYEN_RESPEC_PEARL_COST} Hồn Phách để thỉnh Linh Châu Hoán Cốt.`,
        'ash',
      );
      this.pushHud();
      return false;
    }
    this.inventory.honPhach -= BAO_QUYEN_RESPEC_PEARL_COST;
    this.inventory.linhChauHoanCot = (this.inventory.linhChauHoanCot ?? 0) + 1;
    this.inventory.baoQuyenRespecPearlBought = true;
    this.sound.playBronzeBellChime();
    this.sound.playShrineKindle();
    this.showToast(
      `THỈNH ĐƯỢC ${LINH_CHAU_HOAN_COT_DEFINITION.name.toUpperCase()}`,
      'Nay có thể tiến hành Tẩy Tủy Hoán Cốt ngay tại đàn đạo của Bảo Quyên.',
      'jade',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public buyBaoQuyenSpellSlotUpgrade(): boolean {
    this.sound.unlock();
    if (this.inventory.baoQuyenSpellSlotBought) {
      this.sound.playLockedRattle();
      this.showToast(
        'ĐÃ THỈNH MẢNH KHẮC PHÙ',
        'Bảo Quyên đã trao mảnh phù cổ duy nhất mà nàng cất giữ.',
        'ash',
      );
      this.pushHud();
      return false;
    }
    if (this.inventory.honPhach < BAO_QUYEN_SPELL_SLOT_COST) {
      this.sound.playLockedRattle();
      this.showToast(
        'CHƯA ĐỦ HỒN PHÁCH',
        `Cần ${BAO_QUYEN_SPELL_SLOT_COST} Hồn Phách để thỉnh Mảnh Khắc Phù.`,
        'ash',
      );
      this.pushHud();
      return false;
    }
    this.inventory.honPhach -= BAO_QUYEN_SPELL_SLOT_COST;
    this.inventory.manhKhacPhu = (this.inventory.manhKhacPhu ?? 0) + 1;
    this.inventory.baoQuyenSpellSlotBought = true;
    this.sound.playBronzeBellChime();
    this.sound.playShrineKindle();
    this.showToast(
      `THỈNH ĐƯỢC ${MANH_KHAC_PHU_DEFINITION.name.toUpperCase()}`,
      'Hiến tế tại Lư Hương hoặc khai ấn ngay để mở rộng thêm một Ô Phép Thuật.',
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public upgradeSpellSlotWithRelic(): boolean {
    this.sound.unlock();
    const currentSlots = getSpellSlotLimit(
      this.inventory.attributes.intelligence,
      this.inventory.spellSlotUpgrades ?? 0,
    );
    if ((this.inventory.manhKhacPhu ?? 0) <= 0) {
      this.sound.playLockedRattle();
      this.showToast(
        'KHÔNG CÓ MẢNH KHẮC PHÙ',
        'Tìm kiếm Mảnh Khắc Phù hoặc thỉnh từ Nữ Đạo Sĩ Bảo Quyên.',
        'ash',
      );
      this.pushHud();
      return false;
    }
    if (currentSlots >= MAX_SPELL_SLOTS) {
      this.sound.playLockedRattle();
      this.showToast(
        'ĐÃ ĐẠT CỰC HẠN Ô PHÉP',
        `Đã mở khóa trọn vẹn ${MAX_SPELL_SLOTS} Ô Phép Thuật.`,
        'gold',
      );
      this.pushHud();
      return false;
    }
    this.inventory.manhKhacPhu = Math.max(0, (this.inventory.manhKhacPhu ?? 0) - 1);
    this.inventory.spellSlotUpgrades = (this.inventory.spellSlotUpgrades ?? 0) + 1;
    const nextSlots = getSpellSlotLimit(
      this.inventory.attributes.intelligence,
      this.inventory.spellSlotUpgrades,
    );
    this.sound.playLevelUpChime();
    this.sound.playShrineKindle();
    this.showToast(
      `MỞ RỘNG Ô PHÉP THỨ ${nextSlots}!`,
      `Nay có thể ghi nhớ đồng thời ${nextSlots}/${MAX_SPELL_SLOTS} Đạo Phù & Pháp Thuật.`,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public respecAttributes(proposed: Omit<PlayerAttributes, 'level'>): boolean {
    this.sound.unlock();
    if ((this.inventory.linhChauHoanCot ?? 0) <= 0) {
      this.sound.playLockedRattle();
      this.showToast(
        'THIẾU LINH CHÂU HOÁN CỐT',
        'Cần 1x Linh Châu Hoán Cốt để Bảo Quyên khai thông tẩy tủy.',
        'crimson',
      );
      this.pushHud();
      return false;
    }
    const res = validateAndApplyRespec(this.inventory.attributes, proposed);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast(
        'CHƯA THỂ TẨY TỦY HOÁN CỐT',
        res.reason ?? 'Cần phân bổ đủ toàn bộ điểm căn cơ.',
        'crimson',
      );
      this.pushHud();
      return false;
    }
    this.inventory.linhChauHoanCot = Math.max(0, (this.inventory.linhChauHoanCot ?? 0) - 1);
    this.inventory.attributes = res.nextAttributes;
    const derived = getDerivedPlayerStats(
      res.nextAttributes,
      this.inventory.spellSlotUpgrades ?? 0,
    );
    const nextMaxHp = getMaxHpWithRings(derived.maxHp, this.inventory.equippedRings);
    this.player.maxHp = nextMaxHp;
    this.player.hp = nextMaxHp;
    this.player.maxStamina = derived.maxStamina;
    this.player.stamina = derived.maxStamina;
    this.player.maxMana = derived.maxMana;
    this.player.mana = derived.maxMana;

    const syncedSpells = syncEquippedSpells({
      ownedSpells: this.inventory.ownedSpells ?? [],
      equippedSpells: this.inventory.equippedSpells,
      equippedSpell: this.inventory.equippedSpell,
      intelligence: res.nextAttributes.intelligence,
      spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
    });
    this.inventory.equippedSpells = syncedSpells.equippedSpells;
    this.inventory.equippedSpell = syncedSpells.equippedSpell;

    this.sound.playLevelUpChime();
    this.sound.playBronzeBellChime();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.25);
    const p = this.player;
    for (let i = 0; i < 24; i++) {
      const ang = (Math.PI * 2 * i) / 24;
      this.spawnParticle(
        p.x + p.w / 2,
        p.y + p.h * 0.5,
        Math.cos(ang) * (28 + Math.random() * 48),
        -24 - Math.random() * 54,
        0.55 + Math.random() * 0.35,
        2,
        i % 2 === 0 ? '#67e8f9' : '#fde047',
        -16,
        'spirit',
      );
    }
    this.spawnFloatingText(p.x + p.w / 2, p.y - 24, 'TẨY TỦY HOÁN CỐT THÀNH CÔNG!', '#67e8f9');
    this.showToast(
      `TẨY TỦY HOÁN CỐT — CẤP ${res.nextAttributes.level}`,
      'Kinh mạch đã khai thông lại hoàn toàn theo căn cốt mới.',
      'jade',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  private syncBossSummonScaling() {
    const companionActive =
      this.activeCompanion &&
      this.activeCompanion.mapId === this.currentMap &&
      this.activeCompanion.state !== 'dissipating';
    const summonCount = companionActive ? 1 : 0;
    const targetBossTypes = companionActive ? this.activeCompanion!.bossTypes : [];
    for (const en of this.enemies) {
      if (!en.isBoss || en.mapId !== this.currentMap || en.state === 'dead' || en.state === 'dying') {
        continue;
      }
      if (en.baseMaxHp === undefined) en.baseMaxHp = en.maxHp;
      if (en.baseMaxPosture === undefined) en.baseMaxPosture = en.maxPosture;
      const applicableCount =
        summonCount > 0 && (targetBossTypes.length === 0 || targetBossTypes.includes(en.type))
          ? summonCount
          : 0;
      const prevCount = en.summonScaleCount ?? 0;
      if (applicableCount === prevCount) continue;
      // Scale HP & Posture cleanly once per summon count (1 + N multiplier); never shrink mid-fight if ally falls
      if (applicableCount > prevCount) {
        const mult = 1 + applicableCount;
        const hpRatio = en.maxHp > 0 ? en.hp / en.maxHp : 1;
        const trailRatio = en.maxHp > 0 && en.trailHp !== undefined ? en.trailHp / en.maxHp : hpRatio;
        en.maxHp = Math.round(en.baseMaxHp * mult);
        en.hp = Math.max(1, Math.min(en.maxHp, Math.round(hpRatio * en.maxHp)));
        en.trailHp = Math.max(en.hp, Math.min(en.maxHp, Math.round(trailRatio * en.maxHp)));
        en.maxPosture = Math.round(en.baseMaxPosture * mult);
        en.summonScaleCount = applicableCount;
      }
    }
  }

  private getSummonUnlockFlags(): SummonUnlockFlags {
    return {
      minhDucCompanionAccepted: this.minhDucCompanionAccepted,
      mocVuongDefeated: this.mocVuongDefeated,
      lyThietYDefeated: this.lyThietYDefeated,
      thuyTinhDefeated: this.thuyTinhDefeated,
    };
  }

  private getCurrentSummonSigns(): SummonSignView[] {
    if (this.isMemoryRematch) return [];
    return getAvailableSummonSignsForMap(
      this.currentMap,
      this.getWorldState(),
      this.getSummonUnlockFlags(),
      this.activeCompanion && this.activeCompanion.state !== 'dissipating'
        ? this.activeCompanion.configId
        : null,
      this.player.x + this.player.w / 2,
      this.player.y + this.player.h,
    );
  }

  private getMemoryBossConfig(bossId: MemoryBossId): {
    name: string;
    mapId: MapId;
    playerX: number;
    floorY: number;
    enemyTypes: EnemyEntity['type'][];
    unlocked: boolean;
    fogFlag?:
      | 'fogGatesActive'
      | 'zone3FogGatesActive'
      | 'thuyTinhFogGatesActive'
      | 'thachCamFogGatesActive'
      | 'chuXichViemFogGatesActive'
      | 'lyThietYFogGatesActive'
      | 'mocVuongFogGatesActive'
      | 'hacThachFogGatesActive'
      | 'sonTinhFogGatesActive'
      | 'doiTruongFogGatesActive'
      | 'thietGiapFogGatesActive';
  } {
    switch (bossId) {
      case 'manh_ba':
        return {
          name: 'Mạnh Bà (Biến Dị)',
          mapId: 'main',
          playerX: FOG_GATE_LEFT_X + 120,
          floorY: GROUND_Y,
          enemyTypes: ['manh_ba'],
          unlocked: this.manhBaDefeated,
          fogFlag: 'fogGatesActive',
        };
      case 'huyet_ma':
        return {
          name: 'Huyết Mã',
          mapId: 'main',
          playerX: HUYET_MA_ARENA_MIN_X + 120,
          floorY: INFERNO_FLOOR_Y,
          enemyTypes: ['huyet_ma'],
          unlocked: this.huyetMaDefeated,
        };
      case 'nguu_dau_ma_dien':
        return {
          name: 'Ngưu Đầu – Mã Diện (Hắc Hóa)',
          mapId: 'main',
          playerX: ZONE3_FOG_LEFT_X + 110,
          floorY: NAM_THIEN_ARENA_Y,
          enemyTypes: ['nguu_dau', 'ma_dien'],
          unlocked: this.duoBossDefeated,
          fogFlag: 'zone3FogGatesActive',
        };
      case 'tran_hac_thuy':
        return {
          name: 'Đô Đốc Trần Hắc Thủy',
          mapId: 'act2_tram_thuy',
          playerX: 6742,
          floorY: ACT2_Z2_DRY_GROUND_Y,
          enemyTypes: ['tran_hac_thuy'],
          unlocked: this.tranHacThuyDefeated,
        };
      case 'thuy_tinh':
        return {
          name: 'Thủy Tinh – Long Vương Sa Đọa',
          mapId: 'act2_bach_dang',
          playerX: ACT2_Z3_ARENA_LEFT_X + 100,
          floorY: ACT2_Z3_ARENA_FLOOR_Y,
          enemyTypes: ['thuy_tinh'],
          unlocked: this.thuyTinhDefeated,
          fogFlag: 'thuyTinhFogGatesActive',
        };
      case 'mac_thanh_am':
        return {
          name: 'Thạch Cầm Sư – Mạc Thanh Âm',
          mapId: 'act2_thach_cam_dong',
          playerX: THACH_CAM_ARENA_LEFT_X + 90,
          floorY: THACH_CAM_FLOOR_Y,
          enemyTypes: ['mac_thanh_am'],
          unlocked: this.macThanhAmDefeated,
          fogFlag: 'thachCamFogGatesActive',
        };
      case 'chu_xich_viem':
        return {
          name: 'Hỏa Quỷ Tướng Quân – Chu Xích Viêm',
          mapId: 'act2_rung_thieng',
          playerX: ACT2_Z4_MINIBOSS_LEFT_X + 80,
          floorY: ACT2_Z4_FLOOR_Y,
          enemyTypes: ['chu_xich_viem'],
          unlocked: this.chuXichViemDefeated,
          fogFlag: 'chuXichViemFogGatesActive',
        };
      case 'ly_thiet_y':
        return {
          name: 'Hắc Giáp Cấm Vệ – Lý Thiết Y',
          mapId: 'act2_mo_co',
          playerX: MO_CO_ARENA_LEFT_X + 85,
          floorY: MO_CO_FLOOR_Y,
          enemyTypes: ['ly_thiet_y'],
          unlocked: this.lyThietYDefeated,
          fogFlag: 'lyThietYFogGatesActive',
        };
      case 'moc_vuong':
        return {
          name: 'Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc',
          mapId: 'act2_rung_thieng',
          playerX: ACT2_Z4_ARENA_LEFT_X + 95,
          floorY: ACT2_Z4_FLOOR_Y,
          enemyTypes: ['moc_vuong'],
          unlocked: this.mocVuongDefeated,
          fogFlag: 'mocVuongFogGatesActive',
        };
      case 'hac_thach_dai_tuong':
        return {
          name: 'Hắc Thạch Đại Tướng',
          mapId: 'act2_dinh_tan_vien',
          playerX: ACT2_Z5_MINIBOSS_LEFT_X + 70,
          floorY: ACT2_Z5_MINIBOSS_Y,
          enemyTypes: ['hac_thach_dai_tuong'],
          unlocked: this.hacThachDefeated,
          fogFlag: 'hacThachFogGatesActive',
        };
      case 'son_tinh':
        return {
          name: 'Sơn Tinh – Tản Viên Sơn Thánh',
          mapId: 'act2_dinh_tan_vien',
          playerX: ACT2_Z5_ARENA_LEFT_X + 85,
          floorY: ACT2_Z5_SUMMIT_Y,
          enemyTypes: ['son_tinh'],
          unlocked: this.sonTinhDefeated,
          fogFlag: 'sonTinhFogGatesActive',
        };
      case 'doi_truong_hoa_mai':
        return {
          name: 'Đội Trưởng Hỏa Mai',
          mapId: 'act3_ngoai_vi',
          playerX: ACT3_Z2_MINIBOSS1_LEFT_X + 90,
          floorY: ACT3_Z2_FLOOR_Y,
          enemyTypes: ['doi_truong_hoa_mai'],
          unlocked: this.doiTruongHoaMaiDefeated,
          fogFlag: 'doiTruongFogGatesActive',
        };
      case 'thiet_giap_thu_thanh':
        return {
          name: 'Thiết Giáp Thủ Thành',
          mapId: 'act3_ngoai_vi',
          playerX: ACT3_Z2_MINIBOSS2_LEFT_X + 90,
          floorY: ACT3_Z2_FLOOR_Y,
          enemyTypes: ['thiet_giap_thu_thanh'],
          unlocked: this.thietGiapThuThanhDefeated,
          fogFlag: 'thietGiapFogGatesActive',
        };
    }
  }

  public startMemoryRematch(bossId: MemoryBossId): boolean {
    this.sound.unlock();
    const cfg = this.getMemoryBossConfig(bossId);
    if (!cfg.unlocked) {
      this.sound.playLockedRattle();
      this.showToast('KÝ ỨC CHƯA KHAI MỞ', 'Cần đánh bại Trùm này trong hành trình chính trước.', 'ash');
      this.pushHud();
      return false;
    }

    // Snapshot pristine campaign state once before entering Ký Ức Chiến
    if (!this.isMemoryRematch || !this.memorySnapshot) {
      this.memorySnapshot = {
        currentMap: this.currentMap,
        activeShrineId: this.activeShrineId,
        player: JSON.parse(JSON.stringify(this.player)) as PlayerState,
        inventory: JSON.parse(JSON.stringify(this.inventory)) as InventoryState,
        selectedConsumable: this.selectedConsumable,
        droppedSouls: this.droppedSouls ? { ...this.droppedSouls } : null,
        enemies: JSON.parse(JSON.stringify(this.enemies)) as EnemyEntity[],
        items: JSON.parse(JSON.stringify(this.items)) as WorldItem[],
        cameraX: this.cameraX,
        cameraY: this.cameraY,
        fogGatesActive: this.fogGatesActive,
        zone3FogGatesActive: this.zone3FogGatesActive,
        thuyTinhFogGatesActive: this.thuyTinhFogGatesActive,
        thachCamFogGatesActive: this.thachCamFogGatesActive,
        chuXichViemFogGatesActive: this.chuXichViemFogGatesActive,
        mocVuongFogGatesActive: this.mocVuongFogGatesActive,
        lyThietYFogGatesActive: this.lyThietYFogGatesActive,
        hacThachFogGatesActive: this.hacThachFogGatesActive,
        sonTinhFogGatesActive: this.sonTinhFogGatesActive,
        doiTruongFogGatesActive: this.doiTruongFogGatesActive,
        thietGiapFogGatesActive: this.thietGiapFogGatesActive,
        activeCompanion: this.activeCompanion,
        stats: { ...this.stats },
        runElapsedSec: this.runElapsedSec,
      };
    } else {
      // On retry, restore player's consumables/gear snapshot cleanly so retries always start fresh
      this.inventory = JSON.parse(JSON.stringify(this.memorySnapshot.inventory)) as InventoryState;
      this.selectedConsumable = this.memorySnapshot.selectedConsumable;
    }

    this.isMemoryRematch = true;
    this.memoryBossId = bossId;
    this.currentMap = cfg.mapId;

    // Reset all fog gates & activate only the target boss's fog gate
    this.fogGatesActive = false;
    this.zone3FogGatesActive = false;
    this.thuyTinhFogGatesActive = false;
    this.thachCamFogGatesActive = false;
    this.chuXichViemFogGatesActive = false;
    this.mocVuongFogGatesActive = false;
    this.lyThietYFogGatesActive = false;
    this.hacThachFogGatesActive = false;
    this.sonTinhFogGatesActive = false;
    this.doiTruongFogGatesActive = false;
    this.thietGiapFogGatesActive = false;
    if (cfg.fogFlag) {
      this[cfg.fogFlag] = true;
    }

    // Spawn ONLY the selected boss cleanly in its arena
    const allFresh = this.createAllEnemies(true);
    const bosses = allFresh.filter((e) => cfg.enemyTypes.includes(e.type));
    for (const b of bosses) {
      b.state = 'chase';
      b.stateTimer = 0.55;
      b.facing = -1;
      if (b.type === 'thuy_tinh') {
        b.introPose = null;
        b.x = ACT2_Z3_BOSS_THRONE_X - 96;
        b.y = ACT2_Z3_ARENA_FLOOR_Y - b.h;
        b.spawnY = b.y;
      } else if (b.type === 'son_tinh') {
        b.sonTinhPose = null;
        b.x = ACT2_Z5_BOSS_X;
        b.y = ACT2_Z5_SUMMIT_Y - b.h;
        b.spawnY = b.y;
      }
    }
    this.enemies = bosses;
    this.items = [];
    this.droppedSouls = null;
    this.activeCompanion = null;
    this.pendingSummonId = null;
    this.activeTutorial = null;
    this.dialogue = null;
    this.pickupBanner = null;
    this.projectiles = [];
    this.fireTrails = [];
    this.skyPillars = [];
    this.weaponShockBursts = [];
    // Clear pre-allocated object pools IN-PLACE (never reassign = [] which breaks fixed pool indexing!)
    this.clearSoulOrbs();
    this.clearTransientPools();
    this.resetZone4EphemeralHazards();
    // Clear any lingering shrine/transition/hitstop/camera locks immediately
    this.teleportFadeTimer = 0;
    this.teleportTarget = null;
    this.teleportSwitched = false;
    this.doorFadeTimer = 0;
    this.pendingDoorway = null;
    this.doorSwitched = false;
    this.hitstopTimer = 0;
    this.shakeTrauma = 0;
    this.cameraZoom = 1;
    this.deathSlowMoTimer = 0;
    this.deathSequenceTimer = 0;
    this.arenaWaterElectrifiedTimer = 0;
    this.arenaShockTickCooldown = 0;
    this.z4RootSnareTimer = 0;
    this.z4EmberGaleTimer = 0;
    this.duoAggroTurn = 'nguu_dau';
    this.duoAggroTimer = 2.6;
    this.combatTimer = 5;

    // Restore player to full HP/Mana/Stamina/Gourd charges inside the arena
    const derived = getDerivedPlayerStats(this.inventory.attributes);
    const maxHp = getMaxHpWithRings(derived.maxHp, this.inventory.equippedRings);
    const maxGourd = getMaxGourdCharges(this.inventory);
    const p = this.player;
    p.x = cfg.playerX;
    p.y = cfg.floorY - p.h;
    p.vx = 0;
    p.vy = 0;
    p.facing = 1;
    p.onGround = true;
    p.airJumpsLeft = 1;
    p.hasDrawnBlade = true;
    p.maxHp = maxHp;
    p.hp = maxHp;
    p.maxStamina = derived.maxStamina;
    p.stamina = derived.maxStamina;
    p.maxMana = derived.maxMana;
    p.mana = derived.maxMana;
    p.posture = 0;
    p.tramLuan = 0;
    p.inMud = false;
    p.inHacThuy = false;
    p.inAshBed = false;
    p.ashHeatAccum = 0;
    p.emberWardTimer = 0;
    p.fireWardTimer = 0;
    p.hacThuyCorrosionTimer = 0;
    p.hacThuyResistTimer = 0;
    p.quenLangTimer = 0;
    p.blackFireBurnTimer = 0;
    p.lightningChargeTimer = 0;
    p.maxGourdCharges = maxGourd;
    p.gourdCharges = maxGourd;
    p.steepedHerbs = [...this.inventory.steepedHerbs];
    p.activeBuffs = [];
    p.action = 'idle';
    p.actionTimer = 0;
    p.actionDuration = 0;
    p.invulnTimer = 0.55;
    p.gunCooldown = 0;
    p.spellCooldown = 0;
    p.grappleCooldown = 0;
    p.dashCooldown = 0;
    this.lastSafeLedgeX = p.x;
    this.lastSafeLedgeY = p.y;
    this.lastSafeLedgeMap = cfg.mapId;

    // Snap camera immediately onto the arena
    const mapW = getMapWidth(cfg.mapId);
    this.cameraX = Math.max(
      0,
      Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), p.x + 32 - VIRTUAL_WIDTH * 0.44),
    );
    this.cameraY = computeVerticalCameraTarget(cfg.mapId, p.x, p.y + p.h / 2);

    this.phase = 'playing';
    this.clearInputs();
    this.sound.playGateOpen();
    this.triggerAreaBanner(`memory_${bossId}_${Date.now()}`, 'KÝ ỨC CHIẾN', cfg.name);
    this.syncBgm();
    this.syncBodyState();
    this.focusCanvas();
    this.render();
    this.pushHud();
    return true;
  }

  public retryMemoryRematch(): boolean {
    if (!this.memoryBossId) return false;
    return this.startMemoryRematch(this.memoryBossId);
  }

  public exitMemoryRematch(reopenShrine = false): void {
    if (!this.isMemoryRematch || !this.memorySnapshot) {
      this.isMemoryRematch = false;
      this.memoryBossId = null;
      this.memorySnapshot = null;
      return;
    }
    const snap = this.memorySnapshot;
    this.isMemoryRematch = false;
    this.memoryBossId = null;
    this.memorySnapshot = null;

    this.currentMap = snap.currentMap;
    this.activeShrineId = snap.activeShrineId;
    this.player = JSON.parse(JSON.stringify(snap.player)) as PlayerState;
    this.inventory = JSON.parse(JSON.stringify(snap.inventory)) as InventoryState;
    this.selectedConsumable = snap.selectedConsumable;
    this.droppedSouls = snap.droppedSouls ? { ...snap.droppedSouls } : null;
    this.enemies = JSON.parse(JSON.stringify(snap.enemies)) as EnemyEntity[];
    this.items = JSON.parse(JSON.stringify(snap.items)) as WorldItem[];
    this.cameraX = snap.cameraX;
    this.cameraY = snap.cameraY;
    this.fogGatesActive = snap.fogGatesActive;
    this.zone3FogGatesActive = snap.zone3FogGatesActive;
    this.thuyTinhFogGatesActive = snap.thuyTinhFogGatesActive;
    this.thachCamFogGatesActive = snap.thachCamFogGatesActive;
    this.chuXichViemFogGatesActive = snap.chuXichViemFogGatesActive;
    this.mocVuongFogGatesActive = snap.mocVuongFogGatesActive;
    this.lyThietYFogGatesActive = snap.lyThietYFogGatesActive;
    this.hacThachFogGatesActive = snap.hacThachFogGatesActive;
    this.sonTinhFogGatesActive = snap.sonTinhFogGatesActive;
    this.doiTruongFogGatesActive = snap.doiTruongFogGatesActive;
    this.thietGiapFogGatesActive = snap.thietGiapFogGatesActive;
    this.activeCompanion = snap.activeCompanion;
    this.stats = { ...snap.stats };
    this.runElapsedSec = snap.runElapsedSec;

    this.projectiles = [];
    this.fireTrails = [];
    this.skyPillars = [];
    this.weaponShockBursts = [];
    // Clear pre-allocated object pools IN-PLACE
    this.clearSoulOrbs();
    this.clearTransientPools();
    this.resetZone4EphemeralHazards();
    // Clear any lingering transition/hitstop/camera locks
    this.teleportFadeTimer = 0;
    this.teleportTarget = null;
    this.teleportSwitched = false;
    this.doorFadeTimer = 0;
    this.pendingDoorway = null;
    this.doorSwitched = false;
    this.hitstopTimer = 0;
    this.shakeTrauma = 0;
    this.cameraZoom = 1;
    this.deathSlowMoTimer = 0;
    this.deathSequenceTimer = 0;
    this.arenaWaterElectrifiedTimer = 0;
    this.arenaShockTickCooldown = 0;
    this.z4RootSnareTimer = 0;
    this.z4EmberGaleTimer = 0;
    this.pendingSummonId = null;
    this.activeTutorial = null;
    this.dialogue = null;
    this.pickupBanner = null;
    this.areaBanner = null;
    this.combatTimer = 0;

    // When returning directly to playing phase, release any shrine-kneel pose cleanly
    if (!reopenShrine && (this.player.action === 'kneel' || this.player.action === 'dead')) {
      this.player.action = 'idle';
      this.player.actionTimer = 0;
      this.player.actionDuration = 0;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.hasDrawnBlade = true;
    }

    this.phase = reopenShrine ? 'shrine' : 'playing';
    this.clearInputs();
    this.syncBgm();
    this.syncBodyState();
    if (!reopenShrine) {
      this.focusCanvas();
    }
    this.render();
    this.pushHud();
  }

  public confirmSummonCompanion(): boolean {
    this.sound.unlock();
    this.clearInputs();
    if (!this.pendingSummonId) {
      if (this.phase === 'summon_confirm') {
        this.phase = 'playing';
        this.syncBodyState();
        this.focusCanvas();
        this.pushHud();
      }
      return false;
    }
    const cfg = getSummonCompanionById(this.pendingSummonId);
    this.pendingSummonId = null;
    this.phase = 'playing';
    if (!cfg || cfg.arenaZoneId !== this.currentMap) {
      this.syncBodyState();
      this.focusCanvas();
      this.pushHud();
      return false;
    }
    this.activeCompanion = createSummonCompanionEntity(cfg, cfg.arenaX, cfg.arenaFloorY);
    this.syncBossSummonScaling();
    this.sound.playShrineKindle();
    this.sound.playBronzeBellChime();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
    for (let k = 0; k < 28; k++) {
      const ang = (Math.PI * 2 * k) / 28;
      this.spawnParticle(
        cfg.arenaX + (Math.random() - 0.5) * 14,
        cfg.arenaFloorY - 4 - Math.random() * 26,
        Math.cos(ang) * (24 + Math.random() * 48),
        -32 - Math.random() * 68,
        0.55 + Math.random() * 0.35,
        k % 3 === 0 ? 3 : 2,
        k % 2 === 0 ? '#fde047' : '#34d399',
        -18,
        'spirit',
      );
    }
    this.spawnFloatingText(cfg.arenaX, cfg.arenaFloorY - 38, 'KHAI ẤN TRIỆU HỒI!', '#fde047');
    this.showToast(
      `ĐÃ TRIỆU HỒI ${cfg.name.toUpperCase()}`,
      cfg.summonLine,
      'jade',
    );
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
    return true;
  }

  public cancelSummonCompanion() {
    this.clearInputs();
    this.pendingSummonId = null;
    if (this.phase === 'summon_confirm') {
      this.phase = 'playing';
      this.syncBodyState();
      this.focusCanvas();
      this.pushHud();
    }
  }

  private dissipateCompanion(reason: 'victory' | 'fall' | 'silent') {
    const c = this.activeCompanion;
    if (!c) return;
    if (reason === 'silent') {
      this.activeCompanion = null;
      return;
    }
    if (c.state === 'dissipating') return;
    c.state = 'dissipating';
    c.stateTimer = 0.65;
    c.vx = 0;
    const cfg = getSummonCompanionById(c.configId);
    const cx = c.x + c.w / 2;
    const cy = c.y + c.h * 0.5;
    for (let k = 0; k < 24; k++) {
      const ang = (Math.PI * 2 * k) / 24;
      this.spawnParticle(
        cx,
        cy,
        Math.cos(ang) * (26 + Math.random() * 54),
        -24 - Math.random() * 56,
        0.6 + Math.random() * 0.3,
        2,
        k % 2 === 0 ? '#fde047' : '#34d399',
        -16,
        'spirit',
      );
    }
    if (cfg) {
      if (reason === 'victory') {
        this.spawnFloatingText(cx, c.y - 14, 'LINH THÂN HOÀN QUY', '#a7f3d0');
        this.showToast(`${cfg.name.toUpperCase()} ĐÃ HOÀN THÀNH SỨ MỆNH`, cfg.victoryLine, 'jade');
      } else {
        this.spawnFloatingText(cx, c.y - 14, 'LINH THÂN TAN BIẾN', '#fde047');
        this.showToast(`${cfg.name.toUpperCase()} ĐÃ TẠM RÚT LUI`, cfg.fallLine, 'ash');
      }
    }
    this.pushHud();
  }

  public buyMusicianGoods(
    itemId: 'thanh_tam_tinh_thuy' | 'thiet_bo_sam_phu' | 'nhan_hoa_am_ngoc_bich',
  ): boolean {
    this.sound.unlock();
    const entry = MUSICIAN_SHOP_ITEMS.find((item) => item.id === itemId);
    if (!entry) return false;
    if (entry.kind === 'spell') {
      const owned = this.inventory.ownedSpells ?? [];
      if (owned.includes(itemId as SpellId)) {
        this.sound.playLockedRattle();
        this.showToast('ĐÃ SỞ HỮU PHÁP THUẬT', 'Ngươi đã lĩnh hội khúc cầm này rồi.', 'ash');
        return false;
      }
      if (this.inventory.honPhach < entry.soulCost) {
        this.sound.playLockedRattle();
        this.showToast('KHÔNG ĐỦ HỒN PHÁCH', `Cần ${entry.soulCost} Hồn Phách để đổi.`, 'ash');
        return false;
      }
      this.inventory.honPhach -= entry.soulCost;
      const nextOwned: SpellId[] = [...owned, itemId as SpellId];
      this.inventory.ownedSpells = nextOwned;
      const spellLimit = getSpellSlotLimit(
        this.inventory.attributes.intelligence,
        this.inventory.spellSlotUpgrades ?? 0,
      );
      const currentEquipped = [...(this.inventory.equippedSpells ?? [])];
      if (currentEquipped.length < spellLimit && !currentEquipped.includes(itemId as SpellId)) {
        currentEquipped.push(itemId as SpellId);
        this.inventory.equippedSpells = currentEquipped;
      }
      if (!this.inventory.equippedSpell) {
        this.inventory.equippedSpell = itemId as SpellId;
      }
      const def = SPELL_DEFINITIONS[itemId as SpellId];
      this.sound.playLithophoneNote(7, 1.0);
      this.showToast(`LĨNH HỘI: ${def.name.toUpperCase()}`, def.school, 'jade');
      this.saveProgress();
      this.pushHud();
      return true;
    }

    const ownedRings = this.inventory.ownedRings ?? [];
    if (ownedRings.includes(itemId as RingId)) {
      this.sound.playLockedRattle();
      this.showToast('ĐÃ SỞ HỮU NHẪN NGỌC', 'Ngươi đã cất giữ tín vật này rồi.', 'ash');
      return false;
    }
    if (this.inventory.honPhach < entry.soulCost) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG ĐỦ HỒN PHÁCH', `Cần ${entry.soulCost} Hồn Phách để đổi.`, 'ash');
      return false;
    }
    this.inventory.honPhach -= entry.soulCost;
    this.inventory.ownedRings = [...ownedRings, itemId as RingId];
    const ringDef = RING_DEFINITIONS[itemId as RingId];
    this.sound.playLithophoneNote(8, 1.0);
    this.showToast(`NHẬN TÍN VẬT: ${ringDef.name.toUpperCase()}`, ringDef.shortEffect, 'jade');
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public selectJukeboxTrack(trackId: string | null) {
    this.sound.unlock();
    if (!trackId) {
      this.jukeboxTrack = null;
      this.syncBgm();
      this.showToast('NHẠC NỀN TỰ ĐỘNG', 'Trở về cổ nhạc tự nhiên theo từng vùng đất.', 'jade');
      this.pushHud();
      return;
    }
    const valid = JUKEBOX_TRACKS.find((t) => t.trackId === trackId);
    if (!valid) return;
    this.jukeboxTrack = valid.trackId as BgmTrackId;
    this.sound.playLithophoneNote(5, 0.9);
    this.sound.setBgmMode(this.jukeboxTrack);
    this.showToast(`ĐANG TẤU: ${valid.title.toUpperCase()}`, valid.subtitle, 'jade');
    this.pushHud();
  }

  public buyFerrymanGoods(goodId: FerrymanGoodId): boolean {
    this.sound.unlock();
    const res = buyFerrymanItem(this.inventory, goodId);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ GIAO DỊCH', res.message, 'ash');
      this.pushHud();
      return false;
    }
    this.inventory = res.nextInventory;
    this.syncQuickSlot();
    this.sound.playPickup();
    this.showToast('GIAO DỊCH THÀNH CÔNG', res.message, 'jade');
    this.saveProgress();
    this.pushHud();
    return true;
  }

  private replenishMapHerbs(mapId?: MapId) {
    // 20% chance per collected wild herb node to regrow when resting/traveling
    for (const item of this.items) {
      if (item.kind === 'herb_drop' && item.collected && (!mapId || item.mapId === mapId)) {
        if (Math.random() < HERB_SHRINE_REGROWTH_CHANCE) {
          item.collected = false;
        }
      }
    }
  }

  public restAtShrine(shrineId?: ShrineLocationId) {
    this.sound.unlock();
    this.clearInputs();
    let chosenId: ShrineLocationId =
      shrineId ??
      (this.currentMap === 'act3_ngoai_vi'
        ? Math.abs(this.player.x - ACT3_Z2_SHRINE2_X) < Math.abs(this.player.x - ACT3_Z2_SHRINE1_X)
          ? 'phao_dai_da_ong'
          : 'ngoai_vi_chien_hao'
        : this.currentMap === 'act3_thon_nho'
          ? 'dau_thon'
          : this.currentMap === 'act2_mo_co'
        ? 'mo_co_tuong_quan'
        : this.currentMap === 'act2_rung_thieng'
          ? (this.shrineRungThiengLit || this.mocVuongDefeated) &&
            Math.abs(this.player.x - ACT2_Z4_SHRINE3_X) < Math.abs(this.player.x - ACT2_Z4_SHRINE2_X)
            ? 'rung_thieng'
            : Math.abs(this.player.x - ACT2_Z4_SHRINE2_X) < Math.abs(this.player.x - ACT2_Z4_SHRINE1_X)
              ? 'thung_lung_tro'
              : 'bia_rung_chay'
          : this.currentMap === 'act2_thach_cam_dong'
            ? 'thach_cam_dong'
            : this.currentMap === 'act2_bach_dang'
              ? (this.shrineThuyCungLit || this.thuyTinhDefeated) &&
                Math.abs(this.player.x - ACT2_Z3_SHRINE3_X) < Math.abs(this.player.x - ACT2_Z3_SHRINE2_X)
                ? 'thuy_cung'
                : Math.abs(this.player.x - ACT2_Z3_SHRINE2_X) < Math.abs(this.player.x - ACT2_Z3_SHRINE1_X)
                  ? 'rung_duoc'
                  : 'ben_coc_bach_dang'
              : this.currentMap === 'act2_tram_thuy'
                ? Math.abs(this.player.x - ACT2_Z2_SHRINE2_X) < Math.abs(this.player.x - ACT2_Z2_SHRINE1_X)
                  ? 'dinh_ngap_nuoc'
                  : 'dau_de'
                : this.currentMap === 'act2_dinh_tan_vien'
                  ? Math.abs(this.player.x - ACT2_Z5_SHRINE1_X) <
                    Math.abs(this.player.x - ACT2_Z5_SHRINE2_X)
                    ? 'chan_doc_tan_vien'
                    : 'them_co_dien'
                  : this.currentMap === 'act2_tan_vien'
                    ? Math.abs(this.player.x - ACT2_SHRINE_SUOI_REU_X) <
                      Math.abs(this.player.x - ACT2_SHRINE_X)
                      ? 'suoi_reu'
                      : 'den_tan_vien'
                    : 'bo_song_vong_xuyen');
    if (
      !shrineId &&
      this.currentMap !== 'act2_tan_vien' &&
      this.currentMap !== 'act2_tram_thuy' &&
      this.currentMap !== 'act2_bach_dang' &&
      this.currentMap !== 'act2_thach_cam_dong' &&
      this.currentMap !== 'act2_rung_thieng' &&
      this.currentMap !== 'act2_mo_co' &&
      this.currentMap !== 'act2_dinh_tan_vien' &&
      this.currentMap !== 'act3_thon_nho' &&
      this.currentMap !== 'act3_ngoai_vi'
    ) {
      const d1 = Math.hypot(this.player.x - SHRINE_X, this.player.y - GROUND_Y);
      const d2 = Math.hypot(this.player.x - SHRINE2_X, this.player.y - GROUND_Y);
      const d3 = Math.hypot(this.player.x - SHRINE3_X, this.player.y - SHRINE3_Y);
      const d4 =
        this.duoBossDefeated || this.shrineDienPhanXetLit
          ? Math.hypot(this.player.x - DIEN_PHAN_XET_SHRINE_X, this.player.y - NAM_THIEN_ARENA_Y)
          : Infinity;
      if (d4 <= d3 && d4 <= d2 && d4 <= d1) chosenId = 'dien_phan_xet';
      else if (d3 <= d2 && d3 <= d1) chosenId = 'chan_cong_troi';
      else if (d2 <= d1) chosenId = 'cau_nai_ha';
      else chosenId = 'bo_song_vong_xuyen';
    }
    this.activeShrineId = chosenId;
    const targetShrineX = this.getActiveShrineX();
    const targetShrineY = this.getActiveShrineY();
    const targetMapId = this.getActiveShrineMapId();

    if (chosenId === 'phao_dai_da_ong') {
      this.shrinePhaoDaiLit = true;
      this.act3Entered = true;
      this.shrinePhaoDaiWaveTimer = Math.max(this.shrinePhaoDaiWaveTimer, 0.85);
    } else if (chosenId === 'ngoai_vi_chien_hao') {
      this.shrineNgoaiViLit = true;
      this.act3Entered = true;
      this.shrineNgoaiViWaveTimer = Math.max(this.shrineNgoaiViWaveTimer, 0.85);
    } else if (chosenId === 'dau_thon') {
      this.shrineDauThonLit = true;
      this.act3Entered = true;
      this.shrineDauThonWaveTimer = Math.max(this.shrineDauThonWaveTimer, 0.85);
    } else if (chosenId === 'them_co_dien') {
      this.shrineThemCoDienLit = true;
      this.act2Unlocked = true;
      this.shrineThemCoDienWaveTimer = Math.max(this.shrineThemCoDienWaveTimer, 0.85);
    } else if (chosenId === 'chan_doc_tan_vien') {
      this.shrineChanDocTanVienLit = true;
      this.act2Unlocked = true;
      this.shrineChanDocTanVienWaveTimer = Math.max(this.shrineChanDocTanVienWaveTimer, 0.85);
    } else if (chosenId === 'mo_co_tuong_quan') {
      this.shrineMoCoLit = true;
      this.act2Unlocked = true;
      this.shrineMoCoWaveTimer = Math.max(this.shrineMoCoWaveTimer, 0.85);
    } else if (chosenId === 'rung_thieng') {
      this.shrineRungThiengLit = true;
      this.act2Unlocked = true;
      this.shrineRungThiengWaveTimer = Math.max(this.shrineRungThiengWaveTimer, 0.85);
    } else if (chosenId === 'thung_lung_tro') {
      this.shrineThungLungTroLit = true;
      this.act2Unlocked = true;
      this.shrineThungLungTroWaveTimer = Math.max(this.shrineThungLungTroWaveTimer, 0.85);
    } else if (chosenId === 'bia_rung_chay') {
      this.shrineBiaRungChayLit = true;
      this.act2Unlocked = true;
      this.shrineBiaRungChayWaveTimer = Math.max(this.shrineBiaRungChayWaveTimer, 0.85);
    } else if (chosenId === 'thach_cam_dong') {
      this.shrineThachCamLit = true;
      this.act2Unlocked = true;
      this.shrineThachCamWaveTimer = Math.max(this.shrineThachCamWaveTimer, 0.85);
    } else if (chosenId === 'thuy_cung') {
      this.shrineThuyCungLit = true;
      this.act2Unlocked = true;
      this.shrineThuyCungWaveTimer = Math.max(this.shrineThuyCungWaveTimer, 0.85);
    } else if (chosenId === 'rung_duoc') {
      this.shrineRungDuocLit = true;
      this.act2Unlocked = true;
      this.shrineRungDuocWaveTimer = Math.max(this.shrineRungDuocWaveTimer, 0.85);
    } else if (chosenId === 'ben_coc_bach_dang') {
      this.shrineBenCocLit = true;
      this.act2Unlocked = true;
      this.shrineBenCocWaveTimer = Math.max(this.shrineBenCocWaveTimer, 0.85);
    } else if (chosenId === 'dinh_ngap_nuoc') {
      this.shrineDinhNgapNuocLit = true;
      this.act2Unlocked = true;
      this.shrineDinhNgapNuocWaveTimer = Math.max(this.shrineDinhNgapNuocWaveTimer, 0.85);
    } else if (chosenId === 'dau_de') {
      this.shrineDauDeLit = true;
      this.act2Unlocked = true;
      this.shrineDauDeWaveTimer = Math.max(this.shrineDauDeWaveTimer, 0.85);
    } else if (chosenId === 'den_tan_vien') {
      this.shrineTanVienLit = true;
      this.act2Unlocked = true;
      this.shrineTanVienWaveTimer = Math.max(this.shrineTanVienWaveTimer, 0.85);
    } else if (chosenId === 'suoi_reu') {
      this.shrineSuoiReuLit = true;
      this.act2Unlocked = true;
      this.shrineSuoiReuWaveTimer = Math.max(this.shrineSuoiReuWaveTimer, 0.85);
    } else if (chosenId === 'dien_phan_xet') {
      this.shrineDienPhanXetLit = true;
      this.shrineDienPhanXetWaveTimer = Math.max(this.shrineDienPhanXetWaveTimer, 0.85);
    } else if (chosenId === 'chan_cong_troi') {
      this.shrine3Lit = true;
      this.shrine3WaveTimer = Math.max(this.shrine3WaveTimer, 0.85);
    } else if (chosenId === 'cau_nai_ha') {
      this.shrine2Lit = true;
      this.shrine2WaveTimer = Math.max(this.shrine2WaveTimer, 0.85);
    } else {
      this.shrineLit = true;
      this.shrineWaveTimer = Math.max(this.shrineWaveTimer, 0.85);
    }
    if (!this.unlockedShrines.includes(chosenId)) {
      this.unlockedShrines = [...this.unlockedShrines, chosenId];
    }

    this.currentMap = targetMapId;
    this.dissipateCompanion('silent');
    this.pendingSummonId = null;
    this.player.hp = this.player.maxHp;
    this.player.stamina = this.player.maxStamina;
    this.player.mana = this.player.maxMana;
    this.player.posture = 0;
    this.player.tramLuan = 0;
    this.player.inHacThuy = false;
    this.player.inAshBed = false;
    this.player.hacThuyCorrosionTimer = 0;
    this.player.hacThuyResistTimer = 0;
    this.player.quenLangTimer = 0;
    this.player.blackFireBurnTimer = 0;
    this.player.maxGourdCharges = getMaxGourdCharges(this.inventory);
    this.player.gourdCharges = this.player.maxGourdCharges;
    this.player.action = 'kneel';
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.x = targetShrineX - 24;
    this.player.y = targetShrineY - this.player.h;
    this.player.facing = 1;
    this.player.hasDrawnBlade = true;
    this.lastSafeLedgeX = this.player.x;
    this.lastSafeLedgeY = this.player.y;
    this.lastSafeLedgeMap = targetMapId;

    this.cameraY = computeVerticalCameraTarget(targetMapId, targetShrineX, targetShrineY - 40);

    // Respawn all non-boss enemies (Bonfire mechanic) and roll 20% regrowth per collected wild herb node!
    this.enemies = this.createAllEnemies();
    this.replenishMapHerbs();
    this.projectiles = [];
    this.fireTrails = [];
    this.skyPillars = [];
    this.clearSoulOrbs();
    this.fogGatesActive = false;
    this.zone3FogGatesActive = false;
    this.thuyTinhFogGatesActive = false;
    this.thachCamFogGatesActive = false;
    this.chuXichViemFogGatesActive = false;
    this.mocVuongFogGatesActive = false;
    this.lyThietYFogGatesActive = false;
    this.hacThachFogGatesActive = false;
    this.sonTinhFogGatesActive = false;
    this.doiTruongFogGatesActive = false;
    this.thietGiapFogGatesActive = false;
    this.arenaWaterElectrifiedTimer = 0;
    this.resetZone4EphemeralHazards();
    this.sound.playShrineKindle();

    for (let i = 0; i < 28; i++) {
      this.spawnParticle(
        targetShrineX + (Math.random() - 0.5) * 20,
        targetShrineY - 26,
        (Math.random() - 0.5) * 48,
        -38 - Math.random() * 60,
        0.75 + Math.random() * 0.55,
        2,
        i % 2 === 0 ? '#ff6b35' : '#ffd27d',
        -15,
        'ember',
      );
    }

    const mapW = getMapWidth(targetMapId);
    const shrineTargetCam = Math.max(
      0,
      Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), targetShrineX - VIRTUAL_WIDTH * 0.74),
    );
    if (Math.abs(this.cameraX - shrineTargetCam) > VIRTUAL_WIDTH * 0.65) {
      this.cameraX = Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), shrineTargetCam + 42);
    }

    this.phase = 'shrine';
    const shrineTitle =
      chosenId === 'phao_dai_da_ong'
        ? 'LƯ HƯƠNG PHÁO ĐÀI ĐÁ ONG ĐÃ CHÁY SÁNG'
        : chosenId === 'ngoai_vi_chien_hao'
          ? 'LƯ HƯƠNG NGOẠI VI CHIẾN HÀO ĐÃ CHÁY SÁNG'
          : chosenId === 'dau_thon'
            ? 'LƯ HƯƠNG ĐẦU THÔN ĐÃ CHÁY SÁNG'
            : chosenId === 'them_co_dien'
        ? 'LƯ HƯƠNG THỀM CỔ ĐIỆN ĐÃ CHÁY SÁNG'
        : chosenId === 'chan_doc_tan_vien'
          ? 'LƯ HƯƠNG CHÂN DỐC TẢN VIÊN ĐÃ CHÁY SÁNG'
          : chosenId === 'mo_co_tuong_quan'
            ? 'LƯ HƯƠNG MỘ CỔ ĐÃ CHÁY SÁNG'
        : chosenId === 'rung_thieng'
          ? 'LƯ HƯƠNG RỪNG THIÊNG ĐÃ CHÁY SÁNG'
          : chosenId === 'thung_lung_tro'
            ? 'LƯ HƯƠNG THUNG LŨNG TRO ĐÃ CHÁY SÁNG'
            : chosenId === 'bia_rung_chay'
              ? 'LƯ HƯƠNG BÌA RỪNG CHÁY ĐÃ CHÁY SÁNG'
              : chosenId === 'thach_cam_dong'
                ? 'LƯ HƯƠNG THẠCH CẦM ĐỘNG ĐÃ CHÁY SÁNG'
                : chosenId === 'thuy_cung'
                  ? 'LƯ HƯƠNG THỦY CUNG ĐÃ CHÁY SÁNG'
                  : chosenId === 'rung_duoc'
                    ? 'LƯ HƯƠNG RỪNG ĐƯỚC ĐÃ CHÁY SÁNG'
                    : chosenId === 'ben_coc_bach_dang'
                      ? 'LƯ HƯƠNG BẾN CỌC BẠCH ĐẰNG ĐÃ CHÁY SÁNG'
              : chosenId === 'dinh_ngap_nuoc'
                ? 'LƯ HƯƠNG ĐÌNH NGẬP NƯỚC ĐÃ CHÁY SÁNG'
                : chosenId === 'dau_de'
                  ? 'LƯ HƯƠNG ĐẦU ĐÊ ĐÃ CHÁY SÁNG'
                  : chosenId === 'den_tan_vien'
                    ? 'LƯ HƯƠNG ĐỀN TẢN VIÊN ĐÃ CHÁY SÁNG'
                    : chosenId === 'suoi_reu'
                      ? 'LƯ HƯƠNG SUỐI RÊU ĐÃ CHÁY SÁNG'
                      : chosenId === 'dien_phan_xet'
                        ? 'LƯ HƯƠNG ĐIỆN PHÁN XÉT ĐÃ CHÁY SÁNG'
                        : chosenId === 'chan_cong_troi'
                          ? 'LƯ HƯƠNG CHÂN CỔNG TRỜI ĐÃ CHÁY SÁNG'
                          : chosenId === 'cau_nai_ha'
                            ? 'LƯ HƯƠNG ĐẦU CẦU ĐÃ CHÁY SÁNG'
                            : 'LƯ HƯƠNG CHẤP NIỆM ĐÃ CHÁY SÁNG';
    this.showToast(
      shrineTitle,
      'Hồi đầy Sinh Lực & Bình Hồ Lô — Quái vật đã hồi sinh',
      'gold',
    );
    this.saveProgress();
    this.syncBgm();
    this.syncBodyState();
    this.pushHud();
  }

  public closeShrine() {
    this.clearInputs();
    if (this.phase === 'shrine') {
      const shrineY = this.getActiveShrineY();
      this.player.action = 'stand_up';
      this.player.actionDuration = STAND_UP_DURATION_SEC;
      this.player.actionTimer = STAND_UP_DURATION_SEC;
      this.player.vx = 0;
      this.sound.playBladeDraw();
      for (let i = 0; i < 6; i++) {
        this.spawnParticle(
          this.player.x + this.player.w / 2 - this.player.facing * 7,
          shrineY - 2,
          (Math.random() - 0.5) * 28,
          -14 - Math.random() * 24,
          0.3,
          2,
          i % 2 === 0 ? '#8c7e7a' : '#ff6666',
          120,
          'dust',
        );
      }
      this.phase = 'playing';
      this.syncBodyState();
      this.focusCanvas();
      this.pushHud();
    }
  }

  public playLockedNotice() {
    this.sound.unlock();
    this.sound.playLockedRattle();
    this.showToast(
      'PHÉP THUẬT ĐANG BỊ PHONG ẤN',
      'Cần hấp thụ Thần Khí hoặc Hắc Linh sau Hồi 1',
      'ash',
    );
    this.pushHud();
  }

  public levelUpStat(stat: StatKey): boolean {
    this.sound.unlock();
    const res = levelUpPlayerStat(this.inventory, stat);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA ĐỦ HỒN PHÁCH TU LUYỆN', res.reason ?? 'Cần thêm Hồn Phách', 'ash');
      this.pushHud();
      return false;
    }
    const prevDerived = getDerivedPlayerStats(
      this.inventory.attributes,
      this.inventory.spellSlotUpgrades ?? 0,
    );
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.attributes = res.nextAttributes;
    const nextDerived = getDerivedPlayerStats(
      res.nextAttributes,
      this.inventory.spellSlotUpgrades ?? 0,
    );

    const prevMaxHp = getMaxHpWithRings(prevDerived.maxHp, this.inventory.equippedRings);
    const nextMaxHp = getMaxHpWithRings(nextDerived.maxHp, this.inventory.equippedRings);
    this.player.maxHp = nextMaxHp;
    this.player.hp = Math.min(this.player.maxHp, this.player.hp + Math.max(0, nextMaxHp - prevMaxHp));
    this.player.maxStamina = nextDerived.maxStamina;
    this.player.stamina = Math.min(
      this.player.maxStamina,
      this.player.stamina + Math.max(0, nextDerived.maxStamina - prevDerived.maxStamina),
    );
    this.player.maxMana = nextDerived.maxMana;
    this.player.mana = Math.min(
      this.player.maxMana,
      this.player.mana + Math.max(0, nextDerived.maxMana - prevDerived.maxMana),
    );

    this.sound.playLevelUpChime();
    const statDef = STAT_DEFINITIONS[stat];
    const baseY = this.getActiveShrineY();
    for (let i = 0; i < 18; i++) {
      this.spawnParticle(
        this.player.x + this.player.w / 2 + (Math.random() - 0.5) * 18,
        baseY - 10 - Math.random() * 14,
        (Math.random() - 0.5) * 32,
        -35 - Math.random() * 55,
        0.55 + Math.random() * 0.35,
        2,
        i % 2 === 0 ? statDef.accent : '#ffd27d',
        -18,
        'spirit',
      );
    }
    const unlockedExtraSlot =
      stat === 'intelligence' && nextDerived.spellSlots > prevDerived.spellSlots;
    this.showToast(
      unlockedExtraSlot
        ? `TU LUYỆN THÀNH CÔNG — MỞ Ô PHÉP THỨ ${nextDerived.spellSlots}!`
        : `TU LUYỆN THÀNH CÔNG — CẤP ${res.nextAttributes.level}`,
      unlockedExtraSlot
        ? `Trí Tuệ đạt ${res.nextAttributes.intelligence} — Nay có thể ghi nhớ tối đa ${nextDerived.spellSlots} Phép Thuật cùng lúc (Đổi bằng phím [4])`
        : `${statDef.name} (${statDef.code}) tăng lên ${res.nextAttributes[stat]} · ${statDef.benefit}`,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public equipArmor(armorId: ArmorId): boolean {
    this.sound.unlock();
    if (!this.inventory.ownedArmors.includes(armorId)) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA SỞ HỮU GIÁP TRỤ NÀY', 'Khám phá rương đáy Hố Sâu 1 – Hầm Vực Xích Quỷ', 'ash');
      this.pushHud();
      return false;
    }
    const check = canEquipArmor(armorId, this.inventory.attributes.endurance);
    this.inventory.equippedArmor = armorId;
    this.player.equippedArmor = armorId;
    const nextArmorLevel = getItemUpgradeLevel(this.inventory, armorId);
    this.inventory.armorLevel = nextArmorLevel;
    this.player.armorLevel = nextArmorLevel;
    const def = ARMOR_DEFINITIONS[armorId];
    if (!check.ok) {
      this.sound.playLockedRattle();
      this.showToast(
        'Không đủ Bền Bỉ để mặc giáp này!',
        `Cần ${check.required} Bền Bỉ — Đang áp dụng phạt lăn nặng (Lướt chậm & tốn Thể Lực)`,
        'crimson',
      );
      this.saveProgress();
      this.pushHud();
      return true;
    }
    this.sound.playPickup();
    this.showToast(`ĐÃ TRANG BỊ ${def.name.toUpperCase()}`, def.description, 'gold');
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public consumeBossAsh(ashId: BossAshId): boolean {
    this.sound.unlock();
    const res = consumeBossSoulAsh(this.inventory, ashId);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ BÓP NÁT TÀN TRO', res.reason ?? 'Không có Tàn Tro', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.bossAshes = res.nextBossAshes;
    const def = BOSS_ASH_DEFINITIONS[ashId];
    this.sound.playSoulChime(this.soulChimeCounter++);
    this.sound.playShrineKindle();
    this.showToast(
      `HẤP THỤ ${def.name.toUpperCase()} (+${res.gainedSouls} HỒN PHÁCH)`,
      'Linh hồn cổ xưa tan vào chấp niệm — Đã cộng Hồn Phách vào hành trang',
      ashId === 'tan_tro_manh_ba' ? 'jade' : ashId === 'tan_tro_huyet_ma' ? 'crimson' : 'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  private syncQuickSlot() {
    this.selectedConsumable = syncSelectedConsumable(
      this.selectedConsumable,
      this.inventory.consumables,
    );
  }

  private grantUpgradeMaterial(id: UpgradeMaterialId, qty = 1) {
    this.inventory.upgradeMaterials[id] = (this.inventory.upgradeMaterials[id] ?? 0) + qty;
    this.inventory.thanThiet = this.inventory.upgradeMaterials.than_thiet;
  }

  private unlockRecipe(id: RecipeId): boolean {
    if (this.inventory.unlockedRecipes.includes(id)) return false;
    this.inventory.unlockedRecipes.push(id);
    return true;
  }

  public equipWeapon(weaponId: WeaponId): boolean {
    this.sound.unlock();
    const owned = this.inventory.ownedWeapons ?? ['huyet_linh_dao'];
    if (!owned.includes(weaponId)) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA SỞ HỮU BINH KHÍ NÀY', 'Đúc từ Tàn Tro Linh Hồn Trùm tại Lão Tượng Thần', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.equippedWeapon = weaponId;
    this.player.equippedWeapon = weaponId;
    const nextLvl = getItemUpgradeLevel(this.inventory, weaponId);
    this.inventory.weaponLevel = nextLvl;
    this.player.weaponLevel = nextLvl;
    const def = WEAPON_DEFINITIONS[weaponId];
    const req = meetsWeaponRequirements(weaponId, this.inventory.attributes);
    this.sound.playBladeDraw();
    this.showToast(
      `ĐÃ TRANG BỊ ${def.name.toUpperCase()}${nextLvl > 0 ? ` +${nextLvl}` : ''}`,
      req.ok ? def.description : 'Chưa Đủ Tư Chất — Uy Lực Suy Giảm Nghiêm Trọng',
      req.ok ? 'crimson' : 'crimson',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public equipSpell(spellId: SpellId): boolean {
    this.sound.unlock();
    const owned = this.inventory.ownedSpells ?? [];
    const res = equipSpellInMemorySlots({
      ownedSpells: owned,
      equippedSpells: this.inventory.equippedSpells,
      equippedSpell: this.inventory.equippedSpell,
      spellId,
      intelligence: this.inventory.attributes.intelligence,
      spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
    });
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA SỞ HỮU PHÉP THUẬT NÀY', 'Đúc từ Tàn Tro Linh Hồn Trùm tại Lão Tượng Thần', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.equippedSpells = res.equippedSpells;
    this.inventory.equippedSpell = res.equippedSpell;
    this.spellSwapSeq += 1;
    const def = SPELL_DEFINITIONS[spellId];
    const reqCheck = meetsSpellRequirements(spellId, this.inventory.attributes);
    this.sound.playPickup();
    const sub = !reqCheck.ok
      ? `Chưa đủ Linh Căn (${this.inventory.attributes.intelligence}/${reqCheck.reqInt}) — Đã gắn vào ô nhưng chưa thể thi triển`
      : res.action === 'added'
        ? `Đã gắn vào Ô Phép (${res.equippedSpells.length}/${res.maxSlots}) · [3] Thi Triển · [4] Đổi Phép`
        : res.action === 'replaced'
          ? `Ô Phép đã đầy (${res.maxSlots}/${res.maxSlots}) — Đã thay vào ô hiện hành · Tăng Linh Căn hoặc dùng Mảnh Khắc Phù để mở thêm`
          : `Đang chọn làm phép hiện hành · [3] Thi Triển · [4] Đổi Phép`;
    this.showToast(`ĐÃ TRANG BỊ ${def.name.toUpperCase()}`, sub, reqCheck.ok ? 'gold' : 'crimson');
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public unequipSpell(spellId: SpellId): boolean {
    this.sound.unlock();
    const owned = this.inventory.ownedSpells ?? [];
    const res = unequipSpellFromMemorySlots({
      ownedSpells: owned,
      equippedSpells: this.inventory.equippedSpells,
      equippedSpell: this.inventory.equippedSpell,
      spellId,
      intelligence: this.inventory.attributes.intelligence,
      spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
    });
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ GỠ Ô PHÉP CUỐI', 'Luôn giữ ít nhất 1 phép thuật trong ô ghi nhớ', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.equippedSpells = res.equippedSpells;
    this.inventory.equippedSpell = res.equippedSpell;
    this.spellSwapSeq += 1;
    const def = SPELL_DEFINITIONS[spellId];
    this.sound.playPickup();
    this.showToast(
      `ĐÃ GỠ ${def.name.toUpperCase()} KHỎI Ô PHÉP`,
      `Đang ghi nhớ ${res.equippedSpells.length}/${res.maxSlots} Phép Thuật`,
      'ash',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public cycleSpell(): boolean {
    this.sound.unlock();
    const owned = this.inventory.ownedSpells ?? (this.inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : []);
    const synced = syncEquippedSpells({
      ownedSpells: owned,
      equippedSpells: this.inventory.equippedSpells,
      equippedSpell: this.inventory.equippedSpell,
      intelligence: this.inventory.attributes.intelligence,
      spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
    });
    this.inventory.equippedSpells = synced.equippedSpells;
    if (synced.equippedSpells.length <= 1) {
      if (synced.equippedSpells.length === 1) {
        this.inventory.equippedSpell = synced.equippedSpells[0];
        const maxSlots = getSpellSlotLimit(
          this.inventory.attributes.intelligence,
          this.inventory.spellSlotUpgrades ?? 0,
        );
        if (owned.length > 1 && maxSlots === 1) {
          this.spawnFloatingText(
            this.player.x + this.player.w / 2,
            this.player.y - 14,
            'TĂNG LINH CĂN (14+) HOẶC MẢNH KHẮC PHÙ!',
            '#93c5fd',
          );
        }
      }
      this.pushHud();
      return false;
    }
    const next = cycleEquippedSpell(synced.equippedSpells, synced.equippedSpell);
    if (!next) return false;
    this.inventory.equippedSpell = next;
    this.spellSwapSeq += 1;
    const def = SPELL_DEFINITIONS[next];
    this.sound.playPickup();
    this.spawnFloatingText(
      this.player.x + this.player.w / 2,
      this.player.y - 16,
      `ĐỔI PHÉP: ${def.name.toUpperCase()}`,
      def.accent,
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public buyWeapon(weaponId: WeaponId): boolean {
    this.sound.unlock();
    const res = buyShopWeapon(this.inventory, weaponId);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ MUA BINH KHÍ', res.reason ?? 'Thiếu Hồn Phách', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.ownedWeapons = res.nextOwnedWeapons;
    this.inventory.itemUpgrades = res.nextItemUpgrades;
    this.inventory.equippedWeapon = weaponId;
    this.player.equippedWeapon = weaponId;
    const nextLvl = getItemUpgradeLevel(this.inventory, weaponId);
    this.inventory.weaponLevel = nextLvl;
    this.player.weaponLevel = nextLvl;
    const def = WEAPON_DEFINITIONS[weaponId];
    this.sound.playAnvilForge();
    this.showToast(
      `ĐÃ MUA ${def.name.toUpperCase()}`,
      `Đã trang bị ngay · ${def.weaponClass}`,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public buyRangedWeapon(rangedId: RangedWeaponId): boolean {
    this.sound.unlock();
    const res = buyShopRangedWeapon(this.inventory, rangedId);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ MUA VIỄN CHIẾN', res.reason ?? 'Thiếu Hồn Phách', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.ownedRangedWeapons = res.nextOwnedRanged;
    this.inventory.equippedRanged = rangedId;
    this.player.equippedRanged = rangedId;
    if (rangedId === 'sung_hoa_mai') {
      this.inventory.hasSungHoaMai = true;
    }
    const def = RANGED_WEAPON_DEFINITIONS[rangedId];
    this.sound.playAnvilForge();
    this.showToast(
      `ĐÃ MUA ${def.name.toUpperCase()}`,
      'Đã trang bị · Bắn bằng [Q] hoặc [Ctrl + Chuột Phải] (Không thể phản đòn)',
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  private syncPlayerMaxHpForRings() {
    const derived = getDerivedPlayerStats(this.inventory.attributes);
    const prevMaxHp = this.player.maxHp;
    const nextMaxHp = getMaxHpWithRings(derived.maxHp, this.inventory.equippedRings);
    this.player.maxHp = nextMaxHp;
    if (nextMaxHp > prevMaxHp) {
      this.player.hp = Math.min(nextMaxHp, this.player.hp + (nextMaxHp - prevMaxHp));
    } else {
      this.player.hp = Math.min(nextMaxHp, this.player.hp);
    }
  }

  private grantEmber(emberId: InfusionEmberId, showBanner = true): boolean {
    const owned = this.inventory.ownedEmbers ?? [];
    const unlocked = this.inventory.unlockedEmbers ?? [];
    if (owned.includes(emberId) || unlocked.includes(emberId)) return false;
    this.inventory.ownedEmbers = [...owned, emberId];
    const def = INFUSION_EMBER_DEFINITIONS[emberId];
    if (showBanner) {
      this.showPickupBanner(
        emberId,
        def.name,
        1,
        'Than Nguyên Tố Cổ · Giao Cho Lão Tượng Thần',
        def.description,
        'gold',
      );
    }
    return true;
  }

  public handInEmber(emberId: InfusionEmberId): boolean {
    this.sound.unlock();
    const res = handInEmberToBlacksmith(this.inventory, emberId);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ TRAO THAN', res.reason ?? 'Chưa đủ điều kiện', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.ownedEmbers = res.nextOwnedEmbers;
    this.inventory.unlockedEmbers = res.nextUnlockedEmbers;
    const def = INFUSION_EMBER_DEFINITIONS[emberId];
    const infDef = WEAPON_INFUSION_DEFINITIONS[def.unlocksInfusion];
    this.sound.playShrineKindle();
    this.showToast(
      `ĐÃ DUNG NẠP ${def.name.toUpperCase()}!`,
      `Khai mở vĩnh viễn cổ pháp ${infDef.name} tại lò rèn Đền Tản Viên`,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public infuseWeapon(weaponId: WeaponId, infusionId: WeaponInfusionId): boolean {
    this.sound.unlock();
    const res = infuseWeaponInInventory(this.inventory, weaponId, infusionId);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ KHẢM NGUYÊN TỐ', res.reason ?? 'Chưa đủ điều kiện', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.weaponInfusions = res.nextWeaponInfusions;
    const wdef = WEAPON_DEFINITIONS[weaponId];
    this.sound.playAnvilForge();
    if (infusionId === 'none') {
      this.showToast(
        `ĐÃ GỠ KHẢM ${wdef.name.toUpperCase()}`,
        'Binh khí trở về trạng thái thuần thiết ban đầu',
        'ash',
      );
    } else {
      const infDef = WEAPON_INFUSION_DEFINITIONS[infusionId];
      this.showToast(
        `ĐÃ KHẢM ${infDef.titleLabel.toUpperCase()} — ${wdef.name.toUpperCase()}`,
        infDef.strongAgainstLabel,
        'gold',
      );
    }
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public talkToBlacksmith(): { unlockedJustNow: boolean } {
    this.sound.unlock();
    const firstTime = !this.blacksmithTalked || !this.inventory.ringSlotsUnlocked;
    this.blacksmithTalked = true;
    if (firstTime) {
      this.inventory.ringSlotsUnlocked = true;
      const owned = this.inventory.ownedRings ?? [];
      if (!owned.includes('nhan_ho_tam_dong_co')) {
        this.inventory.ownedRings = [...owned, 'nhan_ho_tam_dong_co'];
      }
      this.sound.playShrineKindle();
      this.sound.playPickup();
      this.showPickupBanner(
        'nhan_ho_tam_dong_co',
        RING_DEFINITIONS.nhan_ho_tam_dong_co.name,
        1,
        'Mở Khóa 2 Ô Nhẫn & Bùa Hộ Mệnh',
        'Lão Tượng Thần trao tráp đồng cổ mở khóa 2 Ô Nhẫn & Bùa Hộ Mệnh cùng chiếc Nhẫn Hộ Tâm dưỡng mạch.',
        'gold',
      );
      this.showToast(
        'ĐÃ MỞ KHÓA 2 Ô NHẪN & BÙA HỘ MỆNH!',
        'Nếu tìm thấy Than Cổ nơi các đàn tế ẩn, hãy mang về lò rèn Đền Tản Viên để khai mở cổ pháp khảm nguyên tố.',
        'gold',
      );
      this.saveProgress();
      this.pushHud();
      return { unlockedJustNow: true };
    }
    this.sound.playPickup();
    this.saveProgress();
    this.pushHud();
    return { unlockedJustNow: false };
  }

  public upgradeGourdCharges(): boolean {
    this.sound.unlock();
    const res = upgradeGourdChargesInInventory(this.inventory);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ CƯỜNG HÓA BÌNH HỒ LÔ', res.reason ?? 'Cần 1x Mảnh Bầu Rượu', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory = res.nextInventory;
    this.player.maxGourdCharges = res.nextMaxCharges;
    this.player.gourdCharges = Math.min(this.player.maxGourdCharges, this.player.gourdCharges + 1);
    this.sound.playShrineKindle();
    this.showToast(
      'ĐÃ MỞ RỘNG DUNG LƯỢNG BÌNH HỒ LÔ!',
      'Mảnh Bầu Rượu dung hòa vào vỏ bầu cổ, tăng vĩnh viễn số ngụm rượu mang theo.',
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public upgradeGourdPotency(): boolean {
    this.sound.unlock();
    const res = upgradeGourdPotencyInInventory(this.inventory);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ CƯỜNG HÓA DƯỢC TÍNH', res.reason ?? 'Cần 1x Hạt Giống Cổ Thụ', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory = res.nextInventory;
    this.player.gourdCharges = this.player.maxGourdCharges;
    this.sound.playShrineKindle();
    this.showToast(
      'ĐÃ TĂNG ĐẬM DƯỢC TÍNH BÌNH HỒ LÔ!',
      'Hạt Giống Cổ Thụ nảy mầm trong linh tửu, khiến mỗi ngụm rượu bồi hoàn sinh lực dồi dào hơn.',
      'jade',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public buyArmor(armorId: ArmorId): boolean {
    this.sound.unlock();
    const res = buyShopArmor(this.inventory, armorId, this.getWorldState().defeatedBosses);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ MUA GIÁP TRỤ', res.reason ?? 'Thiếu Hồn Phách', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.ownedArmors = res.nextOwnedArmors;
    this.inventory.itemUpgrades = res.nextItemUpgrades;
    const def = ARMOR_DEFINITIONS[armorId];
    const req = canEquipArmor(armorId, this.inventory.attributes.endurance);
    if (req.ok) {
      this.inventory.equippedArmor = armorId;
      this.player.equippedArmor = armorId;
      const lvl = getItemUpgradeLevel(this.inventory, armorId);
      this.inventory.armorLevel = lvl;
      this.player.armorLevel = lvl;
    }
    this.sound.playAnvilForge();
    this.showToast(
      `ĐÃ MUA ${def.name.toUpperCase()}`,
      req.ok
        ? `Đã mặc ngay · ${def.description}`
        : `Đã cất vào Túi Đồ · Cần ${req.required} Bền Bỉ để mặc không bị Lăn Nặng`,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public buyRing(ringId: RingId): boolean {
    this.sound.unlock();
    const res = buyShopRing(this.inventory, ringId);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ MUA NHẪN / BÙA', res.reason ?? 'Thiếu Hồn Phách', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.ownedRings = res.nextOwnedRings;
    const def = RING_DEFINITIONS[ringId];
    this.sound.playPickup();
    this.showToast(
      `ĐÃ MUA ${def.name.toUpperCase()}`,
      this.inventory.ringSlotsUnlocked
        ? `${def.shortEffect} · Vào Túi Đồ [I] → Nhẫn & Bùa để đeo`
        : `${def.shortEffect} · Trò Chuyện với Lão Tượng Thần để mở khóa 2 Ô Nhẫn & Bùa`,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public equipRing(ringId: RingId, slotIndex: 0 | 1): boolean {
    this.sound.unlock();
    const res = equipRingInSlot(this.inventory, ringId, slotIndex);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ ĐEO NHẪN / BÙA', res.reason ?? 'Chưa mở khóa ô trang bị', 'crimson');
      this.pushHud();
      return false;
    }
    this.inventory.equippedRings = res.nextEquippedRings;
    this.syncPlayerMaxHpForRings();
    const def = RING_DEFINITIONS[ringId];
    this.sound.playPickup();
    this.showToast(
      `ĐÃ ĐEO ${def.name.toUpperCase()} (Ô ${slotIndex + 1})`,
      def.shortEffect,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public unequipRing(slotIndex: 0 | 1): boolean {
    this.sound.unlock();
    const prev = this.inventory.equippedRings?.[slotIndex] ?? null;
    if (!prev) return false;
    this.inventory.equippedRings = unequipRingSlot(this.inventory, slotIndex);
    this.syncPlayerMaxHpForRings();
    const def = RING_DEFINITIONS[prev];
    this.sound.playPickup();
    this.showToast(`ĐÃ THÁO ${def.name.toUpperCase()}`, `Ô Nhẫn & Bùa ${slotIndex + 1} hiện đang trống`, 'ash');
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public equipRangedWeapon(rangedId: RangedWeaponId): boolean {
    this.sound.unlock();
    const owned = Array.from(
      new Set<RangedWeaponId>([
        ...(this.inventory.ownedRangedWeapons ?? []),
        ...(this.inventory.hasSungHoaMai ? (['sung_hoa_mai'] as RangedWeaponId[]) : []),
      ]),
    );
    if (!owned.includes(rangedId)) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA SỞ HỮU BINH KHÍ VIỄN CHIẾN', 'Mua tại Lão Tượng Thần (Đền Tản Viên)', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.ownedRangedWeapons = owned;
    this.inventory.equippedRanged = rangedId;
    this.player.equippedRanged = rangedId;
    const def = RANGED_WEAPON_DEFINITIONS[rangedId];
    this.sound.playBladeDraw();
    this.showToast(
      `ĐÃ TRANG BỊ ${def.name.toUpperCase()}`,
      def.canGunParry
        ? 'Phản Súng 100ms · Dùng [Q] hoặc [Ctrl + Chuột Phải]'
        : `Sát Thương Cao · Không Thể Phản Đòn · Tốn ${def.manaCost} Linh Lực`,
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public transmuteBossAsh(ashId: BossAshId, targetKind: 'weapon' | 'spell'): boolean {
    this.sound.unlock();
    const res = transmuteBossSoulAsh(this.inventory, ashId, targetKind);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast(
        'KHÔNG THỂ ĐÚC TÀN TRO',
        res.reason ?? 'Cần Tàn Tro Linh Hồn, 1x Than Hồng Ngàn Năm & Hồn Phách',
        'ash',
      );
      this.pushHud();
      return false;
    }
    this.inventory.bossAshes = res.nextBossAshes;
    this.inventory.upgradeMaterials = res.nextUpgradeMaterials;
    this.inventory.thanThiet = res.nextUpgradeMaterials.than_thiet;
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.ownedWeapons = res.nextOwnedWeapons;
    this.inventory.ownedSpells = res.nextOwnedSpells;
    this.inventory.itemUpgrades = res.nextItemUpgrades;
    if (targetKind === 'weapon') {
      const grantedWeaponId = res.craftedId as WeaponId;
      this.inventory.equippedWeapon = grantedWeaponId;
      this.player.equippedWeapon = grantedWeaponId;
      const nextLvl = getItemUpgradeLevel(this.inventory, grantedWeaponId);
      this.inventory.weaponLevel = nextLvl;
      this.player.weaponLevel = nextLvl;
    } else {
      const craftedSpellId = res.craftedId as SpellId;
      const slotted = equipSpellInMemorySlots({
        ownedSpells: res.nextOwnedSpells,
        equippedSpells: this.inventory.equippedSpells,
        equippedSpell: this.inventory.equippedSpell,
        spellId: craftedSpellId,
        intelligence: this.inventory.attributes.intelligence,
        spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
      });
      this.inventory.equippedSpells = slotted.equippedSpells;
      this.inventory.equippedSpell = slotted.equippedSpell;
      this.spellSwapSeq += 1;
    }
    this.sound.playAnvilForge();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.36);
    const title =
      targetKind === 'weapon'
        ? `ĐÚC THÀNH CÔNG ${res.craftedName.toUpperCase()}`
        : `LUYỆN THÀNH CÔNG ${res.craftedName.toUpperCase()}`;
    this.showToast(
      title,
      targetKind === 'spell'
        ? 'Linh khí Trùm đã kết tinh vào Đạo Thuật — Dùng [3] thi triển & [4] đổi phép'
        : 'Linh khí Trùm đã kết tinh vào Thần Khí — Đã tự động trang bị',
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public forgeWeapon(targetWeaponId?: WeaponId, maxLevel?: number): boolean {
    this.sound.unlock();
    const res = forgeWeaponUpgrade(this.inventory, targetWeaponId, maxLevel);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA THỂ ĐÚC BINH KHÍ', res.reason ?? 'Thiếu nguyên liệu', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.itemUpgrades = res.nextItemUpgrades;
    const activeWeaponId = this.inventory.equippedWeapon ?? 'huyet_linh_dao';
    const activeWeaponLevel = getItemUpgradeLevel(this.inventory, activeWeaponId);
    this.inventory.weaponLevel = activeWeaponLevel;
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.thanThiet = res.nextThanThiet;
    this.inventory.upgradeMaterials = res.nextUpgradeMaterials;
    this.player.weaponLevel = activeWeaponLevel;
    if (maxLevel && maxLevel > 3) {
      this.sound.playAnvilForge();
    } else {
      this.sound.playForgeHammer();
    }
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
    for (let i = 0; i < 20; i++) {
      this.spawnParticle(
        this.player.x + this.player.w / 2 - 7,
        GROUND_Y - 18,
        (Math.random() - 0.5) * 90,
        -45 - Math.random() * 75,
        0.45 + Math.random() * 0.35,
        2,
        i % 2 === 0 ? '#ff3838' : '#ffd27d',
        180,
        'spark',
      );
    }
    const forgedWeaponName = (WEAPON_DEFINITIONS[res.itemId] ?? WEAPON_DEFINITIONS.huyet_linh_dao).name;
    this.showToast(
      `ĐÚC THÀNH CÔNG ${forgedWeaponName.toUpperCase()} +${res.nextLevel}`,
      'Huyết quang rực sáng trên lưỡi đao cổ — Uy lực chém phá tăng mạnh',
      'crimson',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public forgeArmor(targetArmorId?: ArmorId, maxLevel?: number): boolean {
    this.sound.unlock();
    const res = forgeArmorUpgrade(this.inventory, targetArmorId, maxLevel);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA THỂ GIA CỐ GIÁP TRỤ', res.reason ?? 'Thiếu nguyên liệu', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.itemUpgrades = res.nextItemUpgrades;
    const activeArmorLevel = getItemUpgradeLevel(this.inventory, this.inventory.equippedArmor);
    this.inventory.armorLevel = activeArmorLevel;
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.thanThiet = res.nextThanThiet;
    this.inventory.upgradeMaterials = res.nextUpgradeMaterials;
    this.player.armorLevel = activeArmorLevel;
    if (maxLevel && maxLevel > 3) {
      this.sound.playAnvilForge();
    } else {
      this.sound.playForgeHammer();
    }
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.24);
    for (let i = 0; i < 16; i++) {
      this.spawnParticle(
        this.player.x + this.player.w / 2,
        GROUND_Y - 16,
        (Math.random() - 0.5) * 75,
        -35 - Math.random() * 65,
        0.45 + Math.random() * 0.3,
        2,
        i % 2 === 0 ? '#e6c48a' : '#8cb3d9',
        150,
        'spark',
      );
    }
    const forgedDef = ARMOR_DEFINITIONS[res.itemId];
    this.showToast(
      `GIA CỐ ${forgedDef.name.toUpperCase()} +${res.nextLevel}`,
      'Tăng phòng thủ vật lý và tăng mạnh kháng hiệu ứng Trầm Luân',
      'gold',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public forgeWeaponAtBlacksmith(targetWeaponId?: WeaponId): boolean {
    return this.forgeWeapon(targetWeaponId, BLACKSMITH_MAX_UPGRADE_LEVEL);
  }

  public forgeArmorAtBlacksmith(targetArmorId?: ArmorId): boolean {
    return this.forgeArmor(targetArmorId, BLACKSMITH_MAX_UPGRADE_LEVEL);
  }

  public craftConsumable(id: ConsumableId): boolean {
    this.sound.unlock();
    const res = craftConsumableItem(this.inventory, id);
    if (!res.ok) {
      this.sound.playLockedRattle();
      this.showToast('KHÔNG THỂ PHA CHẾ', res.reason ?? 'Thiếu dược liệu', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.herbs = res.nextHerbs;
    this.inventory.consumables = res.nextConsumables;
    this.inventory.honPhach = res.nextHonPhach;
    this.syncQuickSlot();
    // Remove steeped herb automatically if player consumed their last herb of that type
    this.inventory.steepedHerbs = this.inventory.steepedHerbs.filter(
      (h) => (this.inventory.herbs[h] ?? 0) > 0,
    );
    this.player.steepedHerbs = [...this.inventory.steepedHerbs];
    const def = CONSUMABLE_DEFINITIONS[id];
    this.sound.playPickup();
    const shrineX = this.getActiveShrineX();
    for (let i = 0; i < 12; i++) {
      this.spawnParticle(
        shrineX + (Math.random() - 0.5) * 14,
        GROUND_Y - 26,
        (Math.random() - 0.5) * 40,
        -30 - Math.random() * 45,
        0.55,
        2,
        def.accent,
        -12,
        'spirit',
      );
    }
    this.showToast(
      `ĐÃ PHA CHẾ ${def.name.toUpperCase()}`,
      'Đã xếp vào túi nhanh — Bấm [2] đổi vật phẩm · [1] sử dụng',
      'jade',
    );
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public travelToShrine(locationId: ShrineLocationId): boolean {
    this.sound.unlock();
    const loc = SHRINE_LOCATIONS.find((l) => l.id === locationId);
    if (!loc || !loc.actAvailable || !this.unlockedShrines.includes(locationId)) {
      this.sound.playLockedRattle();
      this.showToast('CHƯA KHÁM PHÁ ĐỊA DANH NÀY', 'Hãy thắp sáng Lư Hương tại vùng đất này trước', 'ash');
      this.pushHud();
      return false;
    }
    this.clearInputs();
    this.teleportTarget = locationId;
    this.teleportSwitched = false;
    this.teleportFadeTimer = 0.72;
    this.phase = 'playing';
    this.sound.playShrineKindle();
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
    return true;
  }

  public cycleQuickItem() {
    if (this.phase !== 'playing') return;
    this.sound.unlock();
    const next = cycleSelectedConsumable(this.selectedConsumable, this.inventory.consumables);
    if (!next) {
      this.sound.playLockedRattle();
      this.spawnFloatingText(this.player.x + this.player.w / 2, this.player.y - 10, 'TÚI NHANH TRỐNG', '#a89f91');
      return;
    }
    const changed = next !== this.selectedConsumable;
    this.selectedConsumable = next;
    this.quickSlotSwapSeq += 1;
    this.sound.playPickup();
    if (changed) {
      const def = CONSUMABLE_DEFINITIONS[next];
      this.spawnFloatingText(
        this.player.x + this.player.w / 2,
        this.player.y - 12,
        def.name.toUpperCase(),
        def.accent,
      );
    }
    this.pushHud();
  }

  public useActiveQuickItem(): boolean {
    if (this.phase !== 'playing') return false;
    this.syncQuickSlot();
    if (!this.selectedConsumable) {
      this.spawnFloatingText(this.player.x + this.player.w / 2, this.player.y - 10, 'TÚI NHANH TRỐNG', '#a89f91');
      return false;
    }
    return this.useConsumable(this.selectedConsumable);
  }

  public useConsumable(id: ConsumableId): boolean {
    if (this.phase !== 'playing') return false;
    const p = this.player;
    if (p.action === 'dead' || p.action === 'incense' || p.action === 'hurt' || p.action === 'guard_break') {
      return false;
    }
    const owned = this.inventory.consumables[id] ?? 0;
    if (owned <= 0) {
      this.spawnFloatingText(p.x + p.w / 2, p.y - 10, 'HẾT VẬT PHẨM', '#a89f91');
      return false;
    }
    this.inventory.consumables[id] = owned - 1;
    this.syncQuickSlot();
    const def = CONSUMABLE_DEFINITIONS[id];
    this.sound.playDrink();

    if (id === 'dan_hoan_hoi_khi') {
      p.stamina = Math.min(p.maxStamina, p.stamina + 60);
      p.staminaRegenDelay = 0;
      const existing = p.activeBuffs.find((b) => b.effectId === 'dan_hoan_hoi_khi');
      if (existing) {
        existing.remaining = Math.max(existing.remaining, 10);
      } else {
        p.activeBuffs.push({
          herbId: 'tro_tan',
          effectId: 'dan_hoan_hoi_khi',
          remaining: 10,
          duration: 10,
          label: def.name,
          staminaRegenMult: 1.5,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 14, '+60 THỂ LỰC', '#6ee09c');
    } else if (id === 'bot_tro_ho_than') {
      const existing = p.activeBuffs.find(
        (b) => b.effectId === 'bot_tro_ho_than' || (b.herbId === 'tro_tan' && b.effectId !== 'dan_hoan_hoi_khi'),
      );
      if (existing) {
        existing.effectId = 'bot_tro_ho_than';
        existing.remaining = Math.max(existing.remaining, 20);
        existing.duration = Math.max(existing.duration, 20);
        existing.label = def.name;
      } else {
        p.activeBuffs.push({
          herbId: 'tro_tan',
          effectId: 'bot_tro_ho_than',
          remaining: 20,
          duration: 20,
          label: def.name,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 14, 'KHÁNG KHỰNG 20S', '#e6d3b3');
    } else if (id === 'huyet_dan_cap_toc') {
      // All non-Gourd healing items & herbs restore HP gradually over time (hồi máu từ từ)
      const existing = p.activeBuffs.find((b) => b.effectId === 'huyet_dan_cap_toc');
      if (existing) {
        existing.remaining = 5.5;
        existing.duration = 5.5;
        existing.hpPerSec = 8;
        existing.label = def.name;
      } else {
        p.activeBuffs.push({
          herbId: 'bi_ngan',
          effectId: 'huyet_dan_cap_toc',
          remaining: 5.5,
          duration: 5.5,
          label: def.name,
          hpPerSec: 8,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 14, 'HỒI SINH LỰC TỪ TỪ', '#ff666e');
    } else if (id === 'linh_tuc_dan') {
      p.mana = Math.min(p.maxMana, p.mana + 45);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 14, '+45 LINH LỰC', '#7cd4ff');
    } else if (id === 'dan_giai_doc_hac_thuy') {
      p.hacThuyCorrosionTimer = 0;
      p.hacThuyResistTimer = 45;
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'KHÁNG HẮC THỦY +80% (45S)', '#2dd4bf');
      this.showToast(
        'ĐÃ DÙNG ĐAN GIẢI ĐỘC HẮC THỦY',
        'Thanh tẩy Ăn Mòn Hắc Thủy và tăng +80% kháng Hắc Thủy / Độc trong 45 giây',
        'jade',
      );
    } else if (id === 'linh_dan_cuong_can') {
      const existing = p.activeBuffs.find((b) => b.effectId === 'linh_dan_cuong_can');
      if (existing) {
        existing.remaining = 12;
        existing.duration = 12;
        existing.hpPerSec = 10;
        existing.staminaRegenMult = 1.35;
        existing.label = def.name;
      } else {
        p.activeBuffs.push({
          herbId: 're_da_ngan_nam',
          effectId: 'linh_dan_cuong_can',
          remaining: 12,
          duration: 12,
          label: def.name,
          hpPerSec: 10,
          staminaRegenMult: 1.35,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'HỒI 120 HP · TĂNG HỒI THỂ LỰC', '#f5c762');
      this.showToast(
        'ĐÃ DÙNG LINH ĐAN CƯỜNG CÂN',
        'Hồi dần 120 Sinh Lực trong 12 giây (10 HP/s) và tăng tốc độ hồi Thể Lực',
        'gold',
      );
    } else if (id === 'tu_linh_dan') {
      p.mana = Math.min(p.maxMana, p.mana + 65);
      const existing = p.activeBuffs.find((b) => b.effectId === 'tu_linh_dan');
      if (existing) {
        existing.remaining = 20;
        existing.duration = 20;
        existing.spellDamageMult = 1.2;
        existing.label = def.name;
      } else {
        p.activeBuffs.push({
          herbId: 'suong_mu_thao',
          effectId: 'tu_linh_dan',
          remaining: 20,
          duration: 20,
          label: def.name,
          spellDamageMult: 1.2,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, '+65 LINH LỰC · +20% PHÉP', '#b8e8ff');
      this.showToast(
        'ĐÃ DÙNG TỤ LINH ĐAN',
        'Hồi ngay 65 Linh Lực và tăng +20% sát thương Phép Thuật trong 20 giây',
        'jade',
      );
    } else if (id === 'huyet_khi_tan') {
      const existing = p.activeBuffs.find((b) => b.effectId === 'huyet_khi_tan');
      if (existing) {
        existing.remaining = 25;
        existing.duration = 25;
        existing.physicalAttackMult = 1.25;
        existing.postureRecoveryMult = 1.35;
        existing.physicalDefenseDelta = -0.1;
        existing.label = def.name;
      } else {
        p.activeBuffs.push({
          herbId: 'huyet_duong_xi',
          effectId: 'huyet_khi_tan',
          remaining: 25,
          duration: 25,
          label: def.name,
          physicalAttackMult: 1.25,
          postureRecoveryMult: 1.35,
          physicalDefenseDelta: -0.1,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, '+25% CÔNG · -10% GIÁP (25S)', '#ff6952');
      this.showToast(
        'ĐÃ DÙNG HUYẾT KHÍ TÁN',
        '+25% Công Lực Vật Lý & tăng hồi Định Lực trong 25 giây (-10% Giáp Vật Lý)',
        'crimson',
      );
    } else if (id === 'thanh_tam_dan') {
      p.blackFireBurnTimer = 0;
      p.ashHeatAccum = 0;
      p.hacThuyCorrosionTimer = 0;
      p.quenLangTimer = 0;
      p.tramLuan = 0;
      const existing = p.activeBuffs.find((b) => b.effectId === 'thanh_tam_dan');
      if (existing) {
        existing.remaining = 10;
        existing.duration = 10;
        existing.hpPerSec = 12;
        existing.label = def.name;
      } else {
        p.activeBuffs.push({
          herbId: 'hoa_u_lan',
          effectId: 'thanh_tam_dan',
          remaining: 10,
          duration: 10,
          label: def.name,
          hpPerSec: 12,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'THANH TÂM GIẢI UẾ', '#8bf5dc');
      this.showToast(
        'ĐÃ DÙNG THANH TÂM ĐAN',
        'Gột sạch hỏa độc, hắc thủy, trầm luân và từ từ dưỡng sinh lực',
        'jade',
      );
    } else if (id === 'ho_mach_dan') {
      p.fireWardTimer = Math.max(p.fireWardTimer ?? 0, 35);
      p.hacThuyResistTimer = Math.max(p.hacThuyResistTimer ?? 0, 35);
      const existing = p.activeBuffs.find((b) => b.effectId === 'ho_mach_dan');
      if (existing) {
        existing.remaining = 12;
        existing.duration = 12;
        existing.hpPerSec = 11;
        existing.postureRecoveryMult = 1.4;
        existing.label = def.name;
      } else {
        p.activeBuffs.push({
          herbId: 'huyet_duong_xi',
          effectId: 'ho_mach_dan',
          remaining: 12,
          duration: 12,
          label: def.name,
          hpPerSec: 11,
          postureRecoveryMult: 1.4,
        });
      }
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'HỘ MẠCH AN THẦN', '#f2a47a');
      this.showToast(
        'ĐÃ DÙNG HỘ MẠCH ĐAN',
        'Ôn dưỡng kinh mạch, hồi sinh lực & tăng kháng hỏa khí lẫn hắc thủy',
        'gold',
      );
    } else if (id === 'thanh_hon_tan') {
      p.inMud = false;
      p.blackFireBurnTimer = 0;
      p.ashHeatAccum = 0;
      p.hacThuyCorrosionTimer = 0;
      p.quenLangTimer = 0;
      p.tramLuan = 0;
      p.posture = 0;
      this.z4RootSnareTimer = 0;
      p.mana = Math.min(p.maxMana, p.mana + 45);
      p.stamina = Math.min(p.maxStamina, p.stamina + 50);
      p.fireWardTimer = Math.max(p.fireWardTimer ?? 0, 12);
      p.hacThuyResistTimer = Math.max(p.hacThuyResistTimer ?? 0, 12);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'THANH HỒN HỘ THỂ (+45 LINH LỰC)', '#a7f3d0');
      this.showToast(
        'ĐÃ DÙNG THANH HỒN TÁN',
        'Giải trừ làm chậm, bỏng hắc hỏa, ăn mòn & hồi +45 Linh Lực, +50 Thể Lực',
        'jade',
      );
    }

    for (let i = 0; i < 10; i++) {
      this.spawnParticle(
        p.x + p.w / 2 + (Math.random() - 0.5) * 14,
        p.y + p.h * 0.5,
        (Math.random() - 0.5) * 28,
        -25 - Math.random() * 35,
        0.48,
        2,
        def.accent,
        -8,
        'spirit',
      );
    }
    this.pushHud();
    return true;
  }

  public brewPotion(selectedHerbs: HerbId[]): boolean {
    const result = brewGourdPotion(this.inventory, selectedHerbs);
    if (!result.ok) {
      this.showToast('KHÔNG THỂ NGÂM RƯỢU', result.reason ?? 'Thiếu dược liệu', 'ash');
      this.pushHud();
      return false;
    }
    this.inventory.steepedHerbs = [...result.nextSteeped];
    this.player.steepedHerbs = [...result.nextSteeped];
    this.player.gourdCharges = this.player.maxGourdCharges;
    this.sound.playDrink();
    const names =
      result.nextSteeped.length > 0
        ? result.nextSteeped.map((h) => HERB_DEFINITIONS[h].name).join(' + ')
        : 'Rượu Thuần (Không dược liệu)';
    this.showToast('NGÂM RƯỢU HỒ LÔ THÀNH CÔNG', `Bình Hồ Lô đang ngâm: ${names}`, 'jade');
    this.saveProgress();
    this.pushHud();
    return true;
  }

  public respawn() {
    this.sound.unlock();
    this.clearInputs();
    const usePhaoDai = this.activeShrineId === 'phao_dai_da_ong' && this.shrinePhaoDaiLit;
    const useNgoaiVi = this.activeShrineId === 'ngoai_vi_chien_hao' && this.shrineNgoaiViLit;
    const useDauThon = this.activeShrineId === 'dau_thon' && this.shrineDauThonLit;
    const useThemCoDien = this.activeShrineId === 'them_co_dien' && this.shrineThemCoDienLit;
    const useChanDocTanVien =
      this.activeShrineId === 'chan_doc_tan_vien' && this.shrineChanDocTanVienLit;
    const useMoCo = this.activeShrineId === 'mo_co_tuong_quan' && this.shrineMoCoLit;
    const useRungThieng = this.activeShrineId === 'rung_thieng' && this.shrineRungThiengLit;
    const useThungLungTro = this.activeShrineId === 'thung_lung_tro' && this.shrineThungLungTroLit;
    const useBiaRungChay = this.activeShrineId === 'bia_rung_chay' && this.shrineBiaRungChayLit;
    const useThachCam = this.activeShrineId === 'thach_cam_dong' && this.shrineThachCamLit;
    const useThuyCung = this.activeShrineId === 'thuy_cung' && this.shrineThuyCungLit;
    const useRungDuoc = this.activeShrineId === 'rung_duoc' && this.shrineRungDuocLit;
    const useBenCoc = this.activeShrineId === 'ben_coc_bach_dang' && this.shrineBenCocLit;
    const useDinhNgapNuoc = this.activeShrineId === 'dinh_ngap_nuoc' && this.shrineDinhNgapNuocLit;
    const useDauDe = this.activeShrineId === 'dau_de' && this.shrineDauDeLit;
    const useTanVien = this.activeShrineId === 'den_tan_vien' && this.shrineTanVienLit;
    const useSuoiReu = this.activeShrineId === 'suoi_reu' && this.shrineSuoiReuLit;
    const useAnyAct2 =
      usePhaoDai ||
      useNgoaiVi ||
      useDauThon ||
      useThemCoDien ||
      useChanDocTanVien ||
      useMoCo ||
      useRungThieng ||
      useThungLungTro ||
      useBiaRungChay ||
      useThachCam ||
      useThuyCung ||
      useRungDuoc ||
      useBenCoc ||
      useDinhNgapNuoc ||
      useDauDe ||
      useTanVien ||
      useSuoiReu;
    const useDienPhanXet = !useAnyAct2 && this.activeShrineId === 'dien_phan_xet' && this.shrineDienPhanXetLit;
    const useShrine3 = !useAnyAct2 && this.activeShrineId === 'chan_cong_troi' && this.shrine3Lit;
    const useShrine2 = !useAnyAct2 && this.activeShrineId === 'cau_nai_ha' && this.shrine2Lit;
    const spawnMap: MapId =
      usePhaoDai || useNgoaiVi
        ? 'act3_ngoai_vi'
        : useDauThon
          ? 'act3_thon_nho'
          : useThemCoDien || useChanDocTanVien
            ? 'act2_dinh_tan_vien'
            : useMoCo
              ? 'act2_mo_co'
              : useRungThieng || useThungLungTro || useBiaRungChay
                ? 'act2_rung_thieng'
                : useThachCam
                  ? 'act2_thach_cam_dong'
                  : useThuyCung || useRungDuoc || useBenCoc
                    ? 'act2_bach_dang'
                    : useDinhNgapNuoc || useDauDe
                      ? 'act2_tram_thuy'
                      : useTanVien || useSuoiReu
                        ? 'act2_tan_vien'
                        : 'main';
    const spawnX = usePhaoDai
      ? ACT3_Z2_SHRINE2_X - 28
      : useNgoaiVi
        ? ACT3_Z2_SHRINE1_X - 28
        : useDauThon
          ? ACT3_Z1_SHRINE_X - 28
          : useThemCoDien
      ? ACT2_Z5_SHRINE2_X - 28
      : useChanDocTanVien
        ? ACT2_Z5_SHRINE1_X - 28
        : useMoCo
          ? MO_CO_SHRINE_X - 28
      : useRungThieng
        ? ACT2_Z4_SHRINE3_X - 28
        : useThungLungTro
          ? ACT2_Z4_SHRINE2_X - 28
          : useBiaRungChay
            ? ACT2_Z4_SHRINE1_X - 28
            : useThachCam
              ? THACH_CAM_SHRINE_X - 28
              : useThuyCung
                ? ACT2_Z3_SHRINE3_X - 28
                : useRungDuoc
                  ? ACT2_Z3_SHRINE2_X - 28
                  : useBenCoc
                    ? ACT2_Z3_SHRINE1_X - 28
                    : useDinhNgapNuoc
                      ? ACT2_Z2_SHRINE2_X - 30
                      : useDauDe
                        ? ACT2_Z2_SHRINE1_X - 30
                        : useTanVien
                          ? ACT2_SHRINE_X - 32
                          : useSuoiReu
                            ? ACT2_SHRINE_SUOI_REU_X - 32
                            : useDienPhanXet
                              ? DIEN_PHAN_XET_SHRINE_X - 28
                              : useShrine3
                                ? SHRINE3_X - 32
                                : useShrine2
                                  ? SHRINE2_X - 32
                                  : this.shrineLit
                                    ? SHRINE_X - 32
                                    : PLAYER_SPAWN_X;
    const spawnGroundY = usePhaoDai || useNgoaiVi
      ? ACT3_Z2_FLOOR_Y
      : useDauThon
        ? ACT3_Z1_HUB_FLOOR_Y
        : useThemCoDien
      ? ACT2_Z5_SHRINE2_Y
      : useChanDocTanVien
        ? ACT2_Z5_FOOT_Y
        : useMoCo
          ? MO_CO_FLOOR_Y
      : useRungThieng || useThungLungTro || useBiaRungChay
        ? ACT2_Z4_FLOOR_Y
        : useThachCam
          ? THACH_CAM_FLOOR_Y
          : useThuyCung
            ? ACT2_Z3_ARENA_FLOOR_Y
            : useRungDuoc
              ? ACT2_Z3_SHRINE2_Y
              : useBenCoc
                ? ACT2_Z3_DRY_DECK_Y
                : useDinhNgapNuoc
                  ? ACT2_Z2_SHRINE2_Y
                  : useDauDe
                    ? ACT2_Z2_DRY_GROUND_Y
                    : useDienPhanXet
                      ? NAM_THIEN_ARENA_Y
                      : useShrine3
                        ? SHRINE3_Y
                        : GROUND_Y;
    const mapW = getMapWidth(spawnMap);
    this.currentMap = spawnMap;
    this.player = this.createInitialPlayer(true);
    this.player.x = spawnX;
    this.player.y = spawnGroundY - this.player.h;
    this.lastSafeLedgeX = this.player.x;
    this.lastSafeLedgeY = this.player.y;
    this.lastSafeLedgeMap = spawnMap;
    this.cameraX = Math.max(0, Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), spawnX - VIRTUAL_WIDTH * 0.42));
    this.cameraY = computeVerticalCameraTarget(spawnMap, spawnX, this.player.y + this.player.h / 2);
    this.enemies = this.createAllEnemies();
    this.replenishMapHerbs();
    this.projectiles = [];
    this.fireTrails = [];
    this.skyPillars = [];
    this.clearSoulOrbs();
    this.ghostLanternCooldowns.clear();
    this.fogGatesActive = false;
    this.zone3FogGatesActive = false;
    this.lyThietYFogGatesActive = false;
    this.thuyTinhFogGatesActive = false;
    this.thachCamFogGatesActive = false;
    this.chuXichViemFogGatesActive = false;
    this.mocVuongFogGatesActive = false;
    this.hacThachFogGatesActive = false;
    this.sonTinhFogGatesActive = false;
    this.doiTruongFogGatesActive = false;
    this.thietGiapFogGatesActive = false;
    this.arenaWaterElectrifiedTimer = 0;
    this.deathSlowMoTimer = 0;
    this.deathSequenceTimer = 0;
    this.phase = 'playing';
    this.combatTimer = 0;
    this.syncBgm();
    this.showToast(
      useRungThieng
        ? 'HỒI SINH TẠI LƯ HƯƠNG RỪNG THIÊNG'
        : useThungLungTro
          ? 'HỒI SINH TẠI LƯ HƯƠNG THUNG LŨNG TRO'
          : useBiaRungChay
            ? 'HỒI SINH TẠI LƯ HƯƠNG BÌA RỪNG CHÁY'
            : useThachCam
              ? 'HỒI SINH TẠI LƯ HƯƠNG THẠCH CẦM ĐỘNG'
              : useThuyCung
                ? 'HỒI SINH TẠI LƯ HƯƠNG THỦY CUNG'
                : useRungDuoc
                  ? 'HỒI SINH TẠI LƯ HƯƠNG RỪNG ĐƯỚC'
                  : useBenCoc
                    ? 'HỒI SINH TẠI LƯ HƯƠNG BẾN CỌC BẠCH ĐẰNG'
                    : useDinhNgapNuoc
                      ? 'HỒI SINH TẠI LƯ HƯƠNG ĐÌNH NGẬP NƯỚC'
                      : useDauDe
                        ? 'HỒI SINH TẠI LƯ HƯƠNG ĐẦU ĐÊ'
                        : useTanVien
                          ? 'HỒI SINH TẠI LƯ HƯƠNG ĐỀN TẢN VIÊN'
                          : useSuoiReu
                            ? 'HỒI SINH TẠI LƯ HƯƠNG SUỐI RÊU'
                            : useDienPhanXet
                              ? 'HỒI SINH TẠI LƯ HƯƠNG ĐIỆN PHÁN XÉT'
                              : useShrine3
                                ? 'HỒI SINH TẠI LƯ HƯƠNG CHÂN CỔNG TRỜI'
                                : useShrine2
                                  ? 'HỒI SINH TẠI LƯ HƯƠNG ĐẦU CẦU'
                                  : this.shrineLit
                                    ? 'HỒI SINH TẠI LƯ HƯƠNG'
                                    : 'HỒI SINH TẠI ĐÀI PHÁN XÉT',
      this.droppedSouls
        ? `Quay lại nơi tử trận để thu hồi ${this.droppedSouls.amount} Hồn Phách`
        : 'Sinh Lực và Bình Hồ Lô đã được phục hồi',
      'crimson',
    );
    this.syncBodyState();
    this.focusCanvas();
    this.pushHud();
  }

  public fullReset(startPlaying: boolean) {
    this.inventory = {
      hasLenhBai: false,
      hasChiaKhoaCauNaiHa: false,
      hasChiaKhoaNamThienMon: false,
      hasAnTinNamThienMon: false,
      hasVongCuongHuyetMa: false,
      hasSungHoaMai: false,
      hasThuyHanhPhu: false,
      ownedRangedWeapons: [],
      equippedRanged: null,
      hasBuaHoaNguc: false,
      ownedSpells: [],
      equippedSpells: [],
      equippedSpell: null,
      herbs: {
        bi_ngan: 0,
        bun_lanh: 0,
        tro_tan: 1,
        hoa_u_lan: 0,
        mat_dang: 0,
        thuy_lien_den: 0,
        re_da_ngan_nam: 0,
        suong_mu_thao: 0,
        huyet_duong_xi: 0,
        thao_duoc_bach_cot: 0,
      },
      steepedHerbs: [],
      consumables: {
        dan_hoan_hoi_khi: 0,
        bot_tro_ho_than: 0,
        huyet_dan_cap_toc: 0,
        linh_tuc_dan: 0,
        dan_giai_doc_hac_thuy: 0,
        linh_dan_cuong_can: 0,
        tu_linh_dan: 0,
        huyet_khi_tan: 0,
        thanh_tam_dan: 0,
        ho_mach_dan: 0,
        thanh_hon_tan: 0,
      },
      unlockedRecipes: [],
      bossAshes: {
        tan_tro_manh_ba: 0,
        tan_tro_huyet_ma: 0,
        tan_tro_nguu_ma: 0,
        tan_tro_thuy_tinh: 0,
        tan_tro_moc_vuong: 0,
        tan_tro_son_tinh: 0,
      },
      honPhach: 120,
      thanThiet: 0,
      upgradeMaterials: {
        than_thiet: 0,
        khoi_than_thiet_lon: 0,
        manh_than_thiet_co: 0,
        than_thiet_nguyen_khoi: 0,
        than_hong_ngan_nam: 0,
      },
      weaponLevel: 0,
      ownedWeapons: ['huyet_linh_dao'],
      equippedWeapon: 'huyet_linh_dao',
      weaponInfusions: {},
      ownedEmbers: [],
      unlockedEmbers: [],
      armorLevel: 0,
      ownedArmors: ['chien_bao_lam_son'],
      equippedArmor: 'chien_bao_lam_son',
      ringSlotsUnlocked: false,
      ownedRings: [],
      equippedRings: [null, null],
      manhBauRuou: 0,
      hatGiongCoThu: 0,
      gourdChargeUpgrades: 0,
      gourdPotencyUpgrades: 0,
      itemUpgrades: {
        huyet_linh_dao: 0,
        chien_bao_lam_son: 0,
      },
      attributes: createInitialAttributes(),
    };
    this.selectedConsumable = null;
    this.firstQuySaiShardDropped = false;
    this.savedWorldState = undefined;
    this.currentMap = 'main';
    this.cameraX = 0;
    this.cameraY = 0;
    this.cameraZoom = 1;
    this.cutsceneShockwaveTimer = 0;
    this.gateUnlocked = false;
    this.gateOpenProgress = 0;
    this.bridgeGateUnlocked = false;
    this.bridgeGateOpenProgress = 0;
    this.upperBridgeGateUnlocked = false;
    this.upperBridgeGateOpenProgress = 0;
    this.namThienGateUnlocked = false;
    this.namThienGateOpenProgress = 0;
    this.watchtowerLeverPulled = false;
    this.pit2LeverPulled = false;
    this.chestOpened = false;
    this.shrineLit = false;
    this.shrine2Lit = false;
    this.shrine3Lit = false;
    this.shrineDienPhanXetLit = false;
    this.shrineDienPhanXetWaveTimer = 0;
    this.shrineSuoiReuLit = false;
    this.shrineTanVienLit = false;
    this.shrineDauDeLit = false;
    this.shrineDauDeWaveTimer = 0;
    this.shrineDinhNgapNuocLit = false;
    this.shrineDinhNgapNuocWaveTimer = 0;
    this.shrineBenCocLit = false;
    this.shrineBenCocWaveTimer = 0;
    this.shrineRungDuocLit = false;
    this.shrineRungDuocWaveTimer = 0;
    this.shrineThuyCungLit = false;
    this.shrineThuyCungWaveTimer = 0;
    this.shrineThachCamLit = false;
    this.shrineThachCamWaveTimer = 0;
    this.shrineBiaRungChayLit = false;
    this.shrineBiaRungChayWaveTimer = 0;
    this.shrineThungLungTroLit = false;
    this.shrineThungLungTroWaveTimer = 0;
    this.shrineRungThiengLit = false;
    this.shrineRungThiengWaveTimer = 0;
    this.shrineMoCoLit = false;
    this.shrineMoCoWaveTimer = 0;
    this.shrineChanDocTanVienLit = false;
    this.shrineChanDocTanVienWaveTimer = 0;
    this.shrineThemCoDienLit = false;
    this.shrineThemCoDienWaveTimer = 0;
    this.shrineDauThonLit = false;
    this.shrineDauThonWaveTimer = 0;
    this.shrineNgoaiViLit = false;
    this.shrineNgoaiViWaveTimer = 0;
    this.shrinePhaoDaiLit = false;
    this.shrinePhaoDaiWaveTimer = 0;
    this.doiTruongHoaMaiDefeated = false;
    this.doiTruongFogGatesActive = false;
    this.thietGiapThuThanhDefeated = false;
    this.thietGiapFogGatesActive = false;
    this.ducTriQuestState = 'not_started';
    this.huyHoangQuestState = 'not_started';
    this.leThanhHaDuelWon = false;
    this.leThanhHaQuestStarted = false;
    this.hasCongThanhCoKey = false;
    this.act3Entered = false;
    this.shrineEmergeTimers = {};
    this.thachCamDongUnsealed = false;
    this.macThanhAmDefeated = false;
    this.thachCamFogGatesActive = false;
    this.lyThietYDefeated = false;
    this.lyThietYFogGatesActive = false;
    this.hacThachDefeated = false;
    this.hacThachFogGatesActive = false;
    this.sonTinhDefeated = false;
    this.sonTinhIntroSeen = false;
    this.sonTinhFogGatesActive = false;
    this.z5ShortcutUnlocked = false;
    this.jukeboxTrack = null;
    this.tramThuyDrawbridgeDropped = false;
    this.tramThuySluiceOpen = false;
    this.tramThuySluiceProgress = 0;
    this.bachDangShortcutDropped = false;
    this.rungThiengShortcutDropped = false;
    this.ferrymanMet = false;
    this.winchAmbushSpawned = false;
    this.act2Unlocked = false;
    this.daoSiMet = false;
    this.visitedAreaBanners.clear();
    this.areaBanner = null;
    this.skyRiftAlpha = 0;
    this.activeShrineId = 'bo_song_vong_xuyen';
    this.manhBaDefeated = false;
    this.duoBossDefeated = false;
    this.huyetMaDefeated = false;
    this.tranHacThuyDefeated = false;
    this.thuyTinhDefeated = false;
    this.thuyTinhIntroSeen = false;
    this.thuyTinhFogGatesActive = false;
    this.chuXichViemDefeated = false;
    this.chuXichViemFogGatesActive = false;
    this.mocVuongDefeated = false;
    this.mocVuongFogGatesActive = false;
    this.arenaWaterElectrifiedTimer = 0;
    this.arenaShockTickCooldown = 0;
    this.blacksmithTalked = false;
    this.knightQuestState = 'not_started';
    this.oldManMet = false;
    this.fogGatesActive = false;
    this.zone3FogGatesActive = false;
    this.isMemoryRematch = false;
    this.memoryBossId = null;
    this.memorySnapshot = null;
    this.unlockedShrines = ['dai_phan_xet'];
    this.teleportFadeTimer = 0;
    this.teleportTarget = null;
    this.teleportSwitched = false;
    this.doorFadeTimer = 0;
    this.pendingDoorway = null;
    this.doorSwitched = false;
    this.deathSlowMoTimer = 0;
    this.deathSequenceTimer = 0;
    this.droppedSouls = null;
    this.ghostLanternCooldowns.clear();
    this.bellSwingPhases.clear();
    this.fireTrails = [];
    this.skyPillars = [];
    this.z4ShrineKeeperState = 'not_started';
    this.z4HasNgocBoiTranSon = false;
    this.z4WaterChannelOpened = false;
    this.z4BurnableWallBroken = false;
    this.z4TombWallBroken = false;
    this.z4BaoQuyenState = 'not_started';
    this.z4HasKhacMinhRelics = false;
    this.z4BellsCleared = [];
    this.z4BellRewardClaimed = false;
    this.minhDucCompanionAccepted = false;
    this.moCoCrossbowTimers.clear();
    this.activeCompanion = null;
    this.pendingSummonId = null;
    this.resetZone4EphemeralHazards();
    this.pickupBanner = null;
    this.pickupBannerTimer = 0;
    this.runElapsedSec = 0;
    this.combatTimer = 0;
    this.stats = { kills: 0, perfectDeflects: 0, perfectDodges: 0 };
    this.shrineWaveTimer = 0;
    this.shrine2WaveTimer = 0;
    this.shrine3WaveTimer = 0;
    this.shrineSuoiReuWaveTimer = 0;
    this.shrineTanVienWaveTimer = 0;
    this.perfectDodgeFlashTimer = 0;
    this.items = createInitialWorldItems();
    this.projectiles = [];
    this.clearSoulOrbs();
    this.enemies = this.createAllEnemies(true);
    this.player = this.createInitialPlayer(startPlaying);
    this.dialogue = startPlaying
      ? {
          speaker: OPENING_DIALOGUE.speaker,
          lines: OPENING_DIALOGUE.lines,
          index: 0,
          active: true,
        }
      : null;
    this.phase = startPlaying ? 'playing' : 'title';
    this.syncBgm();
    this.syncBodyState();
    if (startPlaying) this.focusCanvas();
    this.pushHud();
  }

  public advanceDialogue() {
    if (!this.dialogue || !this.dialogue.active) return;
    if (this.dialogue.index + 1 < this.dialogue.lines.length) {
      this.dialogue.index += 1;
    } else if (this.dialogue.choices && this.dialogue.choices.length > 0) {
      // Wait for explicit player choice button selection on final choice line
      return;
    } else {
      this.dialogue.active = false;
      if (this.pendingTutorialAfterDialogue) {
        const nextTut = this.pendingTutorialAfterDialogue;
        this.pendingTutorialAfterDialogue = null;
        this.triggerTutorial(nextTut);
        return;
      }
    }
    this.focusCanvas();
    this.pushHud();
  }

  public selectDialogueChoice(choiceId: string) {
    this.sound.unlock();
    if (!this.dialogue || !this.dialogue.active) return;
    if (choiceId === 'minh_duc_accept') {
      this.minhDucCompanionAccepted = true;
      this.sound.playShrineKindle();
      this.sound.playBronzeBellChime();
      this.dialogue = {
        speaker: 'QUAN VÕ MINH ĐỨC (XỨ HÀ BẮC)',
        lines: MINH_DUC_ACCEPT_LINES,
        index: 0,
        active: true,
      };
      this.showToast(
        'ĐÃ KẾT NGHĨA ĐỒNG HÀNH — QUAN VÕ MINH ĐỨC',
        'Ấn Triệu Hồi màu vàng của Minh Đức đã xuất hiện trước các đấu trường đại trùm!',
        'gold',
      );
      this.saveProgress();
      this.focusCanvas();
      this.pushHud();
      return;
    }
    if (choiceId === 'minh_duc_decline') {
      this.sound.playPickup();
      this.dialogue = {
        speaker: 'QUAN VÕ MINH ĐỨC (XỨ HÀ BẮC)',
        lines: MINH_DUC_DECLINE_LINES,
        index: 0,
        active: true,
      };
      this.focusCanvas();
      this.pushHud();
      return;
    }
    if (choiceId === 'le_thanh_ha_accept_duel') {
      this.sound.playBladeDraw();
      this.leThanhHaQuestStarted = true;
      const lth = this.enemies.find(
        (en) => en.mapId === 'act3_ngoai_vi' && en.type === 'le_thanh_ha' && en.state !== 'dead',
      );
      if (lth) {
        lth.duelSparring = true;
        lth.duelYielded = false;
        lth.isBoss = true;
        lth.hp = lth.maxHp;
        lth.trailHp = lth.maxHp;
        lth.posture = 0;
        lth.state = 'chase';
        lth.stateTimer = 0.45;
      }
      this.dialogue = null;
      this.showToast(
        'TỶ THÍ KIẾM ĐẠO — LÊ THANH HÀ',
        'Đường kiếm giao phong bắt đầu! Giữ vững Định Lực để phản kích!',
        'crimson',
      );
      this.syncBgm();
      this.focusCanvas();
      this.pushHud();
      return;
    }
    if (choiceId === 'le_thanh_ha_decline_duel') {
      this.sound.playPickup();
      this.dialogue = null;
      this.focusCanvas();
      this.pushHud();
      return;
    }
    this.dismissDialogue();
  }

  public dismissDialogue() {
    if (this.dialogue) {
      this.dialogue.active = false;
    }
    if (this.pendingTutorialAfterDialogue) {
      const nextTut = this.pendingTutorialAfterDialogue;
      this.pendingTutorialAfterDialogue = null;
      this.triggerTutorial(nextTut);
      return;
    }
    this.focusCanvas();
    this.pushHud();
  }

  public toggleMute() {
    this.sound.setMuted(!this.sound.muted);
    this.pushHud();
  }

  public toggleBgmMute() {
    this.sound.unlock();
    this.sound.toggleBgmMute();
    this.pushHud();
  }

  public cycleBgmVolume() {
    this.sound.unlock();
    this.sound.cycleBgmVolume();
    this.pushHud();
  }

  public focusCanvas() {
    try {
      if (document.activeElement instanceof HTMLElement && document.activeElement !== this.canvas) {
        document.activeElement.blur();
      }
      this.canvas.focus({ preventScroll: true });
    } catch {
      // ignore focus exceptions in restricted sandboxes
    }
  }

  private syncBodyState() {
    const mapped =
      this.phase === 'title'
        ? 'title'
        : this.phase === 'playing'
          ? 'playing'
        : this.phase === 'gameover' ||
            this.phase === 'victory' ||
            this.phase === 'memory_defeat' ||
            this.phase === 'memory_victory'
          ? 'gameover'
          : 'paused';
    document.body.dataset.state = mapped;
  }

  private clearInputs() {
    this.held.clear();
    this.justPressed.clear();
    this.mouseLeftHeld = false;
    this.mouseRightHeld = false;
    this.virtualMoveDir = 0;
    this.virtualDeflectHeld = false;
    this.virtualAttackHeld = false;
  }

  private showToast(title: string, subtitle: string, tone: ToastNotice['tone']) {
    this.toast = { id: this.toastSeq++, title, subtitle, tone };
    this.toastTimer = 3.4;
  }

  private showPickupBanner(
    itemId: InspectItemId,
    name: string,
    quantity: number,
    category: string,
    effect: string,
    tone: PickupBanner['tone'],
  ) {
    this.pickupBanner = {
      id: this.pickupBannerSeq++,
      itemId,
      name,
      quantityText: `x${quantity}`,
      category,
      description: effect,
      tone,
    };
    this.pickupBannerTimer = 2.5;
  }

  public dismissPickupBanner() {
    if (this.pickupBanner !== null || this.pickupBannerTimer > 0) {
      this.pickupBanner = null;
      this.pickupBannerTimer = 0;
      this.pushHud();
    }
  }

  private clearSoulOrbs() {
    for (let i = 0; i < this.soulOrbs.length; i++) {
      this.soulOrbs[i].active = false;
    }
    this.soulOrbCursor = 0;
  }

  private clearTransientPools() {
    for (let i = 0; i < this.waterRipples.length; i++) {
      this.waterRipples[i].active = false;
    }
    this.waterRippleCursor = 0;
    for (let i = 0; i < this.particles.length; i++) {
      this.particles[i].active = false;
    }
    this.particleCursor = 0;
    for (let i = 0; i < this.floatingTexts.length; i++) {
      this.floatingTexts[i].active = false;
    }
    this.floatTextCursor = 0;
    for (let i = 0; i < this.afterimages.length; i++) {
      this.afterimages[i].active = false;
    }
    this.afterimageCursor = 0;
  }

  // --- INPUT HANDLERS ---

  private handleKeyDown = (e: KeyboardEvent) => {
    const code = e.code;

    if (this.phase === 'title') {
      if (code === 'Enter' || code === 'Space') {
        e.preventDefault();
        this.startGame();
      }
      return;
    }

    if (this.phase === 'cutscene') {
      if (code === 'Space' || code === 'Escape') {
        e.preventDefault();
        this.skipCutscene();
      } else if (code === 'KeyE' || code === 'Enter') {
        e.preventDefault();
        this.advanceCutscene();
      }
      return;
    }

    if (this.phase === 'tutorial') {
      if (code === 'Escape' || code === 'Enter') {
        e.preventDefault();
        this.dismissTutorial();
      }
      return;
    }

    if (this.phase === 'statue') {
      if (code === 'Escape' || code === 'KeyE') {
        e.preventDefault();
        this.closeStatueModal();
      }
      return;
    }

    if (this.phase === 'summon_confirm') {
      if (code === 'Escape') {
        e.preventDefault();
        this.cancelSummonCompanion();
      } else if (code === 'KeyE' || code === 'Enter') {
        e.preventDefault();
        this.confirmSummonCompanion();
      }
      return;
    }

    // Prevent browser default Tab / Space scroll during play
    if (code === 'Tab' || code === 'Space' || code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight') {
      e.preventDefault();
    }

    if (e.repeat) return;

    if (code === 'KeyI' || code === 'Tab' || code === 'KeyB') {
      if (this.phase === 'playing' || this.phase === 'inventory') {
        this.toggleInventory();
      }
      return;
    }

    if (code === 'Escape' || code === 'KeyP') {
      if (
        this.phase !== 'gameover' &&
        this.phase !== 'victory' &&
        this.phase !== 'memory_defeat' &&
        this.phase !== 'memory_victory'
      ) {
        this.togglePause();
      }
      return;
    }

    if (code === 'KeyM') {
      this.toggleMute();
      return;
    }

    if (this.phase !== 'playing') return;

    // First movement/jump press after intro cutscene shows the Movement & Double-Jump tutorial card once
    if (
      !this.seenTutorials.has('movement') &&
      (code === 'KeyA' ||
        code === 'KeyD' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight' ||
        code === 'Space' ||
        code === 'KeyW' ||
        code === 'ArrowUp')
    ) {
      this.triggerTutorial('movement');
      return;
    }

    this.held.add(code);
    this.justPressed.add(code);

    // Input buffering for responsive Soulslike feel
    if (code === 'KeyW' || code === 'Space' || code === 'ArrowUp') {
      this.player.jumpBufferTimer = 0.12;
    }
    if (code === 'KeyJ') {
      this.player.attackBufferTimer = 0.14;
      this.player.heavyChargeHoldTimer = 0;
    }
    if (code === 'KeyU') {
      this.player.heavyAttackBufferTimer = 0.16;
    }
    if (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'KeyL') {
      this.player.dashBufferTimer = 0.12;
    }
    if (code === 'KeyK') {
      this.tryStartDeflect();
    }
    if (code === 'KeyR') {
      this.tryDrinkGourd();
    }
    if (code === 'KeyE') {
      this.tryInteract();
    }
    if (code === 'KeyF') {
      this.tryStartGrapple();
    }
    if (code === 'KeyQ') {
      if (
        this.inventory.equippedRanged ||
        (this.inventory.ownedRangedWeapons?.length ?? 0) > 0 ||
        this.inventory.hasSungHoaMai
      ) {
        this.tryFireFlintlock();
      } else {
        this.tryStartGrapple();
      }
    }
    if (code === 'KeyC' || code === 'Digit3') {
      this.tryCastSpell();
    }
    if (code === 'Digit4') {
      this.cycleSpell();
    }
    if (code === 'Digit1') {
      this.useActiveQuickItem();
    }
    if (code === 'Digit2') {
      this.cycleQuickItem();
    }
  };

  public fireFlintlock() {
    if (this.phase !== 'playing') return;
    this.sound.unlock();
    this.tryFireFlintlock();
  }

  public castSpell() {
    if (this.phase !== 'playing') return;
    this.sound.unlock();
    this.tryCastSpell();
  }

  public drinkGourd() {
    if (this.phase !== 'playing') return;
    this.sound.unlock();
    this.tryDrinkGourd();
  }

  // --- SIMULTANEOUS MULTI-TOUCH VIRTUAL INPUT BRIDGE ---
  public setVirtualAxis(dir: -1 | 0 | 1) {
    this.sound.unlock();
    if (this.phase !== 'playing') {
      this.virtualMoveDir = 0;
      return;
    }
    if (dir !== 0 && !this.seenTutorials.has('movement')) {
      this.triggerTutorial('movement');
      this.virtualMoveDir = 0;
      return;
    }
    this.virtualMoveDir = dir;
  }

  public triggerVirtualJump(pressed: boolean) {
    this.sound.unlock();
    if (this.phase !== 'playing') return;
    if (pressed) {
      if (!this.seenTutorials.has('movement')) {
        this.triggerTutorial('movement');
        return;
      }
      this.player.jumpBufferTimer = 0.12;
    } else if (this.player.vy < -85) {
      this.player.vy *= 0.48;
    }
  }

  public triggerVirtualAttack(pressed: boolean) {
    this.sound.unlock();
    if (this.phase !== 'playing') {
      this.virtualAttackHeld = false;
      return;
    }
    if (pressed) {
      this.virtualAttackHeld = true;
      this.player.attackBufferTimer = 0.14;
      this.player.heavyChargeHoldTimer = 0;
    } else {
      this.virtualAttackHeld = false;
    }
  }

  public triggerVirtualHeavyAttack() {
    this.sound.unlock();
    if (this.phase !== 'playing') return;
    this.player.heavyAttackBufferTimer = 0.16;
  }

  public triggerVirtualDeflect(pressed: boolean) {
    this.sound.unlock();
    if (this.phase !== 'playing') {
      this.virtualDeflectHeld = false;
      return;
    }
    if (pressed) {
      this.virtualDeflectHeld = true;
      this.tryStartDeflect();
    } else {
      this.virtualDeflectHeld = false;
    }
  }

  public triggerVirtualDash() {
    this.sound.unlock();
    if (this.phase !== 'playing') return;
    this.player.dashBufferTimer = 0.12;
  }

  public triggerVirtualGrapple() {
    this.sound.unlock();
    if (this.phase !== 'playing') return;
    this.tryStartGrapple();
  }

  public triggerVirtualInteract() {
    this.sound.unlock();
    if (this.phase === 'cutscene') {
      this.advanceCutscene();
      return;
    }
    if (this.phase === 'statue') {
      this.closeStatueModal();
      return;
    }
    if (this.phase === 'summon_confirm') {
      this.confirmSummonCompanion();
      return;
    }
    if (this.phase !== 'playing') return;
    if (this.dialogue?.active) {
      this.advanceDialogue();
      return;
    }
    this.tryInteract();
  }

  private tryFireFlintlock() {
    const p = this.player;
    const activeRanged: RangedWeaponId | null =
      this.inventory.equippedRanged ??
      (this.inventory.ownedRangedWeapons && this.inventory.ownedRangedWeapons.length > 0
        ? this.inventory.ownedRangedWeapons[0]
        : this.inventory.hasSungHoaMai
          ? 'sung_hoa_mai'
          : null);
    if (!activeRanged) return;
    if (
      p.gunCooldown > 0 ||
      p.action === 'dead' ||
      p.action === 'hurt' ||
      p.action === 'guard_break' ||
      p.action === 'incense' ||
      p.action === 'grapple'
    ) {
      return;
    }
    const rDef = RANGED_WEAPON_DEFINITIONS[activeRanged] ?? RANGED_WEAPON_DEFINITIONS.sung_hoa_mai;
    const manaCost = rDef.manaCost ?? GUN_MANA_COST;
    if (p.mana < manaCost) {
      this.sound.playLockedRattle();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 12, `THIẾU LINH LỰC (${manaCost})`, '#7aaeff');
      return;
    }
    p.mana = Math.max(0, p.mana - manaCost);
    p.gunCooldown = rDef.cooldown ?? GUN_COOLDOWN_SEC;
    this.playerPunishSignalTimer = 1.25;
    p.equippedRanged = activeRanged;
    p.rangedAimTimer = rDef.rangedKind === 'flintlock' ? 0.24 : 0.36;
    p.muzzleFlashTimer = rDef.rangedKind === 'bow' ? 0 : 0.16;

    const shotStats = getRangedShotDamage(activeRanged, this.inventory.attributes);
    const muzzleX = p.x + p.w / 2 + p.facing * (rDef.rangedKind === 'arquebus' ? 18 : 14);
    const muzzleY = p.y + 10;

    if (rDef.rangedKind === 'bow') {
      this.sound.playSlash(1);
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.12);
    } else if (rDef.rangedKind === 'arquebus') {
      this.sound.playGunshot(true);
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.42);
      p.vx -= p.facing * 48; // Heavy arquebus shoulder recoil!
    } else {
      this.sound.playGunshot(false);
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.22);
    }

    const shotCount = rDef.projectileCount ?? 1;
    for (let s = 0; s < shotCount; s++) {
      const spreadY = shotCount > 1 ? (s === 0 ? -3 : 3) : 0;
      const spreadVy = shotCount > 1 ? (s === 0 ? -24 : 20) : 0;
      const launchVy = rDef.rangedKind === 'bow' ? -52 + spreadVy : spreadVy;
      const projW = rDef.projectileKind === 'heavy_slug' ? 10 : rDef.rangedKind === 'bow' ? 16 : 10;
      const projH = rDef.projectileKind === 'heavy_slug' ? 8 : 4;
      this.projectiles.push({
        id: `ranged_${this.projectileSeq++}`,
        kind: rDef.projectileKind,
        mapId: this.currentMap,
        x: muzzleX - projW / 2,
        y: muzzleY - projH / 2 + spreadY,
        vx: p.facing * rDef.projectileSpeed,
        vy: launchVy,
        w: projW,
        h: projH,
        damage: shotStats.damage,
        postureDamage: shotStats.postureDamage,
        reflected: true,
        piercing: Boolean(rDef.piercing),
        hitIds: rDef.piercing ? [] : undefined,
        gravity: rDef.projectileGravity,
        knockback: rDef.knockback,
        canGunParry: rDef.canGunParry,
        ownerEnemyId: 'player',
        life: rDef.rangedKind === 'bow' ? 1.25 : 0.88,
        maxLife: rDef.rangedKind === 'bow' ? 1.25 : 0.88,
      });
    }

    const particleCount = rDef.rangedKind === 'arquebus' ? 18 : rDef.rangedKind === 'bow' ? 5 : 10;
    for (let k = 0; k < particleCount; k++) {
      this.spawnParticle(
        muzzleX,
        muzzleY,
        p.facing * (40 + Math.random() * (rDef.rangedKind === 'arquebus' ? 130 : 90)),
        (Math.random() - 0.5) * (rDef.rangedKind === 'arquebus' ? 62 : 36),
        0.24 + Math.random() * 0.22,
        rDef.rangedKind === 'arquebus' && k % 2 === 0 ? 3 : 2,
        rDef.rangedKind === 'bow'
          ? k % 2 === 0
            ? '#e8dcc4'
            : '#a7f3d0'
          : k % 3 === 0
            ? '#fff5cc'
            : k % 3 === 1
              ? '#ff9d3b'
              : '#9ca3af',
        rDef.rangedKind === 'arquebus' ? -15 : 30,
        rDef.rangedKind === 'arquebus' && k % 3 === 2 ? 'ash' : 'spark',
      );
    }
    this.pushHud();
  }

  private tryCastSpell() {
    const p = this.player;
    const spellId: SpellId | null =
      this.inventory.equippedSpell ??
      (this.inventory.equippedSpells && this.inventory.equippedSpells.length > 0
        ? this.inventory.equippedSpells[0]
        : this.inventory.ownedSpells && this.inventory.ownedSpells.length > 0
          ? this.inventory.ownedSpells[0]
          : this.inventory.hasBuaHoaNguc
            ? 'bua_hoa_nguc'
            : null);
    if (!spellId) return;
    if (!this.inventory.equippedSpell) {
      this.inventory.equippedSpell = spellId;
    }
    if (
      p.spellCooldown > 0 ||
      p.action === 'dead' ||
      p.action === 'hurt' ||
      p.action === 'guard_break' ||
      p.action === 'incense' ||
      p.action === 'grapple'
    ) {
      return;
    }
    const def = SPELL_DEFINITIONS[spellId];
    const spellReq = meetsSpellRequirements(spellId, this.inventory.attributes);
    if (!spellReq.ok) {
      this.sound.playLockedRattle();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'CHƯA ĐỦ LINH CĂN', '#ff6b6b');
      for (let k = 0; k < 8; k++) {
        this.spawnParticle(
          p.x + p.w / 2 + (Math.random() - 0.5) * 14,
          p.y + 8 + (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 34,
          -18 - Math.random() * 26,
          0.32,
          2,
          k % 2 === 0 ? '#9ca3af' : '#ef4444',
          -6,
          'ash',
        );
      }
      return;
    }
    if (p.mana < def.manaCost) {
      this.sound.playLockedRattle();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 12, 'THIẾU LINH LỰC', '#7aaeff');
      return;
    }
    p.mana = Math.max(0, p.mana - def.manaCost);
    p.spellCooldown = def.cooldown;
    this.playerPunishSignalTimer = 1.25;
    this.sound.playSpellCast();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.3);

    const spellDmg = getSpellDamage(
      spellId,
      this.inventory.attributes,
      p.activeBuffs,
      this.inventory.equippedRings,
    );
    const castX = p.x + p.w / 2 + p.facing * 12;
    const castY = p.y + 8;

    if (spellId === 'bua_hoa_nguc') {
      this.projectiles.push({
        id: `talisman_${this.projectileSeq++}`,
        kind: 'hellfire_talisman',
        mapId: this.currentMap,
        x: castX - 9,
        y: castY - 6,
        vx: p.facing * 315,
        vy: 0,
        w: 20,
        h: 14,
        damage: spellDmg,
        postureDamage: def.postureDamage,
        reflected: true,
        piercing: true,
        hitIds: [],
        ownerEnemyId: 'player',
        life: 1.45,
        maxLife: 1.45,
      });
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'BÙA HỎA NGỤC!', '#ff6a2b');
      for (let k = 0; k < 14; k++) {
        this.spawnParticle(
          castX,
          castY,
          p.facing * (30 + Math.random() * 80),
          (Math.random() - 0.5) * 55,
          0.34,
          2,
          k % 2 === 0 ? '#ffd878' : '#ff3824',
          -20,
          'ember',
        );
      }
    } else if (spellId === 'bua_vong_tinh') {
      this.projectiles.push({
        id: `mist_${this.projectileSeq++}`,
        kind: 'forget_mist_wave',
        mapId: this.currentMap,
        x: castX - 14,
        y: castY - 12,
        vx: p.facing * 245,
        vy: 0,
        w: 32,
        h: 24,
        damage: spellDmg,
        postureDamage: def.postureDamage,
        reflected: true,
        piercing: true,
        hitIds: [],
        ownerEnemyId: 'player',
        life: 1.55,
        maxLife: 1.55,
      });
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'BÙA VONG TÌNH!', '#34d399');
    } else if (spellId === 'hoa_nguc_xung_kich') {
      p.vx = p.facing * 320;
      p.invulnTimer = Math.max(p.invulnTimer, 0.32);
      this.projectiles.push({
        id: `flamedash_${this.projectileSeq++}`,
        kind: 'flame_dash_wave',
        mapId: this.currentMap,
        x: castX - 12,
        y: p.y + 4,
        vx: p.facing * 365,
        vy: 0,
        w: 34,
        h: 20,
        damage: spellDmg,
        postureDamage: def.postureDamage,
        reflected: true,
        piercing: true,
        hitIds: [],
        ownerEnemyId: 'player',
        life: 0.72,
        maxLife: 0.72,
      });
      this.sound.playFireBreath();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'HỎA NGỤC XUNG KÍCH!', '#fb923c');
    } else if (spellId === 'thien_loi_giang_the') {
      let targetX = p.x + p.w / 2 + p.facing * 120;
      let targetY = p.y + p.h;
      let bestDist = 280;
      for (const e of this.enemies) {
        if (e.mapId !== this.currentMap || e.state === 'dead' || e.state === 'dying') continue;
        const dx = e.x + e.w / 2 - (p.x + p.w / 2);
        const dist = Math.abs(dx);
        if (dist < bestDist && Math.abs(e.y - p.y) < 150) {
          bestDist = dist;
          targetX = e.x + e.w / 2;
          targetY = e.y + e.h;
        }
      }
      this.projectiles.push({
        id: `thunder_${this.projectileSeq++}`,
        kind: 'sky_thunder_bolt',
        mapId: this.currentMap,
        x: targetX - 18,
        y: targetY - 190,
        vx: 0,
        vy: 0,
        w: 36,
        h: 196,
        damage: spellDmg,
        postureDamage: def.postureDamage,
        reflected: true,
        piercing: true,
        hitIds: [],
        ownerEnemyId: 'player',
        life: 0.34,
        maxLife: 0.34,
      });
      this.sound.playThunderStrike();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.58);
      this.spawnFloatingText(targetX, targetY - 52, 'THIÊN LÔI GIÁNG THẾ!', '#facc15');
    } else if (spellId === 'thuy_long_cuong_no') {
      this.projectiles.push({
        id: `wdragon_${this.projectileSeq++}`,
        kind: 'player_water_dragon',
        mapId: this.currentMap,
        x: castX - 18,
        y: p.y - 6,
        vx: p.facing * 290,
        vy: 0,
        w: 44,
        h: 30,
        damage: spellDmg,
        postureDamage: def.postureDamage,
        reflected: true,
        piercing: true,
        knockback: 135,
        hitIds: [],
        ownerEnemyId: 'player',
        life: 1.5,
        maxLife: 1.5,
      });
      this.sound.playTsunamiRoar();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.52);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 18, 'THỦY LONG CUỒNG NỘ!', '#22d3ee');
      for (let k = 0; k < 18; k++) {
        this.spawnParticle(
          castX,
          castY,
          p.facing * (40 + Math.random() * 110),
          (Math.random() - 0.5) * 70,
          0.4,
          2,
          k % 2 === 0 ? '#22d3ee' : '#e0f2fe',
          40,
          'spark',
        );
      }
    } else if (spellId === 'kim_cang_phu') {
      // Kim Cang Hộ Thể Phù — Taoist Golden-Bell Ward: reduces incoming damage & bolsters poise!
      const duration = 14;
      const existing = p.activeBuffs.find((b) => b.effectId === 'kim_cang_phu');
      if (existing) {
        existing.remaining = duration;
        existing.duration = duration;
        existing.physicalDefenseDelta = 0.28;
        existing.poiseProtection = true;
        existing.postureDamageMult = 0.7;
      } else {
        p.activeBuffs.push({
          herbId: 'tro_tan',
          effectId: 'kim_cang_phu',
          label: 'Kim Cang Hộ Thể',
          remaining: duration,
          duration,
          physicalDefenseDelta: 0.28,
          poiseProtection: true,
          postureDamageMult: 0.7,
        });
      }
      this.sound.playDeflectClang(true);
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 18, 'KIM CANG HỘ THỂ!', '#f5c762');
      for (let k = 0; k < 20; k++) {
        const ang = (Math.PI * 2 * k) / 20;
        this.spawnParticle(
          p.x + p.w / 2 + Math.cos(ang) * 14,
          p.y + p.h * 0.5 + Math.sin(ang) * 16,
          Math.cos(ang) * 38,
          Math.sin(ang) * 38 - 18,
          0.48,
          2,
          k % 2 === 0 ? '#fde047' : '#f59e0b',
          -12,
          'spark',
        );
      }
    } else if (spellId === 'than_hanh_phu') {
      // Thần Hành Phong Phù — Folk Wind-Stride Talisman: boosts move speed, dodge agility & stamina recovery!
      const duration = 14;
      const existing = p.activeBuffs.find((b) => b.effectId === 'than_hanh_phu');
      if (existing) {
        existing.remaining = duration;
        existing.duration = duration;
        existing.moveSpeedMult = 1.28;
        existing.dodgeAgilityMult = 1.24;
        existing.staminaRegenMult = 1.45;
      } else {
        p.activeBuffs.push({
          herbId: 're_da_ngan_nam',
          effectId: 'than_hanh_phu',
          label: 'Thần Hành Phong',
          remaining: duration,
          duration,
          moveSpeedMult: 1.28,
          dodgeAgilityMult: 1.24,
          staminaRegenMult: 1.45,
        });
      }
      this.sound.playDash();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 18, 'THẦN HÀNH PHONG PHÙ!', '#34d399');
      for (let k = 0; k < 16; k++) {
        this.spawnParticle(
          p.x + p.w / 2 + (Math.random() - 0.5) * 18,
          p.y + p.h - 4 - Math.random() * 14,
          -p.facing * (45 + Math.random() * 85),
          -14 - Math.random() * 28,
          0.42,
          2,
          k % 2 === 0 ? '#6ee7b7' : '#ecfdf5',
          -18,
          'spirit',
        );
      }
    } else if (spellId === 'tran_ta_chu') {
      // Trấn Tà Chu Sa Chú — Blazing Vermilion Cinnabar Seal: heavy Posture damage & banishes Âm Linh / Oan Hồn!
      this.projectiles.push({
        id: `cinnabar_${this.projectileSeq++}`,
        kind: 'player_cinnabar_seal',
        mapId: this.currentMap,
        x: castX - 11,
        y: castY - 10,
        vx: p.facing * 355,
        vy: 0,
        w: 24,
        h: 22,
        damage: spellDmg,
        postureDamage: def.postureDamage,
        reflected: true,
        piercing: true,
        hitIds: [],
        ownerEnemyId: 'player',
        life: 1.35,
        maxLife: 1.35,
      });
      this.sound.playDeflectClang(false);
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.34);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 18, 'TRẤN TÀ CHU SA CHÚ!', '#f87171');
      for (let k = 0; k < 16; k++) {
        this.spawnParticle(
          castX,
          castY,
          p.facing * (40 + Math.random() * 95),
          (Math.random() - 0.5) * 65,
          0.36,
          2,
          k % 2 === 0 ? '#ef4444' : '#fde047',
          -10,
          'ember',
        );
      }
    } else if (spellId === 'thach_cam_chan_hon') {
      // Thạch Cầm Chấn Hồn Khúc — Twin radial lithophone shockwaves pushing enemies back, heavy posture dmg, cleanses Hắc Thủy!
      p.hacThuyCorrosionTimer = 0;
      const centerX = p.x + p.w / 2;
      for (const waveDir of [-1, 1] as const) {
        this.projectiles.push({
          id: `acoustic_burst_${this.projectileSeq++}`,
          kind: 'player_acoustic_burst',
          mapId: this.currentMap,
          x: centerX - 18 + waveDir * 10,
          y: p.y - 10,
          vx: waveDir * 295,
          vy: 0,
          w: 36,
          h: 38,
          damage: spellDmg,
          postureDamage: def.postureDamage,
          reflected: true,
          piercing: true,
          knockback: 185,
          hitIds: [],
          ownerEnemyId: 'player',
          life: 0.72,
          maxLife: 0.72,
        });
      }
      this.sound.playLithophoneNote(4, 1.0);
      this.sound.playLithophoneNote(7, 0.85);
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.48);
      this.spawnFloatingText(centerX, p.y - 20, 'THẠCH CẦM CHẤN HỒN KHÚC!', '#2dd4bf');
      for (let k = 0; k < 24; k++) {
        const ang = (Math.PI * 2 * k) / 24;
        this.spawnParticle(
          centerX,
          p.y + p.h * 0.5,
          Math.cos(ang) * (75 + Math.random() * 55),
          Math.sin(ang) * 45,
          0.42,
          2,
          k % 2 === 0 ? '#5eead4' : '#fde047',
          0,
          'spark',
        );
      }
    } else if (spellId === 'thanh_tam_tinh_thuy') {
      // Thanh Tâm Tĩnh Thủy Khúc — Purifies all afflictions and restores abundant jade Mana!
      p.hacThuyCorrosionTimer = 0;
      p.quenLangTimer = 0;
      p.blackFireBurnTimer = 0;
      p.tramLuan = 0;
      p.hacThuyResistTimer = Math.max(p.hacThuyResistTimer ?? 0, 12);
      const manaGain = Math.round(42 + this.inventory.attributes.intelligence * 0.9);
      p.mana = Math.min(p.maxMana, p.mana + manaGain);
      const duration = 12;
      const existing = p.activeBuffs.find((b) => b.effectId === 'thanh_tam_tinh_thuy');
      if (existing) {
        existing.remaining = duration;
        existing.duration = duration;
        existing.staminaRegenMult = 1.25;
      } else {
        p.activeBuffs.push({
          herbId: 'hoa_u_lan',
          effectId: 'thanh_tam_tinh_thuy',
          label: 'Thanh Tâm Tĩnh Thủy',
          remaining: duration,
          duration,
          staminaRegenMult: 1.25,
        });
      }
      this.sound.playLithophoneNote(8, 0.95);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 20, `THANH TÂM TĨNH THỦY! +${manaGain} LL`, '#67e8f9');
      for (let k = 0; k < 20; k++) {
        const ang = (Math.PI * 2 * k) / 20;
        this.spawnParticle(
          p.x + p.w / 2 + Math.cos(ang) * 14,
          p.y + p.h * 0.5 + Math.sin(ang) * 14,
          Math.cos(ang) * 32,
          -24 - Math.random() * 28,
          0.52,
          2,
          k % 2 === 0 ? '#67e8f9' : '#ccfbf1',
          -14,
          'spirit',
        );
      }
    } else if (spellId === 'thanh_tam_tinh_hoa_chu') {
      // Thanh Tâm Tĩnh Hỏa Chú — Purges Thiêu Đốt & Hắc Hỏa instantly and wraps user in a 14s jade-water Fire Ward!
      p.ashHeatAccum = 0;
      p.blackFireBurnTimer = 0;
      p.fireWardTimer = Math.max(p.fireWardTimer ?? 0, 14);
      const duration = 14;
      const existing = p.activeBuffs.find((b) => b.effectId === 'thanh_tam_tinh_hoa_chu');
      if (existing) {
        existing.remaining = duration;
        existing.duration = duration;
      } else {
        p.activeBuffs.push({
          herbId: 'thuy_lien_den',
          effectId: 'thanh_tam_tinh_hoa_chu',
          label: 'Tĩnh Hỏa Hộ Tâm',
          remaining: duration,
          duration,
        });
      }
      this.sound.playBronzeBellChime();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 22, 'THANH TÂM TĨNH HỎA CHÚ!', '#38bdf8');
      for (let k = 0; k < 24; k++) {
        const ang = (Math.PI * 2 * k) / 24;
        this.spawnParticle(
          p.x + p.w / 2 + Math.cos(ang) * 16,
          p.y + p.h * 0.5 + Math.sin(ang) * 16,
          Math.cos(ang) * 38,
          -22 - Math.random() * 34,
          0.58,
          2,
          k % 2 === 0 ? '#38bdf8' : '#a7f3d0',
          -16,
          'spirit',
        );
      }
    } else if (spellId === 'thiet_bo_sam_phu') {
      // Thiết Bố Sam Đạo Phù — Iron-shirt ward drastically reducing posture loss on block and reinforcing stance!
      const duration = 16;
      const existing = p.activeBuffs.find((b) => b.effectId === 'thiet_bo_sam_phu');
      if (existing) {
        existing.remaining = duration;
        existing.duration = duration;
        existing.poiseProtection = true;
        existing.postureDamageMult = 0.45;
        existing.physicalDefenseDelta = 0.16;
      } else {
        p.activeBuffs.push({
          herbId: 'tro_tan',
          effectId: 'thiet_bo_sam_phu',
          label: 'Thiết Bố Sam',
          remaining: duration,
          duration,
          poiseProtection: true,
          postureDamageMult: 0.45,
          physicalDefenseDelta: 0.16,
        });
      }
      this.sound.playLithophoneNote(2, 1.0);
      this.sound.playDeflectClang(true);
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.25);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 20, 'THIẾT BỐ SAM ĐẠO PHÙ!', '#fbbf24');
      for (let k = 0; k < 18; k++) {
        const ang = (Math.PI * 2 * k) / 18;
        this.spawnParticle(
          p.x + p.w / 2 + Math.cos(ang) * 14,
          p.y + p.h * 0.5 + Math.sin(ang) * 15,
          Math.cos(ang) * 28,
          Math.sin(ang) * 28 - 10,
          0.45,
          2,
          k % 2 === 0 ? '#fbbf24' : '#fef08a',
          -8,
          'spark',
        );
      }
    } else if (spellId === 'hoa_vu_ho_than_chu') {
      // Hỏa Vũ Hộ Thân Chú — Ring of 5 orbiting crimson-gold fire talismans burning nearby foes!
      p.emberWardTimer = 10.0;
      p.emberWardTickCooldown = 0.05;
      const existing = p.activeBuffs.find((b) => b.effectId === 'hoa_vu_ho_than_chu');
      if (existing) {
        existing.remaining = 10.0;
        existing.duration = 10.0;
      } else {
        p.activeBuffs.push({
          herbId: 'tro_tan',
          effectId: 'hoa_vu_ho_than_chu',
          label: 'Hỏa Vũ Hộ Thân',
          remaining: 10.0,
          duration: 10.0,
        });
      }
      this.sound.playGunshot();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.3);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 20, 'HỎA VŨ HỘ THÂN CHÚ!', '#fb923c');
      for (let k = 0; k < 22; k++) {
        const ang = (Math.PI * 2 * k) / 22;
        this.spawnParticle(
          p.x + p.w / 2 + Math.cos(ang) * 16,
          p.y + p.h * 0.5 + Math.sin(ang) * 16,
          Math.cos(ang) * 48,
          Math.sin(ang) * 42 - 14,
          0.42,
          2,
          k % 2 === 0 ? '#fb923c' : '#fef08a',
          -18,
          'ember',
        );
      }
    } else if (spellId === 'liet_hoa_bao_phu') {
      // Liệt Hỏa Bạo Phù — Explosive fire talisman shattering shields & triggering an AoE blast
      this.projectiles.push({
        id: `explosive_talisman_${this.projectileSeq++}`,
        kind: 'explosive_fire_talisman',
        mapId: this.currentMap,
        x: castX - 9,
        y: castY - 8,
        vx: p.facing * 335,
        vy: 0,
        w: 18,
        h: 16,
        damage: spellDmg,
        postureDamage: def.postureDamage,
        reflected: true,
        piercing: false,
        ownerEnemyId: 'player',
        life: 1.25,
        maxLife: 1.25,
      });
      this.sound.playFireBreath();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 18, 'LIỆT HỎA BẠO PHÙ!', '#fb923c');
      for (let k = 0; k < 14; k++) {
        this.spawnParticle(
          castX,
          castY,
          p.facing * (45 + Math.random() * 80),
          (Math.random() - 0.5) * 48,
          0.32,
          2,
          k % 2 === 0 ? '#ea580c' : '#fef08a',
          -12,
          'ember',
        );
      }
    }
    this.pushHud();
  }

  private handleKeyUp = (e: KeyboardEvent) => {
    const code = e.code;
    this.held.delete(code);

    // Variable jump height cut when releasing jump early
    if (
      (code === 'KeyW' || code === 'Space' || code === 'ArrowUp') &&
      this.player.vy < -85 &&
      this.phase === 'playing'
    ) {
      this.player.vy *= 0.48;
    }
  };

  private handleMouseDown = (e: MouseEvent) => {
    if (this.phase !== 'playing') return;
    if (e.target !== this.canvas) return;
    this.sound.unlock();
    this.focusCanvas();
    if (e.button === 0) {
      this.mouseLeftHeld = true;
      this.player.attackBufferTimer = 0.14;
    } else if (e.button === 2) {
      if (e.ctrlKey) {
        if (
          this.inventory.equippedRanged ||
          (this.inventory.ownedRangedWeapons?.length ?? 0) > 0 ||
          this.inventory.hasSungHoaMai
        ) {
          this.tryFireFlintlock();
        }
      } else {
        this.mouseRightHeld = true;
        this.tryStartDeflect();
      }
    }
  };

  private handleMouseUp = (e: MouseEvent) => {
    if (e.button === 0) this.mouseLeftHeld = false;
    if (e.button === 2) this.mouseRightHeld = false;
  };

  private handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
  };

  private handleCanvasTouchStart = (e: TouchEvent) => {
    this.sound.unlock();
    if (this.phase === 'playing') {
      e.preventDefault();
    }
  };

  private handleBlur = () => {
    this.clearInputs();
  };

  private handleVisibilityChange = () => {
    if (document.hidden) {
      this.clearInputs();
    }
  };

  private bindEvents() {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    this.canvas.addEventListener('contextmenu', this.handleContextMenu);
    this.canvas.addEventListener('touchstart', this.handleCanvasTouchStart, { passive: false });
  }

  private unbindEvents() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.handleBlur);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
    this.canvas.removeEventListener('contextmenu', this.handleContextMenu);
    this.canvas.removeEventListener('touchstart', this.handleCanvasTouchStart);
  }

  // --- MAIN SIMULATION LOOP ---

  private update(rawDt: number) {
    const dt = Number.isFinite(rawDt) && rawDt > 0 ? Math.min(rawDt, 0.033) : 0;
    this.elapsedTime += dt;

    // Ambient ash & bonfire embers always drift (including title screen!)
    this.updateAmbientParticles(dt);
    vfxManager.update(dt);

    // Visual-only timers always tick in real dt (even during hitstop)
    if (this.shakeTrauma > 0) this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 1.9);
    if (this.cutsceneShockwaveTimer > 0) {
      this.cutsceneShockwaveTimer = Math.max(0, this.cutsceneShockwaveTimer - dt);
    }
    if (this.deflectFlashTimer > 0) this.deflectFlashTimer = Math.max(0, this.deflectFlashTimer - dt);
    if (this.perfectDodgeFlashTimer > 0) this.perfectDodgeFlashTimer = Math.max(0, this.perfectDodgeFlashTimer - dt);
    if (this.shrineWaveTimer > 0) this.shrineWaveTimer = Math.max(0, this.shrineWaveTimer - dt);
    if (this.shrine2WaveTimer > 0) this.shrine2WaveTimer = Math.max(0, this.shrine2WaveTimer - dt);
    if (this.shrine3WaveTimer > 0) this.shrine3WaveTimer = Math.max(0, this.shrine3WaveTimer - dt);
    if (this.player.hitFlashTimer > 0) this.player.hitFlashTimer = Math.max(0, this.player.hitFlashTimer - dt);
    if (this.lightningDamageCooldown > 0) {
      this.lightningDamageCooldown = Math.max(0, this.lightningDamageCooldown - dt);
    }
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toast = null;
    }
    if (this.pickupBannerTimer > 0) {
      this.pickupBannerTimer -= dt;
      if (this.pickupBannerTimer <= 0) this.pickupBanner = null;
    }
    for (let i = this.weaponShockBursts.length - 1; i >= 0; i--) {
      this.weaponShockBursts[i].life -= dt;
      if (this.weaponShockBursts[i].life <= 0) {
        this.weaponShockBursts.splice(i, 1);
      }
    }

    // Soulslike Death Screen sequence: 0.3x slow-motion collapse (0.6s) -> "BẠN ĐÃ CHẾT" -> auto-respawn at 2.8s
    if (this.phase === 'dying') {
      const simDt = this.deathSlowMoTimer > 0 ? dt * 0.3 : dt;
      this.deathSlowMoTimer = Math.max(0, this.deathSlowMoTimer - dt);
      this.deathSequenceTimer = Math.max(0, this.deathSequenceTimer - dt);
      this.updateParticles(simDt);
      this.updateFloatingTexts(simDt);
      this.updateAfterimages(simDt);
      this.player.vx *= Math.pow(0.08, simDt);
      this.player.x += this.player.vx * simDt;
      this.hudThrottle += dt;
      if (this.hudThrottle >= 0.04) {
        this.hudThrottle = 0;
        this.pushHud();
      }
      if (this.deathSequenceTimer <= 0) {
        this.respawn();
      }
      return;
    }

    // Update particles & floating texts
    this.updateParticles(dt);
    this.updateFloatingTexts(dt);
    this.updateAfterimages(dt);

    if (this.phase === 'title') {
      // Gentle atmospheric title framing on Zone 1 Diêm La Vương throne & stone pedestal
      this.cameraX = Math.sin(this.elapsedTime * 0.35) * 14 + 14;
      this.cameraY = 0;
      this.cameraZoom = 1;
      return;
    }

    if (this.phase === 'cutscene') {
      this.updateCutscene(dt);
      return;
    }

    if (this.phase === 'shrine') {
      const shrineX = this.getActiveShrineX();
      const shrineY = this.getActiveShrineY();
      const shrineMap = this.getActiveShrineMapId();
      const mapW = getMapWidth(shrineMap);
      const shrineTargetCam = Math.max(
        0,
        Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), shrineX - VIRTUAL_WIDTH * 0.74),
      );
      const shrineTargetCamY = computeVerticalCameraTarget(shrineMap, shrineX, shrineY - 40);
      this.cameraX += (shrineTargetCam - this.cameraX) * Math.min(1, dt * 5.6);
      this.cameraY += (shrineTargetCamY - this.cameraY) * Math.min(1, dt * 6);
      this.cameraZoom = 1;
      return;
    }

    if (this.phase !== 'playing') {
      return;
    }

    if (this.shrineSuoiReuWaveTimer > 0) {
      this.shrineSuoiReuWaveTimer = Math.max(0, this.shrineSuoiReuWaveTimer - dt);
    }
    if (this.shrineTanVienWaveTimer > 0) {
      this.shrineTanVienWaveTimer = Math.max(0, this.shrineTanVienWaveTimer - dt);
    }
    if (this.shrineDauDeWaveTimer > 0) {
      this.shrineDauDeWaveTimer = Math.max(0, this.shrineDauDeWaveTimer - dt);
    }
    if (this.shrineDinhNgapNuocWaveTimer > 0) {
      this.shrineDinhNgapNuocWaveTimer = Math.max(0, this.shrineDinhNgapNuocWaveTimer - dt);
    }
    if (this.shrineBenCocWaveTimer > 0) {
      this.shrineBenCocWaveTimer = Math.max(0, this.shrineBenCocWaveTimer - dt);
    }
    if (this.shrineRungDuocWaveTimer > 0) {
      this.shrineRungDuocWaveTimer = Math.max(0, this.shrineRungDuocWaveTimer - dt);
    }
    if (this.shrineThuyCungWaveTimer > 0) {
      this.shrineThuyCungWaveTimer = Math.max(0, this.shrineThuyCungWaveTimer - dt);
    }
    if (this.shrineDienPhanXetWaveTimer > 0) {
      this.shrineDienPhanXetWaveTimer = Math.max(0, this.shrineDienPhanXetWaveTimer - dt);
    }
    if (this.shrineThachCamWaveTimer > 0) {
      this.shrineThachCamWaveTimer = Math.max(0, this.shrineThachCamWaveTimer - dt);
    }
    if (this.shrineBiaRungChayWaveTimer > 0) {
      this.shrineBiaRungChayWaveTimer = Math.max(0, this.shrineBiaRungChayWaveTimer - dt);
    }
    if (this.shrineThungLungTroWaveTimer > 0) {
      this.shrineThungLungTroWaveTimer = Math.max(0, this.shrineThungLungTroWaveTimer - dt);
    }
    if (this.shrineRungThiengWaveTimer > 0) {
      this.shrineRungThiengWaveTimer = Math.max(0, this.shrineRungThiengWaveTimer - dt);
    }
    if (this.shrineMoCoWaveTimer > 0) {
      this.shrineMoCoWaveTimer = Math.max(0, this.shrineMoCoWaveTimer - dt);
    }
    if (this.shrineChanDocTanVienWaveTimer > 0) {
      this.shrineChanDocTanVienWaveTimer = Math.max(0, this.shrineChanDocTanVienWaveTimer - dt);
    }
    if (this.shrineThemCoDienWaveTimer > 0) {
      this.shrineThemCoDienWaveTimer = Math.max(0, this.shrineThemCoDienWaveTimer - dt);
    }
    if (this.shrineDauThonWaveTimer > 0) {
      this.shrineDauThonWaveTimer = Math.max(0, this.shrineDauThonWaveTimer - dt);
    }
    if (this.shrineNgoaiViWaveTimer > 0) {
      this.shrineNgoaiViWaveTimer = Math.max(0, this.shrineNgoaiViWaveTimer - dt);
    }
    if (this.shrinePhaoDaiWaveTimer > 0) {
      this.shrinePhaoDaiWaveTimer = Math.max(0, this.shrinePhaoDaiWaveTimer - dt);
    }
    for (const key of Object.keys(this.shrineEmergeTimers)) {
      const rem = this.shrineEmergeTimers[key] - dt;
      if (rem <= 0) delete this.shrineEmergeTimers[key];
      else this.shrineEmergeTimers[key] = rem;
    }
    if (this.tramThuySluiceOpen && this.tramThuySluiceProgress < 1) {
      this.tramThuySluiceProgress = Math.min(1, this.tramThuySluiceProgress + dt * 0.65);
    }
    if (this.skyRiftAlpha > 0) {
      this.skyRiftAlpha = Math.max(0, this.skyRiftAlpha - dt * 0.45);
    }
    if (this.areaBanner) {
      this.areaBanner.elapsed += dt;
      if (this.areaBanner.elapsed >= this.areaBanner.duration) {
        this.areaBanner = null;
        this.pushHud();
      }
    }

    this.syncBgm();

    // Trigger Dark Souls-style Area Title Banners across Act 2 Zone 1 (Valley & Sanctuary)!
    if (
      this.currentMap === 'act2_tan_vien' &&
      this.player.x >= ACT2_VALLEY_START_X &&
      this.player.x < ACT2_SANCTUARY_START_X &&
      !this.visitedAreaBanners.has('act2_suoi_reu')
    ) {
      this.triggerAreaBanner(
        'act2_suoi_reu',
        'THUNG LŨNG SUỐI RÊU & PHẾ TÍCH CỔ TỰ',
        'Hồi II · Khe Suối Sâu & Cổ Tự Rêu Phong',
      );
    }
    if (
      this.currentMap === 'act2_tan_vien' &&
      this.player.x >= ACT2_SANCTUARY_START_X &&
      !this.visitedAreaBanners.has('act2_den_tan_vien')
    ) {
      this.triggerAreaBanner('act2_den_tan_vien', 'THÁNH ĐỊA ĐỀN TẢN VIÊN', 'Khu An Toàn · Đền Thờ Thánh Tản');
    }

    // Trigger Dark Souls-style Area Title Banners across Act 2 Zone 4 (Rừng Thiêng Cháy Rụi)!
    if (this.currentMap === 'act2_rung_thieng') {
      if (this.player.x < ACT2_Z4_STAGE2_X && !this.visitedAreaBanners.has('act2_z4_bia_rung')) {
        this.triggerAreaBanner(
          'act2_z4_bia_rung',
          'RỪNG THIÊNG CHÁY RỤI',
          'Hồi II – Khu Vực 4 · Bìa Rừng Cháy',
        );
      } else if (
        this.player.x >= ACT2_Z4_STAGE2_X &&
        this.player.x < ACT2_Z4_STAGE3_X &&
        !this.visitedAreaBanners.has('act2_z4_mieu_than')
      ) {
        this.triggerAreaBanner(
          'act2_z4_mieu_than',
          'MIẾU THẦN BỊ THIÊU RỤI',
          'Tàn Tích Miếu Cổ · Hỏa Quỷ Trấn Thủ',
        );
      } else if (
        this.player.x >= ACT2_Z4_STAGE3_X &&
        this.player.x < ACT2_Z4_STAGE4_X &&
        !this.visitedAreaBanners.has('act2_z4_thung_lung_re')
      ) {
        this.triggerAreaBanner(
          'act2_z4_thung_lung_re',
          'THUNG LŨNG RỄ CỔ THỤ',
          'Động Rễ Than Hồng · Khói Lửa Ngút Ngàn',
        );
      } else if (
        this.player.x >= ACT2_Z4_STAGE4_X &&
        !this.visitedAreaBanners.has('act2_z4_co_moc_te_dan')
      ) {
        this.triggerAreaBanner(
          'act2_z4_co_moc_te_dan',
          'CỔ MỘC TẾ ĐÀN',
          'Thánh Địa Cổ Thụ Thành Tinh',
        );
      }
    }

    // Trigger Dark Souls-style Area Title Banners across Act 3 Zone 1 (Thôn Nhỏ) & Zone 2 (Ngoại Vi)!
    if (this.currentMap === 'act3_thon_nho') {
      if (this.player.x < ACT3_Z1_HUB_START_X && !this.visitedAreaBanners.has('act3_z1_suon_nui')) {
        this.triggerAreaBanner(
          'act3_z1_suon_nui',
          'SƯỜN NÚI ĐỔ NÁT — ĐƯỜNG XUỐNG THÔN NHỎ',
          'Hồi III – Khu Vực 1 · Bậc Đá Chân Núi Tản Viên',
        );
      } else if (
        this.player.x >= ACT3_Z1_HUB_START_X &&
        !this.visitedAreaBanners.has('act3_z1_thon_nho')
      ) {
        this.triggerAreaBanner(
          'act3_z1_thon_nho',
          'THÔN NHỎ ĐẦU THÀNH',
          'Khu Tị Nạn Chân Thành Cổ Loa · Nơi Trưởng Thôn Đức Trí & Lương Y Huy Hoàng Nương Thân',
        );
      }
    }
    if (this.currentMap === 'act3_ngoai_vi') {
      if (this.player.x < 4760 && !this.visitedAreaBanners.has('act3_z2_chien_hao')) {
        this.triggerAreaBanner(
          'act3_z2_chien_hao',
          'NGOẠI VI CHIẾN HÀO — PHÒNG TUYẾN TÂY',
          'Hồi III – Khu Vực 2 · Hỏa Mai & Pháo Đá Ong',
        );
      } else if (
        this.player.x >= 4760 &&
        this.player.x < 6360 &&
        !this.visitedAreaBanners.has('act3_z2_phao_dai')
      ) {
        this.triggerAreaBanner(
          'act3_z2_phao_dai',
          'PHÁO ĐÀI ĐÁ ONG NGOẠI VI',
          'Đội Trưởng Hỏa Mai Trấn Giữ Tiền Đồn',
        );
      } else if (
        this.player.x >= 6760 &&
        this.player.x < 7720 &&
        !this.visitedAreaBanners.has('act3_z2_hoang_dia')
      ) {
        this.triggerAreaBanner(
          'act3_z2_hoang_dia',
          'HOANG ĐỊA CỔ LOA',
          'Nơi Kiếm Sĩ Lưu Lạc Lê Thanh Hà Thử Kiếm',
        );
      } else if (this.player.x >= 8740 && !this.visitedAreaBanners.has('act3_z2_cong_co_loa')) {
        this.triggerAreaBanner(
          'act3_z2_cong_co_loa',
          'TRƯỚC CỔNG THÀNH CỔ LOA',
          'Thiết Giáp Thủ Thành Trấn Ải Cổ Thành',
        );
      }
    }

    // Trigger Dark Souls-style Area Title Banners across Act 2 Zone 5 (Đỉnh Đền Tản Viên)!
    if (this.currentMap === 'act2_dinh_tan_vien') {
      if (this.player.x < ACT2_Z5_STAGE2_X && !this.visitedAreaBanners.has('act2_z5_chan_doc')) {
        this.triggerAreaBanner(
          'act2_z5_chan_doc',
          'ĐỈNH ĐỀN TẢN VIÊN — CHÂN DỐC',
          'Hồi II · Bậc Đá Rồng Cổ & Lư Hương Chân Dốc Tản Viên',
        );
      } else if (
        this.player.x >= ACT2_Z5_STAGE2_X &&
        this.player.x < ACT2_Z5_STAGE3_X &&
        !this.visitedAreaBanners.has('act2_z5_san_tam_quan')
      ) {
        this.triggerAreaBanner(
          'act2_z5_san_tam_quan',
          'SÂN TAM QUAN & VỰC MÂY',
          'Đèn Hồn Vượt Vực · Sơn Yêu Gió Đen Canh Giữ',
        );
      } else if (
        this.player.x >= ACT2_Z5_STAGE3_X &&
        this.player.x < ACT2_Z5_STAGE4_X &&
        !this.visitedAreaBanners.has('act2_z5_hang_linh_mach')
      ) {
        this.triggerAreaBanner(
          'act2_z5_hang_linh_mach',
          'HANG LINH MẠCH & HẬU ĐIỆN',
          'Huyết Mạch Núi Tản · Lối Vào Thượng Điện',
        );
      } else if (
        this.player.x >= ACT2_Z5_STAGE4_X &&
        !this.visitedAreaBanners.has('act2_z5_thuong_dien')
      ) {
        this.triggerAreaBanner(
          'act2_z5_thuong_dien',
          'THƯỢNG ĐIỆN TẾ TRỜI',
          'Đỉnh Cao Tản Viên · Phong Ấn Sơn Thánh',
        );
      }
    }

    // Tick Ghost Spirit Lantern recharge timers & Bell sway damping
    for (const [lid, rem] of this.ghostLanternCooldowns.entries()) {
      const next = rem - dt;
      if (next <= 0) this.ghostLanternCooldowns.delete(lid);
      else this.ghostLanternCooldowns.set(lid, next);
    }
    for (const [lid, amp] of this.bellSwingPhases.entries()) {
      const next = amp * Math.pow(0.25, dt);
      if (next < 0.02) this.bellSwingPhases.delete(lid);
      else this.bellSwingPhases.set(lid, next);
    }

    // Seamless 0.25s doorway fade-to-black transition (Main <-> Watchtower / Crypt)
    if (this.doorFadeTimer > 0) {
      this.doorFadeTimer = Math.max(0, this.doorFadeTimer - dt);
      if (!this.doorSwitched && this.doorFadeTimer <= DOOR_FADE_DURATION_SEC * 0.5 && this.pendingDoorway) {
        this.doorSwitched = true;
        const door = this.pendingDoorway;
        this.currentMap = door.targetMapId;
        this.replenishMapHerbs(door.targetMapId);
        this.player.x = door.targetX;
        this.player.y = door.targetY;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.action = 'idle';
        this.lastSafeLedgeX = this.player.x;
        this.lastSafeLedgeY = this.player.y;
        this.lastSafeLedgeMap = this.currentMap;
        this.projectiles = [];
        this.fireTrails = [];
        this.skyPillars = [];
        this.hacThachFogGatesActive = false;
        this.sonTinhFogGatesActive = false;
        this.doiTruongFogGatesActive = false;
        this.thietGiapFogGatesActive = false;
        if (this.currentMap === 'act3_thon_nho') {
          this.act3Entered = true;
          this.saveProgress();
        }
        if (this.currentMap === 'act2_dinh_tan_vien') {
          this.triggerAreaBanner(
            'act2_z5_chan_doc',
            'ĐỈNH ĐỀN TẢN VIÊN — CHÂN DỐC',
            'Hồi II · Bậc Đá Rồng Cổ & Lư Hương Chân Dốc Tản Viên',
          );
          this.saveProgress();
        }
        this.syncBgm();
        const mapW = getMapWidth(this.currentMap);
        this.cameraX = Math.max(
          0,
          Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), this.player.x - VIRTUAL_WIDTH * 0.42),
        );
        this.cameraY = computeVerticalCameraTarget(
          this.currentMap,
          this.player.x,
          this.player.y + this.player.h / 2,
        );
        const zone = getZoneForMapAndX(this.currentMap, this.player.x, this.player.y);
        this.showToast(zone.name.toUpperCase(), zone.subtitle, door.tone === 'jade' ? 'jade' : 'crimson');
      }
      if (this.doorFadeTimer <= 0) {
        this.pendingDoorway = null;
      }
      this.pushHud();
      return;
    }

    // Fast-travel fade-to-black transition (supports Multi-Act Act 1 <-> Act 2 Shrine Teleport!)
    if (this.teleportFadeTimer > 0) {
      this.teleportFadeTimer = Math.max(0, this.teleportFadeTimer - dt);
      if (!this.teleportSwitched && this.teleportFadeTimer <= 0.36 && this.teleportTarget) {
        this.teleportSwitched = true;
        const loc = SHRINE_LOCATIONS.find((l) => l.id === this.teleportTarget);
        if (loc) {
          const targetMap: MapId = loc.mapId ?? 'main';
          const mapW = getMapWidth(targetMap);
          this.currentMap = targetMap;
          this.player.x = loc.targetX;
          this.player.y = loc.targetY ?? GROUND_Y - this.player.h;
          this.player.vx = 0;
          this.player.vy = 0;
          this.player.facing = 1;
          this.player.hp = this.player.maxHp;
          this.player.stamina = this.player.maxStamina;
          this.player.mana = this.player.maxMana;
          this.player.posture = 0;
          this.player.tramLuan = 0;
          this.player.quenLangTimer = 0;
          this.player.gourdCharges = this.player.maxGourdCharges;
          this.player.action = 'stand_up';
          this.player.actionDuration = STAND_UP_DURATION_SEC;
          this.player.actionTimer = STAND_UP_DURATION_SEC;
          if (
            loc.id === 'cau_nai_ha' ||
            loc.id === 'bo_song_vong_xuyen' ||
            loc.id === 'chan_cong_troi' ||
            loc.id === 'dien_phan_xet' ||
            loc.id === 'suoi_reu' ||
            loc.id === 'den_tan_vien' ||
            loc.id === 'dau_de' ||
            loc.id === 'dinh_ngap_nuoc' ||
            loc.id === 'ben_coc_bach_dang' ||
            loc.id === 'rung_duoc' ||
            loc.id === 'thuy_cung' ||
            loc.id === 'thach_cam_dong' ||
            loc.id === 'bia_rung_chay' ||
            loc.id === 'thung_lung_tro' ||
            loc.id === 'rung_thieng' ||
            loc.id === 'mo_co_tuong_quan' ||
            loc.id === 'chan_doc_tan_vien' ||
            loc.id === 'them_co_dien' ||
            loc.id === 'dau_thon' ||
            loc.id === 'ngoai_vi_chien_hao' ||
            loc.id === 'phao_dai_da_ong'
          ) {
            this.activeShrineId = loc.id;
          }
          this.lastSafeLedgeX = this.player.x;
          this.lastSafeLedgeY = this.player.y;
          this.lastSafeLedgeMap = targetMap;
          this.enemies = this.createAllEnemies();
          this.replenishMapHerbs(targetMap);
          this.projectiles = [];
          this.fireTrails = [];
          this.skyPillars = [];
          this.clearSoulOrbs();
          this.fogGatesActive = false;
          this.zone3FogGatesActive = false;
          this.thuyTinhFogGatesActive = false;
          this.thachCamFogGatesActive = false;
          this.chuXichViemFogGatesActive = false;
          this.mocVuongFogGatesActive = false;
          this.lyThietYFogGatesActive = false;
          this.hacThachFogGatesActive = false;
          this.sonTinhFogGatesActive = false;
          this.doiTruongFogGatesActive = false;
          this.thietGiapFogGatesActive = false;
          this.arenaWaterElectrifiedTimer = 0;
          this.resetZone4EphemeralHazards();
          this.cameraX = Math.max(
            0,
            Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), loc.targetX - VIRTUAL_WIDTH * 0.42),
          );
          this.cameraY = computeVerticalCameraTarget(targetMap, loc.targetX, this.player.y + this.player.h / 2);
          this.showToast(`ĐÃ DỊCH CHUYỂN TỚI ${loc.name.toUpperCase()}`, loc.zoneLabel, 'gold');
        }
      }
      if (this.teleportFadeTimer <= 0) {
        this.teleportTarget = null;
      }
      this.hudThrottle += dt;
      if (this.hudThrottle >= 0.04) {
        this.hudThrottle = 0;
        this.pushHud();
      }
    }

    // Sim-level hitstop pause for heavy hits, parries, executions
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
      return;
    }

    this.runElapsedSec += dt;
    if (this.combatTimer > 0) this.combatTimer = Math.max(0, this.combatTimer - dt);

    // Smooth iron/jade gate opening animations
    if (this.gateUnlocked && this.gateOpenProgress < 1) {
      this.gateOpenProgress = Math.min(1, this.gateOpenProgress + dt * 1.15);
    }
    if (this.bridgeGateUnlocked && this.bridgeGateOpenProgress < 1) {
      this.bridgeGateOpenProgress = Math.min(1, this.bridgeGateOpenProgress + dt * 1.15);
    }
    if (this.upperBridgeGateUnlocked && this.upperBridgeGateOpenProgress < 1) {
      this.upperBridgeGateOpenProgress = Math.min(1, this.upperBridgeGateOpenProgress + dt * 1.15);
    }
    if (this.namThienGateUnlocked && this.namThienGateOpenProgress < 1) {
      this.namThienGateOpenProgress = Math.min(1, this.namThienGateOpenProgress + dt * 1.15);
    }

    // Auto-dismiss ONLY the opening Diêm La Vương dialogue once player walks far past Zone 1
    if (
      this.dialogue?.active &&
      this.dialogue.speaker === 'DIÊM LA VƯƠNG' &&
      (this.currentMap !== 'main' || this.player.x > 620)
    ) {
      this.dialogue.active = false;
    }

    this.updatePlayer(dt);
    this.updateZone3Hazards(dt);
    this.updateZone4Hazards(dt);
    this.updateMoCoHazards(dt);
    this.checkDroppedSoulsRecovery();
    this.updateCompanion(dt);
    this.updateEnemies(dt);
    this.updateProjectiles(dt);
    this.updateSoulOrbs(dt);
    this.updateCamera(dt);

    this.justPressed.clear();

    // Throttled HUD snapshot push (~8 Hz during continuous regen; discrete events push immediately)
    this.hudThrottle += dt;
    if (this.hudThrottle >= 0.12) {
      this.hudThrottle = 0;
      this.pushHud();
    }
  }

  private updatePlayer(dt: number) {
    const p = this.player;
    if (p.action === 'dead') return;

    // Damp squash-and-stretch back to 1
    p.scaleX += (1 - p.scaleX) * Math.min(1, dt * 14);
    p.scaleY += (1 - p.scaleY) * Math.min(1, dt * 14);

    // Tick timers
    if (p.coyoteTimer > 0) p.coyoteTimer -= dt;
    if (p.jumpBufferTimer > 0) p.jumpBufferTimer -= dt;
    if (p.attackBufferTimer > 0) p.attackBufferTimer -= dt;
    if (p.heavyAttackBufferTimer > 0) p.heavyAttackBufferTimer -= dt;
    if (p.dashBufferTimer > 0) p.dashBufferTimer -= dt;
    if (p.dashCooldown > 0) p.dashCooldown -= dt;
    if (p.grappleCooldown > 0) p.grappleCooldown -= dt;
    if (p.gunCooldown > 0) p.gunCooldown = Math.max(0, p.gunCooldown - dt);
    if (p.spellCooldown > 0) p.spellCooldown = Math.max(0, p.spellCooldown - dt);
    if (this.playerPunishSignalTimer > 0) {
      this.playerPunishSignalTimer = Math.max(0, this.playerPunishSignalTimer - dt);
    }
    if (p.lavaBurnCooldown > 0) p.lavaBurnCooldown = Math.max(0, p.lavaBurnCooldown - dt);
    if (p.blackFireBurnTimer > 0) p.blackFireBurnTimer = Math.max(0, p.blackFireBurnTimer - dt);
    if ((p.fireWardTimer ?? 0) > 0) {
      p.fireWardTimer = Math.max(0, (p.fireWardTimer ?? 0) - dt);
      p.ashHeatAccum = 0;
      if (Math.random() < dt * 10) {
        this.spawnParticle(
          p.x + p.w / 2 + (Math.random() - 0.5) * 16,
          p.y + p.h * 0.5 + (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 14,
          -18 - Math.random() * 14,
          0.35,
          1,
          Math.random() > 0.5 ? '#38bdf8' : '#a7f3d0',
          -10,
          'spirit',
        );
      }
    }
    if ((p.hacThuyResistTimer ?? 0) > 0) {
      p.hacThuyResistTimer = Math.max(0, (p.hacThuyResistTimer ?? 0) - dt);
    }
    if ((p.ashBedBurnCooldown ?? 0) > 0) {
      p.ashBedBurnCooldown = Math.max(0, (p.ashBedBurnCooldown ?? 0) - dt);
    }
    if ((p.emberWardTimer ?? 0) > 0) {
      p.emberWardTimer = Math.max(0, (p.emberWardTimer ?? 0) - dt);
      p.emberWardTickCooldown = Math.max(0, (p.emberWardTickCooldown ?? 0) - dt);
      if (Math.random() < dt * 20) {
        const ang = this.elapsedTime * 5.2 + Math.random() * Math.PI * 2;
        this.spawnParticle(
          p.x + p.w / 2 + Math.cos(ang) * 26,
          p.y + p.h * 0.45 + Math.sin(ang) * 18,
          Math.cos(ang + 1.5) * 22,
          -14 - Math.random() * 18,
          0.3,
          2,
          Math.random() > 0.4 ? '#fb923c' : '#fef08a',
          -12,
          'ember',
        );
      }
      if ((p.emberWardTickCooldown ?? 0) <= 0) {
        p.emberWardTickCooldown = 0.45;
        const baseAuraDmg = Math.max(
          8,
          Math.round(
            getSpellDamage(
              'hoa_vu_ho_than_chu',
              this.inventory.attributes,
              p.activeBuffs,
              this.inventory.equippedRings,
            ) * 0.42,
          ),
        );
        const pxC = p.x + p.w / 2;
        const pyC = p.y + p.h / 2;
        for (const en of this.enemies) {
          if (en.mapId !== this.currentMap || en.state === 'dead' || en.state === 'dying') continue;
          if (en.type === 'le_thanh_ha' && !en.duelSparring) continue;
          if (en.type === 'le_thanh_ha' && !en.duelSparring) continue;
          const dist = Math.hypot(en.x + en.w / 2 - pxC, en.y + en.h / 2 - pyC);
          if (dist <= 72 + en.w * 0.35) {
            const fireVuln = isFireVulnerableEnemy(en.type);
            const finalDmg = fireVuln ? Math.round(baseAuraDmg * 1.65) : baseAuraDmg;
            const prevHp = en.hp;
            en.hp = Math.max(0, en.hp - finalDmg);
            applyEnemyDamageTrail(en, finalDmg, prevHp);
            en.hitFlashTimer = 0.14;
            en.burnTimer = Math.max(en.burnTimer ?? 0, fireVuln ? 5.2 : 3.2);
            this.combatTimer = 5;
            this.spawnFloatingText(
              en.x + en.w / 2,
              en.y - 10,
              fireVuln ? `-${finalDmg} THIÊU RỤI!` : `-${finalDmg} HỎA`,
              fireVuln ? '#fde047' : '#fb923c',
            );
            this.resolveLeThanhHaDuelYield(en);
            for (let k = 0; k < (fireVuln ? 10 : 5); k++) {
              this.spawnParticle(
                en.x + en.w / 2 + (Math.random() - 0.5) * en.w * 0.7,
                en.y + en.h * 0.45 + (Math.random() - 0.5) * 14,
                (Math.random() - 0.5) * 48,
                -24 - Math.random() * 44,
                0.36,
                2,
                k % 2 === 0 ? '#f97316' : '#fef08a',
                -20,
                'ember',
              );
            }
            if (en.hp <= 0) {
              this.killEnemy(en);
            }
          }
        }
      }
    }
    if (p.muzzleFlashTimer > 0) p.muzzleFlashTimer = Math.max(0, p.muzzleFlashTimer - dt);
    if ((p.rangedAimTimer ?? 0) > 0) {
      p.rangedAimTimer = Math.max(0, (p.rangedAimTimer ?? 0) - dt);
    }
    if (p.lightningChargeTimer > 0) {
      p.lightningChargeTimer = Math.max(0, p.lightningChargeTimer - dt);
      if (Math.random() < dt * 36) {
        this.spawnParticle(
          p.x + p.w / 2 + (Math.random() - 0.5) * 18,
          p.y + p.h * 0.45 + (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 55,
          -20 - Math.random() * 45,
          0.22,
          2,
          Math.random() > 0.45 ? '#ffe878' : '#d28cff',
          0,
          'spark',
        );
      }
    }
    if (p.somersaultTimer > 0) p.somersaultTimer = Math.max(0, p.somersaultTimer - dt);
    if (p.quenLangTimer > 0) p.quenLangTimer = Math.max(0, p.quenLangTimer - dt);
    if (p.invulnTimer > 0) p.invulnTimer -= dt;
    if (p.perfectDodgeWindowTimer > 0) p.perfectDodgeWindowTimer = Math.max(0, p.perfectDodgeWindowTimer - dt);
    if (p.deflectCooldown > 0) p.deflectCooldown -= dt;
    if (p.comboWindowTimer > 0) {
      p.comboWindowTimer -= dt;
      if (p.comboWindowTimer <= 0) p.comboStep = 0;
    }

    // Hold J (or Left Mouse / Virtual Attack) >= 0.28s triggers Heavy Attack!
    const holdingHeavyTrigger = this.held.has('KeyJ') || this.mouseLeftHeld || this.virtualAttackHeld;
    if (
      holdingHeavyTrigger &&
      p.action !== 'heavy_windup' &&
      p.action !== 'heavy_attack' &&
      p.action !== 'hurt' &&
      p.action !== 'guard_break' &&
      p.action !== 'incense' &&
      p.action !== 'grapple' &&
      p.action !== 'drink'
    ) {
      p.heavyChargeHoldTimer += dt;
      if (p.heavyChargeHoldTimer >= HEAVY_HOLD_THRESHOLD_SEC) {
        p.heavyChargeHoldTimer = 0;
        p.heavyAttackBufferTimer = 0.16;
      }
    } else if (!holdingHeavyTrigger) {
      p.heavyChargeHoldTimer = 0;
    }

    if (p.hitFlashTimer > 0) p.hitFlashTimer = Math.max(0, p.hitFlashTimer - dt);
    if ((p.gourdHealFlashTimer ?? 0) > 0) {
      p.gourdHealFlashTimer = Math.max(0, (p.gourdHealFlashTimer ?? 0) - dt);
    }

    // Tick active herb & alchemy buffs (including gradual HP regeneration)
    for (let i = p.activeBuffs.length - 1; i >= 0; i--) {
      const buff = p.activeBuffs[i];
      if ((buff.hpPerSec ?? 0) > 0 && p.hp > 0) {
        const beforeHp = p.hp;
        p.hp = Math.min(p.maxHp, p.hp + (buff.hpPerSec ?? 0) * dt);
        if (p.hp > beforeHp && Math.random() < dt * 7) {
          this.spawnParticle(
            p.x + p.w / 2 + (Math.random() - 0.5) * 14,
            p.y + p.h * (0.3 + Math.random() * 0.5),
            (Math.random() - 0.5) * 12,
            -18 - Math.random() * 16,
            0.48,
            2,
            buff.effectId === 'huyet_dan_cap_toc' ? '#fda4af' : '#7ae08e',
            -6,
            'spirit',
          );
        }
      }
      buff.remaining -= dt;
      if (buff.remaining <= 0) {
        p.activeBuffs.splice(i, 1);
      }
    }

    // Stamina regen (includes Giáp Vải Dày Hành Giả +18% bonus)
    if (p.staminaRegenDelay > 0) {
      p.staminaRegenDelay -= dt;
    } else if (
      p.action !== 'dash' &&
      p.action !== 'attack' &&
      p.action !== 'heavy_windup' &&
      p.action !== 'heavy_attack'
    ) {
      const mult = getStaminaRegenMultiplier(p.activeBuffs, p.blackFireBurnTimer, p.equippedArmor);
      const guardPenalty = p.action === 'deflect' ? 0.3 : 1.0;
      p.stamina = Math.min(p.maxStamina, p.stamina + 34 * mult * guardPenalty * dt);
    }

    // Passive Linh Lực (Mana) regen scaling with Linh Căn (INT) & rings
    if (p.hp > 0 && p.mana < p.maxMana) {
      const regenPerSec = getPassiveManaRegenPerSec(
        this.inventory.attributes.intelligence,
        this.inventory.equippedRings,
      );
      p.mana = Math.min(p.maxMana, p.mana + regenPerSec * dt);
    }

    // Posture decay (+25% faster when Mật Đắng Mạnh Bà buff is active!)
    if (p.postureDecayDelay > 0) {
      p.postureDecayDelay -= dt;
    } else if (p.posture > 0) {
      const rate = (p.action === 'deflect' ? 24 : 15) * getPostureRecoveryMultiplier(p.activeBuffs);
      p.posture = Math.max(0, p.posture - rate * dt);
    }

    // Check Zone 4 / Zone 2 / Crypt Black Mud overlap
    p.inMud = false;
    if (p.onGround) {
      const footX = p.x + p.w / 2;
      if (this.currentMap === 'main' && p.y + p.h >= GROUND_Y - 3) {
        for (const mud of MUD_ZONES) {
          if (footX >= mud.x && footX <= mud.x + mud.w) {
            p.inMud = true;
            break;
          }
        }
      } else if (this.currentMap === 'crypt' && p.y + p.h >= CRYPT_FLOOR_Y - 3) {
        for (const mud of CRYPT_MUD_ZONES) {
          if (footX >= mud.x && footX <= mud.x + mud.w) {
            p.inMud = true;
            break;
          }
        }
      }
    }
    const mudStep = stepTramLuan(
      p.tramLuan,
      p.maxTramLuan,
      p.inMud,
      dt,
      p.armorLevel,
      p.equippedArmor,
    );
    p.tramLuan = mudStep.value;
    if (mudStep.triggeredCurse) {
      // Trầm Luân full -> curse damage + dark mud burst!
      p.hp = Math.max(0, p.hp - 26);
      p.hitFlashTimer = 0.25;
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.5);
      this.sound.playPlayerHurt();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 10, 'TRẦM LUÂN!', '#7ea6c4');
      for (let i = 0; i < 16; i++) {
        this.spawnParticle(
          p.x + p.w / 2,
          p.y + p.h - 4,
          (Math.random() - 0.5) * 90,
          -40 - Math.random() * 80,
          0.5,
          2,
          i % 2 === 0 ? '#1b1a24' : '#7ea6c4',
          190,
          'mud',
        );
      }
      if (p.hp <= 0) {
        this.triggerPlayerDeath();
        return;
      }
    }

    // Check Act 2 Zone 2 & Zone 3 Deep Hắc Thủy water volume (Zone 3 Boss Arena floor is shallow ankle-deep water: ripples/splashes only, no corrosion/slowdown)
    const wasInHacThuy = Boolean(p.inHacThuy);
    const inBachDangArena =
      this.currentMap === 'act2_bach_dang' && p.x >= ACT2_Z3_ARENA_LEFT_X - 5;
    const hacThuySurfaceY =
      this.currentMap === 'act2_tram_thuy' || this.currentMap === 'act2_bach_dang'
        ? getHacThuySurfaceY(p.x + p.w / 2, this.currentMap)
        : null;
    const isTouchingWater = hacThuySurfaceY !== null && p.y + p.h > hacThuySurfaceY + 2;
    p.inHacThuy = isTouchingWater && !inBachDangArena;
    if (isTouchingWater && hacThuySurfaceY !== null) {
      // Entry splash when stepping or plunging into Hắc Thủy or shallow arena courtyard
      if (!wasInHacThuy && !inBachDangArena) {
        const entryIntensity = p.vy > 110 ? 1.45 : 0.95;
        this.spawnWaterSplash(p.x + p.w / 2, hacThuySurfaceY, entryIntensity);
      }
      // Continuous wading splash droplets & concentric surface wake ripples while moving
      this.wadeRippleCooldown = Math.max(0, this.wadeRippleCooldown - dt);
      if (Math.abs(p.vx) > 14 && this.wadeRippleCooldown <= 0) {
        this.wadeRippleCooldown = 0.16;
        const moveSign = p.vx >= 0 ? 1 : -1;
        this.spawnWaterRipple(
          p.x + p.w / 2 - moveSign * 4,
          hacThuySurfaceY + 1,
          14 + Math.random() * 6,
          0.62,
          inBachDangArena && this.arenaWaterElectrifiedTimer > 0 ? '#fde047' : '#99f6e4',
        );
        for (let wIdx = 0; wIdx < 3; wIdx++) {
          this.spawnParticle(
            p.x + p.w / 2 + (Math.random() - 0.5) * 8,
            hacThuySurfaceY,
            -moveSign * (18 + Math.random() * 28) + (Math.random() - 0.5) * 14,
            -26 - Math.random() * 34,
            0.34 + Math.random() * 0.16,
            wIdx === 0 ? 2 : 1,
            wIdx === 0 ? '#ccfbf1' : '#2dd4bf',
            185,
            'dust',
          );
        }
      } else if (Math.random() < dt * 1.6) {
        // Gentle idle bobbing ring around submerged legs
        this.spawnWaterRipple(
          p.x + p.w / 2 + (Math.random() - 0.5) * 6,
          hacThuySurfaceY + 1,
          10 + Math.random() * 4,
          0.75,
          '#5eead4',
        );
      }
    }
    const hacThuyFx = computeHacThuyEffects({
      inHacThuy: Boolean(p.inHacThuy),
      resistTimer: p.hacThuyResistTimer ?? 0,
      equippedArmor: p.equippedArmor,
      hasThuyHanhPhu: Boolean(this.inventory.hasThuyHanhPhu),
      equippedRings: this.inventory.equippedRings,
    });
    if (hacThuyFx.damagePerSec > 0) {
      p.hp = Math.max(0, p.hp - hacThuyFx.damagePerSec * dt);
    }
    if (hacThuyFx.corroded) {
      p.hacThuyCorrosionTimer = 0.65;
      if (Math.random() < dt * 6) {
        this.spawnParticle(
          p.x + p.w / 2 + (Math.random() - 0.5) * 10,
          (hacThuySurfaceY ?? GROUND_Y - 14) + 1,
          (Math.random() - 0.5) * 24,
          -20 - Math.random() * 24,
          0.36,
          2,
          '#2dd4bf',
          110,
          'mud',
        );
      }
    } else if ((p.hacThuyCorrosionTimer ?? 0) > 0) {
      p.hacThuyCorrosionTimer = Math.max(0, (p.hacThuyCorrosionTimer ?? 0) - dt);
    }
    if (hacThuyFx.damagePerSec > 0 && p.hp <= 0) {
      this.triggerPlayerDeath();
      return;
    }

    // ACT 2 ZONE 4: Bãi Than Hồng / Lửa Cháy (Smoldering Fire & Ember Beds) — Active DoT + Thiêu Đốt Gauge!
    let onAshBed = false;
    if (this.currentMap === 'act2_rung_thieng') {
      const pxC = p.x + p.w / 2;
      const footY = p.y + p.h;
      for (const bed of ACT2_Z4_ASH_BEDS) {
        if (pxC >= bed.x - 4 && pxC <= bed.x + bed.w + 4 && footY >= bed.y - 12 && footY <= bed.y + 8) {
          onAshBed = true;
          break;
        }
      }
      if (!onAshBed) {
        for (const ft of this.fireTrails) {
          if (
            ft.mapId === 'act2_rung_thieng' &&
            pxC >= ft.x - 4 &&
            pxC <= ft.x + ft.w + 4 &&
            footY >= ft.y - 14 &&
            footY <= ft.y + 8
          ) {
            onAshBed = true;
            break;
          }
        }
      }
    }
    p.inAshBed = onAshBed;
    if (onAshBed) {
      const resistMult = getBurnResistanceMultiplier(this.inventory.equippedRings);
      // Spawn dense rising flame & spark particles under player's feet
      if (Math.random() < dt * 22) {
        this.spawnParticle(
          p.x + p.w / 2 + (Math.random() - 0.5) * 18,
          p.y + p.h - 2,
          (Math.random() - 0.5) * 32,
          -26 - Math.random() * 44,
          0.42,
          Math.random() > 0.45 ? 2 : 1,
          Math.random() > 0.55 ? '#fef08a' : Math.random() > 0.35 ? '#fb923c' : '#ef4444',
          -22,
          'ember',
        );
      }
      // Rapidly build Thiêu Đốt status gauge (0 -> 100) while standing/walking on fire (blocked while Thanh Tâm Tĩnh Hỏa ward is active!)
      if (p.invulnTimer <= 0 && p.action !== 'dash') {
        const fireWardMult = (p.fireWardTimer ?? 0) > 0 ? 0.5 : 1.0;
        const galeHeatMult = this.z4EmberGaleTimer > 0 ? 1.45 : 1.0;
        if ((p.fireWardTimer ?? 0) <= 0) {
          p.ashHeatAccum = Math.min(100, (p.ashHeatAccum ?? 0) + dt * 40 * resistMult * galeHeatMult);
        }
        if ((p.ashHeatAccum ?? 0) >= 100) {
          p.ashHeatAccum = 0;
          const burstDmg = Math.max(8, Math.round(22 * resistMult * fireWardMult));
          p.hp = Math.max(0, p.hp - burstDmg);
          p.blackFireBurnTimer = Math.max(p.blackFireBurnTimer, 4.5);
          p.hitFlashTimer = Math.max(p.hitFlashTimer, 0.24);
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.35);
          this.sound.playLavaBurn();
          this.spawnFloatingText(p.x + p.w / 2, p.y - 18, `THIÊU ĐỐT! -${burstDmg}`, '#ff4d24');
          for (let f = 0; f < 14; f++) {
            this.spawnParticle(
              p.x + p.w / 2 + (Math.random() - 0.5) * 16,
              p.y + p.h * 0.6,
              (Math.random() - 0.5) * 85,
              -45 - Math.random() * 65,
              0.45,
              2,
              f % 2 === 0 ? '#fef08a' : '#ef4444',
              -15,
              'ember',
            );
          }
          if (p.hp <= 0) {
            this.triggerPlayerDeath();
            return;
          }
        }
        if ((p.ashBedBurnCooldown ?? 0) <= 0) {
          p.ashBedBurnCooldown = 0.55;
          const scorchDmg = Math.max(1, Math.round(7 * resistMult * fireWardMult));
          p.hp = Math.max(0, p.hp - scorchDmg);
          p.hitFlashTimer = Math.max(p.hitFlashTimer, 0.14);
          this.sound.playLavaBurn();
          this.spawnFloatingText(p.x + p.w / 2, p.y - 10, `-${scorchDmg} LỬA CHÁY`, '#fb923c');
          if (p.hp <= 0) {
            this.triggerPlayerDeath();
            return;
          }
        }
      }
    } else if ((p.ashHeatAccum ?? 0) > 0) {
      p.ashHeatAccum = Math.max(0, (p.ashHeatAccum ?? 0) - dt * 16);
    }

    // Horizontal directional intent (Keyboard + Virtual Joystick)
    const moveLeft = this.held.has('KeyA') || this.held.has('ArrowLeft') || this.virtualMoveDir === -1;
    const moveRight = this.held.has('KeyD') || this.held.has('ArrowRight') || this.virtualMoveDir === 1;
    const dir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);

    // Handle active locked actions
    if (p.action === 'grapple') {
      // Móc Câu Âm Hồn smooth arc pull & no-clip clearance above lantern before strong upward launch!
      p.actionTimer -= dt;
      const prog = Math.max(0, Math.min(1, 1 - p.actionTimer / Math.max(0.01, p.actionDuration)));
      const ease = 1 - (1 - prog) * (1 - prog);
      const endX = p.grappleTargetX + p.facing * 18 - p.w / 2;
      const endY = p.grappleTargetY - p.h * 0.9; // Lift cleanly above lantern height to avoid corner snagging
      const arcLift = -Math.sin(prog * Math.PI) * 10;
      p.x = p.grappleStartX + (endX - p.grappleStartX) * ease;
      p.y = p.grappleStartY + (endY - p.grappleStartY) * ease + arcLift;
      p.vx = 0;
      p.vy = 0;
      if (Math.random() < 0.55) {
        this.spawnAfterimage(p.x, p.y, p.facing, 'crimson');
      }
      if (p.actionTimer <= 0) {
        p.action = 'jump';
        p.airJumpsLeft = 1; // Reset double jump cleanly after grappling any lantern!
        p.somersaultTimer = 0;
        p.vy = GRAPPLE_LAUNCH_VY;
        p.vx = p.facing * (this.activeGrappleKind === 'bell' ? 245 : 175);
        p.onGround = false;
        p.scaleX = 0.85;
        p.scaleY = 1.18;
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          this.spawnParticle(
            p.x + p.w / 2,
            p.y + p.h - 2,
            Math.cos(ang) * 58,
            Math.sin(ang) * 26 + 22,
            0.28,
            2,
            this.activeGrappleKind === 'ghost' ? '#a6f4ff' : '#fff0c2',
            30,
            'spark',
          );
        }
      }
      return;
    } else if (p.action === 'dash') {
      p.actionTimer -= dt;
      if (Math.random() < 0.65) {
        this.spawnAfterimage(p.x, p.y, p.facing, 'crimson');
      }
      if (p.actionTimer <= 0) {
        p.action = p.onGround ? 'idle' : 'fall';
        p.vx *= 0.45;
      }
    } else if (p.action === 'heavy_windup') {
      // 0.65s Heavy Attack Wind-up: planted in place, glowing crimson charging particles, interruptible by enemy hits!
      p.actionTimer -= dt;
      p.vx *= Math.pow(0.002, dt);
      if (Math.abs(p.vx) < 1) p.vx = 0;
      if (Math.random() < dt * 28) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 10 + Math.random() * 14;
        const bx = p.x + p.w / 2 - p.facing * 8;
        const by = p.y + 4;
        this.spawnParticle(
          bx + Math.cos(ang) * dist,
          by + Math.sin(ang) * dist,
          -Math.cos(ang) * 32,
          -Math.sin(ang) * 32,
          0.26,
          Math.random() > 0.5 ? 2 : 1,
          Math.random() > 0.35 ? '#ff3838' : '#ffd27d',
          0,
          'spark',
        );
      }
      if (p.actionTimer <= 0) {
        this.launchHeavyStrike();
      }
    } else if (p.action === 'heavy_attack') {
      const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
      const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, 3, true);
      p.actionTimer -= dt;
      p.vx *= Math.pow(moveSpec.spawnAfterimage ? 0.14 : 0.06, dt);
      const progress = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
      if (moveSpec.spawnAfterimage && progress < 0.6 && Math.random() < 0.55) {
        this.spawnAfterimage(p.x, p.y, p.facing, activeWeaponId === 'doan_kiem_rapier' ? 'silver' : 'crimson');
      }
      if (progress >= 0.28 && !p.heavySlamDustSpawned) {
        p.heavySlamDustSpawned = true;
        if (moveSpec.groundSlamDust) {
          this.sound.playHeavySlam();
          this.shakeTrauma = Math.max(this.shakeTrauma, moveSpec.moveKind === 'earth_smash' ? 0.52 : 0.4);
          const slamX = p.x + p.w / 2 + p.facing * 24;
          const dustCount = moveSpec.moveKind === 'earth_smash' ? 22 : 16;
          for (let i = 0; i < dustCount; i++) {
            this.spawnParticle(
              slamX + (Math.random() - 0.5) * 24,
              p.y + p.h - 1,
              p.facing * (15 + Math.random() * 82) + (Math.random() - 0.5) * 65,
              -38 - Math.random() * 84,
              0.38 + Math.random() * 0.25,
              i % 3 === 0 ? 3 : 2,
              i % 4 === 0 ? '#f59e0b' : i % 2 === 0 ? '#8c7e7a' : '#4f4547',
              260,
              'dust',
            );
          }
        } else if (moveSpec.is360) {
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.32);
          for (let i = 0; i < 14; i++) {
            const side = i % 2 === 0 ? 1 : -1;
            this.spawnParticle(
              p.x + p.w / 2 + side * (12 + Math.random() * 28),
              p.y + p.h * 0.52 + (Math.random() - 0.5) * 8,
              side * (65 + Math.random() * 90),
              (Math.random() - 0.5) * 26,
              0.24 + Math.random() * 0.16,
              2,
              i % 2 === 0 ? '#f8fafc' : '#fca5a5',
              0,
              'spark',
            );
          }
        } else if (moveSpec.slashStyle === 'thrust_cone') {
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.26);
          for (let i = 0; i < 10; i++) {
            this.spawnParticle(
              p.x + p.w / 2 + p.facing * (18 + Math.random() * 24),
              p.y + p.h * 0.45 + (Math.random() - 0.5) * 10,
              p.facing * (95 + Math.random() * 95),
              (Math.random() - 0.5) * 32,
              0.2 + Math.random() * 0.12,
              2,
              i % 2 === 0 ? '#e0f2fe' : '#fde68a',
              0,
              'spark',
            );
          }
        }
      }
      if (progress >= 0.16 && progress <= 0.74) {
        this.checkPlayerSlashHits(true);
      }
      if (p.actionTimer <= 0) {
        p.action = p.onGround ? 'idle' : 'fall';
      }
    } else if (p.action === 'attack') {
      const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
      const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, (p.comboStep || 1) as 1 | 2 | 3, false);
      p.actionTimer -= dt;
      p.vx *= Math.pow(0.08, dt);
      const progress = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
      if (moveSpec.doubleHit && progress >= 0.52 && !p.doubleHitTriggered) {
        // Rapid Double Horizontal Cross-Slash / Flurry second strike window!
        p.doubleHitTriggered = true;
        p.attackHitIds = [];
        this.sound.playSlash(2);
      }
      if (moveSpec.groundSlamDust && progress >= 0.36 && !p.heavySlamDustSpawned) {
        p.heavySlamDustSpawned = true;
        this.sound.playHeavySlam();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
        const slamX = p.x + p.w / 2 + p.facing * 20;
        for (let i = 0; i < 10; i++) {
          this.spawnParticle(
            slamX + (Math.random() - 0.5) * 16,
            p.y + p.h - 1,
            p.facing * (12 + Math.random() * 55) + (Math.random() - 0.5) * 40,
            -28 - Math.random() * 55,
            0.3 + Math.random() * 0.2,
            2,
            i % 2 === 0 ? '#9c8f88' : '#574c48',
            240,
            'dust',
          );
        }
      }
      // Deliberate attack active frames (extended cleanly for double-hit finishers!)
      const activeStart = moveSpec.doubleHit ? 0.18 : 0.24;
      const activeEnd = moveSpec.doubleHit ? 0.84 : 0.62;
      if (progress >= activeStart && progress <= activeEnd) {
        this.checkPlayerSlashHits(false);
      }
      if (p.actionTimer <= 0) {
        p.action = p.onGround ? 'idle' : 'fall';
      }
    } else if (p.action === 'incense') {
      // 1.2s Incense Offering Ritual at active Lư Hương!
      const shrineX = this.getActiveShrineX();
      const shrineY = this.getActiveShrineY();
      p.actionTimer -= dt;
      p.vx = 0;
      p.vy = 0;
      if (Math.random() < dt * 14) {
        this.spawnParticle(
          shrineX - 10 + (Math.random() - 0.5) * 12,
          shrineY - 22,
          (Math.random() - 0.5) * 10,
          -20 - Math.random() * 22,
          0.55,
          1,
          Math.random() > 0.45 ? '#ffd27d' : '#ff6a26',
          -6,
          'ember',
        );
      }
      if (p.actionTimer <= 0) {
        this.restAtShrine(this.activeShrineId);
        return;
      }
    } else if (p.action === 'pickup') {
      // 0.45s Dark Souls-style crouching/kneeling Item Pickup animation!
      p.actionTimer -= dt;
      p.vx = 0;
      if (p.actionTimer <= 0) {
        p.action = p.onGround ? 'idle' : 'fall';
      }
    } else if (p.action === 'stand_up') {
      // Smooth 0.42s rise from kneeling & pull Huyết Linh Đao from flagstones
      p.actionTimer -= dt;
      p.vx = 0;
      if (p.actionTimer <= 0) {
        p.action = 'idle';
      }
    } else if (p.action === 'drink') {
      p.actionTimer -= dt;
      // 1.0s committed gourd drink: allow slow limping walk at 40% speed (60% slower!)
      const drinkSpeed = (p.inMud ? 66 : 124) * DRINK_SPEED_MULTIPLIER;
      if (dir !== 0) {
        p.facing = dir as 1 | -1;
        p.vx += (dir * drinkSpeed - p.vx) * Math.min(1, dt * 12);
        if (p.onGround) {
          p.walkDist += Math.abs(p.vx) * dt;
        }
      } else {
        p.vx *= Math.pow(0.01, dt);
        if (Math.abs(p.vx) < 2) p.vx = 0;
      }
      if (p.actionTimer <= 0) {
        p.action = p.onGround ? 'idle' : 'fall';
      }
    } else if (p.action === 'hurt' || p.action === 'guard_break') {
      p.actionTimer -= dt;
      p.vx *= Math.pow(0.05, dt);
      if (p.actionTimer <= 0) {
        p.action = p.onGround ? 'idle' : 'fall';
      }
    } else if (p.action === 'deflect') {
      p.deflectTimer += dt;
      p.vx *= Math.pow(0.02, dt);
      const holdingDeflect = this.held.has('KeyK') || this.mouseRightHeld || this.virtualDeflectHeld;
      if (!holdingDeflect && p.deflectTimer >= 0.16) {
        p.action = p.onGround ? 'idle' : 'fall';
        p.deflectCooldown = 0.08;
      }
    } else {
      // Free movement state (scales with Hắc Thủy slow, Heavy Armor moveSpeedMult & Thần Hành Phong Phù!)
      const armorMoveMult = getArmorStats(p.armorLevel, p.equippedArmor).moveSpeedMult;
      const buffMoveMult = getBuffMoveSpeedMultiplier(p.activeBuffs);
      const ashSlowMult = p.inAshBed ? 0.8 : 1.0;
      const baseSpeed = Math.round(
        (p.inMud ? 66 : 124 * hacThuyFx.moveSpeedMult * ashSlowMult) * armorMoveMult * buffMoveMult,
      );
      if (this.z4RootSnareTimer > 0) {
        p.vx = 0;
        if (p.onGround) p.action = 'idle';
      } else if (dir !== 0) {
        p.facing = dir as 1 | -1;
        p.vx += (dir * baseSpeed - p.vx) * Math.min(1, dt * 16);
        if (p.onGround) {
          p.action = 'run';
          p.walkDist += Math.abs(p.vx) * dt;
          if (p.inMud && Math.random() < dt * 8) {
            this.spawnParticle(
              p.x + p.w / 2,
              GROUND_Y - 1,
              -p.facing * (12 + Math.random() * 20),
              -22 - Math.random() * 18,
              0.3,
              2,
              '#222330',
              160,
              'mud',
            );
          }
        }
      } else {
        p.vx *= Math.pow(0.001, dt);
        if (Math.abs(p.vx) < 2) p.vx = 0;
        if (p.onGround) p.action = 'idle';
      }

      // Check buffered Dash
      if (p.dashBufferTimer > 0 && p.dashCooldown <= 0 && p.stamina >= 22) {
        p.dashBufferTimer = 0;
        this.startDash(dir !== 0 ? (dir as 1 | -1) : p.facing);
      }
      // Check buffered Heavy Attack (U or Hold J >= 0.28s)
      else if (p.heavyAttackBufferTimer > 0 && p.onGround) {
        p.heavyAttackBufferTimer = 0;
        const wId = p.equippedWeapon ?? 'huyet_linh_dao';
        const reqOk = meetsWeaponRequirements(wId, this.inventory.attributes).ok;
        const heavyCost = Math.round(HEAVY_STAMINA_COST * (reqOk ? 1.0 : 1.4));
        if (p.stamina >= heavyCost) {
          this.startHeavyWindup();
        } else {
          this.spawnFloatingText(p.x + p.w / 2, p.y - 10, 'THIẾU THỂ LỰC', '#a89f91');
        }
      }
      // Check buffered Light Slash Combo (or Mid-Air Sky-Lightning Blade Discharge!)
      else if (p.attackBufferTimer > 0 && !p.onGround && p.lightningChargeTimer > 0) {
        p.attackBufferTimer = 0;
        this.unleashLightningBlade();
      } else if (p.attackBufferTimer > 0) {
        const wId = p.equippedWeapon ?? 'huyet_linh_dao';
        const reqOk = meetsWeaponRequirements(wId, this.inventory.attributes).ok;
        const minLightCost = reqOk ? 12 : 17;
        if (p.stamina >= minLightCost) {
          p.attackBufferTimer = 0;
          this.startSlashCombo();
        } else {
          p.attackBufferTimer = 0;
          this.spawnFloatingText(p.x + p.w / 2, p.y - 10, 'THIẾU THỂ LỰC', '#a89f91');
        }
      }
      // Check buffered Jump (with coyote time + Watchtower Wall-Jump!)
      else if (p.jumpBufferTimer > 0 && (p.onGround || p.coyoteTimer > 0 || p.wallSlideDir !== 0)) {
        const isWallJump = !p.onGround && p.coyoteTimer <= 0 && p.wallSlideDir !== 0;
        p.jumpBufferTimer = 0;
        p.coyoteTimer = 0;
        p.onGround = false;
        p.somersaultTimer = 0;
        p.vy = p.inMud ? -274 : isWallJump ? -334 : -PLAYER_JUMP_VELOCITY;
        if (isWallJump) {
          p.vx = -p.wallSlideDir * 165;
          p.facing = (-p.wallSlideDir) as 1 | -1;
          p.wallSlideDir = 0;
          p.airJumpsLeft = 1;
        }
        p.scaleX = 0.84;
        p.scaleY = 1.18;
        p.action = 'jump';
        this.sound.playJump();
        if (p.inHacThuy && hacThuySurfaceY !== null) {
          this.spawnWaterSplash(p.x + p.w / 2, hacThuySurfaceY, 1.15);
        } else {
          for (let i = 0; i < 4; i++) {
            this.spawnParticle(
              p.x + p.w / 2 + (Math.random() - 0.5) * 8,
              p.y + p.h,
              (Math.random() - 0.5) * 30,
              -12 - Math.random() * 16,
              0.25,
              2,
              p.inMud ? '#2a2e3d' : '#73656a',
              80,
              'dust',
            );
          }
        }
      }
      // Mid-air Double Jump with 360° Somersault (Nhảy Đôi Lộn Nhào)
      else if (p.jumpBufferTimer > 0 && !p.onGround && p.airJumpsLeft > 0) {
        p.jumpBufferTimer = 0;
        p.airJumpsLeft -= 1;
        p.vy = p.inMud ? -260 : -Math.round(PLAYER_JUMP_VELOCITY * 0.94);
        if (dir !== 0) {
          p.facing = dir as 1 | -1;
        }
        p.somersaultDuration = SOMERSAULT_DURATION_SEC;
        p.somersaultTimer = SOMERSAULT_DURATION_SEC;
        p.scaleX = 0.92;
        p.scaleY = 1.08;
        p.action = 'jump';
        this.sound.playDoubleJumpWhoosh();
        // Crisp white wind-ring particle burst beneath the feet!
        const footX = p.x + p.w / 2;
        const footY = p.y + p.h - 1;
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          this.spawnParticle(
            footX + Math.cos(ang) * 5,
            footY + Math.sin(ang) * 1.8,
            Math.cos(ang) * 76,
            Math.sin(ang) * 16 + 10,
            0.26,
            i % 2 === 0 ? 2 : 1,
            i % 3 === 0 ? '#ffffff' : '#dce8f5',
            18,
            'dust',
          );
        }
      }
    }

    // Allow dash-cancel, heavy-chain, or combo-chain near end of light attack recovery
    if (p.action === 'attack' && p.actionTimer < 0.08) {
      const wId = p.equippedWeapon ?? 'huyet_linh_dao';
      const reqOk = meetsWeaponRequirements(wId, this.inventory.attributes).ok;
      const heavyCost = Math.round(HEAVY_STAMINA_COST * (reqOk ? 1.0 : 1.4));
      const minLightCost = reqOk ? 12 : 17;
      if (p.heavyAttackBufferTimer > 0 && p.onGround && p.stamina >= heavyCost) {
        p.heavyAttackBufferTimer = 0;
        this.startHeavyWindup();
      } else if (p.attackBufferTimer > 0 && p.stamina >= minLightCost) {
        p.attackBufferTimer = 0;
        this.startSlashCombo();
      } else if (p.dashBufferTimer > 0 && p.dashCooldown <= 0 && p.stamina >= 22) {
        p.dashBufferTimer = 0;
        this.startDash(dir !== 0 ? (dir as 1 | -1) : p.facing);
      }
    }

    // Gravity & Vertical Integration (with crisp Watchtower wall-slide!)
    const prevX = p.x;
    const prevBottom = p.y + p.h;
    const minWallX = this.currentMap === 'watchtower' ? 24 : 18;
    const maxWallX =
      this.currentMap === 'watchtower'
        ? WATCHTOWER_WIDTH - 24 - p.w
        : getMapWidth(this.currentMap) - p.w - 18;

    p.wallSlideDir = 0;
    if (this.currentMap === 'watchtower' && !p.onGround && p.vy > 0 && p.action !== 'dash') {
      if (p.x <= minWallX + 2 && moveLeft) {
        p.wallSlideDir = -1;
      } else if (p.x >= maxWallX - 2 && moveRight) {
        p.wallSlideDir = 1;
      }
    }

    if (p.action !== 'dash') {
      const lightningHang = p.lightningChargeTimer > 0 && !p.onGround;
      const maxFall = lightningHang ? 58 : p.wallSlideDir !== 0 ? 74 : 440;
      const effGravity = lightningHang ? PLAYER_GRAVITY * 0.28 : PLAYER_GRAVITY;
      p.vy = Math.min(maxFall, p.vy + effGravity * dt);
    } else {
      p.vy = 0;
    }

    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // World bounds, Locked Iron Gates & Active Boss Fog Gate bounds
    p.x = Math.max(minWallX, Math.min(maxWallX, p.x));
    if (this.currentMap === 'main') {
      if (!this.gateUnlocked && p.x + p.w > GATE_X - 4 && p.x < GATE_X + 12) {
        p.x = GATE_X - 4 - p.w;
        p.vx = 0;
      }
      if (!this.bridgeGateUnlocked && p.x + p.w > BRIDGE_GATE_X - 4 && p.x < BRIDGE_GATE_X + 12) {
        p.x = BRIDGE_GATE_X - 4 - p.w;
        p.vx = 0;
      }
      if (
        !this.upperBridgeGateUnlocked &&
        p.y + p.h <= BRIDGE_UPPER_Y + 10 &&
        p.x + p.w > UPPER_BRIDGE_GATE_X - 4 &&
        p.x < UPPER_BRIDGE_GATE_X + 12
      ) {
        p.x = UPPER_BRIDGE_GATE_X - 4 - p.w;
        p.vx = 0;
      }
      if (!this.manhBaDefeated && p.x + p.w > PORTAL_ZONE3_X - 6 && p.x < PORTAL_ZONE3_X + 12) {
        p.x = PORTAL_ZONE3_X - 6 - p.w;
        p.vx = 0;
      }
      if (
        !this.namThienGateUnlocked &&
        p.y + p.h <= SHRINE3_Y + 45 &&
        p.x + p.w > NAM_THIEN_GATE_X - 4 &&
        p.x < NAM_THIEN_GATE_X + 14
      ) {
        p.x = NAM_THIEN_GATE_X - 4 - p.w;
        p.vx = 0;
      }
      if (this.fogGatesActive) {
        if (p.x < FOG_GATE_LEFT_X + 8) {
          p.x = FOG_GATE_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > FOG_GATE_RIGHT_X - 8) {
          p.x = FOG_GATE_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }
      if (this.zone3FogGatesActive) {
        if (p.x < ZONE3_FOG_LEFT_X + 8) {
          p.x = ZONE3_FOG_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > ZONE3_FOG_RIGHT_X - 8) {
          p.x = ZONE3_FOG_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }
    }

    if (this.currentMap === 'act2_tram_thuy' && !this.tramThuySluiceOpen) {
      if (p.x + p.w > ACT2_Z2_SLUICE_GATE_X - 6 && p.x < ACT2_Z2_SLUICE_GATE_X + 18) {
        p.x = ACT2_Z2_SLUICE_GATE_X - 6 - p.w;
        p.vx = 0;
      }
    }

    // ACT 2 ZONE 3: Thủy Tinh Boss Arena Trigger & Fog Gate Bounds
    if (this.currentMap === 'act2_bach_dang') {
      if (
        !this.thuyTinhDefeated &&
        !this.thuyTinhFogGatesActive &&
        p.x >= ACT2_Z3_BOSS_TRIGGER_X + 18
      ) {
        if (!this.thuyTinhIntroSeen) {
          this.beginThuyTinhCutscene();
          return;
        }
        this.thuyTinhFogGatesActive = true;
        this.syncBossSummonScaling();
        const boss = this.enemies.find(
          (en) => en.type === 'thuy_tinh' && en.mapId === 'act2_bach_dang' && en.state !== 'dead',
        );
        if (boss) {
          boss.introPose = null;
          boss.state = 'chase';
          boss.x = ACT2_Z3_BOSS_THRONE_X - 96;
          boss.y = ACT2_Z3_ARENA_FLOOR_Y - boss.h;
          boss.spawnY = boss.y;
          boss.facing = -1;
        }
        this.sound.playTsunamiRoar();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.58);
        this.showToast(
          'THỦY TINH — HẮC THỦY LONG VƯƠNG',
          'Thủy cung khép màn sương! Nhảy lên Trụ Đá Cổ để tránh Đại Hồng Thủy & Sấm Sét!',
          'jade',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (this.thuyTinhFogGatesActive) {
        if (p.x < ACT2_Z3_ARENA_LEFT_X + 8) {
          p.x = ACT2_Z3_ARENA_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > ACT2_Z3_ARENA_RIGHT_X - 8) {
          p.x = ACT2_Z3_ARENA_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }
    }

    // ACT 2 SECRET SUB-ZONE: Thạch Cầm Cổ Động — Mạc Thanh Âm Arena Trigger & Fog Gate Bounds
    if (this.currentMap === 'act2_thach_cam_dong') {
      if (
        !this.macThanhAmDefeated &&
        !this.thachCamFogGatesActive &&
        p.x >= THACH_CAM_ARENA_LEFT_X + 18
      ) {
        this.thachCamFogGatesActive = true;
        this.syncBossSummonScaling();
        const boss = this.enemies.find(
          (en) => en.type === 'mac_thanh_am' && en.mapId === 'act2_thach_cam_dong' && en.state !== 'dead',
        );
        if (boss) {
          boss.state = 'chase';
          boss.stateTimer = 0.65;
          boss.facing = -1;
        }
        this.sound.playLithophoneNote(0, 1.0);
        this.sound.playLithophoneNote(4, 0.9);
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
        this.showToast(
          'THẠCH CẦM SƯ — MẠC THANH ÂM',
          'Màn sương ngọc khép chặt Điện Cổ Nhạc! Hãy lắng nghe nhịp đàn đá để Đỡ [K] phản chấn!',
          'jade',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (this.thachCamFogGatesActive) {
        if (p.x < THACH_CAM_ARENA_LEFT_X + 8) {
          p.x = THACH_CAM_ARENA_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > THACH_CAM_ARENA_RIGHT_X - 8) {
          p.x = THACH_CAM_ARENA_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }
    }

    // ACT 2 SECRET SUB-AREA 4B: Mộ Cổ Tướng Quân — Hắc Giáp Cấm Vệ Lý Thiết Y Arena Trigger & Fog Gates
    if (this.currentMap === 'act2_mo_co') {
      if (
        !this.lyThietYDefeated &&
        !this.lyThietYFogGatesActive &&
        p.x >= MO_CO_ARENA_LEFT_X + 18
      ) {
        this.lyThietYFogGatesActive = true;
        this.syncBossSummonScaling();
        const boss = this.enemies.find(
          (en) => en.type === 'ly_thiet_y' && en.mapId === 'act2_mo_co' && en.state !== 'dead',
        );
        if (boss) {
          boss.state = 'chase';
          boss.stateTimer = 0.55;
          boss.facing = -1;
          boss.frontalHitStreak = 0;
        }
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.54);
        this.showToast(
          'HẮC GIÁP CẤM VỆ — LÝ THIẾT Y',
          'Màn sương tro khép kín Chính Điện Mộ Cổ! Cẩn trọng khiên thép phản đòn khi tấn công chính diện!',
          'crimson',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (this.lyThietYFogGatesActive) {
        if (p.x < MO_CO_ARENA_LEFT_X + 8) {
          p.x = MO_CO_ARENA_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > MO_CO_ARENA_RIGHT_X - 8) {
          p.x = MO_CO_ARENA_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }
    }

    // ACT 2 ZONE 4: Rừng Thiêng Cháy Rụi — Chu Xích Viêm Mini-Boss & Mộc Vương Boss Fog Gates
    if (this.currentMap === 'act2_rung_thieng') {
      if (
        !this.chuXichViemDefeated &&
        !this.chuXichViemFogGatesActive &&
        p.x >= ACT2_Z4_MINIBOSS_LEFT_X + 20 &&
        p.x <= ACT2_Z4_MINIBOSS_RIGHT_X - 20
      ) {
        this.chuXichViemFogGatesActive = true;
        this.syncBossSummonScaling();
        const mini = this.enemies.find(
          (en) => en.type === 'chu_xich_viem' && en.mapId === 'act2_rung_thieng' && en.state !== 'dead',
        );
        if (mini) {
          mini.state = 'chase';
          mini.stateTimer = 0.5;
          mini.facing = -1;
        }
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.5);
        this.showToast(
          'HỎA QUỶ TƯỚNG QUÂN — CHU XÍCH VIÊM',
          'Màn sương lửa khép chặt Miếu Thần Bị Thiêu Rụi! Cẩn trọng Xung Kích Lửa & Chấn Địa Hỏa Ba!',
          'crimson',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (this.chuXichViemFogGatesActive) {
        if (p.x < ACT2_Z4_MINIBOSS_LEFT_X + 8) {
          p.x = ACT2_Z4_MINIBOSS_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > ACT2_Z4_MINIBOSS_RIGHT_X - 8) {
          p.x = ACT2_Z4_MINIBOSS_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }

      if (
        !this.mocVuongDefeated &&
        !this.mocVuongFogGatesActive &&
        p.x >= ACT2_Z4_ARENA_LEFT_X + 22
      ) {
        this.mocVuongFogGatesActive = true;
        this.syncBossSummonScaling();
        const boss = this.enemies.find(
          (en) => en.type === 'moc_vuong' && en.mapId === 'act2_rung_thieng' && en.state !== 'dead',
        );
        if (boss) {
          boss.state = 'chase';
          boss.stateTimer = 0.65;
          boss.facing = -1;
        }
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.62);
        this.showToast(
          'CỔ THỤ THÀNH TINH — MỘC VƯƠNG THẦN MỘC',
          'Cổ Mộc Tế Đàn khép màn sương! Dùng hỏa công để thiêu rụi lớp vỏ cổ thụ ngàn năm!',
          'crimson',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (this.mocVuongFogGatesActive) {
        if (p.x < ACT2_Z4_ARENA_LEFT_X + 8) {
          p.x = ACT2_Z4_ARENA_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > ACT2_Z4_ARENA_RIGHT_X - 8) {
          p.x = ACT2_Z4_ARENA_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }

      // Side Treasure Bridge Hắc Hỏa Wall (X: 5200, extinguished by opening Canopy Aqueduct above!)
      if (
        !this.z4WaterChannelOpened &&
        p.y + p.h > 170 &&
        p.y + p.h <= 214 &&
        p.x + p.w > ACT2_Z4_WATER_WALL_X - 6 &&
        p.x < ACT2_Z4_WATER_WALL_X + 18
      ) {
        p.x = ACT2_Z4_WATER_WALL_X - 6 - p.w;
        p.vx = -120;
        if (p.invulnTimer <= 0) {
          const resist = getBurnResistanceMultiplier(this.inventory.equippedRings);
          const wallDmg = Math.max(4, Math.round(9 * resist));
          p.hp = Math.max(0, p.hp - wallDmg);
          p.blackFireBurnTimer = Math.max(p.blackFireBurnTimer, 2.5);
          p.invulnTimer = 0.45;
          p.hitFlashTimer = 0.2;
          this.sound.playLavaBurn();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
          this.spawnFloatingText(p.x + p.w / 2, p.y - 16, `TƯỜNG LỬA HẮC ÁM! -${wallDmg}`, '#fb923c');
          if (p.hp <= 0) {
            this.triggerPlayerDeath();
            return;
          }
        }
      }

      // Hang Tế Cổ Thụ barriers (ground level only — canopy bridge at Y=168 passes cleanly overhead!)
      if (p.y + p.h > 172 && p.y < ACT2_Z4_FLOOR_Y + 8) {
        const preBarrierX = p.x - p.vx * dt;
        // East rear trunk wall of the hollow (ACT2_Z4_HOLLOW_REAR_X = 6582)
        if (p.x + p.w > ACT2_Z4_HOLLOW_REAR_X && p.x < ACT2_Z4_HOLLOW_REAR_X + 16) {
          if (preBarrierX + p.w <= ACT2_Z4_HOLLOW_REAR_X + 4) {
            p.x = ACT2_Z4_HOLLOW_REAR_X - p.w;
            p.vx = Math.min(0, p.vx);
          } else {
            p.x = ACT2_Z4_HOLLOW_REAR_X + 16;
            p.vx = Math.max(0, p.vx);
          }
        }
        // West burnable dried-root wall sealing the hollow (ACT2_Z4_BURNABLE_WALL_X = 6450)
        if (
          !this.z4BurnableWallBroken &&
          p.x + p.w > ACT2_Z4_BURNABLE_WALL_X - 4 &&
          p.x < ACT2_Z4_BURNABLE_WALL_X + 16
        ) {
          p.x = ACT2_Z4_BURNABLE_WALL_X - 4 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }
    }

    // ACT 2 ZONE 5: Đỉnh Đền Tản Viên — Hắc Thạch Đại Tướng Mini-Boss & Sơn Tinh Final Boss Triggers
    if (this.currentMap === 'act2_dinh_tan_vien') {
      if (
        !this.hacThachDefeated &&
        !this.hacThachFogGatesActive &&
        p.x >= ACT2_Z5_MINIBOSS_LEFT_X + 20 &&
        p.x <= ACT2_Z5_MINIBOSS_RIGHT_X - 20
      ) {
        this.hacThachFogGatesActive = true;
        this.syncBossSummonScaling();
        const mini = this.enemies.find(
          (en) => en.type === 'hac_thach_dai_tuong' && en.mapId === 'act2_dinh_tan_vien' && en.state !== 'dead',
        );
        if (mini) {
          mini.state = 'chase';
          mini.stateTimer = 0.55;
          mini.facing = -1;
        }
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.52);
        this.showToast(
          'HẮC THẠCH ĐẠI TƯỚNG',
          'Màn sương tím khép chặt Hang Linh Mạch! Nhảy tránh cú húc tường để phản công!',
          'crimson',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (this.hacThachFogGatesActive) {
        if (p.x < ACT2_Z5_MINIBOSS_LEFT_X + 8) {
          p.x = ACT2_Z5_MINIBOSS_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > ACT2_Z5_MINIBOSS_RIGHT_X - 8) {
          p.x = ACT2_Z5_MINIBOSS_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }

      const sonTinhBoss = this.enemies.find(
        (en) =>
          en.type === 'son_tinh' &&
          en.mapId === 'act2_dinh_tan_vien' &&
          en.state !== 'dead' &&
          en.state !== 'dying',
      );
      if (!this.sonTinhDefeated && sonTinhBoss && !this.sonTinhFogGatesActive && p.x >= 11380) {
        if (!this.sonTinhIntroSeen && !this.isMemoryRematch) {
          this.beginSonTinhIntroCutscene();
          return;
        } else {
          this.sonTinhFogGatesActive = true;
          this.syncBossSummonScaling();
          sonTinhBoss.sonTinhPose = null;
          sonTinhBoss.state = 'chase';
          sonTinhBoss.stateTimer = 0.65;
          sonTinhBoss.facing = -1;
          this.sound.playGateOpen();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.62);
          this.syncBgm();
          this.pushHud();
        }
      }
      if (this.sonTinhFogGatesActive) {
        if (p.x < ACT2_Z5_ARENA_LEFT_X + 8) {
          p.x = ACT2_Z5_ARENA_LEFT_X + 8;
          p.vx = Math.max(0, p.vx);
        }
        if (p.x + p.w > ACT2_Z5_ARENA_RIGHT_X - 8) {
          p.x = ACT2_Z5_ARENA_RIGHT_X - 8 - p.w;
          p.vx = Math.min(0, p.vx);
        }
      }
      if (
        sonTinhBoss &&
        (sonTinhBoss.stoneWallTimer ?? 0) > 0 &&
        sonTinhBoss.stoneWallX !== undefined &&
        p.y + p.h > ACT2_Z5_SUMMIT_Y - 58
      ) {
        const wallX = sonTinhBoss.stoneWallX;
        if (p.x + p.w > wallX - 11 && p.x < wallX + 11) {
          if (prevX + p.w * 0.5 <= wallX) {
            p.x = wallX - 11 - p.w;
            p.vx = Math.min(0, p.vx);
          } else {
            p.x = wallX + 11;
            p.vx = Math.max(0, p.vx);
          }
        }
      }
    }

    // ACT 3 ZONE 2: Ngoại Vi Chiến Hào — Mini-Boss 1 (Đội Trưởng Hỏa Mai) & Mini-Boss 2 (Thiết Giáp Thủ Thành) & Rival Duel
    if (this.currentMap === 'act3_ngoai_vi') {
      if (
        !this.doiTruongHoaMaiDefeated &&
        !this.doiTruongFogGatesActive &&
        p.x >= ACT3_Z2_MINIBOSS1_LEFT_X + 24 &&
        p.x <= ACT3_Z2_MINIBOSS1_RIGHT_X - 24
      ) {
        this.doiTruongFogGatesActive = true;
        this.syncBossSummonScaling();
        const mb1 = this.enemies.find(
          (en) => en.type === 'doi_truong_hoa_mai' && en.mapId === 'act3_ngoai_vi' && en.state !== 'dead',
        );
        if (mb1) {
          mb1.state = 'chase';
          mb1.stateTimer = 0.45;
          mb1.facing = -1;
        }
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.48);
        this.showToast(
          'ĐỘI TRƯỞNG HỎA MAI',
          'Màn sương đỏ khép chặt Pháo Đài Đá Ong! Coi chừng loạt đạn ba phát và bom đất sét!',
          'crimson',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (
        !this.thietGiapThuThanhDefeated &&
        !this.thietGiapFogGatesActive &&
        p.x >= ACT3_Z2_MINIBOSS2_LEFT_X + 24 &&
        p.x <= ACT3_Z2_MINIBOSS2_RIGHT_X - 24
      ) {
        this.thietGiapFogGatesActive = true;
        this.syncBossSummonScaling();
        const mb2 = this.enemies.find(
          (en) => en.type === 'thiet_giap_thu_thanh' && en.mapId === 'act3_ngoai_vi' && en.state !== 'dead',
        );
        if (mb2) {
          mb2.state = 'chase';
          mb2.stateTimer = 0.45;
          mb2.facing = -1;
        }
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.52);
        this.showToast(
          'THIẾT GIÁP THỦ THÀNH',
          'Thiết Giáp Tướng Quân phong tỏa cổng Cổ Loa! Phá giáp bằng Đòn Mạnh [U] hoặc Phản Đòn [K]!',
          'crimson',
        );
        this.syncBgm();
        this.pushHud();
      }
      if (!this.thietGiapThuThanhDefeated && p.x + p.w > ACT3_Z2_COLOA_GATE_X - 18) {
        p.x = ACT3_Z2_COLOA_GATE_X - 18 - p.w;
        p.vx = Math.min(0, p.vx);
      }
    }

    // Platform & Ground Collision per currentMap!
    // Dodge-roll i-frames (action === 'dash') NEVER bypass solid terrain, floors, or boss arena bounds.
    const wasOnGround = p.onGround;
    p.onGround = false;
    const allPlatforms = getPlatformsForMap(
      this.currentMap,
      this.tramThuyDrawbridgeDropped,
      this.bachDangShortcutDropped,
      this.rungThiengShortcutDropped,
    );
    const activeWaterLineY =
      this.currentMap === 'act2_bach_dang' ? ACT2_Z3_WATER_SURFACE_Y : ACT2_Z2_WATER_SURFACE_Y;
    for (const plat of allPlatforms) {
      if (
        (this.currentMap === 'act2_tram_thuy' || this.currentMap === 'act2_bach_dang') &&
        plat.kind === 'ground' &&
        plat.y < activeWaterLineY &&
        p.y + p.h > plat.y + 10 &&
        p.x + p.w > plat.x &&
        p.x < plat.x + plat.w
      ) {
        if (prevX + p.w <= plat.x + 4) {
          p.x = plat.x - p.w;
          p.vx = Math.min(0, p.vx);
          continue;
        } else if (prevX >= plat.x + plat.w - 4) {
          p.x = plat.x + plat.w;
          p.vx = Math.max(0, p.vx);
          continue;
        }
      }
      if (
        (this.currentMap === 'act2_dinh_tan_vien' || this.currentMap === 'act3_thon_nho') &&
        plat.kind === 'stone' &&
        plat.h >= 24 &&
        p.y + p.h > plat.y + 22 &&
        p.x + p.w > plat.x &&
        p.x < plat.x + plat.w
      ) {
        if (prevX + p.w <= plat.x + 4) {
          p.x = plat.x - p.w;
          p.vx = Math.min(0, p.vx);
          continue;
        } else if (prevX >= plat.x + plat.w - 4) {
          p.x = plat.x + plat.w;
          p.vx = Math.max(0, p.vx);
          continue;
        }
      }
      if (
        this.currentMap === 'act3_ngoai_vi' &&
        plat.kind === 'ground' &&
        p.y + p.h > plat.y + 20 &&
        p.x + p.w > plat.x &&
        p.x < plat.x + plat.w
      ) {
        if (prevX + p.w <= plat.x + 6) {
          p.x = plat.x - p.w;
          p.vx = Math.min(0, p.vx);
          continue;
        } else if (prevX >= plat.x + plat.w - 6) {
          p.x = plat.x + plat.w;
          p.vx = Math.max(0, p.vx);
          continue;
        }
      }
      if (p.x + p.w <= plat.x + 2 || p.x >= plat.x + plat.w - 2) continue;
      const isSolidBossDeck =
        (this.currentMap === 'main' && plat.y === NAM_THIEN_ARENA_Y && plat.w >= 1000) ||
        ((this.currentMap === 'act2_dinh_tan_vien' || this.currentMap === 'act3_thon_nho') &&
          plat.kind === 'stone' &&
          plat.h >= 24);
      if (plat.kind === 'ground' || isSolidBossDeck) {
        if (p.y + p.h >= plat.y && prevBottom <= plat.y + 22) {
          p.y = plat.y - p.h;
          p.vy = 0;
          p.onGround = true;
        }
      } else {
        // One-way elevated broken stone / wooden bridge / watchtower / crypt platforms
        // Swept landing check after horizontal dodge displacement (prevBottom <= floorTop + 8)
        if (p.vy >= 0 && prevBottom <= plat.y + 8 && p.y + p.h >= plat.y) {
          p.y = plat.y - p.h;
          p.vy = 0;
          p.onGround = true;
        }
      }
    }

    // Active Boss Arena Anti-Noclip Failsafe (strictly clamp X inside fog gates & Y above solid arena floor)
    if (this.currentMap === 'main' && this.fogGatesActive) {
      p.x = Math.max(FOG_GATE_LEFT_X + 8, Math.min(FOG_GATE_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > GROUND_Y) {
        p.y = GROUND_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'main' && this.zone3FogGatesActive) {
      p.x = Math.max(ZONE3_FOG_LEFT_X + 8, Math.min(ZONE3_FOG_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > NAM_THIEN_ARENA_Y) {
        p.y = NAM_THIEN_ARENA_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act2_bach_dang' && this.thuyTinhFogGatesActive) {
      p.x = Math.max(ACT2_Z3_ARENA_LEFT_X + 8, Math.min(ACT2_Z3_ARENA_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT2_Z3_ARENA_FLOOR_Y) {
        p.y = ACT2_Z3_ARENA_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act2_thach_cam_dong' && this.thachCamFogGatesActive) {
      p.x = Math.max(THACH_CAM_ARENA_LEFT_X + 8, Math.min(THACH_CAM_ARENA_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > THACH_CAM_FLOOR_Y) {
        p.y = THACH_CAM_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act2_mo_co' && this.lyThietYFogGatesActive) {
      p.x = Math.max(MO_CO_ARENA_LEFT_X + 8, Math.min(MO_CO_ARENA_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > MO_CO_FLOOR_Y) {
        p.y = MO_CO_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act2_rung_thieng' && this.chuXichViemFogGatesActive) {
      p.x = Math.max(ACT2_Z4_MINIBOSS_LEFT_X + 8, Math.min(ACT2_Z4_MINIBOSS_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT2_Z4_FLOOR_Y) {
        p.y = ACT2_Z4_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act2_rung_thieng' && this.mocVuongFogGatesActive) {
      p.x = Math.max(ACT2_Z4_ARENA_LEFT_X + 8, Math.min(ACT2_Z4_ARENA_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT2_Z4_FLOOR_Y) {
        p.y = ACT2_Z4_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act2_dinh_tan_vien' && this.hacThachFogGatesActive) {
      p.x = Math.max(ACT2_Z5_MINIBOSS_LEFT_X + 8, Math.min(ACT2_Z5_MINIBOSS_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT2_Z5_MINIBOSS_Y) {
        p.y = ACT2_Z5_MINIBOSS_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act2_dinh_tan_vien' && this.sonTinhFogGatesActive) {
      p.x = Math.max(ACT2_Z5_ARENA_LEFT_X + 8, Math.min(ACT2_Z5_ARENA_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT2_Z5_SUMMIT_Y) {
        p.y = ACT2_Z5_SUMMIT_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act3_ngoai_vi' && this.doiTruongFogGatesActive) {
      p.x = Math.max(ACT3_Z2_MINIBOSS1_LEFT_X + 8, Math.min(ACT3_Z2_MINIBOSS1_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT3_Z2_FLOOR_Y) {
        p.y = ACT3_Z2_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.currentMap === 'act3_ngoai_vi' && this.thietGiapFogGatesActive) {
      p.x = Math.max(ACT3_Z2_MINIBOSS2_LEFT_X + 8, Math.min(ACT3_Z2_MINIBOSS2_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT3_Z2_FLOOR_Y) {
        p.y = ACT3_Z2_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (
      this.currentMap === 'act3_ngoai_vi' &&
      this.enemies.some((en) => en.mapId === 'act3_ngoai_vi' && en.type === 'le_thanh_ha' && en.duelSparring)
    ) {
      p.x = Math.max(ACT3_Z2_LE_THANH_HA_LEFT_X + 8, Math.min(ACT3_Z2_LE_THANH_HA_RIGHT_X - 8 - p.w, p.x));
      if (p.y + p.h > ACT3_Z2_FLOOR_Y) {
        p.y = ACT3_Z2_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.isMemoryRematch && this.memoryBossId === 'huyet_ma') {
      p.x = Math.max(HUYET_MA_ARENA_MIN_X + 8, Math.min(HUYET_MA_ARENA_MAX_X - 8 - p.w, p.x));
      if (p.y + p.h > INFERNO_FLOOR_Y) {
        p.y = INFERNO_FLOOR_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    } else if (this.isMemoryRematch && this.memoryBossId === 'tran_hac_thuy') {
      p.x = Math.max(6726, Math.min(7034 - p.w, p.x));
      if (p.y + p.h > ACT2_Z2_DRY_GROUND_Y) {
        p.y = ACT2_Z2_DRY_GROUND_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    }

    // Abyssal fall lethal pit safety (Act 1 Huyết Hỏa Địa Ngục & Act 2 Bottomless Chasms!)
    if (this.currentMap === 'main' && p.y > 2480) {
      this.spawnFloatingText(p.x + p.w / 2, p.y - 14, 'RƠI XUỐNG VỰC SÂU!', '#ff3845');
      this.triggerPlayerDeath(true);
      return;
    }
    if (this.currentMap === 'act2_rung_thieng' && p.y > ACT2_Z4_LOWER_FLOOR_Y + 70) {
      this.spawnFloatingText(p.x + p.w / 2, ACT2_Z4_LOWER_FLOOR_Y + 20, 'RƠI XUỐNG VỰC SÂU!', '#ff3845');
      this.triggerPlayerDeath(true);
      return;
    }
    if (
      (this.currentMap === 'act2_tan_vien' ||
        this.currentMap === 'act2_tram_thuy' ||
        this.currentMap === 'act2_bach_dang' ||
        this.currentMap === 'act2_thach_cam_dong' ||
        this.currentMap === 'act2_mo_co') &&
      p.y > VIRTUAL_HEIGHT + 180
    ) {
      this.spawnFloatingText(p.x + p.w / 2, VIRTUAL_HEIGHT + 120, 'RƠI XUỐNG VỰC SÂU!', '#ff3845');
      this.triggerPlayerDeath(true);
      return;
    }
    if (this.currentMap === 'act2_dinh_tan_vien') {
      const chasmThresholdY = getAct2Z5BaseY(p.x + p.w * 0.5) + 180;
      if (p.y > chasmThresholdY) {
        const fallDmg = Math.max(12, Math.round(p.maxHp * 0.22));
        p.hp = Math.max(0, p.hp - fallDmg);
        p.vx = 0;
        p.vy = 0;
        this.sound.playPlayerHurt();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
        if (p.hp <= 0) {
          this.spawnFloatingText(p.x + p.w / 2, p.y - 14, 'RƠI XUỐNG VỰC MÂY!', '#ff3845');
          this.triggerPlayerDeath(true);
          return;
        }
        if (this.lastSafeLedgeMap === 'act2_dinh_tan_vien') {
          p.x = this.lastSafeLedgeX;
          p.y = this.lastSafeLedgeY;
        } else {
          p.x = ACT2_Z5_SPAWN_X;
          p.y = ACT2_Z5_FOOT_Y - p.h;
        }
        p.invulnTimer = Math.max(p.invulnTimer, 0.9);
        this.spawnFloatingText(p.x + p.w / 2, p.y - 16, `RƠI VỰC MÂY! -${fallDmg}`, '#fb923c');
      }
    }
    if (this.currentMap === 'act3_thon_nho') {
      const chasmThresholdY = getAct3Z1BaseY(p.x + p.w * 0.5) + 180;
      if (p.y > chasmThresholdY) {
        const fallDmg = Math.max(12, Math.round(p.maxHp * 0.22));
        p.hp = Math.max(0, p.hp - fallDmg);
        p.vx = 0;
        p.vy = 0;
        this.sound.playPlayerHurt();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
        if (p.hp <= 0) {
          this.spawnFloatingText(p.x + p.w / 2, p.y - 14, 'RƠI XUỐNG VỰC ĐÁ!', '#ff3845');
          this.triggerPlayerDeath(true);
          return;
        }
        if (this.lastSafeLedgeMap === 'act3_thon_nho') {
          p.x = this.lastSafeLedgeX;
          p.y = this.lastSafeLedgeY;
        } else {
          p.x = ACT3_Z1_SPAWN_X;
          p.y = ACT3_Z1_SPAWN_Y - p.h;
        }
        p.invulnTimer = Math.max(p.invulnTimer, 0.9);
        this.spawnFloatingText(p.x + p.w / 2, p.y - 16, `TRƯỢT VỰC ĐÁ! -${fallDmg}`, '#fb923c');
      }
    }
    if (this.currentMap === 'act3_ngoai_vi' && p.y > 460) {
      const fallDmg = Math.max(10, Math.round(p.maxHp * 0.18));
      p.hp = Math.max(0, p.hp - fallDmg);
      p.vx = 0;
      p.vy = 0;
      this.sound.playPlayerHurt();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.4);
      if (p.hp <= 0) {
        this.spawnFloatingText(p.x + p.w / 2, 430, 'RƠI XUỐNG HẦM SỤP!', '#ff3845');
        this.triggerPlayerDeath(true);
        return;
      }
      if (this.lastSafeLedgeMap === 'act3_ngoai_vi') {
        p.x = this.lastSafeLedgeX;
        p.y = this.lastSafeLedgeY;
      } else {
        p.x = ACT3_Z2_SPAWN_X;
        p.y = ACT3_Z2_FLOOR_Y - p.h;
      }
      p.invulnTimer = Math.max(p.invulnTimer, 0.9);
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, `RƠI CHIẾN HÀO! -${fallDmg}`, '#fb923c');
    }

    if (p.onGround) {
      // LETHAL GROUNDING: Touching the ground while still holding absorbed Sky Lightning = INSTANT DEATH!
      if (isLethalLightningGrounding(p.lightningChargeTimer, p.onGround)) {
        p.lightningChargeTimer = 0;
        this.sound.playThunderStrike();
        this.shakeTrauma = 0.92;
        this.spawnFloatingText(p.x + p.w / 2, p.y - 22, 'CHẠM ĐẤT KHI MANG LÔI — TỬ VONG!', '#ff2a38');
        for (let k = 0; k < 24; k++) {
          const ang = (Math.PI * 2 * k) / 24;
          this.spawnParticle(
            p.x + p.w / 2,
            p.y + p.h * 0.5,
            Math.cos(ang) * (70 + Math.random() * 120),
            Math.sin(ang) * (70 + Math.random() * 120),
            0.42,
            2,
            k % 2 === 0 ? '#ffe878' : '#ff2a38',
            80,
            'spark',
          );
        }
        this.triggerPlayerDeath();
        return;
      }
      p.coyoteTimer = 0.1;
      p.airJumpsLeft = 1;
      p.somersaultTimer = 0;
      p.wallSlideDir = 0;
      if (!wasOnGround) {
        p.scaleX = 1.22;
        p.scaleY = 0.78;
        if (p.action === 'jump' || p.action === 'fall') p.action = 'idle';
        if (this.currentMap === 'act2_tram_thuy' || this.currentMap === 'act2_bach_dang') {
          const landSurfaceY = getHacThuySurfaceY(p.x + p.w / 2, this.currentMap);
          if (landSurfaceY !== null && p.y + p.h > landSurfaceY + 2) {
            this.spawnWaterSplash(p.x + p.w / 2, landSurfaceY, 1.35);
          }
        }
      }
      // Record last safe solid ground ledge for abyss/lava soul drop & safe-respawn
      if (!p.inMud && !p.inAshBed && p.action !== 'hurt' && p.action !== 'guard_break') {
        const nearLava =
          this.currentMap === 'main' &&
          LAVA_ZONES.some(
            (lz) =>
              p.x + p.w > lz.x - 12 &&
              p.x < lz.x + lz.w + 12 &&
              p.y + p.h >= lz.y - 14 &&
              p.y <= lz.y + lz.h,
          );
        if (!nearLava) {
          this.lastSafeLedgeX = p.x;
          this.lastSafeLedgeY = p.y;
          this.lastSafeLedgeMap = this.currentMap;
        }
      }
    } else if (p.action === 'idle' || p.action === 'run') {
      p.action = p.vy < 0 ? 'jump' : 'fall';
    }

    // Show Grapple tutorial card once upon approaching the first Spirit Lantern
    if (!this.seenTutorials.has('grapple') && this.phase === 'playing') {
      const nearLantern = findNearestGrappleLantern(
        p.x + p.w / 2,
        p.y + p.h / 2,
        p.facing,
        getLanternsForMap(this.currentMap),
        350,
        this.getDisabledLanternIds(),
      );
      if (nearLantern) {
        this.triggerTutorial('grapple');
      }
    }
  }

  private resetZone4EphemeralHazards() {
    this.z4BurnableWallHp = this.z4BurnableWallBroken ? 0 : 5;
    this.z4WaterfallTimer = 0;
    this.z4EmberGaleTimer = 0;
    this.z4EmberGaleCooldown = 26;
    this.z4GaleBranchSpawnTimer = 0;
    this.z4GaleTelegraphs = [];
    this.z4RootSnareTimer = 0;
    this.z4RootTrapCooldown = 0;
    this.z4OilJars = ACT2_Z4_OIL_JAR_SPAWNS.map((j) => ({ ...j, broken: false }));
  }

  private detonateOilJar(jar: { id: string; x: number; y: number; broken: boolean }) {
    if (jar.broken) return;
    jar.broken = true;
    const jx = jar.x;
    const jy = jar.y - 10;
    this.sound.playGunshot(true);
    this.sound.playFireBreath();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
    this.weaponShockBursts.push({
      kind: 'crimson',
      mapId: this.currentMap,
      x: jx,
      y: jy,
      radius: 74,
      life: 0.36,
      maxLife: 0.36,
      primaryColor: '#ea580c',
      secondaryColor: '#fef08a',
    });
    this.fireTrails.push({
      id: `jar_trail_${this.projectileSeq++}`,
      x: jx - 28,
      y: jar.y,
      w: 56,
      life: 3.6,
      maxLife: 3.6,
      mapId: this.currentMap,
    });
    this.spawnFloatingText(jx, jy - 18, 'NỔ CHUM DẦU HẮC HỎA!', '#fb923c');
    for (let k = 0; k < 24; k++) {
      const ang = (Math.PI * 2 * k) / 24;
      this.spawnParticle(
        jx,
        jy,
        Math.cos(ang) * (55 + Math.random() * 95),
        Math.sin(ang) * 60 - 35,
        0.46,
        k % 3 === 0 ? 3 : 2,
        k % 2 === 0 ? '#f97316' : '#fef08a',
        120,
        'ember',
      );
    }

    if (
      this.currentMap === 'act2_rung_thieng' &&
      !this.z4TombWallBroken &&
      (jar.id === 'z4_jar_tomb_wall' ||
        (Math.abs(jar.x - ACT2_Z4_TOMB_ENTRANCE_X) <= 75 &&
          Math.abs(jar.y - ACT2_Z4_LOWER_FLOOR_Y) <= 45))
    ) {
      this.breakZone4TombWall();
    }

    for (const e of this.enemies) {
      if (e.mapId !== this.currentMap || e.state === 'dead' || e.state === 'dying') continue;
      if (e.type === 'le_thanh_ha' && !e.duelSparring) continue;
      const ex = e.x + e.w / 2;
      const ey = e.y + e.h / 2;
      if (Math.hypot(ex - jx, ey - jy) > 78 + e.w * 0.35) continue;

      const isFireRes = e.type === 'chu_xich_viem' || e.type === 'thuy_tinh' || e.type === 'ly_thiet_y';
      const fireVuln = !isFireRes && isFireVulnerableEnemy(e.type);
      const dmg = Math.round(72 * (isFireRes ? 0.55 : fireVuln ? 1.5 : 1.0));
      const prevHp = e.hp;
      e.hp = Math.max(0, e.hp - dmg);
      applyEnemyDamageTrail(e, dmg, prevHp);
      e.posture = Math.min(e.maxPosture, e.posture + 45);
      e.postureDecayDelay = 3.2;
      e.hitFlashTimer = 0.24;
      if (!isFireRes) {
        e.burnTimer = Math.max(e.burnTimer ?? 0, fireVuln ? 5.0 : 3.8);
        e.burnRate = Math.max(e.burnRate ?? 10, fireVuln ? 16 : 10);
      }
      if (!e.isBoss && e.state !== 'staggered') {
        e.vx += (ex >= jx ? 1 : -1) * 140;
        e.state = 'hurt';
        e.stateTimer = 0.3;
      }
      this.spawnFloatingText(ex, e.y - 16, `-${dmg} NỔ DẦU!`, '#fde047');
      if (e.hp <= 0) {
        this.killEnemy(e);
      } else if (this.resolveLeThanhHaDuelYield(e)) {
        // Rival yielded honorably
      } else if (e.posture >= e.maxPosture && e.state !== 'staggered') {
        this.staggerEnemy(e);
      }
    }

    const p = this.player;
    if (p.action !== 'dead' && p.action !== 'dash' && p.invulnTimer <= 0) {
      const distP = Math.hypot(p.x + p.w / 2 - jx, p.y + p.h / 2 - jy);
      if (distP <= 66) {
        const resist = getBurnResistanceMultiplier(this.inventory.equippedRings);
        const selfDmg = Math.max(6, Math.round(24 * resist));
        p.hp = Math.max(0, p.hp - selfDmg);
        p.blackFireBurnTimer = Math.max(p.blackFireBurnTimer, 3.2);
        p.hitFlashTimer = 0.24;
        p.invulnTimer = 0.42;
        this.spawnFloatingText(p.x + p.w / 2, p.y - 16, `BỎNG DẦU NỔ! -${selfDmg}`, '#ff5940');
        if (p.hp <= 0) {
          this.triggerPlayerDeath();
        }
      }
    }
    this.pushHud();
  }

  private breakZone4BurnableWall() {
    if (this.z4BurnableWallBroken) return;
    this.z4BurnableWallBroken = true;
    this.z4BurnableWallHp = 0;
    this.sound.playGateOpen();
    this.sound.playFireBreath();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.6);
    this.spawnFloatingText(
      ACT2_Z4_BURNABLE_WALL_X,
      ACT2_Z4_FLOOR_Y - 34,
      'THIÊU RỤI BỨC TƯỜNG RỄ KHÔ!',
      '#fde047',
    );
    this.showToast(
      'KHAI MỞ HANG TẾ CỔ THỤ!',
      'Bức Tường Rễ Khô đã cháy rụi, để lộ hốc cổ thụ chứa báu vật cổ xưa.',
      'gold',
    );
    for (let k = 0; k < 26; k++) {
      this.spawnParticle(
        ACT2_Z4_BURNABLE_WALL_X + (Math.random() - 0.5) * 14,
        ACT2_Z4_FLOOR_Y - 8 - Math.random() * 44,
        (Math.random() - 0.5) * 110,
        -25 - Math.random() * 85,
        0.55,
        k % 2 === 0 ? 3 : 2,
        k % 2 === 0 ? '#f97316' : '#fde047',
        120,
        'ember',
      );
    }
    this.saveProgress();
    this.pushHud();
  }

  private breakZone4TombWall() {
    if (this.z4TombWallBroken) return;
    this.z4TombWallBroken = true;
    this.sound.playGateOpen();
    this.sound.playFireBreath();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
    this.spawnFloatingText(
      ACT2_Z4_TOMB_ENTRANCE_X,
      ACT2_Z4_LOWER_FLOOR_Y - 36,
      'PHÁ VỠ TƯỜNG ĐÁ MỘ CỔ!',
      '#fde047',
    );
    this.showToast(
      'ĐÃ PHÁ MỞ LỐI VÀO MỘ CỔ TƯỚNG QUÂN!',
      'Bức tường đá cổ nứt toác, lộ ra bậc thang dẫn xuống Hầm Tro Ngàn Năm. Nhấn [E] để tiến vào!',
      'gold',
    );
    for (let k = 0; k < 28; k++) {
      this.spawnParticle(
        ACT2_Z4_TOMB_ENTRANCE_X + (Math.random() - 0.5) * 18,
        ACT2_Z4_LOWER_FLOOR_Y - 8 - Math.random() * 44,
        (Math.random() - 0.5) * 125,
        -25 - Math.random() * 90,
        0.58,
        k % 2 === 0 ? 3 : 2,
        k % 3 === 0 ? '#fb923c' : k % 2 === 0 ? '#78716c' : '#fde047',
        140,
        'ember',
      );
    }
    this.saveProgress();
    this.pushHud();
  }

  private triggerExplosiveFireTalismanBlast(
    bx: number,
    by: number,
    baseDamage: number,
    basePosture: number,
  ) {
    this.sound.playGunshot(true);
    this.sound.playFireBreath();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.52);
    this.weaponShockBursts.push({
      kind: 'crimson',
      mapId: this.currentMap,
      x: bx,
      y: by,
      radius: 66,
      life: 0.34,
      maxLife: 0.34,
      primaryColor: '#ea580c',
      secondaryColor: '#fef08a',
    });
    for (let k = 0; k < 22; k++) {
      const ang = (Math.PI * 2 * k) / 22;
      this.spawnParticle(
        bx,
        by,
        Math.cos(ang) * (50 + Math.random() * 90),
        Math.sin(ang) * 65 - 20,
        0.4,
        k % 2 === 0 ? 3 : 2,
        k % 2 === 0 ? '#f97316' : '#fef08a',
        90,
        'ember',
      );
    }

    if (this.currentMap === 'act2_rung_thieng') {
      for (const jar of this.z4OilJars) {
        if (!jar.broken && Math.hypot(jar.x - bx, jar.y - 10 - by) <= 74) {
          this.detonateOilJar(jar);
        }
      }
      if (
        !this.z4BurnableWallBroken &&
        Math.abs(bx - ACT2_Z4_BURNABLE_WALL_X) <= 78 &&
        by >= 158 &&
        by <= ACT2_Z4_FLOOR_Y + 12
      ) {
        this.breakZone4BurnableWall();
      }
      if (
        !this.z4TombWallBroken &&
        Math.abs(bx - ACT2_Z4_TOMB_ENTRANCE_X) <= 78 &&
        Math.abs(by - (ACT2_Z4_LOWER_FLOOR_Y - 18)) <= 56
      ) {
        this.breakZone4TombWall();
      }
    }

    for (const e of this.enemies) {
      if (e.mapId !== this.currentMap || e.state === 'dead' || e.state === 'dying') continue;
      if (e.type === 'le_thanh_ha' && !e.duelSparring) continue;
      const ex = e.x + e.w / 2;
      const ey = e.y + e.h / 2;
      if (Math.hypot(ex - bx, ey - by) > 68 + e.w * 0.35) continue;

      const wasGuarding = e.state === 'guard';
      if (wasGuarding) {
        e.state = 'hurt';
        e.stateTimer = 0.44;
      }
      const isWaterBossFireResist =
        e.type === 'thuy_tinh' || e.type === 'chu_xich_viem' || e.type === 'ly_thiet_y';
      const isMocVuongFireWeak = e.type === 'moc_vuong';
      const fireVuln = !isWaterBossFireResist && isFireVulnerableEnemy(e.type);
      const dmgMult =
        e.type === 'thuy_tinh'
          ? 0.4
          : e.type === 'chu_xich_viem' || e.type === 'ly_thiet_y'
            ? 0.55
            : wasGuarding || e.state === 'staggered' || isMocVuongFireWeak || fireVuln
              ? 1.55
              : 1.0;
      const finalDmg = Math.max(1, Math.round(baseDamage * dmgMult));
      const finalPos = Math.round(
        basePosture * (wasGuarding ? 1.65 : isMocVuongFireWeak || fireVuln ? 1.4 : 1.0),
      );
      const prevHp = e.hp;
      e.hp = Math.max(0, e.hp - finalDmg);
      applyEnemyDamageTrail(e, finalDmg, prevHp);
      e.posture = Math.min(e.maxPosture, e.posture + finalPos);
      e.postureDecayDelay = 3.4;
      e.hitFlashTimer = 0.24;
      if (!isWaterBossFireResist) {
        e.burnTimer = Math.max(e.burnTimer ?? 0, isMocVuongFireWeak ? 5.4 : fireVuln ? 3.8 : 2.8);
        e.burnRate = Math.max(e.burnRate ?? 9, isMocVuongFireWeak ? 18 : fireVuln ? 13 : 9);
      }
      if (!e.isBoss && e.state !== 'staggered') {
        e.vx += (ex >= bx ? 1 : -1) * 145;
      }
      this.spawnFloatingText(
        ex,
        e.y - 16,
        wasGuarding
          ? `PHÁ KHIÊN BẠO HỎA! -${finalDmg}`
          : isWaterBossFireResist
            ? `KHÁNG HỎA! -${finalDmg}`
            : `BẠO HỎA! -${finalDmg}`,
        wasGuarding ? '#fde047' : isWaterBossFireResist ? '#38bdf8' : '#fb923c',
      );
      if (e.hp <= 0) {
        this.killEnemy(e);
      } else if (this.resolveLeThanhHaDuelYield(e)) {
        // Rival yielded honorably
      } else if (e.posture >= e.maxPosture && e.state !== 'staggered') {
        this.staggerEnemy(e);
      }
    }
    this.pushHud();
  }

  private updateMoCoHazards(dt: number) {
    if (this.currentMap !== 'act2_mo_co') return;
    const p = this.player;
    if (this.phase !== 'playing' || p.action === 'dead') return;
    const pxCenter = p.x + p.w / 2;
    for (let idx = 0; idx < MO_CO_CROSSBOW_TRAPS.length; idx++) {
      const trap = MO_CO_CROSSBOW_TRAPS[idx];
      const trapKey = String(idx);
      let t = (this.moCoCrossbowTimers.get(trapKey) ?? trap.phaseOffset) - dt;
      if (t <= 0) {
        t = trap.period;
        if (Math.abs(pxCenter - trap.x) < 420) {
          this.projectiles.push({
            id: `moco_arrow_${this.projectileSeq++}`,
            kind: 'fire_arrow',
            mapId: 'act2_mo_co',
            x: trap.x + trap.facing * 8,
            y: trap.y - 3,
            vx: trap.facing * 235,
            vy: 0,
            w: 14,
            h: 6,
            damage: 18,
            postureDamage: 16,
            reflected: false,
            ownerEnemyId: `moco_trap_${idx}`,
            life: 2.2,
            maxLife: 2.2,
          });
          this.sound.playTelegraphGlint();
          for (let k = 0; k < 5; k++) {
            this.spawnParticle(
              trap.x + trap.facing * 6,
              trap.y,
              trap.facing * (35 + Math.random() * 45),
              (Math.random() - 0.5) * 30,
              0.24,
              2,
              k % 2 === 0 ? '#fb923c' : '#fde047',
              30,
              'ember',
            );
          }
        }
      }
      this.moCoCrossbowTimers.set(trapKey, t);
    }
  }

  private updateZone4Hazards(dt: number) {
    if (this.currentMap !== 'act2_rung_thieng') return;
    if (this.z4WaterfallTimer > 0) {
      this.z4WaterfallTimer = Math.max(0, this.z4WaterfallTimer - dt);
    }
    if (this.z4RootTrapCooldown > 0) {
      this.z4RootTrapCooldown = Math.max(0, this.z4RootTrapCooldown - dt);
    }
    if (this.z4RootSnareTimer > 0) {
      this.z4RootSnareTimer = Math.max(0, this.z4RootSnareTimer - dt);
    }

    const p = this.player;
    if (this.phase !== 'playing' || p.action === 'dead') return;
    const pxCenter = p.x + p.w / 2;
    const footY = p.y + p.h;

    // 1. Entangling Root Patches (Bẫy Rễ Âm) in Lower Root Caverns
    if (
      p.onGround &&
      p.action !== 'dash' &&
      p.action !== 'grapple' &&
      this.z4RootSnareTimer <= 0 &&
      this.z4RootTrapCooldown <= 0 &&
      Math.abs(p.vx) < 175
    ) {
      for (const trap of ACT2_Z4_ROOT_TRAPS) {
        if (pxCenter >= trap.x && pxCenter <= trap.x + trap.w && Math.abs(footY - trap.y) <= 10) {
          this.z4RootSnareTimer = 1.05;
          this.z4RootTrapCooldown = 2.6;
          p.vx = 0;
          this.sound.playLockedRattle();
          this.spawnFloatingText(pxCenter, p.y - 16, 'MẮC BẪY RỄ ÂM! [Shift] ĐỂ THOÁT!', '#a3e635');
          for (let k = 0; k < 10; k++) {
            this.spawnParticle(
              pxCenter + (Math.random() - 0.5) * 14,
              footY - 2,
              (Math.random() - 0.5) * 45,
              -22 - Math.random() * 32,
              0.42,
              2,
              k % 2 === 0 ? '#65a30d' : '#4d2e1e',
              90,
              'dust',
            );
          }
          break;
        }
      }
    }

    // 2. Periodic Ember Gale (Gió Bão Tro Tàn) every 25-35s
    if (this.z4EmberGaleTimer > 0) {
      this.z4EmberGaleTimer = Math.max(0, this.z4EmberGaleTimer - dt);
      if (Math.random() < dt * 34) {
        this.spawnParticle(
          this.cameraX + VIRTUAL_WIDTH + 10,
          this.cameraY + Math.random() * VIRTUAL_HEIGHT,
          -240 - Math.random() * 110,
          28 + Math.random() * 44,
          0.9,
          Math.random() > 0.35 ? 2 : 1,
          Math.random() > 0.45 ? '#fb923c' : '#a8a29e',
          0,
          'ash',
        );
      }
      this.z4GaleBranchSpawnTimer -= dt;
      if (this.z4GaleBranchSpawnTimer <= 0) {
        this.z4GaleBranchSpawnTimer = 0.72;
        const targetX = Math.max(
          180,
          Math.min(ACT2_Z4_WIDTH - 140, pxCenter + (Math.random() - 0.5) * 210),
        );
        const nearShrine =
          Math.abs(targetX - ACT2_Z4_SHRINE1_X) < 75 ||
          Math.abs(targetX - ACT2_Z4_SHRINE2_X) < 75 ||
          Math.abs(targetX - ACT2_Z4_SHRINE3_X) < 75;
        if (!nearShrine) {
          this.z4GaleTelegraphs.push({ x: targetX, telegraph: 1.2, spawned: false });
        }
      }
    } else {
      this.z4EmberGaleCooldown -= dt;
      if (this.z4EmberGaleCooldown <= 0) {
        this.z4EmberGaleTimer = 4.6;
        this.z4EmberGaleCooldown = 25 + Math.random() * 10;
        this.z4GaleBranchSpawnTimer = 0.25;
        this.sound.playFireBreath();
        this.spawnFloatingText(pxCenter, p.y - 26, 'GIÓ BÃO TRO TÀN NỔI LÊN!', '#fb923c');
      }
    }

    for (let i = this.z4GaleTelegraphs.length - 1; i >= 0; i--) {
      const tg = this.z4GaleTelegraphs[i];
      tg.telegraph -= dt;
      if (Math.random() < dt * 10) {
        this.spawnParticle(
          tg.x + (Math.random() - 0.5) * 6,
          Math.max(10, this.cameraY + 8),
          (Math.random() - 0.5) * 14,
          36 + Math.random() * 26,
          0.45,
          2,
          '#78716c',
          0,
          'ash',
        );
      }
      if (tg.telegraph <= 0) {
        this.projectiles.push({
          id: `gale_branch_${this.projectileSeq++}`,
          kind: 'falling_branch',
          mapId: 'act2_rung_thieng',
          x: tg.x - 5,
          y: Math.max(-24, this.cameraY - 12),
          vx: -16,
          vy: 270,
          w: 10,
          h: 18,
          damage: 20,
          postureDamage: 18,
          reflected: false,
          ownerEnemyId: 'gale',
          life: 2.2,
          maxLife: 2.2,
        });
        this.z4GaleTelegraphs.splice(i, 1);
      }
    }
  }

  private updateZone3Hazards(dt: number) {
    if (this.player.action === 'dead') return;
    const p = this.player;
    const pxCenter = p.x + p.w / 2;
    const pyCenter = p.y + p.h / 2;

    // 1. Sky-Summoned Lightning Pillars (Act 1 Mã Diện & Act 2 Thủy Tinh Phase 2 Storm Lightning!)
    for (let i = this.skyPillars.length - 1; i >= 0; i--) {
      const pil = this.skyPillars[i];
      if (pil.mapId !== this.currentMap) {
        pil.timer -= dt;
        if (pil.timer <= 0) this.skyPillars.splice(i, 1);
        continue;
      }
      pil.timer -= dt;
      const strikeThreshold = pil.lethalSkyStrike ? SKY_LIGHTNING_STRIKE_SEC : 0.28;
      if (pil.timer <= strikeThreshold && !pil.struck) {
        pil.struck = true;
        this.sound.playThunderStrike();
        this.shakeTrauma = Math.max(this.shakeTrauma, pil.lethalSkyStrike ? 0.72 : 0.45);
      }
      if (
        pil.struck &&
        !pil.hasHitPlayer &&
        Math.abs(pxCenter - pil.x) <= (pil.width ?? 30) * 0.55 + p.w * 0.35 &&
        pyCenter >= pil.yTop &&
        pyCenter <= pil.yBottom
      ) {
        pil.hasHitPlayer = true;

        // LETHAL SKY-SUMMONED LIGHTNING REVERSAL (Lôi Phạt Thiên Giáng):
        // Grounded = 100% Instant Death; Mid-Air (Space x2) = Catch & Absorb -> Press [J] before landing!
        if (pil.lethalSkyStrike) {
          const skyRes = resolveSkyLightningStrike({ playerOnGround: p.onGround });
          if (skyRes.kind === 'absorb') {
            p.lightningChargeTimer = PLAYER_LIGHTNING_CHARGE_SEC;
            p.invulnTimer = Math.max(p.invulnTimer, 0.35);
            p.vy = Math.min(p.vy, -135);
            this.hitstopTimer = 0.085;
            this.deflectFlashTimer = 0.22;
            this.shakeTrauma = 0.55;
            this.sound.playLightningReversal();
            this.spawnFloatingText(
              pxCenter,
              p.y - 24,
              'ĐÃ BẮT LÔI! BẤM [J] TRƯỚC KHI CHẠM ĐẤT!',
              '#ffe878',
            );
            this.showToast(
              'ĐÃ HẤP THỤ LÔI PHẠT THIÊN GIÁNG!',
              'Bấm [J] ngay trên không để phóng Lưỡi Kiếm Sét (260 DMG + Phá Thế) — Chạm đất sẽ tử vong!',
              'gold',
            );
            for (let k = 0; k < 20; k++) {
              const ang = (Math.PI * 2 * k) / 20;
              this.spawnParticle(
                pxCenter,
                pyCenter,
                Math.cos(ang) * (60 + Math.random() * 95),
                Math.sin(ang) * (60 + Math.random() * 95),
                0.36,
                2,
                k % 2 === 0 ? '#ffe878' : '#d28cff',
                30,
                'spark',
              );
            }
            this.pushHud();
          } else {
            this.sound.playThunderStrike();
            this.shakeTrauma = 0.92;
            this.spawnFloatingText(pxCenter, p.y - 22, 'LÔI PHẠT THIÊN GIÁNG — TỬ VONG!', '#ff2a38');
            for (let k = 0; k < 24; k++) {
              const ang = (Math.PI * 2 * k) / 24;
              this.spawnParticle(
                pxCenter,
                pyCenter,
                Math.cos(ang) * (70 + Math.random() * 125),
                Math.sin(ang) * (70 + Math.random() * 125),
                0.42,
                2,
                k % 2 === 0 ? '#ffe878' : '#ff2a38',
                90,
                'spark',
              );
            }
            this.triggerPlayerDeath();
            return;
          }
          continue;
        }

        if (p.invulnTimer > 0) continue;
        const dmg = 26;
        p.hp = Math.max(0, p.hp - dmg);
        p.hitFlashTimer = 0.25;
        p.invulnTimer = 0.5;
        p.action = 'hurt';
        p.actionTimer = HIT_STUN_DURATION_SEC;
        p.actionDuration = HIT_STUN_DURATION_SEC;
        this.sound.playPlayerHurt();
        this.spawnFloatingText(pxCenter, p.y - 18, 'THIÊN LÔI TRỪNG PHẠT!', '#e8a8ff');
        for (let k = 0; k < 14; k++) {
          this.spawnParticle(
            pxCenter,
            pyCenter,
            (Math.random() - 0.5) * 140,
            -40 - Math.random() * 80,
            0.35,
            2,
            k % 2 === 0 ? '#ffe878' : '#d28cff',
            160,
            'spark',
          );
        }
        if (p.hp <= 0) {
          this.triggerPlayerDeath();
          return;
        }
        this.pushHud();
      }
      if (pil.timer <= 0) {
        this.skyPillars.splice(i, 1);
      }
    }

    // 2. Act 2 Zone 3 Thủy Tinh Phase 2: Electrified Arena Courtyard Water (Elevated Stone Pillars & Mid-Air are 100% Safe!)
    if (this.currentMap === 'act2_bach_dang') {
      if (this.arenaShockTickCooldown > 0) {
        this.arenaShockTickCooldown = Math.max(0, this.arenaShockTickCooldown - dt);
      }
      if (this.arenaWaterElectrifiedTimer > 0) {
        this.arenaWaterElectrifiedTimer = Math.max(0, this.arenaWaterElectrifiedTimer - dt);
        if (Math.random() < dt * 26) {
          const sparkX =
            ACT2_Z3_ARENA_LEFT_X +
            Math.random() * (ACT2_Z3_ARENA_RIGHT_X - ACT2_Z3_ARENA_LEFT_X);
          this.spawnParticle(
            sparkX,
            ACT2_Z3_WATER_SURFACE_Y + (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 55,
            -18 - Math.random() * 38,
            0.22,
            2,
            Math.random() > 0.45 ? '#fde047' : '#38bdf8',
            40,
            'spark',
          );
        }
        const playerInElectrifiedFloor =
          p.onGround &&
          p.x >= ACT2_Z3_ARENA_LEFT_X &&
          p.y + p.h >= ACT2_Z3_ARENA_FLOOR_Y - 8;
        if (playerInElectrifiedFloor && p.invulnTimer <= 0 && this.arenaShockTickCooldown <= 0) {
          this.arenaShockTickCooldown = 0.55;
          const shockDmg = (this.inventory.equippedRings ?? []).includes('ngoc_boi_long_vuong')
            ? 12
            : 18;
          p.hp = Math.max(0, p.hp - shockDmg);
          p.hitFlashTimer = 0.2;
          this.sound.playThunderStrike();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.32);
          this.spawnFloatingText(
            pxCenter,
            p.y - 20,
            'NƯỚC NHIỄM ĐIỆN! NHẢY LÊN TRỤ ĐÁ!',
            '#fde047',
          );
          for (let k = 0; k < 10; k++) {
            this.spawnParticle(
              pxCenter + (Math.random() - 0.5) * 14,
              p.y + p.h - 4,
              (Math.random() - 0.5) * 90,
              -28 - Math.random() * 55,
              0.28,
              2,
              k % 2 === 0 ? '#fde047' : '#38bdf8',
              90,
              'spark',
            );
          }
          if (p.hp <= 0) {
            this.triggerPlayerDeath();
            return;
          }
          this.pushHud();
        }
      }
      return;
    }

    // 3. Blazing ground fire trails (Act 1 Huyết Mã & Act 2 Zone 4 Chu Xích Viêm!)
    for (let i = this.fireTrails.length - 1; i >= 0; i--) {
      const ft = this.fireTrails[i];
      ft.life -= dt;
      if (ft.life <= 0) {
        this.fireTrails.splice(i, 1);
        continue;
      }
      if (ft.mapId !== this.currentMap) continue;
      if (Math.random() < dt * 10) {
        this.spawnParticle(
          ft.x + Math.random() * ft.w,
          ft.y - 2,
          (Math.random() - 0.5) * 18,
          -24 - Math.random() * 34,
          0.36,
          2,
          Math.random() > 0.4 ? '#fb923c' : '#fef08a',
          -18,
          'ember',
        );
      }
      if (
        p.lavaBurnCooldown <= 0 &&
        p.invulnTimer <= 0 &&
        p.action !== 'dash' &&
        p.x + p.w > ft.x &&
        p.x < ft.x + ft.w &&
        p.y + p.h >= ft.y - 12 &&
        p.y <= ft.y + 6
      ) {
        const resistMult = getBurnResistanceMultiplier(this.inventory.equippedRings);
        const fireWardMult = (p.fireWardTimer ?? 0) > 0 ? 0.5 : 1.0;
        p.lavaBurnCooldown = 0.52;
        const burnDmg = Math.max(2, Math.round(12 * resistMult * fireWardMult));
        p.hp = Math.max(0, p.hp - burnDmg);
        p.hitFlashTimer = 0.18;
        if (this.currentMap === 'act2_rung_thieng' && (p.fireWardTimer ?? 0) <= 0) {
          p.ashHeatAccum = Math.min(100, (p.ashHeatAccum ?? 0) + 26 * resistMult);
        }
        this.sound.playLavaBurn();
        this.spawnFloatingText(p.x + p.w / 2, p.y - 12, `-${burnDmg} HỎA NGỤC`, '#fb923c');
        if (p.hp <= 0) {
          this.triggerPlayerDeath();
          return;
        }
        this.pushHud();
      }
    }

    if (this.currentMap !== 'main') return;
    if (this.player.x < 8200) return;

    // 3. Huyết Hỏa Địa Ngục — Sông Lửa Âm Ti (Lava Basins + Safe Ledge Respawn)
    if (p.lavaBurnCooldown <= 0 && p.y > 1400) {
      for (const lz of LAVA_ZONES) {
        if (
          p.x + p.w > lz.x + 2 &&
          p.x < lz.x + lz.w - 2 &&
          p.y + p.h >= lz.y + 2 &&
          p.y <= lz.y + lz.h
        ) {
          const lavaRes = resolveLavaFall(p.maxHp);
          p.lavaBurnCooldown = 1.15;
          p.hp = Math.max(0, p.hp - lavaRes.damage);
          p.blackFireBurnTimer = Math.max(p.blackFireBurnTimer, lavaRes.burnDuration);
          p.invulnTimer = Math.max(p.invulnTimer, lavaRes.invulnDuration);
          p.hitFlashTimer = 0.3;
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
          this.sound.playLavaBurn();
          for (let k = 0; k < 18; k++) {
            this.spawnParticle(
              pxCenter,
              p.y + p.h,
              (Math.random() - 0.5) * 130,
              -50 - Math.random() * 105,
              0.44,
              2,
              k % 2 === 0 ? '#ff6a1f' : '#ffe078',
              170,
              'ember',
            );
          }
          if (p.hp <= 0) {
            this.spawnFloatingText(pxCenter, p.y - 18, 'BỎNG HẮC HỎA!', '#ff5a24');
            this.triggerPlayerDeath();
            return;
          }
          // Teleport warrior safely back onto the last solid stone ledge with 1.0s invulnerability
          this.currentMap = this.lastSafeLedgeMap;
          p.x = this.lastSafeLedgeX;
          p.y = this.lastSafeLedgeY;
          p.vx = 0;
          p.vy = 0;
          p.onGround = true;
          p.airJumpsLeft = 1;
          p.somersaultTimer = 0;
          p.action = 'idle';
          this.spawnFloatingText(
            p.x + p.w / 2,
            p.y - 18,
            'BỎNG HẮC HỎA!',
            '#ff6e30',
          );
          for (let k = 0; k < 12; k++) {
            this.spawnParticle(
              p.x + p.w / 2,
              p.y + p.h - 4,
              (Math.random() - 0.5) * 75,
              -25 - Math.random() * 65,
              0.36,
              2,
              k % 2 === 0 ? '#ff5a24' : '#f5c762',
              90,
              'ember',
            );
          }
          this.pushHud();
          return;
        }
      }
    }

    // 4. Zone 3 Periodic Sky Lightning Columns
    for (const hz of LIGHTNING_HAZARDS) {
      const cyclePos = (this.elapsedTime + hz.phaseOffset) % hz.period;
      const isStriking = cyclePos >= hz.period - 0.34;
      if (!isStriking) continue;

      if (Math.abs(pxCenter - hz.x) < 220 && Math.random() < 0.08) {
        this.sound.playThunderStrike();
      }

      if (
        this.lightningDamageCooldown <= 0 &&
        Math.abs(pxCenter - hz.x) <= hz.strikeWidth / 2 + p.w * 0.35 &&
        pyCenter >= hz.yTop &&
        pyCenter <= hz.yBottom
      ) {
        if (p.invulnTimer > 0) continue;
        this.lightningDamageCooldown = 0.85;
        const dmg = 22;
        p.hp = Math.max(0, p.hp - dmg);
        p.hitFlashTimer = 0.25;
        p.invulnTimer = 0.55;
        p.action = 'hurt';
        p.actionTimer = HIT_STUN_DURATION_SEC;
        p.actionDuration = HIT_STUN_DURATION_SEC;
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.55);
        this.sound.playThunderStrike();
        this.spawnFloatingText(pxCenter, p.y - 16, 'LÔI PHẠT!', '#d28cff');
        for (let k = 0; k < 14; k++) {
          this.spawnParticle(
            pxCenter,
            pyCenter,
            (Math.random() - 0.5) * 130,
            -40 - Math.random() * 80,
            0.35,
            2,
            k % 2 === 0 ? '#e3b8ff' : '#ffffff',
            160,
            'spark',
          );
        }
        if (p.hp <= 0) {
          this.triggerPlayerDeath();
        }
        this.pushHud();
        return;
      }
    }
  }

  private checkDroppedSoulsRecovery() {
    if (!this.droppedSouls || this.droppedSouls.mapId !== this.currentMap) return;
    if (this.player.action === 'dead') return;
    const p = this.player;
    const dx = p.x + p.w / 2 - this.droppedSouls.x;
    const dy = p.y + p.h - this.droppedSouls.y;
    if (Math.hypot(dx, dy) <= 32) {
      const recovered = this.droppedSouls.amount;
      this.inventory.honPhach += recovered;
      this.droppedSouls = null;
      this.sound.playSoulChime(4);
      this.sound.playShrineKindle();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 18, `THU HỒI +${recovered} HỒN PHÁCH!`, '#7ae9ff');
      this.showToast(
        `ĐÃ THU HỒI ${recovered} HỒN PHÁCH`,
        'Chấp niệm đã trở về bên người',
        'jade',
      );
      this.pushHud();
    }
  }

  private startDash(dir: 1 | -1) {
    const p = this.player;
    this.z4RootSnareTimer = 0;
    if (isActionLockedByQuenLang(p.quenLangTimer, 'dash')) {
      this.sound.playLockedRattle();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 12, 'QUÊN LÃNG — KHÓA LƯỚT!', '#57e3a6');
      return;
    }
    const fatRoll = isArmorOverencumbered(p.equippedArmor, this.inventory.attributes.endurance);
    const windAgility = getBuffDodgeAgilityMultiplier(p.activeBuffs);
    const dodgeMult = fatRoll ? 1 : getArmorStats(p.armorLevel, p.equippedArmor).dodgeDurationMult;
    p.facing = dir;
    p.action = 'dash';
    p.actionDuration = (fatRoll ? 0.3 : 0.2) * dodgeMult;
    p.actionTimer = p.actionDuration;
    p.invulnTimer = (fatRoll ? 0.18 : 0.26) * dodgeMult * (windAgility > 1 ? 1.12 : 1);
    p.perfectDodgeWindowTimer = fatRoll
      ? 0.12
      : PERFECT_DODGE_WINDOW_SEC * (windAgility > 1 ? 1.15 : 1);
    p.dashCooldown = fatRoll ? 1.15 : DASH_COOLDOWN_SEC / windAgility;
    const lightArmorDashMult = fatRoll ? 1.0 : getDashStaminaMultiplier(p.equippedArmor);
    p.stamina = Math.max(
      0,
      p.stamina -
        Math.round(((fatRoll ? 30 : 22) * lightArmorDashMult) / (windAgility > 1 ? 1.2 : 1)),
    );
    p.staminaRegenDelay = fatRoll ? 0.68 : 0.48 / windAgility;
    const dodgeSpeedBoost = (1 + (dodgeMult - 1) * 0.4) * (1 + (windAgility - 1) * 0.65);
    p.vx = dir * (fatRoll ? (p.inMud ? 128 : 172) : Math.round((p.inMud ? 185 : 270) * dodgeSpeedBoost));
    p.vy = 0;
    p.scaleX = fatRoll ? 1.12 : 1.26;
    p.scaleY = fatRoll ? 0.88 : 0.82;
    this.sound.playDash();
    if (fatRoll) {
      this.spawnFloatingText(p.x + p.w / 2, p.y - 10, 'LĂN NẶNG!', '#ff8f70');
    } else {
      this.spawnAfterimage(p.x, p.y, p.facing, windAgility > 1 ? 'silver' : 'crimson');
      if (windAgility > 1) {
        for (let w = 0; w < 6; w++) {
          this.spawnParticle(
            p.x + p.w / 2,
            p.y + p.h - 6 - Math.random() * 10,
            -dir * (40 + Math.random() * 60),
            (Math.random() - 0.5) * 24,
            0.28,
            2,
            w % 2 === 0 ? '#6ee7b7' : '#d1fae5',
            0,
            'spirit',
          );
        }
      }
    }
  }

  private tryStartGrapple() {
    const p = this.player;
    if (
      p.grappleCooldown > 0 ||
      p.action === 'dead' ||
      p.action === 'hurt' ||
      p.action === 'guard_break' ||
      p.action === 'incense' ||
      p.action === 'grapple'
    ) {
      return;
    }
    const target = findNearestGrappleLantern(
      p.x + p.w / 2,
      p.y + p.h / 2,
      p.facing,
      getLanternsForMap(this.currentMap),
      undefined,
      this.getDisabledLanternIds(),
    );
    if (!target) return;

    const kind = target.kind ?? 'red';
    this.z4RootSnareTimer = 0;
    this.activeGrappleKind = kind;
    p.facing = target.x >= p.x + p.w / 2 ? 1 : -1;
    p.action = 'grapple';
    p.actionDuration = GRAPPLE_DURATION_SEC;
    p.actionTimer = GRAPPLE_DURATION_SEC;
    p.grappleCooldown = GRAPPLE_COOLDOWN_SEC;
    p.grappleStartX = p.x;
    p.grappleStartY = p.y;
    p.grappleTargetX = target.x;
    p.grappleTargetY = target.y;
    p.onGround = false;
    p.airJumpsLeft = 1;
    p.somersaultTimer = 0;
    p.invulnTimer = Math.max(p.invulnTimer, 0.34);

    if (kind === 'ghost') {
      this.ghostLanternCooldowns.set(target.id, GHOST_LANTERN_RESPAWN_SEC);
      this.sound.playGrappleHook();
      this.spawnFloatingText(target.x, target.y - 16, 'ĐÈN MA — TAN BIẾN!', '#7ae9ff');
    } else if (kind === 'bell') {
      this.bellSwingPhases.set(target.id, 1.0);
      this.sound.playBellToll();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.25);
      this.spawnFloatingText(target.x, target.y - 18, 'CHUÔNG ĐỒNG NGÂN VANG!', '#ffd27d');
    } else {
      this.sound.playGrappleHook();
      this.spawnFloatingText(target.x, target.y - 16, 'MÓC CÂU ÂM HỒN!', '#ffd27d');
    }

    for (let i = 0; i < 10; i++) {
      this.spawnParticle(
        target.x,
        target.y,
        (Math.random() - 0.5) * 65,
        (Math.random() - 0.5) * 65,
        0.35,
        2,
        kind === 'ghost' ? '#7ae9ff' : i % 2 === 0 ? '#ff5959' : '#ffe5a3',
        40,
        'spark',
      );
    }
    this.pushHud();
  }

  private unleashLightningBlade() {
    const p = this.player;
    p.lightningChargeTimer = 0;
    p.comboStep = 3;
    p.action = 'attack';
    p.actionDuration = 0.28;
    p.actionTimer = 0.28;
    p.invulnTimer = Math.max(p.invulnTimer, 0.42);
    p.attackHitIds = [];
    const pxCenter = p.x + p.w / 2;
    const pyCenter = p.y + p.h * 0.45;

    const boss = this.enemies.find(
      (en) =>
        en.mapId === this.currentMap &&
        (en.type === 'nguu_dau' || en.type === 'ma_dien') &&
        en.state !== 'dead' &&
        en.state !== 'dying',
    );
    let vx = p.facing * 560;
    let vy = 0;
    if (boss) {
      const tx = boss.x + boss.w / 2 - pxCenter;
      const ty = boss.y + boss.h * 0.45 - pyCenter;
      const len = Math.max(1, Math.hypot(tx, ty));
      p.facing = tx >= 0 ? 1 : -1;
      vx = (tx / len) * 580;
      vy = (ty / len) * 580;
    }

    this.projectiles.push({
      id: `lblade_${this.projectileSeq++}`,
      kind: 'lightning_blade',
      mapId: this.currentMap,
      x: pxCenter - 16,
      y: pyCenter - 16,
      vx,
      vy,
      w: 32,
      h: 32,
      damage: LIGHTNING_BLADE_DAMAGE,
      postureDamage: 999,
      reflected: true,
      ownerEnemyId: 'player',
      life: 2.2,
      maxLife: 2.2,
    });

    this.stats.perfectDeflects += 1;
    this.hitstopTimer = 0.1;
    this.deflectFlashTimer = 0.22;
    this.shakeTrauma = 0.72;
    this.sound.playLightningReversal();
    this.spawnFloatingText(pxCenter, p.y - 22, 'LƯỠI KIẾM SÉT — PHẢN LÔI!', '#ffe878');
    for (let k = 0; k < 22; k++) {
      const ang = (Math.PI * 2 * k) / 22;
      this.spawnParticle(
        pxCenter,
        pyCenter,
        Math.cos(ang) * (75 + Math.random() * 115),
        Math.sin(ang) * (75 + Math.random() * 115),
        0.38,
        2,
        k % 2 === 0 ? '#ffe878' : '#d28cff',
        35,
        'spark',
      );
    }
    this.pushHud();
  }

  private startSlashCombo() {
    const p = this.player;
    if (!p.onGround && p.lightningChargeTimer > 0) {
      this.unleashLightningBlade();
      return;
    }
    const nextStep: 1 | 2 | 3 = p.comboStep === 1 ? 2 : p.comboStep === 2 ? 3 : 1;
    const derived = getDerivedPlayerStats(this.inventory.attributes);
    const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
    const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, nextStep, false);
    const reqOk = meetsWeaponRequirements(activeWeaponId, this.inventory.attributes).ok;
    p.comboStep = nextStep;
    p.comboWindowTimer = LIGHT_COMBO_WINDOW_SEC;
    p.action = 'attack';
    p.actionDuration = getLightComboDuration(
      nextStep,
      this.inventory.attributes,
      activeWeaponId,
    );
    p.actionTimer = p.actionDuration;
    p.attackHitIds = [];
    p.doubleHitTriggered = false;
    p.heavySlamDustSpawned = false;
    p.stamina = Math.max(0, p.stamina - Math.round(moveSpec.staminaCost * (reqOk ? 1.0 : 1.4)));
    p.staminaRegenDelay = Number(
      ((0.68 / Math.min(1.3, derived.lightSpeedMult)) * (reqOk ? 1.0 : 1.15)).toFixed(2),
    );
    p.vx = p.facing * moveSpec.stepImpulseX;
    this.sound.playSlash(nextStep);
    const activeInfusion = getWeaponInfusion(this.inventory, activeWeaponId);
    vfxManager.spawn(
      resolveWeaponMoveVfxKey(moveSpec.moveKind),
      p.x + p.w * 0.5,
      p.y + p.h,
      {
        flip: p.facing === -1,
        scale: Math.max(0.95, Math.min(1.45, moveSpec.reachMult)),
        palette: getWeaponVfxPalette(activeWeaponId, activeInfusion),
      },
    );
  }

  private startHeavyWindup() {
    const p = this.player;
    if (isActionLockedByQuenLang(p.quenLangTimer, 'heavy')) {
      this.sound.playLockedRattle();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 12, 'QUÊN LÃNG — KHÓA TRỌNG KÍCH!', '#57e3a6');
      return;
    }
    const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
    const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, 3, true);
    const reqOk = meetsWeaponRequirements(activeWeaponId, this.inventory.attributes).ok;
    const windupSec = (moveSpec.windupDurationSec ?? HEAVY_WINDUP_SEC) * (reqOk ? 1.0 : 1.18);
    p.action = 'heavy_windup';
    p.actionDuration = windupSec;
    p.actionTimer = windupSec;
    p.attackHitIds = [];
    p.doubleHitTriggered = false;
    p.heavySlamDustSpawned = false;
    p.stamina = Math.max(
      0,
      p.stamina - Math.round((moveSpec.staminaCost ?? HEAVY_STAMINA_COST) * (reqOk ? 1.0 : 1.4)),
    );
    p.staminaRegenDelay = reqOk ? 0.78 : 0.92;
    p.vx *= 0.1;
    this.sound.playHeavyCharge();
    this.pushHud();
  }

  private launchHeavyStrike() {
    const p = this.player;
    const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
    const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, 3, true);
    const reqOk = meetsWeaponRequirements(activeWeaponId, this.inventory.attributes).ok;
    const strikeSec = (moveSpec.strikeDurationSec ?? HEAVY_STRIKE_SEC) * (reqOk ? 1.0 : 1.22);
    p.action = 'heavy_attack';
    p.actionDuration = strikeSec;
    p.actionTimer = strikeSec;
    p.attackHitIds = [];
    p.doubleHitTriggered = false;
    p.heavySlamDustSpawned = false;
    p.vx = p.facing * moveSpec.stepImpulseX;
    if (moveSpec.leapVy && p.onGround) {
      p.vy = moveSpec.leapVy;
      p.onGround = false;
    }
    if (moveSpec.spawnAfterimage) {
      this.spawnAfterimage(p.x, p.y, p.facing, activeWeaponId === 'doan_kiem_rapier' ? 'silver' : 'crimson');
    }
    const activeInfusion = getWeaponInfusion(this.inventory, activeWeaponId);
    vfxManager.spawn(
      resolveWeaponMoveVfxKey(moveSpec.moveKind),
      p.x + p.w * 0.5,
      p.y + p.h,
      {
        flip: p.facing === -1,
        scale: Math.max(1.08, Math.min(1.55, moveSpec.reachMult * 1.06)),
        palette: getWeaponVfxPalette(activeWeaponId, activeInfusion),
      },
    );
    // Thiên Thanh Pháp Kiếm Heavy Attack [U]: releases a short-to-mid-range azure sword-aura wave (8 Mana)
    if (activeWeaponId === 'thien_thanh_phap_kiem' && reqOk && p.mana >= 8) {
      p.mana = Math.max(0, p.mana - 8);
      const waveDamage = Math.max(
        18,
        Math.round(
          getPlayerAttackDamage(
            3,
            p.activeBuffs,
            true,
            p.weaponLevel,
            this.inventory.attributes,
            activeWeaponId,
            this.inventory.equippedRings,
            activeInfusion,
          ) * 0.78,
        ),
      );
      const originX = p.x + p.w / 2 + p.facing * 12;
      const originY = p.y + p.h * 0.42;
      this.projectiles.push({
        id: `azure_wave_${this.projectileSeq++}`,
        kind: 'azure_sword_wave',
        mapId: this.currentMap,
        x: originX - 11,
        y: originY - 14,
        vx: p.facing * 350,
        vy: 0,
        w: 22,
        h: 28,
        damage: waveDamage,
        postureDamage: 22,
        reflected: true,
        piercing: true,
        hitIds: [],
        ownerEnemyId: 'player',
        life: 0.44,
        maxLife: 0.44,
      });
      for (let w = 0; w < 10; w++) {
        this.spawnParticle(
          originX,
          originY + (Math.random() - 0.5) * 14,
          p.facing * (45 + Math.random() * 80),
          (Math.random() - 0.5) * 42,
          0.32,
          2,
          w % 2 === 0 ? '#38bdf8' : '#e0f2fe',
          0,
          'spirit',
        );
      }
      this.pushHud();
    }
    p.scaleX = 1.18;
    p.scaleY = 0.88;
    this.sound.playSlash(3);
  }

  private beginIncenseOffering(shrineId: ShrineLocationId = 'bo_song_vong_xuyen') {
    const p = this.player;
    if (p.action === 'incense' || p.action === 'dead') return;
    this.sound.unlock();
    this.clearInputs();
    this.activeShrineId = shrineId;
    const shrineX = this.getActiveShrineX();
    const shrineY = this.getActiveShrineY();
    p.x = shrineX - 24;
    p.y = shrineY - p.h;
    p.vx = 0;
    p.vy = 0;
    p.facing = 1;
    p.action = 'incense';
    p.actionDuration = INCENSE_OFFERING_SEC; // 1.2s kneeling 3-incense offering animation!
    p.actionTimer = INCENSE_OFFERING_SEC;
    this.spawnFloatingText(
      shrineX - 8,
      shrineY - 40,
      shrineId === 'phao_dai_da_ong'
        ? 'THẮP NHANG PHÁO ĐÀI ĐÁ ONG...'
        : shrineId === 'ngoai_vi_chien_hao'
          ? 'THẮP NHANG NGOẠI VI CHIẾN HÀO...'
          : shrineId === 'dau_thon'
            ? 'THẮP NHANG ĐẦU THÔN...'
            : shrineId === 'them_co_dien'
        ? 'THẮP NHANG THỀM CỔ ĐIỆN...'
        : shrineId === 'chan_doc_tan_vien'
          ? 'THẮP NHANG CHÂN DỐC TẢN VIÊN...'
          : shrineId === 'mo_co_tuong_quan'
            ? 'THẮP NHANG MỘ CỔ TƯỚNG QUÂN...'
        : shrineId === 'rung_thieng'
          ? 'THẮP NHANG RỪNG THIÊNG...'
          : shrineId === 'thung_lung_tro'
            ? 'THẮP NHANG THUNG LŨNG TRO...'
            : shrineId === 'bia_rung_chay'
              ? 'THẮP NHANG BÌA RỪNG CHÁY...'
              : shrineId === 'thach_cam_dong'
                ? 'THẮP NHANG THẠCH CẦM ĐỘNG...'
                : shrineId === 'thuy_cung'
                  ? 'THẮP NHANG THỦY CUNG...'
                  : shrineId === 'rung_duoc'
                    ? 'THẮP NHANG RỪNG ĐƯỚC...'
                    : shrineId === 'ben_coc_bach_dang'
                      ? 'THẮP NHANG BẾN CỌC BẠCH ĐẰNG...'
                      : shrineId === 'dinh_ngap_nuoc'
                        ? 'THẮP NHANG ĐÌNH NGẬP NƯỚC...'
                        : shrineId === 'dau_de'
                          ? 'THẮP NHANG ĐẦU ĐÊ...'
                          : shrineId === 'den_tan_vien'
                            ? 'THẮP NHANG ĐỀN TẢN VIÊN...'
                            : shrineId === 'suoi_reu'
                              ? 'THẮP NHANG SUỐI RÊU...'
                              : shrineId === 'dien_phan_xet'
                                ? 'THẮP NHANG ĐIỆN PHÁN XÉT...'
                                : shrineId === 'chan_cong_troi'
                                  ? 'THẮP NHANG CHÂN CỔNG TRỜI...'
                                  : shrineId === 'cau_nai_ha'
                                    ? 'THẮP NHANG ĐẦU CẦU...'
                                    : 'THẮP NHANG CHẤP NIỆM...',
      '#ffd27d',
    );
    this.pushHud();
  }

  private tryStartDeflect() {
    const p = this.player;
    if (
      p.action === 'dead' ||
      p.action === 'hurt' ||
      p.action === 'guard_break' ||
      p.action === 'heavy_windup' ||
      p.action === 'heavy_attack' ||
      p.action === 'incense' ||
      p.action === 'grapple' ||
      p.action === 'drink' ||
      p.deflectCooldown > 0
    ) {
      return;
    }
    p.action = 'deflect';
    p.deflectTimer = 0; // Fresh 200ms Perfect Deflect window!
    p.vx *= 0.2;
  }

  private tryDrinkGourd() {
    const p = this.player;
    if (p.action !== 'idle' && p.action !== 'run' && p.action !== 'deflect') return;
    const res = applyGourdDrink(p.hp, p.maxHp, p.gourdCharges, p.steepedHerbs, p.mana, p.maxMana);
    if (!res.consumed) {
      this.spawnFloatingText(p.x + p.w / 2, p.y - 8, 'HẾT RƯỢU HỒ LÔ', '#a89f91');
      return;
    }
    const healAmount = getGourdHealAmount(this.inventory);
    const potencyBonus = Math.max(0, healAmount - GOURD_HEAL_AMOUNT);
    // Bình Hồ Lô restores full HP instantaneously in a single frame with golden-amber flash!
    p.hp = Math.min(p.maxHp, res.nextHp + potencyBonus);
    vfxManager.spawn('player_gourd_heal', p.x + p.w * 0.5, p.y + p.h, { scale: 1.0 });
    p.gourdHealFlashTimer = 0.42;
    this.gourdHealSeq += 1;
    p.mana = res.nextMana;
    p.gourdCharges = res.nextCharges;
    // Mật Đắng Mạnh Bà cures all active debuffs (Quên Lãng & Trầm Luân)!
    if (res.curesDebuffs) {
      p.quenLangTimer = 0;
      p.tramLuan = 0;
      this.spawnFloatingText(p.x + p.w / 2, p.y - 22, 'GIẢI SẠCH TRẠNG THÁI XẤU!', '#57e3a6');
    }
    if (res.manaRestored > 0) {
      this.spawnFloatingText(p.x + p.w / 2, p.y - 32, `+${res.manaRestored} LINH LỰC`, '#7cd4ff');
    }
    // Refresh or activate steeped herb buffs
    for (const nb of res.newBuffs) {
      const existing = p.activeBuffs.find((b) => b.herbId === nb.herbId);
      if (existing) {
        existing.remaining = nb.duration;
        existing.duration = nb.duration;
      } else {
        p.activeBuffs.push(nb);
      }
    }
    p.action = 'drink';
    p.actionDuration = DRINK_DURATION_SEC; // 1.0s committed drink animation
    p.actionTimer = DRINK_DURATION_SEC;
    this.playerPunishSignalTimer = 1.35;
    p.vx *= DRINK_SPEED_MULTIPLIER;
    this.sound.playDrink();
    this.spawnFloatingText(p.x + p.w / 2, p.y - 10, `+${healAmount} SINH LỰC`, '#fde047');
    for (let i = 0; i < 12; i++) {
      this.spawnParticle(
        p.x + p.w / 2 + (Math.random() - 0.5) * 14,
        p.y + p.h - 4,
        (Math.random() - 0.5) * 20,
        -30 - Math.random() * 35,
        0.55,
        2,
        res.curesDebuffs
          ? '#57e3a6'
          : res.manaRestored > 0 && i % 2 === 1
            ? '#7cd4ff'
            : i % 2 === 0
              ? '#7ae08e'
              : '#ffd27d',
        -10,
        'spirit',
      );
    }

    // ESTUS / GOURD PUNISH AI (Đọc Hành Vi Uống Rượu): Mạnh Bà has a 75% chance to immediately interrupt & punish!
    if (this.fogGatesActive && this.currentMap === 'main') {
      const boss = this.enemies.find((e) => e.type === 'manh_ba' && e.state !== 'dead' && e.state !== 'dying');
      if (boss) {
        const dx = p.x + p.w / 2 - (boss.x + boss.w / 2);
        const punishMove = evaluateManhBaEstusPunish(boss.state, Math.abs(dx), Math.random());
        if (punishMove) {
          const spdMult = getManhBaSpeedMultiplier(boss.hp, boss.maxHp);
          boss.facing = dx >= 0 ? 1 : -1;
          boss.bossMove = punishMove;
          boss.comboSwingIndex = 0;
          boss.perilousWarning = false;
          boss.state = 'windup';
          boss.vx = 0;
          boss.stateTimer = (punishMove === 'gap_closer_lunge' ? 0.34 : 0.42) / spdMult;
          this.sound.playPerilousWarning();
          this.spawnFloatingText(boss.x + boss.w / 2, boss.y - 26, 'ĐỌC CHIÊU — TRỪNG PHẠT!', '#ff5964');
        }
      }
    }

    // DUELIST FLINTLOCK ESTUS PUNISH: Đô Đốc Sa Ngã – Trần Hắc Thủy immediately draws his flintlock!
    if (this.currentMap === 'act2_tram_thuy') {
      const admiral = this.enemies.find(
        (e) =>
          e.type === 'tran_hac_thuy' &&
          e.mapId === 'act2_tram_thuy' &&
          e.state !== 'dead' &&
          e.state !== 'dying',
      );
      if (
        admiral &&
        (admiral.state === 'idle' ||
          admiral.state === 'chase' ||
          admiral.state === 'guard' ||
          admiral.state === 'recover')
      ) {
        const dx = p.x + p.w / 2 - (admiral.x + admiral.w / 2);
        const dy = Math.abs(p.y - admiral.y);
        if (Math.abs(dx) < 290 && dy < 110) {
          admiral.facing = dx >= 0 ? 1 : -1;
          admiral.bossMove = 'duelist_flintlock';
          admiral.comboSwingIndex = 0;
          admiral.perilousWarning = false;
          admiral.state = 'windup';
          admiral.vx = 0;
          admiral.stateTimer = 0.28;
          this.sound.playTelegraphGlint();
          this.spawnFloatingText(admiral.x + admiral.w / 2, admiral.y - 22, 'HỎA MAI TRỪNG PHẠT!', '#ffd27d');
        }
      }
    }

    this.pushHud();
  }

  private findNearestDoorway(): Doorway | null {
    const p = this.player;
    const pxCenter = p.x + p.w / 2;
    const footY = p.y + p.h;
    for (const door of DOORWAYS) {
      if (door.mapId !== this.currentMap) continue;
      if (door.id === 'door_rung_thieng_to_dinh_tan_vien' && !this.mocVuongDefeated) {
        continue;
      }
      if (door.id === 'door_dinh_tan_vien_to_thon_nho' && !this.sonTinhDefeated) {
        continue;
      }
      if (door.id === 'door_thon_nho_to_ngoai_vi' && !this.hasCongThanhCoKey) {
        continue;
      }
      if (Math.abs(pxCenter - door.x) < 34 && Math.abs(footY - door.y) < 38) {
        return door;
      }
    }
    return null;
  }

  private beginDoorwayTransition(door: Doorway) {
    this.clearInputs();
    this.pendingDoorway = door;
    this.doorSwitched = false;
    this.doorFadeTimer = DOOR_FADE_DURATION_SEC; // 0.25s fade-to-black
    this.sound.playDoorTransition();
    this.pushHud();
  }

  private triggerPickupAnim() {
    const p = this.player;
    p.action = 'pickup';
    p.actionDuration = PICKUP_DURATION_SEC; // 0.45s kneeling/crouching pickup motion!
    p.actionTimer = PICKUP_DURATION_SEC;
    p.vx = 0;
  }

  private tryInteract() {
    const p = this.player;
    if (
      p.action === 'incense' ||
      p.action === 'pickup' ||
      p.action === 'dead' ||
      p.action === 'hurt' ||
      p.action === 'grapple'
    ) {
      return;
    }
    if (this.isMemoryRematch) return;
    const pxCenter = p.x + p.w / 2;
    const footY = p.y + p.h;

    // 0. Glowing Boss-Summon Signs etched onto the ground (Dấu Triệu Hồi Trợ Chiến)
    const nearbySign = this.getCurrentSummonSigns().find((s) => s.highlighted);
    if (nearbySign) {
      this.sound.playBronzeBellChime();
      this.clearInputs();
      this.pendingSummonId = nearbySign.companionId;
      this.phase = 'summon_confirm';
      this.syncBodyState();
      this.pushHud();
      return;
    }

    // 1. World items & chests (filtered strictly by currentMap!)
    for (const item of this.items) {
      if (item.collected || item.mapId !== this.currentMap) continue;
      if (Math.abs(pxCenter - item.x) < 36 && Math.abs(footY - item.y) < 42) {
        if (item.kind === 'ruong_than_loi_dinh' && !this.thuyTinhDefeated) {
          this.sound.playLockedRattle();
          this.showToast(
            'ĐÀN RỒNG CHÌM ĐANG BỊ PHONG ẤN',
            'Hãy hạ gục Thủy Tinh trước để phá giải thủy ấn bảo vệ Than Lôi Đình.',
            'ash',
          );
          this.pushHud();
          return;
        }
        if (item.kind === 'ruong_thuy_mon_z4' && !this.z4WaterChannelOpened) {
          this.sound.playLockedRattle();
          this.showToast(
            'TƯỜNG LỬA HẮC ÁM CHẮN LỐI',
            'Khai thông Mạch Nước Núi trên tầng tán cây phía trên để dập tắt ngọn lửa.',
            'crimson',
          );
          this.pushHud();
          return;
        }
        if (item.kind === 'ruong_hang_te_co_thu' && !this.z4BurnableWallBroken) {
          this.sound.playLockedRattle();
          this.showToast(
            'HANG TẾ CỔ THỤ ĐANG ĐÓNG KÍN',
            'Thiêu rụi hoặc chém vỡ Bức Tường Rễ Khô chắn trước cửa hang.',
            'crimson',
          );
          this.pushHud();
          return;
        }
        item.collected = true;
        this.triggerPickupAnim();
        this.sound.playPickup();

        if (item.kind === 'lenh_bai') {
          this.inventory.hasLenhBai = true;
          this.showPickupBanner(
            'lenh_bai',
            'Lệnh Bài Âm Ti',
            1,
            'Vật Phẩm Cốt Truyện',
            'Dùng để mở Cánh Cổng Sắt Âm Ti tại Khu Vực 1',
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ LỆNH BÀI ÂM TI', '#f5c259');
        } else if (item.kind === 'ruong_co' && item.herbId) {
          this.chestOpened = true;
          const qty = item.quantity ?? 2;
          this.inventory.herbs[item.herbId] += qty;
          this.grantUpgradeMaterial('than_thiet', 1);
          this.inventory.consumables.bot_tro_ho_than += 2;
          this.unlockRecipe('bi_kip_ho_than');
          this.syncQuickSlot();
          this.spawnSoulOrbs(item.x, item.y - 12, 120, this.currentMap);
          this.showPickupBanner(
            'bi_kip_ho_than',
            RECIPE_DEFINITIONS.bi_kip_ho_than.name,
            1,
            'Rương Cổ Vong Xuyên (+2 Bột Tro Hộ Thân · +1 Mảnh Vỡ Thần Thiết)',
            RECIPE_DEFINITIONS.bi_kip_ho_than.shortEffect,
            'crimson',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ BÍ KÍP HỘ THÂN · +2 BỘT TRO', '#ffd27d');
        } else if (item.kind === 'ruong_than_thiet') {
          if (item.id === 'ruong_thap_canh_than_thiet') {
            this.grantUpgradeMaterial('than_thiet', 2);
            this.inventory.consumables.linh_tuc_dan += 2;
            this.unlockRecipe('bi_kip_ngam_ruou_am_ty');
            this.syncQuickSlot();
            this.spawnSoulOrbs(item.x, item.y - 12, 130, this.currentMap);
            this.showPickupBanner(
              'bi_kip_ngam_ruou_am_ty',
              RECIPE_DEFINITIONS.bi_kip_ngam_ruou_am_ty.name,
              1,
              'Rương Đỉnh Tháp Canh (+2 Mảnh Vỡ Thần Thiết · +2 Linh Tức Đan)',
              RECIPE_DEFINITIONS.bi_kip_ngam_ruou_am_ty.shortEffect,
              'jade',
            );
            this.spawnFloatingText(item.x, item.y - 18, '+ BÍ KÍP NGÂM RƯỢU · +2 THẦN THIẾT', '#7cd4ff');
          } else {
            this.grantUpgradeMaterial('than_thiet', 2);
            this.inventory.consumables.huyet_dan_cap_toc += 2;
            this.unlockRecipe('bi_kip_huyet_dan');
            this.syncQuickSlot();
            this.spawnSoulOrbs(item.x, item.y - 12, 110, this.currentMap);
            this.showPickupBanner(
              'bi_kip_huyet_dan',
              RECIPE_DEFINITIONS.bi_kip_huyet_dan.name,
              1,
              'Rương Bờ Bỉ Ngạn (+2 Huyết Đan Cấp Tốc · +2 Mảnh Vỡ Thần Thiết)',
              RECIPE_DEFINITIONS.bi_kip_huyet_dan.shortEffect,
              'crimson',
            );
            this.spawnFloatingText(item.x, item.y - 18, '+ BÍ KÍP HUYẾT ĐAN · +2 THẦN THIẾT', '#ff6b6b');
          }
        } else if (item.kind === 'ruong_giap_tran_nam') {
          if (!this.inventory.ownedArmors.includes('giap_sat_tran_nam')) {
            this.inventory.ownedArmors.push('giap_sat_tran_nam');
          }
          this.grantUpgradeMaterial('than_thiet', 2);
          this.inventory.consumables.bot_tro_ho_than += 2;
          this.inventory.consumables.huyet_dan_cap_toc += 2;
          this.syncQuickSlot();
          this.spawnSoulOrbs(item.x, item.y - 12, 140, this.currentMap);
          this.showPickupBanner(
            'giap_sat_tran_nam',
            'Giáp Sắt Trấn Nam',
            1,
            'Trọng Giáp Hố Sâu (+2 Mảnh Vỡ Thần Thiết · +2 Bột Tro · +2 Huyết Đan)',
            'Thiết giáp cổ rèn từ sắt đen biên ải, dày nặng nhưng che chở vững chãi trước oán khí Vong Xuyên.',
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ GIÁP SẮT TRẤN NAM · +2 THẦN THIẾT', '#ffd27d');
        } else if (item.kind === 'ruong_chia_khoa_nam_thien') {
          this.inventory.hasChiaKhoaNamThienMon = true;
          this.grantUpgradeMaterial('than_thiet', 2);
          this.inventory.consumables.linh_tuc_dan += 2;
          this.inventory.consumables.dan_hoan_hoi_khi += 2;
          this.syncQuickSlot();
          this.spawnSoulOrbs(item.x, item.y - 12, 160, this.currentMap);
          this.showPickupBanner(
            'chia_khoa_nam_thien',
            'Chìa Khóa Nam Thiên Môn',
            1,
            'Bảo Vật Đàn Tế (+2 Mảnh Vỡ Thần Thiết · +2 Linh Tức Đan · +2 Đan Hoàn)',
            'Mở Cổng Ngọc Nam Thiên Môn để khiêu chiến Ngưu Đầu – Mã Diện',
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ CHÌA KHÓA NAM THIÊN MÔN!', '#ffd27d');
        } else if (item.kind === 'ruong_chia_khoa') {
          this.inventory.hasChiaKhoaCauNaiHa = true;
          this.grantUpgradeMaterial('than_thiet', 1);
          this.inventory.consumables.linh_tuc_dan += 1;
          this.unlockRecipe('bi_kip_ngam_ruou_am_ty');
          this.syncQuickSlot();
          this.spawnSoulOrbs(item.x, item.y - 12, 100, this.currentMap);
          this.showPickupBanner(
            'chia_khoa_cau',
            'Chìa Khóa Cầu Nại Hà',
            1,
            'Chìa Khóa Hầm Mộ Bỉ Ngạn (+1 Mảnh Vỡ Thần Thiết · +1 Linh Tức Đan)',
            'Mở Cổng Sắt Đầu Cầu tiến vào Vạc Canh Vong Tình',
            'jade',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ CHÌA KHÓA CẦU NẠI HÀ', '#57e3a6');
        } else if (item.kind === 'ruong_khoi_than_thiet_lon') {
          this.grantUpgradeMaterial('khoi_than_thiet_lon', 1);
          this.spawnSoulOrbs(item.x, item.y - 12, 180, this.currentMap);
          this.showPickupBanner(
            'khoi_than_thiet_lon',
            'Khối Thần Thiết Lớn',
            1,
            this.currentMap === 'act2_tram_thuy'
              ? 'Rương Gầm Cầu Vỡ — Cánh Đồng Trầm Thủy'
              : this.currentMap === 'act3_thon_nho' || this.currentMap === 'act3_ngoai_vi'
                ? 'Rương Cổ Trên Sườn Đá · Hồi III'
                : 'Rương Phế Tích Rừng Tản Viên',
            UPGRADE_MATERIAL_DEFINITIONS.khoi_than_thiet_lon.description,
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+1 KHỐI THẦN THIẾT LỚN!', '#facc15');
        } else if (item.kind === 'ruong_than_thiet_nguyen_khoi') {
          this.grantUpgradeMaterial('than_thiet_nguyen_khoi', 1);
          this.spawnSoulOrbs(item.x, item.y - 12, 260, this.currentMap);
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'than_thiet_nguyen_khoi',
            UPGRADE_MATERIAL_DEFINITIONS.than_thiet_nguyen_khoi.name,
            1,
            'Rương Bảo Vật Pháo Đài Đá Ong',
            UPGRADE_MATERIAL_DEFINITIONS.than_thiet_nguyen_khoi.description,
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+1 THẦN THIẾT NGUYÊN KHỐI!', '#fde047');
          this.saveProgress();
        } else if (item.kind === 'corpse_giai_doc') {
          this.unlockRecipe('bi_kip_giai_doc_hac_thuy');
          this.inventory.consumables.dan_giai_doc_hac_thuy =
            (this.inventory.consumables.dan_giai_doc_hac_thuy ?? 0) + 3;
          this.syncQuickSlot();
          this.spawnSoulOrbs(item.x, item.y - 12, 120, this.currentMap);
          this.showPickupBanner(
            'bi_kip_giai_doc_hac_thuy',
            RECIPE_DEFINITIONS.bi_kip_giai_doc_hac_thuy.name,
            1,
            'Thi Hài Quân Sĩ Đê Vỡ (+3 Đan Giải Độc Hắc Thủy)',
            RECIPE_DEFINITIONS.bi_kip_giai_doc_hac_thuy.shortEffect,
            'jade',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ BÍ KÍP GIẢI ĐỘC · +3 ĐAN', '#2dd4bf');
        } else if (item.kind === 'ruong_thuy_hanh_phu') {
          this.inventory.hasThuyHanhPhu = true;
          if (!(this.inventory.ownedRings ?? []).includes('thuy_hanh_phu')) {
            this.inventory.ownedRings = [...(this.inventory.ownedRings ?? []), 'thuy_hanh_phu'];
          }
          this.grantUpgradeMaterial('khoi_than_thiet_lon', 2);
          this.spawnSoulOrbs(item.x, item.y - 12, 240, this.currentMap);
          this.showPickupBanner(
            'thuy_hanh_phu',
            RING_DEFINITIONS.thuy_hanh_phu.name,
            1,
            'Rương Đỉnh Tháp Chuông (+2 Khối Thần Thiết Lớn)',
            RING_DEFINITIONS.thuy_hanh_phu.description,
            'jade',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ THỦY HÀNH PHÙ · +2 THẦN THIẾT LỚN!', '#5eead4');
        } else if (item.kind === 'ruong_manh_bau_ruou') {
          this.inventory.manhBauRuou = (this.inventory.manhBauRuou ?? 0) + 1;
          const gDef = GOURD_UPGRADE_ITEM_DEFINITIONS.manh_bau_ruou;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'manh_bau_ruou',
            gDef.name,
            1,
            'Rương Sắt Cổ · Pháp Bảo Bình Hồ Lô',
            gDef.shortEffect,
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+1 MẢNH BẦU RƯỢU!', '#f5c762');
          this.saveProgress();
        } else if (item.kind === 'ruong_hat_giong_co_thu') {
          this.inventory.hatGiongCoThu = (this.inventory.hatGiongCoThu ?? 0) + 1;
          const gDef = GOURD_UPGRADE_ITEM_DEFINITIONS.hat_giong_co_thu;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'hat_giong_co_thu',
            gDef.name,
            1,
            'Rương Sắt Cổ · Linh Mộc Hồi Sinh',
            gDef.shortEffect,
            'jade',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+1 HẠT GIỐNG CỔ THỤ!', '#6ee7b7');
          this.saveProgress();
        } else if (item.kind === 'ruong_bach_dang_secret') {
          this.inventory.hatGiongCoThu = (this.inventory.hatGiongCoThu ?? 0) + 1;
          this.inventory.linhChauHoanCot = (this.inventory.linhChauHoanCot ?? 0) + 1;
          if (!(this.inventory.ownedRings ?? []).includes('ngoc_boi_long_vuong')) {
            this.inventory.ownedRings = [...(this.inventory.ownedRings ?? []), 'ngoc_boi_long_vuong'];
          }
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'linh_chau_hoan_cot',
            'Linh Châu Hoán Cốt · Hạt Giống Cổ Thụ · Ngọc Bội Long Vương',
            1,
            'Rương Sắt Cổ Hang Ngầm Rễ Đước',
            'Kỳ bảo tẩy tủy hoán cốt tại Bảo Quyên, cùng hạt giống cổ thụ và ngọc bội Long Vương.',
            'gold',
          );
          this.spawnFloatingText(
            item.x,
            item.y - 22,
            '+ LINH CHÂU HOÁN CỐT · HẠT GIỐNG · NGỌC BỘI!',
            '#fde047',
          );
          this.showToast(
            'KHO BÁU HANG NGẦM RỄ ĐƯỚC!',
            'Nhận Linh Châu Hoán Cốt, Hạt Giống Cổ Thụ và Ngọc Bội Long Vương!',
            'gold',
          );
          this.saveProgress();
        } else if (item.kind === 'ruong_rung_thieng_secret') {
          this.inventory.hatGiongCoThu = (this.inventory.hatGiongCoThu ?? 0) + 1;
          if (!(this.inventory.ownedRings ?? []).includes('hoa_tinh_ngoc_boi')) {
            this.inventory.ownedRings = [...(this.inventory.ownedRings ?? []), 'hoa_tinh_ngoc_boi'];
          }
          const ringDef = RING_DEFINITIONS.hoa_tinh_ngoc_boi;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'hoa_tinh_ngoc_boi',
            `Hạt Giống Cổ Thụ · ${ringDef.name}`,
            1,
            'Rương Sắt Cổ Động Rễ Than Hồng',
            ringDef.shortEffect,
            'gold',
          );
          this.spawnFloatingText(
            item.x,
            item.y - 22,
            `+ HẠT GIỐNG CỔ THỤ · ${ringDef.name.toUpperCase()}!`,
            '#fb923c',
          );
          this.showToast(
            'KHO BÁU ĐỘNG RỄ THAN HỒNG!',
            `Nhận Hạt Giống Cổ Thụ và ${ringDef.name}!`,
            'gold',
          );
          this.saveProgress();
        } else if (item.kind === 'ruong_than_huyet_sat') {
          this.grantEmber('than_huyet_sat', false);
          const eDef = INFUSION_EMBER_DEFINITIONS.than_huyet_sat;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'than_huyet_sat',
            eDef.name,
            1,
            'Đàn Tế Ẩn Hồi I · Trao Cho Lão Tượng Thần',
            eDef.description,
            'crimson',
          );
          this.spawnFloatingText(item.x, item.y - 22, '+ THAN HUYẾT SÁT!', '#fca5a5');
          this.showToast(
            'KHÁM PHÁ THAN CỔ HỒI I: THAN HUYẾT SÁT!',
            'Mang về lò rèn Lão Tượng Thần tại Đền Tản Viên để khai mở cổ pháp khảm Xuất Huyết.',
            'crimson',
          );
          this.saveProgress();
        } else if (item.kind === 'ruong_than_loi_dinh') {
          this.grantEmber('than_loi_dinh', false);
          const eDef = INFUSION_EMBER_DEFINITIONS.than_loi_dinh;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'than_loi_dinh',
            eDef.name,
            1,
            'Đàn Rồng Chìm Hồi II · Trao Cho Lão Tượng Thần',
            eDef.description,
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 22, '+ THAN LÔI ĐÌNH!', '#fde047');
          this.showToast(
            'KHÁM PHÁ THAN CỔ HỒI II: THAN LÔI ĐÌNH!',
            'Mang về lò rèn Lão Tượng Thần tại Đền Tản Viên để khai mở cổ pháp khảm Lôi Điện.',
            'gold',
          );
          this.saveProgress();
        } else if (item.kind === 'ngoc_boi_tran_son') {
          this.z4HasNgocBoiTranSon = true;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'ngoc_boi_tran_son',
            'Ngọc Bội Trấn Sơn',
            1,
            'Di Vật Nhiệm Vụ · Rừng Thiêng Cháy Rụi',
            'Ngọc bội Sơn Thánh giữ lửa ấm nguyên sơ, mang về cho Người Canh Miếu Hấp Hối nơi miếu đổ.',
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+ NGỌC BỘI TRẤN SƠN!', '#fde047');
          this.showToast(
            'ĐÃ TÌM THẤY NGỌC BỘI TRẤN SƠN!',
            'Mang trở về cho Người Canh Miếu Hấp Hối tại Miếu Thần Bị Thiêu Rụi.',
            'gold',
          );
          this.saveProgress();
        } else if (item.kind === 'ruong_thuy_mon_z4') {
          this.inventory.manhBauRuou = (this.inventory.manhBauRuou ?? 0) + 1;
          this.grantUpgradeMaterial('khoi_than_thiet_lon', 2);
          this.spawnSoulOrbs(item.x, item.y - 12, 260, this.currentMap);
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'manh_bau_ruou',
            'Mảnh Bầu Rượu · Khối Thần Thiết Lớn',
            1,
            'Rương Thủy Môn Cổ · (+1 Mảnh Bầu Rượu · +2 Khối Thần Thiết Lớn)',
            'Kho báu lộ ra sau khi dòng nước núi dập tắt bức tường lửa hắc ám.',
            'gold',
          );
          this.spawnFloatingText(
            item.x,
            item.y - 22,
            '+ MẢNH BẦU RƯỢU · +2 KHỐI THẦN THIẾT LỚN!',
            '#fde047',
          );
          this.saveProgress();
        } else if (item.kind === 'ruong_hang_te_co_thu') {
          this.grantUpgradeMaterial('khoi_than_thiet_lon', 1);
          const spellId: SpellId = 'liet_hoa_bao_phu';
          const sDef = SPELL_DEFINITIONS[spellId];
          const owned = this.inventory.ownedSpells ?? [];
          if (!owned.includes(spellId)) {
            this.inventory.ownedSpells = [...owned, spellId];
          }
          const synced = syncEquippedSpells({
            ownedSpells: this.inventory.ownedSpells ?? [spellId],
            equippedSpells: this.inventory.equippedSpells,
            equippedSpell: this.inventory.equippedSpell,
            intelligence: this.inventory.attributes.intelligence,
            spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
          });
          const maxSlots = getSpellSlotLimit(
            this.inventory.attributes.intelligence,
            this.inventory.spellSlotUpgrades ?? 0,
          );
          if (!synced.equippedSpells.includes(spellId) && synced.equippedSpells.length < maxSlots) {
            this.inventory.equippedSpells = [...synced.equippedSpells, spellId];
            if (!this.inventory.equippedSpell) {
              this.inventory.equippedSpell = spellId;
            }
          } else {
            this.inventory.equippedSpells = synced.equippedSpells;
            this.inventory.equippedSpell = synced.equippedSpell;
          }
          this.sound.playShrineKindle();
          this.showPickupBanner(
            spellId,
            sDef.name,
            1,
            'Rương Tế Đàn Cổ Mộc · (+1 Khối Thần Thiết Lớn)',
            sDef.lore,
            'crimson',
          );
          this.spawnFloatingText(item.x, item.y - 22, `+ ${sDef.name.toUpperCase()}!`, '#fb923c');
          this.showToast(
            `LĨNH NGỘ ${sDef.name.toUpperCase()}!`,
            'Pháp thuật bạo liệt phá vỡ khiên gỗ & rễ khô — trang bị tại Lư Hương!',
            'crimson',
          );
          this.saveProgress();
        } else if (item.kind === 'spell_scroll' && item.spellId) {
          const spellId = item.spellId;
          const sDef = SPELL_DEFINITIONS[spellId];
          const owned = this.inventory.ownedSpells ?? [];
          if (!owned.includes(spellId)) {
            this.inventory.ownedSpells = [...owned, spellId];
          }
          const synced = syncEquippedSpells({
            ownedSpells: this.inventory.ownedSpells ?? [spellId],
            equippedSpells: this.inventory.equippedSpells,
            equippedSpell: this.inventory.equippedSpell,
            intelligence: this.inventory.attributes.intelligence,
            spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
          });
          const maxSlots = getSpellSlotLimit(
            this.inventory.attributes.intelligence,
            this.inventory.spellSlotUpgrades ?? 0,
          );
          if (!synced.equippedSpells.includes(spellId) && synced.equippedSpells.length < maxSlots) {
            this.inventory.equippedSpells = [...synced.equippedSpells, spellId];
            if (!this.inventory.equippedSpell) {
              this.inventory.equippedSpell = spellId;
            }
          } else {
            this.inventory.equippedSpells = synced.equippedSpells;
            this.inventory.equippedSpell = synced.equippedSpell;
          }
          this.sound.playShrineKindle();
          const bannerTone =
            spellId === 'kim_cang_phu'
              ? 'gold'
              : spellId === 'than_hanh_phu'
                ? 'jade'
                : 'crimson';
          this.showPickupBanner(
            spellId,
            sDef.name,
            1,
            `Bùa Chú Dân Gian · ${sDef.school}`,
            'Trang bị tại Lư Hương (Thay Đổi Phép Thuật), chuyển nhanh bằng phím [4] và thi triển bằng [3]',
            bannerTone,
          );
          this.spawnFloatingText(item.x, item.y - 20, `+ BÙA CHÚ: ${sDef.name.toUpperCase()}!`, sDef.accent);
          this.showToast(
            `LĨNH NGỘ ${sDef.name.toUpperCase()}!`,
            'Có thể thay đổi phép tại Lư Hương (Thay Đổi Phép Thuật), đổi nhanh bằng [4] và xuất chiêu bằng [3].',
            bannerTone === 'crimson' ? 'crimson' : bannerTone === 'gold' ? 'gold' : 'jade',
          );
          this.saveProgress();
        } else if (item.kind === 'herb_drop' && item.herbId) {
          const qty = item.quantity ?? 1;
          this.inventory.herbs[item.herbId] += qty;
          const hDef = HERB_DEFINITIONS[item.herbId];
          const bannerTone =
            item.herbId === 'hoa_u_lan' || item.herbId === 'thuy_lien_den'
              ? 'jade'
              : item.herbId === 're_da_ngan_nam'
                ? 'gold'
                : item.herbId === 'huyet_duong_xi'
                  ? 'crimson'
                  : 'silver';
          this.showPickupBanner(
            item.herbId,
            hDef.name,
            qty,
            'Thảo Dược Luyện Đan',
            hDef.shortEffect,
            bannerTone,
          );
          this.spawnFloatingText(
            item.x,
            item.y - 14,
            `+${qty} ${hDef.name}`,
            hDef.accent,
          );
        }
        this.saveProgress();
        this.pushHud();
        return;
      }
    }

    // 1B. Watchtower Rooftop Lever (Cần Gạt Cổng Cầu Trên)
    if (
      this.currentMap === 'watchtower' &&
      !this.watchtowerLeverPulled &&
      Math.abs(pxCenter - WATCHTOWER_LEVER_X) < 38 &&
      Math.abs(footY - WATCHTOWER_LEVER_Y) < 40
    ) {
      this.watchtowerLeverPulled = true;
      this.upperBridgeGateUnlocked = true;
      this.triggerPickupAnim();
      this.sound.playLeverPull();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.52);
      this.showToast(
        'ĐÃ GẠT CẦN — CỔNG CẦU TRÊN ĐÃ MỞ!',
        'Quay lại tầng cầu trên Cầu Nại Hà để vượt qua cổng sắt',
        'gold',
      );
      this.spawnFloatingText(WATCHTOWER_LEVER_X, WATCHTOWER_LEVER_Y - 26, 'MỞ CỔNG CẦU TRÊN!', '#ffd27d');
      this.saveProgress();
      this.pushHud();
      return;
    }

    // 1B2. Zone 3 Pit 2 Lever (Cần Gạt Đèn Hồn — Đàn Tế Cổng Trời)
    if (
      this.currentMap === 'main' &&
      !this.pit2LeverPulled &&
      Math.abs(pxCenter - PIT2_LEVER_X) < 42 &&
      Math.abs(footY - PIT2_LEVER_Y) < 44
    ) {
      this.pit2LeverPulled = true;
      this.triggerPickupAnim();
      this.sound.playLeverPull();
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.52);
      this.showToast(
        'ĐÃ KÍCH HOẠT 3 ĐÈN HỒN ĐỎ!',
        'Đu dây Móc Câu [F] theo chuỗi đèn đỏ để bay thẳng lên Lư Hương Chân Cổng Trời',
        'gold',
      );
      this.spawnFloatingText(PIT2_LEVER_X, PIT2_LEVER_Y - 28, 'KÍCH HOẠT ĐÈN HỒN ĐỎ!', '#ff6b6b');
      this.saveProgress();
      this.pushHud();
      return;
    }

    // 1C. Interactive Arched Stone Doorways (Main <-> Watchtower / Crypt)
    const door = this.findNearestDoorway();
    if (door) {
      this.beginDoorwayTransition(door);
      return;
    }

    if (this.currentMap === 'main') {
      // 2. Iron Gate Zone 1 (Cánh Cổng Sắt Âm Ti)
      if (!this.gateUnlocked && Math.abs(pxCenter - GATE_X) < 42) {
        if (canUnlockIronGate(this.inventory.hasLenhBai)) {
          this.gateUnlocked = true;
          this.sound.playGateOpen();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.4);
          this.showToast('CỔNG SẮT ÂM TI ĐÃ MỞ', 'Tiến vào Sảnh Đá Vỡ — Chém [J], Đánh Mạnh [U] & Lướt [Shift]', 'gold');
          this.spawnFloatingText(GATE_X, GROUND_Y - 62, 'MỞ CỔNG!', '#f5c259');
        } else {
          this.sound.playDeflectClang(false);
          this.showToast('CỔNG SẮT BỊ KHÓA CHẶT', 'Cần nhặt Lệnh Bài Âm Ti dưới chân ngai Diêm Vương', 'crimson');
        }
        this.saveProgress();
        this.pushHud();
        return;
      }

      // 2B. Iron Gate Zone 2 Lower (Cổng Sắt Đầu Cầu Nại Hà -> Mạnh Bà)
      if (!this.bridgeGateUnlocked && Math.abs(pxCenter - BRIDGE_GATE_X) < 44 && footY >= GROUND_Y - 20) {
        if (canUnlockBridgeGate(this.inventory.hasChiaKhoaCauNaiHa)) {
          this.bridgeGateUnlocked = true;
          this.sound.playGateOpen();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
          this.showToast(
            'CỔNG SẮT CẦU NẠI HÀ ĐÃ MỞ',
            'Phía trước là Vạc Canh Vong Tình — Mạnh Bà (Biến Dị) đang chờ',
            'jade',
          );
          this.spawnFloatingText(BRIDGE_GATE_X, GROUND_Y - 62, 'MỞ CỔNG ĐẦU CẦU!', '#57e3a6');
        } else {
          this.sound.playDeflectClang(false);
          this.showToast(
            'CỔNG ĐẦU CẦU BỊ KHÓA CHẶT',
            'Xuống Hầm Mộ Bỉ Ngạn tìm rương chứa Chìa Khóa Cầu Nại Hà',
            'crimson',
          );
        }
        this.saveProgress();
        this.pushHud();
        return;
      }

      // 2C0. Ancient Poetry Statue (Bia Tượng Đá Cổ at X: 11320 before Nam Thiên Môn Gate)
      const nearGateTight =
        !this.namThienGateUnlocked &&
        Math.abs(pxCenter - NAM_THIEN_GATE_X) < 26 &&
        Math.abs(footY - SHRINE3_Y) < 46;
      if (
        !nearGateTight &&
        Math.abs(pxCenter - POETRY_STATUE_X) < 42 &&
        Math.abs(footY - SHRINE3_Y) < 46
      ) {
        this.sound.playPickup();
        this.phase = 'statue';
        this.clearInputs();
        this.syncBodyState();
        this.pushHud();
        return;
      }

      // 2C. Upper Jade Gate of Nam Thiên Môn (Cổng Ngọc Nam Thiên Môn -> Ngưu Đầu – Mã Diện)
      if (
        !this.namThienGateUnlocked &&
        Math.abs(pxCenter - NAM_THIEN_GATE_X) < 48 &&
        Math.abs(footY - SHRINE3_Y) < 46
      ) {
        if (canUnlockNamThienGate(this.inventory.hasChiaKhoaNamThienMon)) {
          this.namThienGateUnlocked = true;
          this.sound.playGateOpen();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.55);
          this.showToast(
            'CỔNG NGỌC NAM THIÊN MÔN ĐÃ MỞ!',
            'Song Trùm Hồi 1 — Ngưu Đầu & Mã Diện (Hắc Hóa) đang chờ phía trước',
            'gold',
          );
          this.spawnFloatingText(NAM_THIEN_GATE_X, SHRINE3_Y - 62, 'KHAI MỞ NAM THIÊN MÔN!', '#ffd27d');
        } else {
          this.sound.playLockedRattle();
          this.showToast(
            'CỔNG NGỌC NAM THIÊN MÔN BỊ KHÓA',
            'Tìm Chìa Khóa Nam Thiên Môn dưới đáy Hố Sâu 2 (Khe Nứt Vong Hồn)',
            'crimson',
          );
        }
        this.saveProgress();
        this.pushHud();
        return;
      }

      // 3. Bonfire Shrines (Zones 1, 2, and 3!)
      if (Math.abs(pxCenter - SHRINE_X) < 44 && Math.abs(footY - GROUND_Y) < 22) {
        this.beginIncenseOffering('bo_song_vong_xuyen');
        return;
      }
      if (Math.abs(pxCenter - SHRINE2_X) < 44 && Math.abs(footY - GROUND_Y) < 22) {
        this.beginIncenseOffering('cau_nai_ha');
        return;
      }
      if (Math.abs(pxCenter - SHRINE3_X) < 46 && Math.abs(footY - SHRINE3_Y) < 30) {
        this.beginIncenseOffering('chan_cong_troi');
        return;
      }
      if (
        (this.duoBossDefeated || this.shrineDienPhanXetLit) &&
        Math.abs(pxCenter - DIEN_PHAN_XET_SHRINE_X) < 52 &&
        Math.abs(footY - NAM_THIEN_ARENA_Y) < 38
      ) {
        this.beginIncenseOffering('dien_phan_xet');
        return;
      }

      // 3B. NPC Linh Hồn Kỵ Sĩ Vô Danh (Huyết Hỏa Địa Ngục Quest)
      if (Math.abs(pxCenter - KNIGHT_NPC_X) < 50 && Math.abs(footY - KNIGHT_NPC_Y) < 46) {
        if (this.inventory.hasVongCuongHuyetMa && this.knightQuestState !== 'completed') {
          this.knightQuestState = 'completed';
          this.inventory.hasSungHoaMai = true;
          if (!this.inventory.ownedRangedWeapons) this.inventory.ownedRangedWeapons = [];
          if (!this.inventory.ownedRangedWeapons.includes('sung_hoa_mai')) {
            this.inventory.ownedRangedWeapons.unshift('sung_hoa_mai');
          }
          this.inventory.equippedRanged = 'sung_hoa_mai';
          this.player.equippedRanged = 'sung_hoa_mai';
          this.dialogue = {
            speaker: KNIGHT_QUEST_COMPLETE_DIALOGUE.speaker,
            lines: KNIGHT_QUEST_COMPLETE_DIALOGUE.lines,
            index: 0,
            active: true,
          };
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'sung_hoa_mai',
            'Súng Hỏa Mai',
            1,
            'Hỏa Khí Viễn Chiến',
            'Khẩu hỏa mai nòng sắt từ chiến trường phương Nam, tiếng nổ đủ cắt đứt khí thế hung tàn của ác quỷ.',
            'gold',
          );
          this.showToast(
            'HOÀN THÀNH NHIỆM VỤ LINH HỒN KỴ SĨ!',
            'Đã nhận Súng Hỏa Mai — Bắn bằng [Ctrl + Chuột Phải] hoặc [Q]',
            'gold',
          );
          this.pendingTutorialAfterDialogue = 'flintlock';
          this.saveProgress();
        } else if (this.knightQuestState === 'not_started') {
          this.knightQuestState = 'active';
          this.dialogue = {
            speaker: KNIGHT_QUEST_START_DIALOGUE.speaker,
            lines: KNIGHT_QUEST_START_DIALOGUE.lines,
            index: 0,
            active: true,
          };
          this.sound.playPickup();
          this.showToast(
            'NHIỆM VỤ PHỤ: LINH HỒN KỴ SĨ',
            'Hạ gục Huyết Mã (Quỷ Hút Máu) dưới đáy Hỏa Vực và mang về Vòng Cương Huyết Mã',
            'crimson',
          );
        } else if (this.knightQuestState === 'active') {
          this.dialogue = {
            speaker: KNIGHT_QUEST_REMINDER_DIALOGUE.speaker,
            lines: KNIGHT_QUEST_REMINDER_DIALOGUE.lines,
            index: 0,
            active: true,
          };
        } else {
          this.dialogue = {
            speaker: KNIGHT_QUEST_COMPLETE_DIALOGUE.speaker,
            lines: KNIGHT_QUEST_COMPLETE_DIALOGUE.lines,
            index: 0,
            active: true,
          };
        }
        this.pushHud();
        return;
      }

      // 3C. Post-Boss Encounter: Ông Lão Quét Lá bí ẩn trước bậc thềm Nam Thiên Môn
      if (
        this.duoBossDefeated &&
        Math.abs(pxCenter - OLD_MAN_NPC_X) < 52 &&
        Math.abs(footY - NAM_THIEN_ARENA_Y) < 48
      ) {
        this.dialogue = {
          speaker: OLD_MAN_DISGUISED_DIALOGUE.speaker,
          lines: OLD_MAN_DISGUISED_DIALOGUE.lines,
          index: 0,
          active: true,
        };
        if (!this.oldManMet) {
          this.oldManMet = true;
          this.inventory.hasBuaHoaNguc = true;
          if (!this.inventory.ownedSpells) this.inventory.ownedSpells = [];
          if (!this.inventory.ownedSpells.includes('bua_hoa_nguc')) {
            this.inventory.ownedSpells.push('bua_hoa_nguc');
          }
          const slotted = equipSpellInMemorySlots({
            ownedSpells: this.inventory.ownedSpells,
            equippedSpells: this.inventory.equippedSpells,
            equippedSpell: this.inventory.equippedSpell,
            spellId: 'bua_hoa_nguc',
            intelligence: this.inventory.attributes.intelligence,
            spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
          });
          this.inventory.equippedSpells = slotted.equippedSpells;
          this.inventory.equippedSpell = slotted.equippedSpell;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'bua_hoa_nguc',
            'Bùa Hỏa Ngục',
            1,
            'Phép Thuật Hỏa Đạo',
            'Lá bùa chu sa mang ngọn lửa địa ngục, thiêu rụi tà linh trên đường bay.',
            'crimson',
          );
          this.showToast(
            'ĐÃ MỞ KHÓA PHÉP THUẬT — BÙA HỎA NGỤC!',
            'Thi triển bằng phím [3] (hoặc [C]) · Đổi phép bằng phím [4]',
            'gold',
          );
          this.pendingTutorialAfterDialogue = 'spell';
          this.saveProgress();
        }
        this.pushHud();
        return;
      }

      // 4. Zone 2 -> Zone 3 Archway (sealed until Mạnh Bà is defeated)
      if (!this.manhBaDefeated && Math.abs(pxCenter - PORTAL_ZONE3_X) < 46) {
        this.sound.playLockedRattle();
        this.showToast('CỔNG SƯƠNG ĐANG BỊ PHONG ẤN', 'Phải hạ gục Mạnh Bà (Biến Dị) trước khi bước vào Vực Vạn Trượng', 'crimson');
        return;
      }

      // 4B. Act 1 Final Radiant Portal atop Nam Thiên Môn -> Act 2 Sky-Portal Fall Cutscene!
      if (Math.abs(pxCenter - NAM_THIEN_PORTAL_X) < 52 && Math.abs(footY - SHRINE3_Y) < 45) {
        if (this.duoBossDefeated) {
          this.beginAct2SkyFallCutscene();
        } else {
          this.sound.playLockedRattle();
          this.showToast('CỔNG ÁNH SÁNG CHƯA KHAI MỞ', 'Hạ gục Ngưu Đầu & Mã Diện (Hắc Hóa) để mở Nam Thiên Môn', 'crimson');
        }
        return;
      }
    }

    // 4C. Act 2 - Valley Shrine & Đền Tản Viên Sanctuary Interactions
    if (this.currentMap === 'act2_tan_vien') {
      if (Math.abs(pxCenter - ACT2_SHRINE_SUOI_REU_X) < 46 && Math.abs(footY - GROUND_Y) < 28) {
        this.beginIncenseOffering('suoi_reu');
        return;
      }
      if (Math.abs(pxCenter - ACT2_SHRINE_X) < 46 && Math.abs(footY - GROUND_Y) < 28) {
        this.beginIncenseOffering('den_tan_vien');
        return;
      }
      if (
        !(this.sonTinhDefeated || this.act3Entered) &&
        Math.abs(pxCenter - ACT2_MINH_DUC_X) < 54 &&
        Math.abs(footY - GROUND_Y) < 36
      ) {
        this.sound.playPickup();
        if (!this.minhDucCompanionAccepted) {
          this.dialogue = {
            speaker: 'QUAN VÕ MINH ĐỨC (XỨ HÀ BẮC)',
            lines: MINH_DUC_INTRO_LINES,
            index: 0,
            active: true,
            choices: [
              { id: 'minh_duc_accept', label: 'Có — Kết Nghĩa Đồng Hành', tone: 'gold' },
              { id: 'minh_duc_decline', label: 'Không — Độc Hành Tự Tại', tone: 'ash' },
            ],
          };
        } else {
          this.dialogue = {
            speaker: 'QUAN VÕ MINH ĐỨC (XỨ HÀ BẮC)',
            lines: getDynamicMinhDucAcceptedLines(this.getWorldState()),
            index: 0,
            active: true,
          };
        }
        this.pushHud();
        return;
      }
      if (
        (this.macThanhAmDefeated || this.getWorldState().defeatedBosses.includes('mac_thanh_am')) &&
        Math.abs(pxCenter - ACT2_MUSICIAN_X) < 56 &&
        Math.abs(footY - GROUND_Y) < 36
      ) {
        this.sound.playLithophoneNote(4, 0.9);
        this.clearInputs();
        this.phase = 'musician';
        this.syncBodyState();
        this.pushHud();
        return;
      }
      if (Math.abs(pxCenter - ACT2_BLACKSMITH_X) < 56 && Math.abs(footY - GROUND_Y) < 34) {
        this.sound.playAnvilForge();
        this.clearInputs();
        this.phase = 'blacksmith';
        this.syncBodyState();
        this.pushHud();
        return;
      }
      if (
        this.z4BaoQuyenState === 'completed' &&
        Math.abs(pxCenter - ACT2_BAO_QUYEN_X) < 52 &&
        Math.abs(footY - GROUND_Y) < 34
      ) {
        this.sound.playBronzeBellChime();
        this.clearInputs();
        this.phase = 'bao_quyen';
        this.syncBodyState();
        this.pushHud();
        return;
      }
      if (Math.abs(pxCenter - ACT2_TAOIST_X) < 52 && Math.abs(footY - GROUND_Y) < 34) {
        this.daoSiMet = true;
        this.sound.playPickup();
        this.dialogue = {
          speaker: DAO_SI_THU_DEN_DIALOGUE.speaker,
          lines: DAO_SI_THU_DEN_DIALOGUE.lines,
          index: 0,
          active: true,
        };
        this.saveProgress();
        this.pushHud();
        return;
      }
      if (Math.abs(pxCenter - ACT2_EXIT_GATE_X) < 56 && Math.abs(footY - GROUND_Y) < 38) {
        // Transition seamlessly from Đền Tản Viên -> Act 2 Zone 2: Cánh Đồng Trầm Thủy!
        this.currentMap = 'act2_tram_thuy';
        this.replenishMapHerbs('act2_tram_thuy');
        this.player.x = ACT2_Z2_SPAWN_X;
        this.player.y = ACT2_Z2_DRY_GROUND_Y - this.player.h;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.facing = 1;
        this.lastSafeLedgeX = this.player.x;
        this.lastSafeLedgeY = this.player.y;
        this.lastSafeLedgeMap = 'act2_tram_thuy';
        this.projectiles = [];
        this.cameraX = 0;
        this.cameraY = 0;
        this.triggerAreaBanner(
          'act2_tram_thuy_entry',
          'CÁNH ĐỒNG TRẦM THỦY',
          'Hồi II · Đê Vỡ, Xóm Chài Nổi & Đập Tràn Cổ',
        );
        this.syncBgm();
        this.saveProgress();
        this.pushHud();
        return;
      }
    }

    // 4D. Act 2 - Zone 2: Cánh Đồng Trầm Thủy Interactions
    if (this.currentMap === 'act2_tram_thuy') {
      if (pxCenter < 85 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 42) {
        // Return west to Đền Tản Viên
        this.currentMap = 'act2_tan_vien';
        this.replenishMapHerbs('act2_tan_vien');
        this.player.x = ACT2_EXIT_GATE_X - 44;
        this.player.y = GROUND_Y - this.player.h;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.facing = -1;
        this.projectiles = [];
        const mapW = getMapWidth('act2_tan_vien');
        this.cameraX = Math.max(0, mapW - VIRTUAL_WIDTH);
        this.cameraY = 0;
        this.sound.playDoorTransition();
        this.showToast('TRỞ LẠI ĐỀN TẢN VIÊN', 'Thánh Địa Thánh Tản Viên', 'gold');
        this.syncBgm();
        this.pushHud();
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z2_SHRINE1_X) < 46 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 34) {
        this.beginIncenseOffering('dau_de');
        return;
      }
      if (
        Math.abs(pxCenter - ACT2_Z2_SHRINE2_X) < 46 &&
        Math.abs(footY - ACT2_Z2_SHRINE2_Y) < 34
      ) {
        this.beginIncenseOffering('dinh_ngap_nuoc');
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z2_SEALED_DOCK_X) < 64 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 55) {
        if (this.thachCamDongUnsealed) {
          this.sound.playDoorTransition();
          this.sound.playLithophoneNote(5, 0.9);
          this.currentMap = 'act2_thach_cam_dong';
          this.replenishMapHerbs('act2_thach_cam_dong');
          p.x = THACH_CAM_RETURN_X + 34;
          p.y = THACH_CAM_FLOOR_Y - p.h;
          p.vx = 0;
          p.vy = 0;
          p.facing = 1;
          this.lastSafeLedgeX = p.x;
          this.lastSafeLedgeY = p.y;
          this.lastSafeLedgeMap = 'act2_thach_cam_dong';
          this.projectiles = [];
          this.fireTrails = [];
          this.skyPillars = [];
          this.thachCamFogGatesActive = false;
          this.cameraX = 0;
          this.cameraY = 0;
          this.triggerAreaBanner(
            'act2_thach_cam_dong',
            'THẠCH CẦM CỔ ĐỘNG',
            'Hồi II · Hang Thạch Nhũ Đáy Đầm & Tinh Thể Thanh Âm',
          );
          this.syncBgm();
          this.saveProgress();
          this.pushHud();
          return;
        }
        const canUnseal =
          this.thuyTinhDefeated || (this.inventory.bossAshes?.tan_tro_thuy_tinh ?? 0) > 0;
        if (canUnseal) {
          this.thachCamDongUnsealed = true;
          this.triggerPickupAnim();
          this.sound.playLithophoneUnseal();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
          for (let k = 0; k < 32; k++) {
            this.spawnParticle(
              ACT2_Z2_SEALED_DOCK_X + 18 + (Math.random() - 0.5) * 44,
              ACT2_Z2_DRY_GROUND_Y - 12 - Math.random() * 26,
              (Math.random() - 0.5) * 90,
              -45 - Math.random() * 75,
              0.8 + Math.random() * 0.5,
              2,
              k % 2 === 0 ? '#5eead4' : '#fde047',
              30,
              'spark',
            );
          }
          this.spawnFloatingText(
            ACT2_Z2_SEALED_DOCK_X + 16,
            ACT2_Z2_DRY_GROUND_Y - 46,
            'PHONG ẤN HẮC THỦY ĐÃ TAN!',
            '#5eead4',
          );
          this.showToast(
            'KHAI MỞ LỐI VÀO THẠCH CẦM CỔ ĐỘNG!',
            'Tàn Tro Thủy Tinh cộng hưởng tiếng đàn đá, rẽ đôi làn nước đen lộ bậc đá ngọc. Nhấn [E] để xuống động!',
            'jade',
          );
          this.saveProgress();
          this.pushHud();
          return;
        }
        this.sound.playLockedRattle();
        this.dialogue = {
          speaker: SEALED_DOCK_DIALOGUE.speaker,
          lines: SEALED_DOCK_DIALOGUE.lines,
          index: 0,
          active: true,
        };
        this.pushHud();
        return;
      }
      if (
        Math.abs(pxCenter - ACT2_Z2_FERRYMAN_X) < 56 &&
        Math.abs(footY - ACT2_Z2_FERRYMAN_Y) < 38
      ) {
        this.ferrymanMet = true;
        this.sound.playPickup();
        this.clearInputs();
        this.phase = 'ferryman';
        this.syncBodyState();
        this.saveProgress();
        this.pushHud();
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z2_WINCH_X) < 56 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 40) {
        if (!this.tramThuySluiceOpen) {
          this.tramThuySluiceOpen = true;
          this.triggerPickupAnim();
          this.sound.playLeverPull();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
          if (!this.winchAmbushSpawned) {
            this.winchAmbushSpawned = true;
            this.enemies.push(
              {
                id: 'z2_ambush_linh_thuy',
                type: 'linh_thuy_binh',
                name: 'Lính Thủy Binh Đắm Tàu',
                mapId: 'act2_tram_thuy',
                x: ACT2_Z2_WINCH_X - 180,
                y: ACT2_Z2_DRY_GROUND_Y - 30,
                spawnX: ACT2_Z2_WINCH_X - 180,
                spawnY: ACT2_Z2_DRY_GROUND_Y - 30,
                vx: 0,
                vy: 0,
                w: 18,
                h: 30,
                facing: 1,
                hp: 155,
                maxHp: 155,
                posture: 0,
                maxPosture: 95,
                postureDecayDelay: 0,
                state: 'chase',
                stateTimer: 0,
                patrolMinX: 6900,
                patrolMaxX: 7800,
                isElite: false,
                attackHasHit: false,
                hitFlashTimer: 0,
                staggerTimer: 0,
                dropHerb: 'hoa_u_lan',
                dropAwarded: false,
                animTime: 0,
                attackIndex: 0,
              },
              {
                id: 'z2_ambush_thuy_quy',
                type: 'thuy_quy_phuc_kich',
                name: 'Thủy Quỷ Phục Kích',
                mapId: 'act2_tram_thuy',
                x: ACT2_Z2_WINCH_X + 165,
                y: ACT2_Z2_DRY_GROUND_Y - 26,
                spawnX: ACT2_Z2_WINCH_X + 165,
                spawnY: ACT2_Z2_DRY_GROUND_Y - 26,
                vx: 0,
                vy: 0,
                w: 18,
                h: 26,
                facing: -1,
                hp: 120,
                maxHp: 120,
                posture: 0,
                maxPosture: 72,
                postureDecayDelay: 0,
                state: 'chase',
                stateTimer: 0,
                patrolMinX: 7050,
                patrolMaxX: 8100,
                isElite: false,
                attackHasHit: false,
                hitFlashTimer: 0,
                staggerTimer: 0,
                dropHerb: 'bun_lanh',
                dropAwarded: false,
                animTime: 0,
                attackIndex: 0,
                ambushHidden: false,
              },
            );
          }
          this.showToast(
            'ĐÃ KÉO TRỤC TỜI — CỬA CỐNG SẮT ĐANG NÂNG LÊN!',
            'CẨN THẬN! Thủy quái phục kích lao lên Đập Tràn Cổ!',
            'gold',
          );
          this.spawnFloatingText(ACT2_Z2_WINCH_X, ACT2_Z2_DRY_GROUND_Y - 40, 'MỞ CỬA CỐNG BẠCH ĐẰNG!', '#5eead4');
          this.saveProgress();
          this.pushHud();
        } else {
          this.showToast('TRỤC TỜI ĐÃ KÍCH HOẠT', 'Cửa cống Bạch Đằng phía đông đã khai mở', 'jade');
        }
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z2_EXIT_PORTAL_X) < 58 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 42) {
        if (this.tramThuySluiceOpen) {
          this.sound.playDoorTransition();
          this.currentMap = 'act2_bach_dang';
          this.replenishMapHerbs('act2_bach_dang');
          p.x = ACT2_Z3_SPAWN_X;
          p.y = ACT2_Z3_DRY_DECK_Y - p.h;
          p.vx = 0;
          p.vy = 0;
          p.facing = 1;
          this.projectiles = [];
          this.fireTrails = [];
          this.skyPillars = [];
          this.thuyTinhFogGatesActive = false;
          this.arenaWaterElectrifiedTimer = 0;
          this.cameraX = 0;
          this.cameraY = 0;
          this.triggerAreaBanner(
            'act2_bach_dang',
            'ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA',
            'Hồi II · Bến Cọc Cổ, Rừng Đước & Điện Long Vương',
          );
          this.saveProgress();
        } else {
          this.sound.playLockedRattle();
          this.showToast('CỬA CỐNG SẮT ĐANG ĐÓNG', 'Kéo Trục Tời Thủy Lực trên Đập Tràn Cổ để mở lối xuống Đầm Lầy Bạch Đằng', 'crimson');
        }
        this.pushHud();
        return;
      }
    }

    // 4E. ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA
    if (this.currentMap === 'act2_bach_dang') {
      if (pxCenter < 85 && Math.abs(footY - ACT2_Z3_DRY_DECK_Y) < 46) {
        this.sound.playDoorTransition();
        this.currentMap = 'act2_tram_thuy';
        p.x = ACT2_Z2_EXIT_PORTAL_X - 42;
        p.y = ACT2_Z2_DRY_GROUND_Y - p.h;
        p.vx = 0;
        p.vy = 0;
        p.facing = -1;
        this.projectiles = [];
        this.skyPillars = [];
        this.thuyTinhFogGatesActive = false;
        this.arenaWaterElectrifiedTimer = 0;
        this.cameraX = Math.max(0, Math.min(ACT2_Z2_WIDTH - VIRTUAL_WIDTH, p.x - VIRTUAL_WIDTH * 0.5));
        this.cameraY = 0;
        this.showToast('TRỞ LẠI CÁNH ĐỒNG TRẦM THỦY', 'Đập Tràn Cổ · Hồi II – Khu Vực 2', 'jade');
        this.saveProgress();
        this.pushHud();
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z3_SHRINE1_X) < 46 && Math.abs(footY - ACT2_Z3_DRY_DECK_Y) < 36) {
        this.beginIncenseOffering('ben_coc_bach_dang');
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z3_SHRINE2_X) < 46 && Math.abs(footY - ACT2_Z3_SHRINE2_Y) < 36) {
        this.beginIncenseOffering('rung_duoc');
        return;
      }
      if (
        (this.shrineThuyCungLit || this.thuyTinhDefeated) &&
        Math.abs(pxCenter - ACT2_Z3_SHRINE3_X) < 52 &&
        Math.abs(footY - ACT2_Z3_ARENA_FLOOR_Y) < 38
      ) {
        this.beginIncenseOffering('thuy_cung');
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z3_DAN_DA_X) < 56 && Math.abs(footY - ACT2_Z3_SWAMP_FLOOR_Y) < 54) {
        this.sound.playLockedRattle();
        this.dialogue = {
          speaker: DAN_DA_SEALED_DIALOGUE.speaker,
          lines: DAN_DA_SEALED_DIALOGUE.lines,
          index: 0,
          active: true,
        };
        this.pushHud();
        return;
      }
      if (
        !this.bachDangShortcutDropped &&
        Math.abs(pxCenter - ACT2_Z3_SHORTCUT_WINCH_X) < 52 &&
        Math.abs(footY - ACT2_Z3_SHORTCUT_WINCH_Y) < 44
      ) {
        this.bachDangShortcutDropped = true;
        this.triggerPickupAnim();
        this.sound.playLeverPull();
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
        this.spawnFloatingText(
          ACT2_Z3_SHORTCUT_WINCH_X,
          ACT2_Z3_SHORTCUT_WINCH_Y - 26,
          'HẠ CẦU GỖ RỪNG ĐƯỚC!',
          '#facc15',
        );
        this.showToast(
          'ĐÃ HẠ CẦU GỖ RỪNG ĐƯỚC!',
          'Mở lối tắt nối thẳng từ Lư Hương Rừng Đước sang Sảnh Thủy Cung!',
          'gold',
        );
        this.saveProgress();
        this.pushHud();
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z3_EXIT_GATE_X) < 62 && Math.abs(footY - ACT2_Z3_ARENA_FLOOR_Y) < 46) {
        if (this.thuyTinhDefeated) {
          this.sound.playDoorTransition();
          this.currentMap = 'act2_rung_thieng';
          p.x = ACT2_Z4_SPAWN_X;
          p.y = ACT2_Z4_FLOOR_Y - p.h;
          p.vx = 0;
          p.vy = 0;
          p.facing = 1;
          this.lastSafeLedgeX = p.x;
          this.lastSafeLedgeY = p.y;
          this.lastSafeLedgeMap = 'act2_rung_thieng';
          this.projectiles = [];
          this.fireTrails = [];
          this.skyPillars = [];
          this.thuyTinhFogGatesActive = false;
          this.chuXichViemFogGatesActive = false;
          this.mocVuongFogGatesActive = false;
          this.replenishMapHerbs('act2_rung_thieng');
          this.cameraX = 0;
          this.cameraY = computeVerticalCameraTarget('act2_rung_thieng', p.x, p.y + p.h / 2);
          this.triggerAreaBanner(
            'act2_z4_bia_rung',
            'RỪNG THIÊNG CHÁY RỤI',
            'Hồi II – Khu Vực 4 · Bìa Rừng Cháy',
          );
          this.showToast(
            'TIẾN VÀO RỪNG THIÊNG CHÁY RỤI',
            'Hồi II – Khu Vực 4 · Cẩn trọng Bãi Than Hồng và Mộc Tinh cháy xém!',
            'crimson',
          );
          this.syncBgm();
          this.saveProgress();
        } else {
          this.sound.playLockedRattle();
          this.showToast(
            'CỔNG RỪNG THIÊNG BỊ THỦY ẤN PHONG TỎA',
            'Hạ gục Thủy Tinh — Hắc Thủy Long Vương để khai mở lối vào Rừng Thiêng Cháy Rụi!',
            'crimson',
          );
        }
        this.pushHud();
        return;
      }
    }

    // 4F. ACT 2 SECRET SUB-ZONE: THẠCH CẦM CỔ ĐỘNG Interactions
    if (this.currentMap === 'act2_thach_cam_dong') {
      if (Math.abs(pxCenter - THACH_CAM_RETURN_X) < 58 && Math.abs(footY - THACH_CAM_FLOOR_Y) < 46) {
        this.sound.playDoorTransition();
        this.currentMap = 'act2_tram_thuy';
        p.x = ACT2_Z2_SEALED_DOCK_X + 16;
        p.y = ACT2_Z2_DRY_GROUND_Y - p.h;
        p.vx = 0;
        p.vy = 0;
        p.facing = -1;
        this.lastSafeLedgeX = p.x;
        this.lastSafeLedgeY = p.y;
        this.lastSafeLedgeMap = 'act2_tram_thuy';
        this.projectiles = [];
        this.thachCamFogGatesActive = false;
        this.cameraX = Math.max(
          0,
          Math.min(ACT2_Z2_WIDTH - VIRTUAL_WIDTH, p.x - VIRTUAL_WIDTH * 0.48),
        );
        this.cameraY = 0;
        this.showToast('TRỞ LẠI BẾN ĐÒ SƯƠNG MÙ', 'Cánh Đồng Trầm Thủy · Hồi II – Khu Vực 2', 'jade');
        this.syncBgm();
        this.saveProgress();
        this.pushHud();
        return;
      }
      if (
        (this.macThanhAmDefeated || this.shrineThachCamLit) &&
        Math.abs(pxCenter - THACH_CAM_SHRINE_X) < 50 &&
        Math.abs(footY - THACH_CAM_FLOOR_Y) < 38
      ) {
        this.beginIncenseOffering('thach_cam_dong');
        return;
      }
    }

    // 4F-B. ACT 2 SECRET SUB-AREA 4B: MỘ CỔ TƯỚNG QUÂN – HẦM TRO NGÀN NĂM Interactions
    if (this.currentMap === 'act2_mo_co') {
      if (Math.abs(pxCenter - MO_CO_RETURN_X) < 58 && Math.abs(footY - MO_CO_FLOOR_Y) < 46) {
        this.sound.playDoorTransition();
        this.currentMap = 'act2_rung_thieng';
        p.x = ACT2_Z4_TOMB_ENTRANCE_X + 24;
        p.y = ACT2_Z4_LOWER_FLOOR_Y - p.h;
        p.vx = 0;
        p.vy = 0;
        p.facing = 1;
        this.lastSafeLedgeX = p.x;
        this.lastSafeLedgeY = p.y;
        this.lastSafeLedgeMap = 'act2_rung_thieng';
        this.projectiles = [];
        this.fireTrails = [];
        this.lyThietYFogGatesActive = false;
        this.cameraX = Math.max(
          0,
          Math.min(ACT2_Z4_WIDTH - VIRTUAL_WIDTH, p.x - VIRTUAL_WIDTH * 0.48),
        );
        this.cameraY = computeVerticalCameraTarget('act2_rung_thieng', p.x, p.y + p.h / 2);
        this.showToast('TRỞ LẠI RỪNG THIÊNG CHÁY RỤI', 'Hang Rễ Tầng Dưới · Hồi II – Khu Vực 4', 'crimson');
        this.syncBgm();
        this.saveProgress();
        this.pushHud();
        return;
      }
      if (
        (this.lyThietYDefeated || this.shrineMoCoLit) &&
        Math.abs(pxCenter - MO_CO_SHRINE_X) < 52 &&
        Math.abs(footY - MO_CO_FLOOR_Y) < 40
      ) {
        this.beginIncenseOffering('mo_co_tuong_quan');
        return;
      }
      if (
        !this.z4HasKhacMinhRelics &&
        this.z4BaoQuyenState !== 'completed' &&
        Math.abs(pxCenter - MO_CO_KHAC_MINH_X) < 54 &&
        Math.abs(footY - MO_CO_FLOOR_Y) < 42
      ) {
        this.z4HasKhacMinhRelics = true;
        this.triggerPickupAnim();
        this.sound.playPickup();
        this.dialogue = {
          speaker: 'DI THỂ ĐẠO SĨ KHẮC MINH',
          lines: Z4_KHAC_MINH_CORPSE_LINES,
          index: 0,
          active: true,
        };
        this.showPickupBanner(
          'binh_dan_sa_tran_hoa',
          'Bình Đan Sa Trấn Hỏa & Thư Tuyệt Mệnh',
          1,
          'Di Vật Nhiệm Vụ Bảo Quyên',
          'Mang di vật cùng bức thư tuyệt mệnh về trao lại cho Nữ Đạo Sĩ Bảo Quyên trên mái miếu cổ Rừng Thiêng.',
          'jade',
        );
        this.saveProgress();
        this.pushHud();
        return;
      }
    }

    // 4G. ACT 2 ZONE 4: RỪNG THIÊNG CHÁY RỤI Interactions
    if (this.currentMap === 'act2_rung_thieng') {
      // Return archway back to Bạch Đằng Đầm Lầy (Zone 3 Thủy Cung)
      if (pxCenter < 96 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 48) {
        this.sound.playDoorTransition();
        this.currentMap = 'act2_bach_dang';
        p.x = ACT2_Z3_EXIT_GATE_X - 42;
        p.y = ACT2_Z3_ARENA_FLOOR_Y - p.h;
        p.vx = 0;
        p.vy = 0;
        p.facing = -1;
        this.lastSafeLedgeX = p.x;
        this.lastSafeLedgeY = p.y;
        this.lastSafeLedgeMap = 'act2_bach_dang';
        this.projectiles = [];
        this.fireTrails = [];
        this.chuXichViemFogGatesActive = false;
        this.mocVuongFogGatesActive = false;
        this.cameraX = Math.max(0, Math.min(ACT2_Z3_WIDTH - VIRTUAL_WIDTH, p.x - VIRTUAL_WIDTH * 0.6));
        this.cameraY = 0;
        this.showToast('TRỞ LẠI THỦY CUNG SỤP ĐỔ', 'Bạch Đằng Đầm Lầy · Hồi II – Khu Vực 3', 'jade');
        this.syncBgm();
        this.saveProgress();
        this.pushHud();
        return;
      }
      // Shrine 1: Lư Hương Bìa Rừng Cháy
      if (Math.abs(pxCenter - ACT2_Z4_SHRINE1_X) < 48 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 40) {
        this.beginIncenseOffering('bia_rung_chay');
        return;
      }
      // Shrine 2: Lư Hương Thung Lũng Tro
      if (Math.abs(pxCenter - ACT2_Z4_SHRINE2_X) < 48 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 40) {
        this.beginIncenseOffering('thung_lung_tro');
        return;
      }
      // Shrine 3: Lư Hương Rừng Thiêng (after Mộc Vương defeat)
      if (
        (this.mocVuongDefeated || this.shrineRungThiengLit) &&
        Math.abs(pxCenter - ACT2_Z4_SHRINE3_X) < 52 &&
        Math.abs(footY - ACT2_Z4_FLOOR_Y) < 42
      ) {
        this.beginIncenseOffering('rung_thieng');
        return;
      }
      // Shortcut: Topple charred snag tree ([E] or slash [J])
      if (
        !this.rungThiengShortcutDropped &&
        Math.abs(pxCenter - ACT2_Z4_SHORTCUT_X) < 54 &&
        Math.abs(footY - ACT2_Z4_SHORTCUT_Y) < 46
      ) {
        this.rungThiengShortcutDropped = true;
        this.triggerPickupAnim();
        this.sound.playLeverPull();
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.58);
        this.spawnFloatingText(
          ACT2_Z4_SHORTCUT_X,
          ACT2_Z4_SHORTCUT_Y - 26,
          'ĐẨY ĐỔ CÂY CHÁY KHÔ!',
          '#fb923c',
        );
        this.showToast(
          'ĐÃ MỞ LỐI TẮT CẦU GỖ CHÁY!',
          'Thân cây đổ bắc thẳng lối tắt nối giữa Miếu Thần và Thung Lũng Tro!',
          'gold',
        );
        this.saveProgress();
        this.pushHud();
        return;
      }
      // Canopy Aqueduct Water-Channel Puzzle (X: 5200, Y: 166)
      if (
        !this.z4WaterChannelOpened &&
        Math.abs(pxCenter - ACT2_Z4_WATER_CHANNEL_X) < 52 &&
        Math.abs(footY - ACT2_Z4_WATER_CHANNEL_Y) < 42
      ) {
        this.z4WaterChannelOpened = true;
        this.z4WaterfallTimer = 3.5;
        this.triggerPickupAnim();
        this.sound.playLeverPull();
        this.sound.playSoupSplash();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
        for (let k = 0; k < 28; k++) {
          this.spawnParticle(
            ACT2_Z4_WATER_WALL_X + (Math.random() - 0.5) * 18,
            ACT2_Z4_WATER_CHANNEL_Y + Math.random() * 52,
            (Math.random() - 0.5) * 44,
            45 + Math.random() * 85,
            0.7,
            k % 2 === 0 ? 3 : 2,
            k % 2 === 0 ? '#7dd3fc' : '#e0f2fe',
            180,
            'spirit',
          );
        }
        this.spawnFloatingText(
          ACT2_Z4_WATER_CHANNEL_X,
          ACT2_Z4_WATER_CHANNEL_Y - 26,
          'KHAI THÔNG MẠCH NƯỚC NÚI!',
          '#7dd3fc',
        );
        this.showToast(
          'MẠCH NƯỚC NÚI ĐÃ DẬP TẮT TƯỜNG LỬA HẮC ÁM!',
          'Cầu báu vật tầng dưới bên dưới dòng thác đã mở lối vào Rương Thủy Môn Cổ.',
          'jade',
        );
        this.saveProgress();
        this.pushHud();
        return;
      }
      // Dying Shrine Keeper NPC (X: 3100, Y: ACT2_Z4_FLOOR_Y)
      if (
        Math.abs(pxCenter - ACT2_Z4_SHRINE_KEEPER_X) < 52 &&
        Math.abs(footY - ACT2_Z4_FLOOR_Y) < 42
      ) {
        if (this.z4HasNgocBoiTranSon && this.z4ShrineKeeperState !== 'completed') {
          this.z4ShrineKeeperState = 'completed';
          const ringDef = RING_DEFINITIONS.ho_menh_tran_son;
          if (!(this.inventory.ownedRings ?? []).includes('ho_menh_tran_son')) {
            this.inventory.ownedRings = [...(this.inventory.ownedRings ?? []), 'ho_menh_tran_son'];
          }
          this.dialogue = {
            speaker: 'NGƯỜI CANH MIẾU HẤP HỐI',
            lines: Z4_SHRINE_KEEPER_LINES_REWARD,
            index: 0,
            active: true,
          };
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'ho_menh_tran_son',
            ringDef.name,
            1,
            'Nhẫn Cổ Sơn Thánh · Bị Động Trang Bị',
            ringDef.description,
            'gold',
          );
          this.showToast(
            `ĐÃ NHẬN ${ringDef.name.toUpperCase()}!`,
            'Hoàn thành tâm nguyện Người Canh Miếu Hấp Hối — trang bị nhẫn tại [I] Túi Đồ.',
            'gold',
          );
          this.saveProgress();
        } else if (this.z4ShrineKeeperState === 'not_started') {
          this.z4ShrineKeeperState = 'active';
          this.dialogue = {
            speaker: 'NGƯỜI CANH MIẾU HẤP HỐI',
            lines: Z4_SHRINE_KEEPER_LINES_INTRO,
            index: 0,
            active: true,
          };
          this.sound.playPickup();
          this.showToast(
            'TÂM NGUYỆN NGƯỜI CANH MIẾU',
            'Xuống Hang Rễ Cây bên dưới tìm lại Ngọc Bội Trấn Sơn cho lão giữ miếu.',
            'gold',
          );
          this.saveProgress();
        } else if (this.z4ShrineKeeperState === 'active') {
          this.dialogue = {
            speaker: 'NGƯỜI CANH MIẾU HẤP HỐI',
            lines: Z4_SHRINE_KEEPER_LINES_ACTIVE,
            index: 0,
            active: true,
          };
        } else {
          this.dialogue = {
            speaker: 'NGƯỜI CANH MIẾU HẤP HỐI',
            lines: Z4_SHRINE_KEEPER_LINES_DONE,
            index: 0,
            active: true,
          };
        }
        this.pushHud();
        return;
      }
      // Secret Entrance to Sub-Area 4B: Mộ Cổ Tướng Quân (X: 5400, Lower Tier)
      if (
        Math.abs(pxCenter - ACT2_Z4_TOMB_ENTRANCE_X) < 56 &&
        Math.abs(footY - ACT2_Z4_LOWER_FLOOR_Y) < 44
      ) {
        if (this.z4TombWallBroken) {
          this.sound.playDoorTransition();
          this.currentMap = 'act2_mo_co';
          this.replenishMapHerbs('act2_mo_co');
          p.x = MO_CO_RETURN_X + 28;
          p.y = MO_CO_FLOOR_Y - p.h;
          p.vx = 0;
          p.vy = 0;
          p.facing = 1;
          this.lastSafeLedgeX = p.x;
          this.lastSafeLedgeY = p.y;
          this.lastSafeLedgeMap = 'act2_mo_co';
          this.projectiles = [];
          this.fireTrails = [];
          this.lyThietYFogGatesActive = false;
          this.cameraX = 0;
          this.cameraY = 0;
          this.triggerAreaBanner(
            'act2_mo_co',
            'MỘ CỔ TƯỚNG QUÂN',
            'Hồi II · Hầm Tro Ngàn Năm',
          );
          this.syncBgm();
          this.saveProgress();
          this.pushHud();
          return;
        }
        this.sound.playLockedRattle();
        this.showToast(
          'TƯỜNG ĐÁ CỔ BỊ NỨT',
          'Đằng sau bức tường có luồng khí lạnh cổ xưa — hãy kích nổ Chum Dầu Hắc Hỏa bên cạnh hoặc dùng Hỏa Phù để phá mở!',
          'crimson',
        );
        this.pushHud();
        return;
      }
      // Side Quest 1: Nữ Đạo Sĩ Lạc Đường – Bảo Quyên (X: 1650, Y: 164)
      if (
        this.z4BaoQuyenState !== 'completed' &&
        Math.abs(pxCenter - ACT2_Z4_BAO_QUYEN_X) < 52 &&
        Math.abs(footY - ACT2_Z4_BAO_QUYEN_Y) < 44
      ) {
        if (this.z4HasKhacMinhRelics) {
          this.z4BaoQuyenState = 'completed';
          const spellDef = SPELL_DEFINITIONS.thanh_tam_tinh_hoa_chu;
          if (!this.inventory.ownedSpells) {
            this.inventory.ownedSpells = this.inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [];
          }
          if (!this.inventory.ownedSpells.includes('thanh_tam_tinh_hoa_chu')) {
            this.inventory.ownedSpells = [...this.inventory.ownedSpells, 'thanh_tam_tinh_hoa_chu'];
          }
          const synced = syncEquippedSpells({
            ownedSpells: this.inventory.ownedSpells,
            equippedSpells: this.inventory.equippedSpells,
            equippedSpell: this.inventory.equippedSpell,
            intelligence: this.inventory.attributes.intelligence,
            spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
          });
          this.inventory.equippedSpells = synced.equippedSpells;
          this.inventory.equippedSpell = synced.equippedSpell;
          this.dialogue = {
            speaker: 'NỮ ĐẠO SĨ BẢO QUYÊN',
            lines: Z4_BAO_QUYEN_LINES_REWARD,
            index: 0,
            active: true,
          };
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'thanh_tam_tinh_hoa_chu',
            spellDef.name,
            1,
            'Đạo Thuật Tịnh Hóa · Trang Bị Phép Thuật',
            spellDef.description,
            'jade',
          );
          this.showToast(
            `ĐÃ NHẬN ${spellDef.name.toUpperCase()}!`,
            'Nữ Đạo Sĩ Bảo Quyên sẽ trở về Đền Tản Viên để ban phúc Tĩnh Hỏa cho ngươi.',
            'jade',
          );
          this.saveProgress();
        } else if (this.z4BaoQuyenState === 'not_started') {
          this.z4BaoQuyenState = 'active';
          this.dialogue = {
            speaker: 'NỮ ĐẠO SĨ BẢO QUYÊN',
            lines: Z4_BAO_QUYEN_LINES_INTRO,
            index: 0,
            active: true,
          };
          this.sound.playPickup();
          this.showToast(
            'LỜI HỨA BÊN MỘ VÔ DANH',
            'Tìm tung tích sư huynh Khắc Minh trong hầm mộ cổ ẩn dưới tầng rễ Rừng Thiêng.',
            'jade',
          );
          this.saveProgress();
        } else {
          this.dialogue = {
            speaker: 'NỮ ĐẠO SĨ BẢO QUYÊN',
            lines: Z4_BAO_QUYEN_LINES_ACTIVE,
            index: 0,
            active: true,
          };
        }
        this.pushHud();
        return;
      }
      // Side Quest 2: 3 Cracked Bronze Bells (Tiếng Chuông Chiêu Hồn Rừng Cháy)
      for (const bell of ACT2_Z4_BELL_LOCATIONS) {
        if (this.z4BellsCleared.includes(bell.index)) continue;
        const alreadyActive = this.enemies.some(
          (en) =>
            en.type === 'oan_hon_kiem_si' &&
            en.bellIndex === bell.index &&
            en.state !== 'dead' &&
            en.state !== 'dying',
        );
        if (alreadyActive) continue;
        if (Math.abs(pxCenter - bell.x) < 48 && Math.abs(footY - bell.y) < 44) {
          this.sound.playBronzeBellChime();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.42);
          const spawnX = bell.x + (pxCenter < bell.x ? 54 : -54);
          this.enemies.push({
            id: `bell_warrior_${bell.index}_${this.projectileSeq++}`,
            type: 'oan_hon_kiem_si',
            name: 'Oan Hồn Kiếm Sĩ Triều Đình',
            mapId: 'act2_rung_thieng',
            x: spawnX,
            y: bell.y - 28,
            spawnX,
            spawnY: bell.y - 28,
            vx: 0,
            vy: 0,
            w: 16,
            h: 28,
            facing: pxCenter < spawnX ? -1 : 1,
            hp: 760,
            maxHp: 760,
            posture: 0,
            maxPosture: 150,
            postureDecayDelay: 0,
            state: 'chase',
            stateTimer: 0.45,
            patrolMinX: bell.x - 220,
            patrolMaxX: bell.x + 220,
            isElite: true,
            attackHasHit: false,
            hitFlashTimer: 0,
            staggerTimer: 0,
            dropHerb: 'hoa_u_lan',
            dropAwarded: false,
            animTime: 0,
            attackIndex: 0,
            bellIndex: bell.index,
          });
          for (let k = 0; k < 20; k++) {
            const ang = (Math.PI * 2 * k) / 20;
            this.spawnParticle(
              bell.x,
              bell.y - 16,
              Math.cos(ang) * (45 + Math.random() * 75),
              Math.sin(ang) * (45 + Math.random() * 65) - 18,
              0.55,
              2,
              k % 2 === 0 ? '#5eead4' : '#fde047',
              30,
              'spirit',
            );
          }
          this.spawnFloatingText(bell.x, bell.y - 34, 'CHUÔNG CHIÊU HỒN NGÂN VANG!', '#5eead4');
          this.showToast(
            'OAN HỒN KIẾM SĨ TRIỀU ĐÌNH HIỆN HÌNH!',
            `Tiếng chuông đồng đánh thức võ tướng tử trận (${this.z4BellsCleared.length}/3). Hãy siêu độ oan linh!`,
            'jade',
          );
          this.pushHud();
          return;
        }
      }
      // Side Quest 2 Reward: Ghostly Salute at Cổ Mộc Tế Đàn (X: 6900)
      if (
        this.z4BellsCleared.length >= 3 &&
        !this.z4BellRewardClaimed &&
        Math.abs(pxCenter - ACT2_Z4_BELL_ALTAR_X) < 56 &&
        Math.abs(footY - ACT2_Z4_FLOOR_Y) < 44
      ) {
        this.z4BellRewardClaimed = true;
        const ringDef = RING_DEFINITIONS.nhan_chien_hon_tan_vien;
        if (!(this.inventory.ownedRings ?? []).includes('nhan_chien_hon_tan_vien')) {
          this.inventory.ownedRings = [...(this.inventory.ownedRings ?? []), 'nhan_chien_hon_tan_vien'];
        }
        this.sound.playBronzeBellChime();
        this.sound.playShrineKindle();
        this.dialogue = {
          speaker: Z4_BELL_SALUTE_DIALOGUE.speaker,
          lines: Z4_BELL_SALUTE_DIALOGUE.lines,
          index: 0,
          active: true,
        };
        this.showPickupBanner(
          'nhan_chien_hon_tan_vien',
          ringDef.name,
          1,
          'Nhẫn Cổ Triều Đình · Bị Động Trang Bị',
          ringDef.description,
          'gold',
        );
        this.showToast(
          `ĐÃ NHẬN ${ringDef.name.toUpperCase()}!`,
          'Ba hồi chuông chiêu hồn đã siêu độ anh linh triều đình. Trang bị nhẫn tại [I] Túi Đồ.',
          'gold',
        );
        this.saveProgress();
        this.pushHud();
        return;
      }
      // Eastern Zone 5 Exit Gate
      if (Math.abs(pxCenter - ACT2_Z4_EXIT_GATE_X) < 62 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 48) {
        if (this.mocVuongDefeated) {
          this.sound.playDoorTransition();
          this.dialogue = {
            speaker: ZONE5_EXIT_DIALOGUE.speaker,
            lines: ZONE5_EXIT_DIALOGUE.lines,
            index: 0,
            active: true,
          };
        } else {
          this.sound.playLockedRattle();
          this.showToast(
            'CỔNG NÚI TẢN BỊ RỄ CỔ THỤ PHONG ẤN',
            'Hạ gục Cổ Thụ Thành Tinh — Mộc Vương Thần Mộc để khai mở lối lên Đỉnh Tản Viên!',
            'crimson',
          );
        }
        this.pushHud();
        return;
      }
    }

    // 4G. ACT 2 ZONE 5: ĐỈNH ĐỀN TẢN VIÊN Interactions
    if (this.currentMap === 'act2_dinh_tan_vien') {
      if (Math.abs(pxCenter - ACT2_Z5_SHRINE1_X) < 50 && Math.abs(footY - ACT2_Z5_FOOT_Y) < 38) {
        this.beginIncenseOffering('chan_doc_tan_vien');
        return;
      }
      if (Math.abs(pxCenter - ACT2_Z5_SHRINE2_X) < 50 && Math.abs(footY - ACT2_Z5_SHRINE2_Y) < 38) {
        this.beginIncenseOffering('them_co_dien');
        return;
      }
      // Bia Đá Ký Ức (X: 7420)
      if (
        Math.abs(pxCenter - ACT2_Z5_BIA_DA_X) < 56 &&
        Math.abs(footY - getAct2Z5BaseY(ACT2_Z5_BIA_DA_X)) < 48
      ) {
        this.sound.playPickup();
        this.clearInputs();
        this.dialogue = {
          speaker: 'Bia Đá Ký Ức',
          lines: [...Z5_BIA_DA_KY_UC_LINES],
          index: 0,
          active: true,
        };
        this.pushHud();
        return;
      }
      // Cổng Tắt (X: 9240 <-> X: 520)
      const nearReturnGate =
        Math.abs(pxCenter - ACT2_Z5_SHORTCUT_RETURN_X) < 58 &&
        Math.abs(footY - ACT2_Z5_FOOT_Y) < 48;
      const nearUpperGate =
        Math.abs(pxCenter - ACT2_Z5_SHORTCUT_GATE_X) < 58 &&
        Math.abs(footY - getAct2Z5BaseY(ACT2_Z5_SHORTCUT_GATE_X)) < 48;
      if (nearReturnGate || nearUpperGate) {
        if (!this.z5ShortcutUnlocked) {
          this.sound.playLockedRattle();
          this.showToast(
            'CỔNG TẮT BỊ ĐÁ ĐEN PHONG ẤN',
            'Ấn đá cổ chỉ rung chuyển khi Hắc Thạch Đại Tướng trong Hang Linh Mạch bị đánh bại.',
            'ash',
          );
          this.pushHud();
          return;
        }
        const destX = nearUpperGate ? ACT2_Z5_SHORTCUT_RETURN_X : ACT2_Z5_SHORTCUT_GATE_X;
        const destFloorY = getAct2Z5BaseY(destX);
        this.sound.playDoorTransition();
        this.clearInputs();
        p.x = destX - p.w * 0.5;
        p.y = destFloorY - p.h;
        p.vx = 0;
        p.vy = 0;
        this.lastSafeLedgeX = p.x;
        this.lastSafeLedgeY = p.y;
        this.lastSafeLedgeMap = 'act2_dinh_tan_vien';
        const mapW = getMapWidth('act2_dinh_tan_vien');
        this.cameraX = Math.max(0, Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), p.x - VIRTUAL_WIDTH * 0.42));
        this.cameraY = computeVerticalCameraTarget('act2_dinh_tan_vien', p.x, p.y + p.h / 2);
        this.spawnFloatingText(destX, destFloorY - 36, 'DỊCH CHUYỂN CỔNG TẮT', '#67e8f9');
        this.showToast(
          nearUpperGate ? 'VỀ CHÂN DỐC TẢN VIÊN' : 'LÊN HANG LINH MẠCH & HẬU ĐIỆN',
          'Mạch đá cổ đưa thân ảnh vượt tầng mây tức thì.',
          'jade',
        );
        this.pushHud();
        return;
      }
      // Đường Xuống Thôn Nhỏ (X: 12440)
      if (
        Math.abs(pxCenter - ACT2_Z5_ACT3_GATE_X) < 62 &&
        Math.abs(footY - ACT2_Z5_SUMMIT_Y) < 48
      ) {
        if (this.sonTinhDefeated) {
          const passDoor = DOORWAYS.find((d) => d.id === 'door_dinh_tan_vien_to_thon_nho');
          if (passDoor) {
            this.beginDoorwayTransition(passDoor);
          } else {
            this.act3Entered = true;
            this.currentMap = 'act3_thon_nho';
            p.x = ACT3_Z1_SPAWN_X;
            p.y = ACT3_Z1_SPAWN_Y - p.h;
            this.saveProgress();
            this.syncBgm();
          }
        } else {
          this.sound.playLockedRattle();
          this.showToast(
            'CỔNG XUỐNG THÔN NHỎ BỊ PHONG TỎA',
            'Chỉ khi Tản Viên Sơn Thánh thoát khỏi tâm ma Hắc Linh, lối xuống chân núi mới khai mở.',
            'crimson',
          );
        }
        this.pushHud();
        return;
      }
    } else if (this.currentMap === 'act3_thon_nho') {
      // 4H. Act 3 Zone 1 — Thôn Nhỏ Đầu Thành Interactions
      if (Math.abs(pxCenter - ACT3_Z1_SHRINE_X) < 48 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 34) {
        this.beginIncenseOffering('dau_thon');
        return;
      }
      // Trưởng Thôn Đức Trí
      if (Math.abs(pxCenter - ACT3_DUC_TRI_X) < 56 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 38) {
        this.sound.playPickup();
        this.clearInputs();
        const outskirtCleared = [
          'act3_z1_outskirt_1',
          'act3_z1_outskirt_2',
          'act3_z1_outskirt_3',
        ].every((id) => {
          const mob = this.enemies.find((en) => en.id === id);
          return !mob || mob.state === 'dead' || mob.state === 'dying';
        });
        if (this.ducTriQuestState === 'completed') {
          this.dialogue = {
            speaker: 'TRƯỞNG THÔN ĐỨC TRÍ',
            lines: [...DUC_TRI_DONE_LINES],
            index: 0,
            active: true,
          };
        } else if (this.shrineDauThonLit && outskirtCleared) {
          this.ducTriQuestState = 'completed';
          this.hasCongThanhCoKey = true;
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'chia_khoa_cong_thanh_co',
            'Chìa Khóa Cổng Thành Cổ',
            1,
            'Quà Tạ Ơn — Trưởng Thôn Đức Trí',
            'Chiếc chìa khóa đồng nặng tay mở cánh Cổng Thành Cổ phía Đông Thôn Nhỏ ra Ngoại Vi Chiến Hào.',
            'gold',
          );
          this.dialogue = {
            speaker: 'TRƯỞNG THÔN ĐỨC TRÍ',
            lines: [...DUC_TRI_REWARD_LINES],
            index: 0,
            active: true,
          };
          this.saveProgress();
        } else if (this.ducTriQuestState === 'not_started') {
          this.ducTriQuestState = 'active';
          this.dialogue = {
            speaker: 'TRƯỞNG THÔN ĐỨC TRÍ',
            lines: [...DUC_TRI_INTRO_LINES],
            index: 0,
            active: true,
          };
          this.saveProgress();
        } else {
          this.dialogue = {
            speaker: 'TRƯỞNG THÔN ĐỨC TRÍ',
            lines: [...DUC_TRI_NEED_CLEANSE_LINES],
            index: 0,
            active: true,
          };
        }
        this.pushHud();
        return;
      }
      // Lương Y Huy Hoàng
      if (Math.abs(pxCenter - ACT3_HUY_HOANG_X) < 56 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 38) {
        this.sound.playPickup();
        this.clearInputs();
        if (this.huyHoangQuestState === 'completed') {
          this.dialogue = {
            speaker: 'LƯƠNG Y HUY HOÀNG',
            lines: [...HUY_HOANG_MINH_DUC_HINT_LINES],
            index: 0,
            active: true,
          };
        } else if (
          this.huyHoangQuestState === 'active' &&
          (this.inventory.herbs.thao_duoc_bach_cot ?? 0) >= 1
        ) {
          this.inventory.herbs.thao_duoc_bach_cot -= 1;
          this.inventory.consumables.thanh_hon_tan =
            (this.inventory.consumables.thanh_hon_tan ?? 0) + 2;
          this.syncQuickSlot();
          this.huyHoangQuestState = 'completed';
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'thanh_hon_tan',
            'Thanh Hồn Tán',
            2,
            'Dược Tán — Lương Y Huy Hoàng (-1 Thảo Dược Bạch Cốt)',
            'Giải trừ làm chậm, hắc hỏa, ăn mòn & hồi +45 Linh Lực, +50 Thể Lực.',
            'jade',
          );
          this.dialogue = {
            speaker: 'LƯƠNG Y HUY HOÀNG',
            lines: [...HUY_HOANG_REWARD_LINES],
            index: 0,
            active: true,
          };
          this.saveProgress();
        } else if (this.huyHoangQuestState === 'not_started') {
          this.huyHoangQuestState = 'active';
          this.dialogue = {
            speaker: 'LƯƠNG Y HUY HOÀNG',
            lines: [...HUY_HOANG_INTRO_LINES],
            index: 0,
            active: true,
          };
          this.saveProgress();
        } else {
          this.dialogue = {
            speaker: 'LƯƠNG Y HUY HOÀNG',
            lines: [...HUY_HOANG_ACTIVE_LINES],
            index: 0,
            active: true,
          };
        }
        this.pushHud();
        return;
      }
      // Quan Võ Minh Đức (Thôn Nhỏ)
      if (Math.abs(pxCenter - ACT3_MINH_DUC_X) < 56 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 38) {
        this.sound.playPickup();
        this.clearInputs();
        this.dialogue = {
          speaker: 'QUAN VÕ MINH ĐỨC (XỨ HÀ BẮC)',
          lines: [...MINH_DUC_ACT3_PENSIVE_LINES],
          index: 0,
          active: true,
        };
        this.pushHud();
        return;
      }
      // Cổng Thành Cổ (Locked Gate fallback when !this.hasCongThanhCoKey)
      if (Math.abs(pxCenter - ACT3_Z1_EXIT_GATE_X) < 62 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 42) {
        this.sound.playLockedRattle();
        this.clearInputs();
        this.dialogue = {
          speaker: 'CỔNG THÀNH CỔ',
          lines: [ACT3_Z1_GATE_LOCKED_LINE],
          index: 0,
          active: true,
        };
        this.pushHud();
        return;
      }
    } else if (this.currentMap === 'act3_ngoai_vi') {
      // 4I. Act 3 Zone 2 — Ngoại Vi Chiến Hào & Pháo Đài Đá Ong Interactions
      if (Math.abs(pxCenter - ACT3_Z2_SHRINE1_X) < 48 && Math.abs(footY - ACT3_Z2_FLOOR_Y) < 34) {
        this.beginIncenseOffering('ngoai_vi_chien_hao');
        return;
      }
      if (Math.abs(pxCenter - ACT3_Z2_SHRINE2_X) < 48 && Math.abs(footY - ACT3_Z2_FLOOR_Y) < 34) {
        this.beginIncenseOffering('phao_dai_da_ong');
        return;
      }
      // Rival Duel: Lê Thanh Hà (peaceful before & after duel)
      const lth = this.enemies.find(
        (en) => en.mapId === 'act3_ngoai_vi' && en.type === 'le_thanh_ha' && en.state !== 'dead',
      );
      if (lth && !lth.duelSparring) {
        const lthCx = lth.x + lth.w * 0.5;
        if (Math.abs(pxCenter - lthCx) < 68 && Math.abs(footY - (lth.y + lth.h)) < 48) {
          this.sound.playPickup();
          this.clearInputs();
          if (this.leThanhHaDuelWon || lth.duelYielded) {
            this.dialogue = {
              speaker: 'LÊ THANH HÀ',
              lines: [...LE_THANH_HA_IDLE_LINES],
              index: 0,
              active: true,
            };
          } else {
            this.dialogue = {
              speaker: 'LÊ THANH HÀ',
              lines: [...LE_THANH_HA_PRE_DUEL_LINES],
              index: 0,
              active: true,
              choices: [
                { id: 'le_thanh_ha_accept_duel', label: 'Thỉnh Giáo Đường Kiếm', tone: 'gold' },
                { id: 'le_thanh_ha_decline_duel', label: 'Tạm Chưa Rút Kiếm', tone: 'ash' },
              ],
            };
          }
          this.pushHud();
          return;
        }
      }
      // Cổng Thành Cổ Loa (X: 9840)
      if (Math.abs(pxCenter - ACT3_Z2_COLOA_GATE_X) < 68 && Math.abs(footY - ACT3_Z2_FLOOR_Y) < 48) {
        this.clearInputs();
        if (this.thietGiapThuThanhDefeated) {
          this.sound.playGateOpen();
          this.dialogue = {
            speaker: 'CỔNG THÀNH CỔ LOA',
            lines: [...ACT3_Z2_COLOA_GATE_TEASER_LINES],
            index: 0,
            active: true,
          };
        } else {
          this.sound.playLockedRattle();
          this.showToast(
            'CỔNG THÀNH CỔ LOA BỊ PHONG TỎA',
            'Cần đánh bại Thiết Giáp Thủ Thành trấn giữ trước cổng thành!',
            'crimson',
          );
        }
        this.pushHud();
        return;
      }
    }

    // 5. Advance dialogue if active
    if (this.dialogue?.active) {
      this.advanceDialogue();
    }
  }

  private checkPlayerSlashHits(isHeavy = false) {
    const p = this.player;

    // MID-AIR LIGHTNING REVERSAL (PHẢN LÔI): Slashing [J] mid-air catches & redirects Lethal Black Lightning back at Boss!
    if (!p.onGround) {
      const pxCenter = p.x + p.w / 2;
      const pyCenter = p.y + p.h / 2;
      for (const proj of this.projectiles) {
        if (proj.kind !== 'black_lightning' || proj.reflected || proj.mapId !== this.currentMap) continue;
        const dist = Math.hypot(proj.x + proj.w / 2 - pxCenter, proj.y + proj.h / 2 - pyCenter);
        if (dist <= 125) {
          proj.reflected = true;
          const boss = this.enemies.find(
            (en) => (en.type === 'nguu_dau' || en.type === 'ma_dien') && en.state !== 'dead' && en.state !== 'dying',
          );
          if (boss) {
            const tx = boss.x + boss.w / 2 - (proj.x + proj.w / 2);
            const ty = boss.y + boss.h * 0.45 - (proj.y + proj.h / 2);
            const len = Math.max(1, Math.hypot(tx, ty));
            proj.vx = (tx / len) * 580;
            proj.vy = (ty / len) * 580;
          } else {
            proj.vx = p.facing * 580;
            proj.vy = 0;
          }
          proj.life = 2.2;
          p.invulnTimer = Math.max(p.invulnTimer, 0.4);
          this.stats.perfectDeflects += 1;
          this.hitstopTimer = 0.12;
          this.deflectFlashTimer = 0.22;
          this.shakeTrauma = 0.65;
          this.sound.playLightningReversal();
          vfxManager.spawn('player_parry_deflect', p.x + p.w * 0.5, p.y + p.h, {
            flip: p.facing === -1,
            scale: 1.15,
          });
          this.spawnFloatingText(pxCenter, p.y - 22, 'PHẢN LÔI!', '#ffe878');
          this.showToast('PHẢN LÔI THÀNH CÔNG!', 'Phóng trả Hắc Lôi gây 240 sát thương & PHÁ THẾ 100% tức thì!', 'gold');
          for (let k = 0; k < 22; k++) {
            const ang = (Math.PI * 2 * k) / 22;
            this.spawnParticle(
              pxCenter,
              pyCenter,
              Math.cos(ang) * (70 + Math.random() * 110),
              Math.sin(ang) * (70 + Math.random() * 110),
              0.38,
              2,
              k % 2 === 0 ? '#ffe878' : '#d28cff',
              40,
              'spark',
            );
          }
          this.pushHud();
          return;
        }
      }
    }

    const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
    const activeWepDef = WEAPON_DEFINITIONS[activeWeaponId];
    const moveSpec = getWeaponAttackMoveSpec(
      activeWeaponId,
      (p.comboStep || 1) as 1 | 2 | 3,
      isHeavy,
    );
    const reachBonus = activeWepDef?.reachBonus ?? 0;
    const reach = Math.round(((isHeavy ? 48 : p.comboStep === 3 ? 38 : 30) + reachBonus) * moveSpec.reachMult);
    const hitX = moveSpec.is360
      ? p.x + p.w / 2 - reach
      : p.facing === 1
        ? p.x + p.w - 2
        : p.x - reach + 2;
    const hitY = p.y - (isHeavy ? 12 : 4);
    const hitW = moveSpec.is360 ? reach * 2 : reach;
    const hitH = p.h + (isHeavy ? 18 : 8);

    // ACT 2 ZONE 2 SHORTCUT: Strike Sunken Bell Tower bronze chain mechanism ([J]) to drop drawbridge back to Lư Hương Đình Ngập Nước!
    if (this.currentMap === 'act2_tram_thuy' && !this.tramThuyDrawbridgeDropped) {
      const chainOverlaps =
        hitX < ACT2_Z2_BELL_CHAIN_X + 18 &&
        hitX + hitW > ACT2_Z2_BELL_CHAIN_X - 18 &&
        hitY < ACT2_Z2_BELL_CHAIN_Y + 20 &&
        hitY + hitH > ACT2_Z2_BELL_CHAIN_Y - 20;
      if (chainOverlaps) {
        this.tramThuyDrawbridgeDropped = true;
        this.sound.playDeflectClang(true);
        this.sound.playLeverPull();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
        this.hitstopTimer = 0.08;
        for (let k = 0; k < 18; k++) {
          const ang = (Math.PI * 2 * k) / 18;
          this.spawnParticle(
            ACT2_Z2_BELL_CHAIN_X,
            ACT2_Z2_BELL_CHAIN_Y,
            Math.cos(ang) * (50 + Math.random() * 90),
            Math.sin(ang) * (50 + Math.random() * 90) - 20,
            0.42,
            2,
            k % 2 === 0 ? '#facc15' : '#ffffff',
            140,
            'spark',
          );
        }
        this.spawnFloatingText(ACT2_Z2_BELL_CHAIN_X, ACT2_Z2_BELL_CHAIN_Y - 18, 'CHẶT ĐỨT XÍCH ĐỒNG!', '#facc15');
        this.showToast(
          'ĐÃ HẠ CẦU RÚT THÁP CHUÔNG!',
          'Mở lối tắt nối thẳng về Lư Hương Đình Ngập Nước',
          'gold',
        );
        this.saveProgress();
        this.pushHud();
      }
    }

    // ACT 2 ZONE 3 SHORTCUT: Strike Rope Winch ([J]) to drop timber shortcut bridge from Rừng Đước to Thủy Cung!
    if (this.currentMap === 'act2_bach_dang' && !this.bachDangShortcutDropped) {
      const winchOverlaps =
        hitX < ACT2_Z3_SHORTCUT_WINCH_X + 24 &&
        hitX + hitW > ACT2_Z3_SHORTCUT_WINCH_X - 24 &&
        hitY < ACT2_Z3_SHORTCUT_WINCH_Y + 22 &&
        hitY + hitH > ACT2_Z3_SHORTCUT_WINCH_Y - 26;
      if (winchOverlaps) {
        this.bachDangShortcutDropped = true;
        this.sound.playDeflectClang(true);
        this.sound.playLeverPull();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.64);
        this.hitstopTimer = 0.07;
        for (let k = 0; k < 16; k++) {
          const ang = (Math.PI * 2 * k) / 16;
          this.spawnParticle(
            ACT2_Z3_SHORTCUT_WINCH_X,
            ACT2_Z3_SHORTCUT_WINCH_Y - 8,
            Math.cos(ang) * (48 + Math.random() * 82),
            Math.sin(ang) * (48 + Math.random() * 82) - 18,
            0.4,
            2,
            k % 2 === 0 ? '#facc15' : '#94a3b8',
            130,
            'spark',
          );
        }
        this.spawnFloatingText(
          ACT2_Z3_SHORTCUT_WINCH_X,
          ACT2_Z3_SHORTCUT_WINCH_Y - 24,
          'CHẶT ĐỨT DÂY TỜI!',
          '#facc15',
        );
        this.showToast(
          'ĐÃ HẠ CẦU GỖ RỪNG ĐƯỚC!',
          'Mở lối tắt nối thẳng từ Lư Hương Rừng Đước sang Sảnh Thủy Cung!',
          'gold',
        );
        this.saveProgress();
        this.pushHud();
      }
    }

    // ACT 2 ZONE 4 INTERACTABLES: Shortcut charred snag tree, Breakable Oil Jars & Burnable Root Wall!
    if (this.currentMap === 'act2_rung_thieng') {
      if (!this.rungThiengShortcutDropped) {
        const snagOverlaps =
          hitX < ACT2_Z4_SHORTCUT_X + 26 &&
          hitX + hitW > ACT2_Z4_SHORTCUT_X - 26 &&
          hitY < ACT2_Z4_SHORTCUT_Y + 22 &&
          hitY + hitH > ACT2_Z4_SHORTCUT_Y - 34;
        if (snagOverlaps) {
          this.rungThiengShortcutDropped = true;
          this.sound.playDeflectClang(true);
          this.sound.playGateOpen();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.65);
          this.hitstopTimer = 0.07;
          for (let k = 0; k < 18; k++) {
            const ang = (Math.PI * 2 * k) / 18;
            this.spawnParticle(
              ACT2_Z4_SHORTCUT_X,
              ACT2_Z4_SHORTCUT_Y - 12,
              Math.cos(ang) * (50 + Math.random() * 82),
              Math.sin(ang) * (50 + Math.random() * 82) - 20,
              0.42,
              2,
              k % 2 === 0 ? '#fb923c' : '#78350f',
              135,
              'ember',
            );
          }
          this.spawnFloatingText(
            ACT2_Z4_SHORTCUT_X,
            ACT2_Z4_SHORTCUT_Y - 26,
            'CHẶT ĐỔ THÂN CÂY CHÁY!',
            '#fb923c',
          );
          this.showToast(
            'ĐÃ MỞ LỐI TẮT CẦU GỖ CHÁY!',
            'Thân cây đổ bắc thẳng lối tắt nối giữa Miếu Thần và Thung Lũng Tro!',
            'gold',
          );
          this.saveProgress();
          this.pushHud();
        }
      }

      // Breakable Chum Dầu Hắc Hỏa (Oil Jars) & Bức Tường Rễ Khô
      for (const jar of this.z4OilJars) {
        if (jar.broken) continue;
        if (
          hitX < jar.x + 11 &&
          hitX + hitW > jar.x - 11 &&
          hitY < jar.y &&
          hitY + hitH > jar.y - 22
        ) {
          this.detonateOilJar(jar);
        }
      }
      if (
        !this.z4BurnableWallBroken &&
        !p.attackHitIds.includes('z4_burnable_wall') &&
        hitX < ACT2_Z4_BURNABLE_WALL_X + 16 &&
        hitX + hitW > ACT2_Z4_BURNABLE_WALL_X - 10 &&
        hitY < ACT2_Z4_FLOOR_Y &&
        hitY + hitH > 168
      ) {
        p.attackHitIds.push('z4_burnable_wall');
        this.z4BurnableWallHp = Math.max(0, this.z4BurnableWallHp - (isHeavy ? 2 : 1));
        this.sound.playFleshHit(false);
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.24);
        for (let k = 0; k < 8; k++) {
          this.spawnParticle(
            ACT2_Z4_BURNABLE_WALL_X,
            ACT2_Z4_FLOOR_Y - 12 - Math.random() * 34,
            (Math.random() - 0.5) * 65,
            -25 - Math.random() * 45,
            0.35,
            2,
            k % 2 === 0 ? '#78350f' : '#fb923c',
            140,
            'ember',
          );
        }
        if (this.z4BurnableWallHp <= 0) {
          this.breakZone4BurnableWall();
        } else {
          this.spawnFloatingText(
            ACT2_Z4_BURNABLE_WALL_X,
            ACT2_Z4_FLOOR_Y - 38,
            'RỄ KHÔ NỨT VỠ!',
            '#fb923c',
          );
        }
      }
    }

    for (const e of this.enemies) {
      if (e.mapId !== this.currentMap || e.state === 'dead' || e.state === 'dying') continue;
      if (e.type === 'le_thanh_ha' && !e.duelSparring) continue;
      if (p.attackHitIds.includes(e.id)) continue;

      const overlaps =
        hitX < e.x + e.w && hitX + hitW > e.x && hitY < e.y + e.h && hitY + hitH > e.y;
      if (!overlaps) continue;

      p.attackHitIds.push(e.id);
      this.combatTimer = 5.0;

      const enemyFacingPlayer = (e.x >= p.x && e.facing === -1) || (e.x < p.x && e.facing === 1);
      // DUELIST DEFLECT & RIPOSTE: Đô Đốc Sa Ngã – Trần Hắc Thủy parries reckless strikes into his guard stance!
      if (e.type === 'tran_hac_thuy' && e.state === 'guard' && enemyFacingPlayer) {
        this.sound.playDeflectClang(true);
        this.sound.playPerilousWarning();
        this.hitstopTimer = 0.06;
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.36);
        p.vx = -p.facing * 95;
        e.facing = p.x >= e.x ? 1 : -1;
        e.state = 'windup';
        e.bossMove = 'duelist_riposte';
        e.stateTimer = 0.24;
        e.perilousWarning = true;
        e.attackHasHit = false;
        e.vx = 0;
        this.spawnFloatingText(e.x + e.w / 2, e.y - 24, 'ĐÔ ĐỐC PHẢN ĐÒN!', '#ffd27d');
        for (let s = 0; s < 14; s++) {
          this.spawnParticle(
            e.x + e.w / 2 + e.facing * 6,
            e.y + e.h * 0.4,
            (Math.random() - 0.5) * 145,
            -40 - Math.random() * 75,
            0.34,
            2,
            s % 2 === 0 ? '#ffd954' : '#ffffff',
            190,
            'spark',
          );
        }
        continue;
      }
      // ROYAL TOMB GUARD SHIELD COUNTER: Hắc Giáp Cấm Vệ Lý Thiết Y bashes back immediately if player strikes his raised shield from the front!
      if (e.type === 'ly_thiet_y' && e.state === 'guard' && enemyFacingPlayer) {
        this.sound.playDeflectClang(true);
        this.sound.playPerilousWarning();
        this.hitstopTimer = 0.065;
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.42);
        p.vx = -p.facing * 105;
        e.facing = p.x >= e.x ? 1 : -1;
        e.state = 'windup';
        e.bossMove = 'lty_counter_bash';
        e.stateTimer = 0.24;
        e.perilousWarning = true;
        e.attackHasHit = false;
        e.frontalHitStreak = 0;
        e.vx = 0;
        this.spawnFloatingText(e.x + e.w / 2, e.y - 24, 'THIẾT THUẪN PHẢN KÍCH!', '#fb923c');
        for (let s = 0; s < 16; s++) {
          this.spawnParticle(
            e.x + e.w / 2 + e.facing * 8,
            e.y + e.h * 0.42,
            (Math.random() - 0.5) * 150,
            -40 - Math.random() * 75,
            0.35,
            2,
            s % 2 === 0 ? '#fb923c' : '#fde047',
            190,
            'spark',
          );
        }
        continue;
      }

      const enemyGuarding = e.isElite && enemyFacingPlayer && (e.state === 'guard' || e.state === 'chase');
      const isCounterHit =
        Boolean(moveSpec.counterDamageMult) && (e.state === 'windup' || e.state === 'attack');

      const activeWeaponDef = WEAPON_DEFINITIONS[activeWeaponId];
      const weaponReqOk = meetsWeaponRequirements(activeWeaponId, this.inventory.attributes).ok;
      const rawInfusion = getWeaponInfusion(this.inventory, activeWeaponId);
      const activeInfusion = weaponReqOk ? rawInfusion : 'none';

      const outcome = resolvePlayerSlashOnEnemy({
        comboStep: (p.comboStep || 1) as 1 | 2 | 3,
        activeBuffs: p.activeBuffs,
        enemyGuarding,
        enemyStaggered: e.state === 'staggered',
        isHeavy,
        weaponLevel: p.weaponLevel,
        equippedWeapon: p.equippedWeapon,
        attributes: this.inventory.attributes,
        equippedRings: this.inventory.equippedRings,
        weaponInfusion: activeInfusion,
      });

      const enemyInWater =
        (this.currentMap === 'act2_tram_thuy' || this.currentMap === 'act2_bach_dang') &&
        e.y + e.h >= (getHacThuySurfaceY(e.x + e.w / 2, this.currentMap) ?? 9999) - 2;
      const elemFx = resolveElementalMatchup(activeInfusion, e.type, isHeavy, enemyInWater);
      const isPlungingStrike = !p.onGround && p.vy > 30;
      const plungeMult = isPlungingStrike ? 1.36 : 1.0;
      const bossNegation =
        e.isBoss && !outcome.wasBlocked && e.state !== 'staggered'
          ? getBossDamageNegation(e.type)
          : 0;
      const extraLightning = weaponReqOk ? (activeWeaponDef?.lightningBonus ?? 0) : 0;
      const heavyLightningBonus =
        weaponReqOk && !outcome.wasBlocked && isHeavy && activeWeaponDef?.heavyLightningBurst
          ? 22
          : 0;
      const heavyTranThuyBonus =
        weaponReqOk && !outcome.wasBlocked && isHeavy && activeWeaponId === 'than_kich_tran_thuy'
          ? Math.round(14 * (1 - bossNegation))
          : 0;
      const innateSpearFireBonus =
        weaponReqOk &&
        !outcome.wasBlocked &&
        activeWeaponId === 'truong_thuong_thiet_hoa' &&
        e.type !== 'thuy_tinh' &&
        e.type !== 'chu_xich_viem' &&
        e.type !== 'ly_thiet_y'
          ? Math.round((isHeavy ? 14 : 8) * (1 - bossNegation))
          : 0;
      let baseHpDmg = Math.max(
        1,
        Math.round(
          outcome.hpDamage *
            moveSpec.damageMult *
            elemFx.damageMult *
            plungeMult *
            (1 - bossNegation),
        ),
      );
      if (outcome.wasBlocked && moveSpec.guardPierceBonus && weaponReqOk) {
        baseHpDmg = Math.round(baseHpDmg * (1 + moveSpec.guardPierceBonus));
      }
      if (!outcome.wasBlocked && isCounterHit && moveSpec.counterDamageMult && weaponReqOk) {
        baseHpDmg = Math.round(baseHpDmg * moveSpec.counterDamageMult);
      }
      const baseBeforeMatchup =
        baseHpDmg + extraLightning + heavyLightningBonus + heavyTranThuyBonus + innateSpearFireBonus;
      const stMatchup =
        e.type === 'son_tinh'
          ? resolveSonTinhWeaponMatchup({
              weaponId: activeWeaponId,
              isHeavy,
              isPlunging: isPlungingStrike,
              infusion: activeInfusion,
            })
          : null;
      let totalHpDmg = Math.max(
        1,
        Math.round(baseBeforeMatchup * (stMatchup ? stMatchup.mult : 1)),
      );
      let shieldBlockedLight = false;
      if (e.type === 'thiet_giap_cam_ve' && e.shieldBlockActive && enemyFacingPlayer && e.state !== 'staggered') {
        if (isHeavy) {
          e.shieldBlockActive = false;
          e.state = 'hurt';
          e.stateTimer = 0.48;
          e.posture = Math.min(e.maxPosture, e.posture + 32);
          this.sound.playDeflectClang(true);
          this.spawnFloatingText(e.x + e.w / 2, e.y - 24, 'PHÁ ĐỒNG THUẪN!', '#fde047');
        } else {
          shieldBlockedLight = true;
          totalHpDmg = Math.max(1, Math.round(totalHpDmg * 0.4));
          this.sound.playDeflectClang(false);
          this.spawnFloatingText(e.x + e.w / 2, e.y - 20, 'ĐỠ KHIÊN ĐỒNG -60%', '#cbd5e1');
        }
      }
      if (stMatchup?.label) {
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 42,
          stMatchup.label,
          stMatchup.relation === 'weak' ? '#86efac' : '#cbd5e1',
        );
      }
      const prevHp = e.hp;
      e.hp = Math.max(0, e.hp - totalHpDmg);
      applyEnemyDamageTrail(e, totalHpDmg, prevHp);
      const extraPosture =
        weaponReqOk && !outcome.wasBlocked && isHeavy && activeWeaponDef?.heavyLightningBurst
          ? 34
          : 0;
      const shockPostureMult = (e.shockVulnTimer ?? 0) > 0 ? 1.3 : 1.0;
      const totalPostureDmg = Math.round(
        (Math.round(outcome.postureDamage * moveSpec.postureMult * elemFx.postureMult * plungeMult) +
          extraPosture) *
          shockPostureMult *
          (shieldBlockedLight ? 0.35 : 1) *
          (stMatchup ? (stMatchup.relation === 'weak' ? 1.2 : stMatchup.relation === 'resist' ? 0.8 : 1) : 1),
      );
      e.posture = Math.min(e.maxPosture, e.posture + totalPostureDmg);
      e.postureDecayDelay = 3.2;
      e.hitFlashTimer = isHeavy ? 0.16 : 0.09;
      vfxManager.spawn(
        'player_hit_impact',
        e.x + e.w * 0.5,
        e.y + e.h * 0.5,
        { flip: p.facing === -1, scale: isHeavy ? 1.15 : 0.9 },
      );
      if (isPlungingStrike && !outcome.wasBlocked) {
        this.spawnFloatingText(e.x + e.w / 2, e.y - 34, 'ĐÒN ĐÁNH XUỐNG!', '#fef08a');
      }
      // Huyết Linh Đao exclusive passive — Hấp Linh: drains Linh Lực on unblocked melee hits!
      if (activeWeaponId === 'huyet_linh_dao' && weaponReqOk && !outcome.wasBlocked) {
        const leechMult = getManaRegenMultiplier(this.inventory.equippedRings);
        const leechAmt =
          (isHeavy ? HUYET_LINH_DAO_LEECH_HEAVY : HUYET_LINH_DAO_LEECH_LIGHT) * leechMult;
        p.mana = Math.min(p.maxMana, p.mana + leechAmt);
        const exMid = e.x + e.w / 2;
        const eyMid = e.y + e.h * 0.45;
        const toPx = p.x + p.w / 2 - exMid;
        const toPy = p.y + p.h * 0.4 - eyMid;
        const dist = Math.max(1, Math.hypot(toPx, toPy));
        for (let l = 0; l < 6; l++) {
          const spd = 95 + l * 18;
          this.spawnParticle(
            exMid + (Math.random() - 0.5) * 10,
            eyMid + (Math.random() - 0.5) * 10,
            (toPx / dist) * spd + (Math.random() - 0.5) * 26,
            (toPy / dist) * spd - 14 + (Math.random() - 0.5) * 20,
            0.34 + Math.random() * 0.14,
            2,
            l % 2 === 0 ? '#ef4444' : '#38bdf8',
            -6,
            'spirit',
          );
        }
      }

      // Weapon & elemental infusion matched spark palette
      const sparkPrimary =
        activeInfusion !== 'none'
          ? elemFx.accentColor
          : activeWeaponId === 'thien_thanh_phap_kiem'
            ? '#38bdf8'
            : activeWeaponId === 'muoi_dong_vong_tinh'
              ? '#10b981'
              : activeWeaponId === 'huyet_nha_dao'
                ? '#dc2626'
                : activeWeaponId === 'song_phu_loi_nguc'
                  ? '#a855f7'
                  : activeWeaponDef?.slashColor ?? '#ef4444';
      const sparkSecondary =
        activeInfusion !== 'none'
          ? '#ffffff'
          : activeWeaponId === 'thien_thanh_phap_kiem'
            ? '#e0f2fe'
            : activeWeaponId === 'muoi_dong_vong_tinh'
              ? '#a7f3d0'
              : activeWeaponId === 'huyet_nha_dao'
                ? '#ff4d6d'
                : activeWeaponId === 'song_phu_loi_nguc'
                  ? '#facc15'
                  : activeWeaponDef?.accent ?? '#fca5a5';

      // Unique Boss Weapon Passives, Elemental Infusion Procs & Archetype Special Effects (suppressed if under-leveled)!
      if (!outcome.wasBlocked && weaponReqOk) {
        if (activeInfusion !== 'none') {
          if (
            elemFx.burnSec &&
            e.type !== 'thuy_tinh' &&
            e.type !== 'chu_xich_viem' &&
            e.type !== 'ly_thiet_y'
          ) {
            e.burnTimer = Math.max(e.burnTimer ?? 0, elemFx.burnSec);
          }
          if (elemFx.slowSec) {
            e.slowTimer = Math.max(e.slowTimer ?? 0, elemFx.slowSec);
          }
          if (elemFx.shockVulnSec && elemFx.shockVulnSec > 0) {
            const wasShocked = (e.shockVulnTimer ?? 0) > 0.5;
            e.shockVulnTimer = Math.max(e.shockVulnTimer ?? 0, elemFx.shockVulnSec);
            if (!wasShocked) {
              this.spawnFloatingText(e.x + e.w / 2, e.y - 26, 'CHẤN LÔI — PHÁ THẾ!', '#facc15');
            }
          }
          if (elemFx.bleedBuild && elemFx.bleedBuild > 0 && !isBleedImmuneEnemy(e.type)) {
            const starterBleedNerf = activeWeaponId === 'huyet_linh_dao' ? 0.55 : 1.0;
            const bleedThreshold =
              e.type === 'thuy_tinh' ? 380 : e.isBoss ? 310 : e.isElite ? 135 : 100;
            e.bleedAccum = (e.bleedAccum ?? 0) + elemFx.bleedBuild * starterBleedNerf;
            if (e.bleedAccum >= bleedThreshold) {
              e.bleedAccum = 0;
              // Nerfed Bạo Huyết burst against bosses (~60% reduction) so Bleed cannot melt bosses
              const bleedPct = e.isBoss ? 0.032 : 0.11;
              const bleedCap = e.isBoss ? 55 : 100;
              const bleedDmg = Math.min(bleedCap, Math.round(e.maxHp * bleedPct));
              const preBleedHp = e.hp;
              e.hp = Math.max(0, e.hp - bleedDmg);
              applyEnemyDamageTrail(e, bleedDmg, preBleedHp);
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
              this.sound.playFleshHit(true);
              this.spawnFloatingText(e.x + e.w / 2, e.y - 28, `XUẤT HUYẾT! -${bleedDmg}`, '#ef4444');
              for (let b = 0; b < 16; b++) {
                this.spawnParticle(
                  e.x + e.w / 2,
                  e.y + e.h * 0.45,
                  (Math.random() - 0.5) * 145,
                  -35 - Math.random() * 85,
                  0.42,
                  2,
                  b % 2 === 0 ? '#dc2626' : '#fca5a5',
                  180,
                  'blood',
                );
              }
            }
          }
          if ((elemFx.relation === 'weak' || elemFx.relation === 'resist') && elemFx.procLabel) {
            this.spawnFloatingText(e.x + e.w / 2, e.y - 24, elemFx.procLabel, elemFx.accentColor);
          }
        }
        // Frost buildup & Hàn Sương Bộc Phát (from Khảm Hàn, Khảm Huyền Minh, or Thiên Thanh Pháp Kiếm)
        const innateFrostBuild = activeWeaponId === 'thien_thanh_phap_kiem' ? (isHeavy ? 22 : 14) : 0;
        const totalFrostBuild = (elemFx.frostBuild ?? 0) + innateFrostBuild;
        if (totalFrostBuild > 0) {
          const frostThreshold = e.isBoss ? 260 : e.isElite ? 125 : 100;
          e.frostAccum = (e.frostAccum ?? 0) + totalFrostBuild;
          if (e.frostAccum >= frostThreshold) {
            e.frostAccum = 0;
            const frostPct = e.isBoss ? 0.036 : 0.12;
            const frostCap = e.isBoss ? 65 : 110;
            const frostDmg = Math.min(frostCap, Math.round(e.maxHp * frostPct));
            const preFrostHp = e.hp;
            e.hp = Math.max(0, e.hp - frostDmg);
            applyEnemyDamageTrail(e, frostDmg, preFrostHp);
            e.slowTimer = Math.max(e.slowTimer ?? 0, 4.0);
            this.shakeTrauma = Math.max(this.shakeTrauma, 0.42);
            this.sound.playDeflectClang(true);
            this.spawnFloatingText(e.x + e.w / 2, e.y - 30, `HÀN SƯƠNG BỘC PHÁT! -${frostDmg}`, '#67e8f9');
            for (let fr = 0; fr < 16; fr++) {
              this.spawnParticle(
                e.x + e.w / 2,
                e.y + e.h * 0.45,
                (Math.random() - 0.5) * 140,
                -35 - Math.random() * 80,
                0.44,
                2,
                fr % 2 === 0 ? '#38bdf8' : '#e0f2fe',
                90,
                'spark',
              );
            }
          }
        }
        if (isCounterHit) {
          this.spawnFloatingText(e.x + e.w / 2, e.y - 20, 'PHẢN ĐÒN XUYÊN TÂM!', '#7dd3fc');
          this.sound.playDeflectClang(true);
        }
        // 1. Huyết Nha Đao: Vampiric lifesteal (+6 HP on every landed hit!)
        if (activeWeaponDef?.lifestealPerHit) {
          const healAmt = activeWeaponDef.lifestealPerHit;
          p.hp = Math.min(p.maxHp, p.hp + healAmt);
          this.spawnFloatingText(p.x + p.w / 2, p.y - 10, `+${healAmt} HP`, '#ff4d6d');
          for (let h = 0; h < 5; h++) {
            this.spawnParticle(
              p.x + p.w / 2 + (Math.random() - 0.5) * 10,
              p.y + 8 + Math.random() * 10,
              (Math.random() - 0.5) * 26,
              -28 - Math.random() * 24,
              0.4,
              2,
              h % 2 === 0 ? '#dc2626' : '#ff8fa3',
              -12,
              'spirit',
            );
          }
        }

        // 2. Muôi Đồng Vong Tình: Inflicts "Trì Trệ Vong Tình" (-25% move/attack speed for 2.5s)!
        if (activeWeaponDef?.slowOnHitSec) {
          const wasSlowed = (e.slowTimer ?? 0) > 0.4;
          e.slowTimer = Math.max(e.slowTimer ?? 0, activeWeaponDef.slowOnHitSec);
          if (!wasSlowed) {
            this.spawnFloatingText(e.x + e.w / 2, e.y - 16, 'TRÌ TRỆ VONG TÌNH', '#34d399');
          }
          this.weaponShockBursts.push({
            x: e.x + e.w / 2,
            y: e.y + e.h * 0.45,
            life: 0.28,
            maxLife: 0.28,
            radius: isHeavy ? 34 : 22,
            primaryColor: '#10b981',
            secondaryColor: '#a7f3d0',
            kind: 'emerald',
            mapId: this.currentMap,
          });
        }

        // 3. Song Phủ Lôi Ngục: Passive lightning crackle + Chấn Lôi posture vuln + Heavy Burst!
        if (extraLightning > 0) {
          e.shockVulnTimer = Math.max(e.shockVulnTimer ?? 0, isHeavy ? 5.0 : 3.5);
          const burstCount = heavyLightningBonus > 0 ? 18 : 7;
          for (let k = 0; k < burstCount; k++) {
            this.spawnParticle(
              e.x + e.w / 2,
              e.y + e.h * 0.4,
              (Math.random() - 0.5) * (heavyLightningBonus > 0 ? 150 : 90),
              (Math.random() - 0.5) * (heavyLightningBonus > 0 ? 135 : 85) - 18,
              heavyLightningBonus > 0 ? 0.36 : 0.24,
              2,
              k % 2 === 0 ? '#facc15' : '#a855f7',
              40,
              'spark',
            );
          }
          if (heavyLightningBonus > 0) {
            this.weaponShockBursts.push({
              x: e.x + e.w / 2,
              y: e.y + e.h * 0.45,
              life: 0.38,
              maxLife: 0.38,
              radius: 46,
              primaryColor: '#a855f7',
              secondaryColor: '#facc15',
              kind: 'lightning',
              mapId: this.currentMap,
            });
            this.sound.playDeflectClang(true);
            this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
            this.spawnFloatingText(e.x + e.w / 2, e.y - 20, 'THIÊN LÔI CHẤN ĐỘNG!', '#facc15');
          }
        }

        // 4. Thần Kích Trấn Thủy (Thủy Tinh Boss Weapon): Heavy Attack [U] Cyan Water-Thunder Burst + Chấn Lôi!
        if (heavyTranThuyBonus > 0) {
          e.shockVulnTimer = Math.max(e.shockVulnTimer ?? 0, 4.5);
          this.weaponShockBursts.push({
            x: e.x + e.w / 2,
            y: e.y + e.h * 0.45,
            life: 0.36,
            maxLife: 0.36,
            radius: 48,
            primaryColor: '#06b6d4',
            secondaryColor: '#fde047',
            kind: 'lightning',
            mapId: this.currentMap,
          });
          this.sound.playThunderStrike();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.68);
          this.spawnFloatingText(e.x + e.w / 2, e.y - 24, 'THẦN KÍCH TRẤN THỦY!', '#67e8f9');
        }

        // 5. Trường Thương Thiết Hỏa – Xích Long: Innate blazing spearhead ignites foes!
        if (innateSpearFireBonus > 0) {
          e.burnTimer = Math.max(e.burnTimer ?? 0, isHeavy ? 4.2 : 3.2);
          e.burnRate = Math.max(e.burnRate ?? 9, isHeavy ? 13 : 10);
          for (let f = 0; f < (isHeavy ? 12 : 6); f++) {
            this.spawnParticle(
              e.x + e.w / 2,
              e.y + e.h * 0.45,
              (Math.random() - 0.5) * 115,
              -28 - Math.random() * 68,
              0.34,
              2,
              f % 2 === 0 ? '#fb923c' : '#fde047',
              60,
              'ember',
            );
          }
          if (isHeavy) {
            this.spawnFloatingText(e.x + e.w / 2, e.y - 22, 'XÍCH LONG THIÊU ĐỐT!', '#fb923c');
          }
        }
      }

      const pushDir = moveSpec.is360
        ? e.x + e.w / 2 >= p.x + p.w / 2
          ? 1
          : -1
        : p.facing;

      if (outcome.wasBlocked) {
        // Quỷ Sai blocks light slash heavily, while Heavy Attack / Armor-Piercing Thrust still hammers Posture!
        this.sound.playDeflectClang(isHeavy);
        this.hitstopTimer = isHeavy ? 0.085 : 0.045;
        this.shakeTrauma = Math.max(this.shakeTrauma, isHeavy ? 0.42 : 0.16);
        e.vx = pushDir * (moveSpec.knockbackX ? Math.round(moveSpec.knockbackX * 0.5) : isHeavy ? 52 : 26);
        if (moveSpec.guardPierceBonus) {
          this.spawnFloatingText(e.x + e.w / 2, e.y - 16, 'XUYÊN GIÁP!', '#fde68a');
        }
        const sparkCount = isHeavy ? 14 : 8;
        for (let i = 0; i < sparkCount; i++) {
          this.spawnParticle(
            e.x + e.w / 2 - pushDir * 6,
            e.y + e.h * 0.4,
            -pushDir * (35 + Math.random() * 85),
            -40 - Math.random() * 65,
            0.25 + Math.random() * 0.18,
            2,
            i % 2 === 0 ? sparkSecondary : sparkPrimary,
            220,
            'spark',
          );
        }
      } else {
        // Clean heavy hit with weapon-matched impact sparks & deliberate Soulslike hitstop!
        this.sound.playFleshHit(isHeavy || p.comboStep === 3);
        this.hitstopTimer = isHeavy ? 0.105 : p.comboStep === 3 ? 0.075 : 0.048;
        this.shakeTrauma = Math.max(this.shakeTrauma, isHeavy ? 0.58 : p.comboStep === 3 ? 0.36 : 0.22);
        const kbBase = moveSpec.knockbackX
          ? e.isElite
            ? Math.round(moveSpec.knockbackX * 0.55)
            : moveSpec.knockbackX
          : e.isElite
            ? isHeavy
              ? 62
              : 35
            : isHeavy
              ? 135
              : 85;
        e.vx = pushDir * kbBase;
        // Weapon-matched hit sparks + pixel blood splatter
        const count = isHeavy ? 22 : p.comboStep === 3 ? 16 : 10;
        for (let i = 0; i < count; i++) {
          this.spawnParticle(
            e.x + e.w / 2,
            e.y + e.h * 0.45,
            pushDir * (35 + Math.random() * (isHeavy ? 120 : 90)),
            -35 - Math.random() * (isHeavy ? 95 : 70),
            0.38 + Math.random() * 0.32,
            Math.random() > 0.45 ? 2 : 1,
            i % 2 === 0 ? sparkPrimary : i % 3 === 0 ? sparkSecondary : '#8f131b',
            220,
            i % 2 === 0 ? 'spark' : 'blood',
          );
        }
        if (isHeavy && activeWeaponId === 'huyet_linh_dao') {
          this.weaponShockBursts.push({
            x: e.x + e.w / 2,
            y: e.y + e.h * 0.45,
            life: 0.24,
            maxLife: 0.24,
            radius: 26,
            primaryColor: '#ef4444',
            secondaryColor: '#fecaca',
            kind: 'crimson',
            mapId: this.currentMap,
          });
        }
        if (moveSpec.stunSec && e.state !== 'staggered') {
          // Blunt Flurry [U] Leaping Overhead Slam brief stun!
          if (!e.isBoss) {
            e.state = e.isElite ? 'staggered' : 'hurt';
            e.stateTimer = Math.max(e.stateTimer, moveSpec.stunSec);
            if (e.isElite) e.staggerTimer = Math.max(e.staggerTimer, moveSpec.stunSec);
          } else {
            e.stateTimer = Math.max(e.stateTimer, 0.35);
          }
          this.spawnFloatingText(e.x + e.w / 2, e.y - 18, 'CHOÁNG NẶNG!', '#fde047');
        } else if (!e.isElite && e.state !== 'staggered') {
          e.state = 'hurt';
          e.stateTimer = heavyLightningBonus > 0 ? 0.62 : isHeavy ? 0.34 : 0.24;
        }
      }

      // Lý Thiết Y frontal-spam punishment: 3 consecutive frontal hits trigger an instant counter-bash!
      if (e.type === 'ly_thiet_y' && e.hp > 0) {
        if (enemyFacingPlayer && e.state !== 'staggered' && e.state !== 'windup' && e.state !== 'attack') {
          e.frontalHitStreak = (e.frontalHitStreak ?? 0) + 1;
          if (e.frontalHitStreak >= 3) {
            e.frontalHitStreak = 0;
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'windup';
            e.bossMove = 'lty_counter_bash';
            e.stateTimer = 0.26;
            e.perilousWarning = true;
            e.attackHasHit = false;
            e.vx = 0;
            this.sound.playPerilousWarning();
            this.spawnFloatingText(e.x + e.w / 2, e.y - 24, 'PHẢN ĐÒN KHIÊN HỎA!', '#ff5940');
          }
        } else if (!enemyFacingPlayer) {
          e.frontalHitStreak = 0;
        }
      }

      // Check Posture Break -> Stagger State (2.8s, NO 1-hit Deathblow!)
      if (e.hp <= 0) {
        this.killEnemy(e);
      } else if (this.resolveLeThanhHaDuelYield(e)) {
        // Rival yielded honorably
      } else if (e.posture >= e.maxPosture && e.state !== 'staggered') {
        this.staggerEnemy(e);
      }
      this.pushHud();
    }
  }

  private staggerEnemy(e: EnemyEntity) {
    e.state = 'staggered';
    e.staggerTimer = STAGGER_DURATION_SEC; // 2.8s golden combo / heavy attack window!
    e.vx = -e.facing * 48;
    this.hitstopTimer = 0.065;
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.48);
    this.sound.playArmorBreak();
    this.spawnFloatingText(e.x + e.w / 2, e.y - 18, 'PHÁ THẾ — LOẠNG CHOẠNG!', '#d28cff');
    for (let i = 0; i < 14; i++) {
      const ang = (Math.PI * 2 * i) / 14;
      this.spawnParticle(
        e.x + e.w / 2,
        e.y + e.h * 0.35,
        Math.cos(ang) * (40 + Math.random() * 55),
        Math.sin(ang) * (35 + Math.random() * 45) - 20,
        0.42,
        2,
        i % 2 === 0 ? '#d28cff' : '#ffd25a',
        120,
        'spark',
      );
    }
  }

  private spawnSoulOrbs(originX: number, originY: number, totalSouls: number, mapId: MapId) {
    const shares = distributeSoulOrbs(totalSouls);
    const floorY = originY + 14;
    for (let i = 0; i < shares.length; i++) {
      const orb = this.soulOrbs[this.soulOrbCursor];
      this.soulOrbCursor = (this.soulOrbCursor + 1) % SOUL_ORB_POOL_SIZE;
      const spread = (i - (shares.length - 1) / 2) * 24 + (Math.random() - 0.5) * 20;
      orb.active = true;
      orb.mapId = mapId;
      orb.x = originX;
      orb.y = originY;
      orb.vx = spread;
      orb.vy = -58 - Math.random() * 52;
      orb.value = shares[i];
      orb.lingerTimer = SOUL_ORB_LINGER_SEC + i * 0.04; // 0.4s linger before curving to waist pouch!
      orb.age = 0;
      orb.floorY = floorY;
      orb.hue = i % 2 === 0 ? 'cyan' : 'gold';
    }
  }

  private updateSoulOrbs(dt: number) {
    const p = this.player;
    const targetX = p.x + p.w / 2;
    const targetY = p.y + p.h * 0.62; // Warrior's waist pouch!
    let absorbedAny = false;

    for (let i = 0; i < this.soulOrbs.length; i++) {
      const o = this.soulOrbs[i];
      if (!o || !o.active) continue;
      if (o.mapId !== this.currentMap) {
        // Auto-collect off-map orphaned souls cleanly so player never loses rewards
        this.inventory.honPhach += o.value;
        o.active = false;
        absorbedAny = true;
        continue;
      }

      o.age += dt;
      if (o.lingerTimer > 0) {
        // Burst outward with gravity & soft bounce
        o.lingerTimer -= dt;
        o.vy += 240 * dt;
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        if (o.y >= o.floorY) {
          o.y = o.floorY;
          o.vy *= -0.45;
          o.vx *= 0.72;
        }
      } else {
        // Smooth homing arc curving directly into player's waist pouch!
        const dx = targetX - o.x;
        const dy = targetY - o.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const homingSpeed = 190 + Math.min(280, o.age * 165);
        const desiredVx = (dx / dist) * homingSpeed;
        const desiredVy = (dy / dist) * homingSpeed;
        o.vx += (desiredVx - o.vx) * Math.min(1, dt * 11);
        o.vy += (desiredVy - o.vy) * Math.min(1, dt * 11);
        o.x += o.vx * dt;
        o.y += o.vy * dt;

        if (Math.random() < dt * 18) {
          this.spawnParticle(
            o.x,
            o.y,
            (Math.random() - 0.5) * 16,
            (Math.random() - 0.5) * 16,
            0.22,
            1,
            o.hue === 'gold' ? '#ffe594' : '#7ae9ff',
            0,
            'spirit',
          );
        }

        if (dist < 11) {
          o.active = false;
          this.inventory.honPhach += o.value;
          absorbedAny = true;
          this.sound.playSoulChime(this.soulChimeCounter++);
          for (let s = 0; s < 4; s++) {
            this.spawnParticle(
              targetX,
              targetY,
              (Math.random() - 0.5) * 48,
              -15 - Math.random() * 35,
              0.28,
              1,
              o.hue === 'gold' ? '#ffd97a' : '#7ae9ff',
              30,
              'spark',
            );
          }
        }
      }
    }

    if (absorbedAny) {
      this.pushHud();
    }
  }

  private resolveLeThanhHaDuelYield(e: EnemyEntity): boolean {
    if (e.type !== 'le_thanh_ha' || !e.duelSparring || e.duelYielded) return false;
    if (e.hp > Math.max(1, e.maxHp * 0.25)) return false;

    e.duelSparring = false;
    e.duelYielded = true;
    e.isBoss = false;
    e.state = 'idle';
    e.bossMove = undefined;
    e.perilousWarning = false;
    e.vx = 0;
    e.vy = 0;
    e.burnTimer = 0;
    e.bleedAccum = 0;
    e.frostAccum = 0;
    e.hp = e.maxHp;
    e.trailHp = e.maxHp;
    e.posture = 0;
    this.projectiles = this.projectiles.filter((pr) => pr.ownerEnemyId !== e.id);
    this.leThanhHaDuelWon = true;
    this.leThanhHaQuestStarted = true;
    this.player.stamina = this.player.maxStamina;
    this.sound.playBronzeBellChime();
    this.sound.playShrineKindle();
    this.triggerAreaBanner(
      'le_thanh_ha_duel_won',
      'KIẾM ĐẠO TƯƠNG PHÙNG',
      'Lê Thanh Hà Thu Kiếm · Mở Dấu Tích Cổ Loa',
    );
    this.dialogue = {
      speaker: 'LÊ THANH HÀ',
      lines: [...LE_THANH_HA_POST_DUEL_LINES],
      index: 0,
      active: true,
    };
    this.saveProgress();
    this.syncBgm();
    this.pushHud();
    return true;
  }

  private killEnemy(e: EnemyEntity) {
    if (e.type === 'le_thanh_ha') {
      e.hp = Math.max(1, Math.round(e.maxHp * 0.25));
      this.resolveLeThanhHaDuelYield(e);
      return;
    }
    if (e.type === 'son_tinh' && !this.isMemoryRematch && !this.sonTinhDefeated) {
      this.beginSonTinhDefeatCutscene(e);
      return;
    }
    e.state = 'dying';
    e.stateTimer = ENEMY_DEATH_DURATION_SEC; // 1.4s = 0.5s kneeling collapse + 0.9s ash dissolution
    e.vx *= 0.25;
    e.perilousWarning = false;
    e.hp = 0;
    this.stats.kills += 1;
    const stamKill = getKillStaminaRestore(this.inventory.equippedRings);
    if (stamKill > 0 && this.player.action !== 'dead') {
      this.player.stamina = Math.min(this.player.maxStamina, this.player.stamina + stamKill);
    }

    if (
      e.isBoss &&
      this.activeCompanion &&
      this.activeCompanion.state !== 'dissipating' &&
      this.activeCompanion.bossTypes.includes(e.type)
    ) {
      this.dissipateCompanion('victory');
    }

    if (!e.dropAwarded) {
      e.dropAwarded = true;
      // KÝ ỨC CHIẾN: 100% isolated rematch — zero souls, zero items, zero world flag mutations!
      if (this.isMemoryRematch) {
        if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
          const partner = this.enemies.find(
            (other) =>
              other.id !== e.id &&
              (other.type === 'nguu_dau' || other.type === 'ma_dien') &&
              other.state !== 'dead' &&
              other.state !== 'dying',
          );
          if (partner) {
            partner.phase2Triggered = true;
            partner.hp = Math.min(partner.maxHp, partner.hp + Math.round(partner.maxHp * 0.3));
            partner.posture = 0;
            if (partner.state === 'staggered') partner.state = 'chase';
            this.sound.playBossEnrage();
            this.shakeTrauma = 0.78;
            this.spawnFloatingText(
              partner.x + partner.w / 2,
              partner.y - 34,
              'HẮC LINH HỢP THỂ!',
              '#ff3845',
            );
            this.showToast(
              `${partner.name.toUpperCase()} — HẮC LINH HỢP THỂ (GIAI ĐOẠN II)!`,
              'Hắc lôi cuồng nộ giáng xuống chân Nam Thiên Môn!',
              'crimson',
            );
            for (let k = 0; k < 32; k++) {
              const ang = (Math.PI * 2 * k) / 32;
              this.spawnParticle(
                partner.x + partner.w / 2,
                partner.y + partner.h * 0.45,
                Math.cos(ang) * (60 + Math.random() * 110),
                Math.sin(ang) * (60 + Math.random() * 110) - 20,
                0.65,
                3,
                k % 2 === 0 ? '#d28cff' : '#ff3845',
                60,
                'spark',
              );
            }
            this.syncBgm();
            return;
          }
        }
        const anyBossRemaining = this.enemies.some(
          (other) => other.id !== e.id && other.state !== 'dead' && other.state !== 'dying',
        );
        if (!anyBossRemaining) {
          this.arenaWaterElectrifiedTimer = 0;
          this.projectiles = [];
          this.fireTrails = [];
          this.skyPillars = [];
          if (e.type === 'moc_vuong') {
            e.eruptSpikes = [];
            e.canopyVines = [];
            e.branchTelegraphs = [];
            e.thornVolleySecondPending = 0;
            e.inhaleTimer = 0;
          }
          this.sound.playShrineKindle();
          this.sound.playAreaBannerSting();
          this.clearInputs();
          this.phase = 'memory_victory';
          this.syncBodyState();
          this.pushHud();
        }
        return;
      }
      const soulMult = getSoulGainMultiplier(this.inventory.equippedRings);
      if (e.isBoss && e.type === 'manh_ba') {
        this.manhBaDefeated = true;
        this.fogGatesActive = false;
        this.inventory.herbs.mat_dang += 2;
        this.grantUpgradeMaterial('than_thiet', 1);
        const bossAshes =
          this.inventory.bossAshes ??
          (this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
            tan_tro_son_tinh: 0,
          });
        bossAshes.tan_tro_manh_ba += 1;
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, Math.round(320 * soulMult), e.mapId);
        this.sound.playShrineKindle();
        this.showPickupBanner(
          'tan_tro_manh_ba',
          'Tàn Tro Mạnh Bà',
          1,
          'Tàn Tro Linh Hồn Trùm (+2 Mật Đắng · +1 Mảnh Vỡ Thần Thiết)',
          'Bóp nát trong Túi Đồ để hấp thụ Hồn Phách hoặc cất giữ cho Thợ Rèn ở Hồi II.',
          'jade',
        );
        this.spawnFloatingText(e.x + e.w / 2, e.y - 26, '+ TÀN TRO MẠNH BÀ · +2 MẬT ĐẮNG', '#4ade80');
        this.showToast(
          'HẠ GỤC MẠNH BÀ (BIẾN DỊ)',
          'Nhận Tàn Tro Mạnh Bà — Cổng Tam Quan đã khai mở sang Khu Vực 3!',
          'jade',
        );
        this.saveProgress();
      } else if (e.isBoss && e.type === 'huyet_ma') {
        this.huyetMaDefeated = true;
        this.inventory.hasVongCuongHuyetMa = true;
        this.grantUpgradeMaterial('than_thiet', 1);
        const bossAshes =
          this.inventory.bossAshes ??
          (this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
            tan_tro_son_tinh: 0,
          });
        bossAshes.tan_tro_huyet_ma += 1;
        this.inventory.consumables.huyet_dan_cap_toc += 2;
        this.syncQuickSlot();
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, Math.round(380 * soulMult), e.mapId);
        this.sound.playShrineKindle();
        this.showPickupBanner(
          'tan_tro_huyet_ma',
          'Tàn Tro Huyết Mã',
          1,
          'Tàn Tro Linh Hồn Trùm (+Vòng Cương Huyết Mã · +1 Mảnh Vỡ Thần Thiết)',
          'Bóp nát trong Túi Đồ để hấp thụ Hồn Phách hoặc cất giữ cho Thợ Rèn ở Hồi II.',
          'crimson',
        );
        this.spawnFloatingText(e.x + e.w / 2, e.y - 26, '+ TÀN TRO HUYẾT MÃ · + VÒNG CƯƠNG', '#ef4444');
        this.showToast(
          'ĐÃ HẠ GỤC HUYẾT MÃ (QUỶ HÚT MÁU)!',
          'Nhận Tàn Tro Huyết Mã & Vòng Cương — Quay lên gặp Linh Hồn Kỵ Sĩ!',
          'gold',
        );
        this.saveProgress();
      } else if (e.isBoss && e.type === 'tran_hac_thuy') {
        this.tranHacThuyDefeated = true;
        this.grantUpgradeMaterial('khoi_than_thiet_lon', 2);
        if (!(this.inventory.ownedRings ?? []).includes('an_do_doc_tram_thuy')) {
          this.inventory.ownedRings = [...(this.inventory.ownedRings ?? []), 'an_do_doc_tram_thuy'];
        }
        const admiralSouls = Math.round(1400 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, admiralSouls, e.mapId);
        this.sound.playShrineKindle();
        this.showPickupBanner(
          'an_do_doc_tram_thuy',
          RING_DEFINITIONS.an_do_doc_tram_thuy.name,
          1,
          `Hạ Gục Đô Đốc Trần Hắc Thủy (+${admiralSouls} Hồn · +2 Khối Thần Thiết Lớn)`,
          RING_DEFINITIONS.an_do_doc_tram_thuy.shortEffect,
          'jade',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 28,
          '+ ẤN ĐÔ ĐỐC · +2 THẦN THIẾT LỚN!',
          '#5eead4',
        );
        this.showToast(
          'ĐÃ HẠ GỤC ĐÔ ĐỐC SA NGÃ – TRẦN HẮC THỦY!',
          `Thu ${admiralSouls} Hồn Phách, 2x Khối Thần Thiết Lớn & Ấn Đô Đốc Trầm Thủy!`,
          'jade',
        );
        this.saveProgress();
      } else if (e.isBoss && e.type === 'thuy_tinh') {
        this.thuyTinhDefeated = true;
        this.thuyTinhFogGatesActive = false;
        this.arenaWaterElectrifiedTimer = 0;
        this.shrineThuyCungLit = true;
        this.shrineThuyCungWaveTimer = 1.1;
        this.shrineEmergeTimers.thuy_cung = 1.6;
        if (!this.unlockedShrines.includes('thuy_cung')) {
          this.unlockedShrines.push('thuy_cung');
        }
        const bossAshes =
          this.inventory.bossAshes ??
          (this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
            tan_tro_son_tinh: 0,
          });
        bossAshes.tan_tro_thuy_tinh = (bossAshes.tan_tro_thuy_tinh ?? 0) + 1;
        this.grantUpgradeMaterial('khoi_than_thiet_lon', 2);
        this.grantUpgradeMaterial('manh_than_thiet_co', 1);
        const bossSouls = Math.round(1800 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, bossSouls, e.mapId);
        this.sound.playShrineKindle();
        this.sound.playAreaBannerSting();
        this.triggerAreaBanner(
          'thuy_tinh_slain',
          'THỦY THẦN ĐÃ NGÃ XUỐNG',
          'Lư Hương Thủy Cung Bùng Cháy · Cổng Rừng Thiêng Cháy Rụi Đã Mở',
        );
        this.showPickupBanner(
          'tan_tro_thuy_tinh',
          BOSS_ASH_DEFINITIONS.tan_tro_thuy_tinh.name,
          1,
          `Hạ Gục Thủy Tinh (+${bossSouls} Hồn · +2 Khối Thần Thiết Lớn · +1 Mảnh Cổ)`,
          'Mang về Lão Tượng Thần tại Đền Tản Viên để đúc Thần Kích Trấn Thủy hoặc phép Thủy Long Cuồng Nộ!',
          'gold',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 32,
          '+ TÀN TRO THỦY TINH · LƯ HƯƠNG THỦY CUNG BÙNG CHÁY!',
          '#67e8f9',
        );
        this.showToast(
          'THỦY THẦN ĐÃ NGÃ XUỐNG!',
          `Thu Tàn Tro Thủy Tinh, ${bossSouls} Hồn Phách & Mảnh Thần Thiết Cổ — Lư Hương Thủy Cung đã thắp sáng!`,
          'gold',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.isBoss && e.type === 'mac_thanh_am') {
        this.macThanhAmDefeated = true;
        this.thachCamFogGatesActive = false;
        this.shrineThachCamLit = true;
        this.shrineThachCamWaveTimer = 1.2;
        this.shrineEmergeTimers.thach_cam_dong = 1.6;
        if (!this.unlockedShrines.includes('thach_cam_dong')) {
          this.unlockedShrines.push('thach_cam_dong');
        }
        // Grant Thạch Cầm Chấn Hồn Khúc spell & Ngọc Bội Thanh Âm ring
        const ownedSpells = [...(this.inventory.ownedSpells ?? [])];
        if (!ownedSpells.includes('thach_cam_chan_hon')) {
          ownedSpells.push('thach_cam_chan_hon');
          this.inventory.ownedSpells = ownedSpells;
          const spellLimit = getSpellSlotLimit(
            this.inventory.attributes.intelligence,
            this.inventory.spellSlotUpgrades ?? 0,
          );
          const curEquipped = [...(this.inventory.equippedSpells ?? [])];
          if (curEquipped.length < spellLimit && !curEquipped.includes('thach_cam_chan_hon')) {
            curEquipped.push('thach_cam_chan_hon');
            this.inventory.equippedSpells = curEquipped;
          }
          if (!this.inventory.equippedSpell) {
            this.inventory.equippedSpell = 'thach_cam_chan_hon';
          }
        }
        const ownedRings = [...(this.inventory.ownedRings ?? [])];
        if (!ownedRings.includes('ngoc_boi_thanh_am')) {
          ownedRings.push('ngoc_boi_thanh_am');
          this.inventory.ownedRings = ownedRings;
        }
        this.grantUpgradeMaterial('khoi_than_thiet_lon', 2);
        this.grantUpgradeMaterial('manh_than_thiet_co', 1);
        const bossSouls = Math.round(1600 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, bossSouls, e.mapId);
        this.sound.playLithophoneUnseal();
        this.sound.playShrineKindle();
        this.sound.playAreaBannerSting();
        this.triggerAreaBanner(
          'mac_thanh_am_freed',
          'CHẤP NIỆM TAN BIẾN — MẠC THANH ÂM GIẢI THOÁT',
          'Lư Hương Thạch Cầm Động Trồi Lên · Nhạc Sư Mạc Thanh Âm Đã Trở Về Đền Tản Viên',
        );
        this.showPickupBanner(
          'thach_cam_chan_hon',
          SPELL_DEFINITIONS.thach_cam_chan_hon.name,
          1,
          `Giải Thoát Mạc Thanh Âm (+${bossSouls} Hồn · +Ngọc Bội Thanh Âm · +1 Mảnh Cổ)`,
          'Nhạc Sư Mạc Thanh Âm đã mang bộ Đàn Đá Cổ trở về an tọa tại Đền Tản Viên. Hãy ghé thăm lão nơi Thánh Địa!',
          'jade',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 32,
          '+ THẠCH CẦM CHẤN HỒN KHÚC · + NGỌC BỘI THANH ÂM!',
          '#5eead4',
        );
        this.showToast(
          'ĐÃ GIẢI THOÁT THẠCH CẦM SƯ – MẠC THANH ÂM!',
          'Lư Hương Thạch Cầm Động đã trồi lên · Mạc Thanh Âm đã hồi quy về Đền Tản Viên bên Đàn Đá Cổ!',
          'jade',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.type === 'chu_xich_viem') {
        // Mini-Boss: Hỏa Quỷ Tướng Quân – Chu Xích Viêm defeated!
        this.chuXichViemDefeated = true;
        this.chuXichViemFogGatesActive = false;
        const ownedSpells = [...(this.inventory.ownedSpells ?? [])];
        if (!ownedSpells.includes('hoa_vu_ho_than_chu')) {
          ownedSpells.push('hoa_vu_ho_than_chu');
          this.inventory.ownedSpells = ownedSpells;
          const spellLimit = getSpellSlotLimit(
            this.inventory.attributes.intelligence,
            this.inventory.spellSlotUpgrades ?? 0,
          );
          const curEquipped = [...(this.inventory.equippedSpells ?? [])];
          if (curEquipped.length < spellLimit && !curEquipped.includes('hoa_vu_ho_than_chu')) {
            curEquipped.push('hoa_vu_ho_than_chu');
            this.inventory.equippedSpells = curEquipped;
          }
          if (!this.inventory.equippedSpell) {
            this.inventory.equippedSpell = 'hoa_vu_ho_than_chu';
          }
        }
        this.grantUpgradeMaterial('khoi_than_thiet_lon', 2);
        this.grantUpgradeMaterial('manh_than_thiet_co', 1);
        const bossSouls = Math.round(900 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, bossSouls, e.mapId);
        this.sound.playShrineKindle();
        this.showPickupBanner(
          'hoa_vu_ho_than_chu',
          SPELL_DEFINITIONS.hoa_vu_ho_than_chu.name,
          1,
          `Hạ Gục Chu Xích Viêm (+${bossSouls} Hồn · +2 Khối Thần Thiết Lớn · +1 Mảnh Cổ)`,
          SPELL_DEFINITIONS.hoa_vu_ho_than_chu.description,
          'crimson',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 28,
          '+ HỎA VŨ HỘ THÂN CHÚ · +1 MẢNH CỔ!',
          '#fb923c',
        );
        this.showToast(
          'HẠ GỤC HỎA QUỶ TƯỚNG QUÂN — CHU XÍCH VIÊM!',
          'Thu Hỏa Vũ Hộ Thân Chú, 2x Khối Thần Thiết Lớn và 1x Mảnh Thần Thiết Cổ!',
          'gold',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.isBoss && e.type === 'moc_vuong') {
        // Major Boss: Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc defeated!
        e.eruptSpikes = [];
        e.canopyVines = [];
        e.branchTelegraphs = [];
        e.thornVolleySecondPending = 0;
        e.inhaleTimer = 0;
        this.mocVuongDefeated = true;
        this.mocVuongFogGatesActive = false;
        this.shrineRungThiengLit = true;
        this.shrineRungThiengWaveTimer = 1.25;
        this.shrineEmergeTimers.rung_thieng = 1.6;
        if (!this.unlockedShrines.includes('rung_thieng')) {
          this.unlockedShrines.push('rung_thieng');
        }
        const bossAshes =
          this.inventory.bossAshes ??
          (this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
            tan_tro_son_tinh: 0,
          });
        bossAshes.tan_tro_moc_vuong = (bossAshes.tan_tro_moc_vuong ?? 0) + 1;
        this.grantUpgradeMaterial('manh_than_thiet_co', 2);
        this.grantUpgradeMaterial('than_thiet_nguyen_khoi', 1);
        const bossSouls = Math.round(2200 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, bossSouls, e.mapId);
        this.sound.playShrineKindle();
        this.sound.playAreaBannerSting();
        this.triggerAreaBanner(
          'moc_vuong_defeated',
          'THẦN MỘC ĐÃ GỤC NGÃ',
          'Lư Hương Rừng Thiêng Trồi Lên · Cổng Núi Tản Đã Khai Mở',
        );
        this.showPickupBanner(
          'tan_tro_moc_vuong',
          BOSS_ASH_DEFINITIONS.tan_tro_moc_vuong.name,
          1,
          `Tàn Tro Linh Hồn Trùm (+${bossSouls} Hồn · +2 Mảnh Cổ · +1 Nguyên Khối)`,
          'Mang về lò rèn Lão Tượng Thần tại Đền Tản Viên để đúc thần khí từ lõi cổ thụ ngàn năm.',
          'gold',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 34,
          '+ TÀN TRO MỘC VƯƠNG · +1 THẦN THIẾT NGUYÊN KHỐI!',
          '#fde047',
        );
        this.showToast(
          'HẠ GỤC MỘC VƯƠNG THẦN MỘC!',
          `Thu Tàn Tro Mộc Vương, ${bossSouls} Hồn Phách & Thần Thiết Nguyên Khối — Lư Hương Rừng Thiêng đã trồi lên!`,
          'gold',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.isBoss && e.type === 'doi_truong_hoa_mai') {
        this.doiTruongHoaMaiDefeated = true;
        this.doiTruongFogGatesActive = false;
        this.grantUpgradeMaterial('manh_than_thiet_co', 1);
        const miniSouls = Math.round(2100 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, miniSouls, e.mapId);
        this.sound.playShrineKindle();
        this.sound.playAreaBannerSting();
        this.triggerAreaBanner(
          'doi_truong_hoa_mai_slain',
          'ĐỘI TRƯỞNG HỎA MAI ĐÃ NGÃ XUỐNG',
          'Pháo Đài Đá Ong Giải Tỏa · Tiến Về Lư Hương Pháo Đài',
        );
        this.spawnFloatingText(e.x + e.w / 2, e.y - 28, '+1 MẢNH THẦN THIẾT CỔ!', '#fde047');
        this.showToast(
          'HẠ GỤC ĐỘI TRƯỞNG HỎA MAI!',
          `Thu ${miniSouls} Hồn Phách & Mảnh Thần Thiết Cổ — Con đường qua Pháo Đài Đá Ong đã thông!`,
          'gold',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.isBoss && e.type === 'thiet_giap_thu_thanh') {
        this.thietGiapThuThanhDefeated = true;
        this.thietGiapFogGatesActive = false;
        this.grantUpgradeMaterial('than_thiet_nguyen_khoi', 1);
        const miniSouls = Math.round(2500 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, miniSouls, e.mapId);
        this.sound.playGateOpen();
        this.sound.playShrineKindle();
        this.sound.playAreaBannerSting();
        this.triggerAreaBanner(
          'thiet_giap_thu_thanh_slain',
          'THIẾT GIÁP THỦ THÀNH ĐÃ NGÃ XUỐNG',
          'Cổng Thành Cổ Loa Đã Gỡ Phong Ấn!',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 30,
          '+ MỞ CỔNG CỔ LOA · +1 NGUYÊN KHỐI!',
          '#fde047',
        );
        this.showToast(
          'HẠ GỤC THIẾT GIÁP THỦ THÀNH!',
          `Thu ${miniSouls} Hồn Phách & Thần Thiết Nguyên Khối — Cổng Thành Cổ Loa phía Đông đã khai mở!`,
          'gold',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.isBoss && e.type === 'hac_thach_dai_tuong') {
        this.hacThachDefeated = true;
        this.hacThachFogGatesActive = false;
        this.z5ShortcutUnlocked = true;
        this.grantUpgradeMaterial('manh_than_thiet_co', 1);
        const miniSouls = Math.round(1900 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, miniSouls, e.mapId);
        this.sound.playShrineKindle();
        this.sound.playAreaBannerSting();
        this.triggerAreaBanner(
          'hac_thach_slain',
          'HẮC THẠCH ĐẠI TƯỚNG ĐÃ NGÃ XUỐNG',
          'Cổng Tắt Hang Linh Mạch Đã Khai Mở Về Chân Dốc Tản Viên',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 30,
          '+ CỔNG TẮT ĐÃ MỞ · +1 MẢNH CỔ!',
          '#67e8f9',
        );
        this.showToast(
          'HẠ GỤC HẮC THẠCH ĐẠI TƯỚNG!',
          `Thu ${miniSouls} Hồn Phách & Mảnh Thần Thiết Cổ — Ấn Cổng Tắt phía Đông dẫn thẳng về Chân Dốc Tản Viên đã khai mở!`,
          'gold',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.isBoss && e.type === 'ly_thiet_y') {
        // Sub-Area 4B Mini-Boss: Hắc Giáp Cấm Vệ – Lý Thiết Y defeated!
        this.lyThietYDefeated = true;
        this.lyThietYFogGatesActive = false;
        this.shrineMoCoLit = true;
        this.shrineMoCoWaveTimer = 1.2;
        this.shrineEmergeTimers.mo_co_tuong_quan = 1.6;
        if (!this.unlockedShrines.includes('mo_co_tuong_quan')) {
          this.unlockedShrines.push('mo_co_tuong_quan');
        }
        const wepDef = WEAPON_DEFINITIONS.truong_thuong_thiet_hoa;
        if (!(this.inventory.ownedWeapons ?? []).includes('truong_thuong_thiet_hoa')) {
          this.inventory.ownedWeapons = [
            ...(this.inventory.ownedWeapons ?? ['huyet_linh_dao']),
            'truong_thuong_thiet_hoa',
          ];
        }
        this.inventory.manhBauRuou = (this.inventory.manhBauRuou ?? 0) + 1;
        this.grantUpgradeMaterial('manh_than_thiet_co', 1);
        const bossSouls = Math.round(2200 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, bossSouls, e.mapId);
        this.sound.playShrineKindle();
        this.sound.playAreaBannerSting();
        this.triggerAreaBanner(
          'ly_thiet_y_slain',
          'HẮC GIÁP CẤM VỆ ĐÃ NGÃ XUỐNG',
          'Lư Hương Mộ Cổ Trồi Lên · Giáp Cấm Vệ Thiết Hỏa Mở Khóa Tại Lão Tượng Thần',
        );
        this.showPickupBanner(
          'truong_thuong_thiet_hoa',
          wepDef.name,
          1,
          `Binh Khí Cấm Vệ (+${bossSouls} Hồn · +1 Mảnh Bầu Rượu · +1 Mảnh Cổ)`,
          wepDef.description,
          'gold',
        );
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 32,
          '+ TRƯỜNG THƯƠNG THIẾT HỎA · +1 MẢNH BẦU RƯỢU!',
          '#fde047',
        );
        this.showToast(
          'HẠ GỤC HẮC GIÁP CẤM VỆ — LÝ THIẾT Y!',
          'Thu Trường Thương Thiết Hỏa – Xích Long, Mảnh Bầu Rượu & mở khóa Giáp Cấm Vệ Thiết Hỏa tại Lão Tượng Thần!',
          'gold',
        );
        this.syncBgm();
        this.saveProgress();
      } else if (e.type === 'oan_hon_kiem_si' && e.bellIndex !== undefined) {
        if (!this.z4BellsCleared.includes(e.bellIndex)) {
          this.z4BellsCleared = [...this.z4BellsCleared, e.bellIndex].sort((a, b) => a - b);
        }
        const spiritSouls = Math.round(260 * soulMult);
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, spiritSouls, e.mapId);
        this.sound.playBronzeBellChime();
        if (this.z4BellsCleared.length >= 3) {
          this.showToast(
            'ĐÃ SIÊU ĐỘ CẢ BA OAN HỒN KIẾM SĨ (3/3)!',
            'Anh linh triều đình đang hội tụ hành lễ trước Cổ Mộc Tế Đàn (phía Đông Rừng Thiêng). Hãy đến đáp lễ!',
            'gold',
          );
        } else {
          this.showToast(
            `ĐÃ THANH TẨY OAN HỒN KIẾM SĨ (${this.z4BellsCleared.length}/3)`,
            'Tìm và thỉnh các quả Chuông Đồng Cổ còn lại trong Rừng Thiêng Cháy Rụi.',
            'jade',
          );
        }
        this.saveProgress();
      } else if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
        const partner = this.enemies.find(
          (other) =>
            other.id !== e.id &&
            (other.type === 'nguu_dau' || other.type === 'ma_dien') &&
            other.state !== 'dead' &&
            other.state !== 'dying',
        );
        if (partner) {
          // PHASE 2: HẮC LINH FUSION! Survivor absorbs fallen twin (+30% HP, +25% speed, Black Lightning unlocked!)
          partner.phase2Triggered = true;
          partner.hp = Math.min(partner.maxHp, partner.hp + Math.round(partner.maxHp * 0.3));
          partner.posture = 0;
          if (partner.state === 'staggered') partner.state = 'chase';
          this.sound.playBossEnrage();
          this.shakeTrauma = 0.78;
          this.spawnFloatingText(partner.x + partner.w / 2, partner.y - 34, 'HẮC LINH HỢP THỂ!', '#ff3845');
          this.showToast(
            `${partner.name.toUpperCase()} — HẮC LINH HỢP THỂ (GIAI ĐOẠN II)!`,
            'Hắc lôi cuồng nộ giáng xuống chân Nam Thiên Môn!',
            'crimson',
          );
          for (let k = 0; k < 32; k++) {
            const ang = (Math.PI * 2 * k) / 32;
            this.spawnParticle(
              partner.x + partner.w / 2,
              partner.y + partner.h * 0.45,
              Math.cos(ang) * (60 + Math.random() * 110),
              Math.sin(ang) * (60 + Math.random() * 110) - 20,
              0.65,
              3,
              k % 2 === 0 ? '#d28cff' : '#ff3845',
              60,
              'spark',
            );
          }
        } else {
          // BOTH DUO BOSSES DEFEATED — ACT 1 FINAL VICTORY + LƯ HƯƠNG ĐIỆN PHÁN XÉT + ÔNG LÃO QUÉT LÁ SPAWN!
          this.duoBossDefeated = true;
          this.zone3FogGatesActive = false;
          this.shrineDienPhanXetLit = true;
          this.shrineDienPhanXetWaveTimer = 1.1;
          this.shrineEmergeTimers.dien_phan_xet = 1.6;
          if (!this.unlockedShrines.includes('dien_phan_xet')) {
            this.unlockedShrines.push('dien_phan_xet');
          }
          this.inventory.hasAnTinNamThienMon = true;
          this.grantUpgradeMaterial('than_thiet', 1);
          const bossAshes =
            this.inventory.bossAshes ??
            (this.inventory.bossAshes = {
              tan_tro_manh_ba: 0,
              tan_tro_huyet_ma: 0,
              tan_tro_nguu_ma: 0,
              tan_tro_thuy_tinh: 0,
              tan_tro_moc_vuong: 0,
              tan_tro_son_tinh: 0,
            });
          bossAshes.tan_tro_nguu_ma += 1;
          this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, Math.round(500 * soulMult), e.mapId);
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'tan_tro_nguu_ma',
            'Tàn Tro Song Hộ Pháp Ngưu – Mã',
            1,
            'Tàn Tro Linh Hồn Trùm Cuối Hồi 1 (+Ấn Tín Nam Thiên Môn · +1 Mảnh Vỡ Thần Thiết)',
            'Lư Hương Điện Phán Xét vừa trồi lên cùng Ông Lão Quét Lá bên Cổng Ánh Sáng Nam Thiên Môn!',
            'gold',
          );
          this.showToast(
            'HẠ GỤC NGƯU ĐẦU – MÃ DIỆN! LƯ HƯƠNG ĐIỆN PHÁN XÉT ĐÃ TRỒI LÊN',
            'Nghỉ chân tại Lư Hương Điện Phán Xét hoặc trò chuyện với Ông Lão Quét Lá [E]!',
            'gold',
          );
          this.saveProgress();
        }
      } else {
        const baseSoulReward =
          e.type === 'quy_sai_hac_am'
            ? 180
            : e.type === 'thach_linh_ho_ve'
              ? 165
              : e.type === 'tuong_dam_tau'
                ? 150
                : e.type === 'linh_gac_lang_mo'
                  ? 145
                  : e.isElite
                    ? 140
                    : e.type === 'giao_long_con'
                      ? 125
                      : e.type === 'yeu_cay_gai_doc'
                        ? 120
                        : e.type === 'tan_binh_hoa_nguc'
                          ? 115
                          : e.type === 'moc_tinh_kho_heo'
                            ? 105
                            : e.type === 'xa_thu_ngon_coc'
                              ? 95
                              : e.type === 'linh_thuy_binh' || e.type === 'tan_binh'
                                ? 95
                                : e.type === 'phu_thuy_suong_mu' || e.type === 'thuy_quy_phuc_kich'
                                  ? 85
                                  : e.type === 'moc_tinh' || e.type === 'cung_thu_lua_den'
                                    ? 80
                                    : e.type === 'thiet_giap_cam_ve'
                                    ? 120
                                    : e.type === 'phao_thu_sa_doa'
                                      ? 115
                                      : e.type === 'tan_quan_hoa_mai'
                                        ? 95
                                        : e.type === 'cung_thu'
                                      ? 60
                                      : e.type === 'oan_hon'
                                        ? 65
                                        : 45;
        const soulReward = Math.round(baseSoulReward * soulMult);
        // Dark Souls-style physical Soul Orbs burst out instead of instant invisible increment!
        this.spawnSoulOrbs(e.x + e.w / 2, e.y + e.h * 0.45, soulReward, e.mapId);

        const drop = resolveEnemyDrop({
          enemyId: e.id,
          enemyType: e.type,
          isElite: Boolean(e.isElite),
          firstQuySaiShardDropped: this.firstQuySaiShardDropped,
          rngHerb: Math.random(),
          rngShard: Math.random(),
        });
        if (drop.markFirstQuySaiDropped) {
          this.firstQuySaiShardDropped = true;
        }
        const lootParts: string[] = [];
        if (drop.materialDrop) {
          this.grantUpgradeMaterial(drop.materialDrop, 1);
          const matDef = UPGRADE_MATERIAL_DEFINITIONS[drop.materialDrop];
          lootParts.push(`1x ${matDef.name}`);
          this.spawnFloatingText(e.x + e.w / 2, e.y - 22, `+1 ${matDef.name.toUpperCase()}`, matDef.accent);
        }
        if (drop.herbDrop) {
          this.inventory.herbs[drop.herbDrop] += 1;
          const herbDef = HERB_DEFINITIONS[drop.herbDrop];
          lootParts.push(`1x ${herbDef.name}`);
          this.spawnFloatingText(e.x + e.w / 2, e.y - 10, `+1 ${herbDef.name}`, herbDef.accent);
        }
        if (lootParts.length > 0) {
          this.showToast(
            `HẠ GỤC ${e.name.toUpperCase()}`,
            `Thu ${lootParts.join(', ')} & hấp thụ Hồn Phách`,
            'gold',
          );
          this.saveProgress();
        }
      }
    }

    for (let i = 0; i < (e.isBoss ? 34 : 18); i++) {
      this.spawnParticle(
        e.x + e.w / 2,
        e.y + e.h / 2,
        (Math.random() - 0.5) * (e.isBoss ? 140 : 100),
        -40 - Math.random() * 80,
        0.55 + Math.random() * 0.35,
        e.isBoss ? 3 : 2,
        e.type === 'nguu_dau' || e.type === 'ma_dien'
          ? i % 2 === 0
            ? '#d28cff'
            : '#ff3845'
          : e.isBoss
            ? i % 2 === 0
              ? '#57e3a6'
              : '#d8ffec'
            : i % 2 === 0
              ? '#a81c24'
              : '#c4b8ad',
        180,
        e.isBoss ? 'spirit' : 'blood',
      );
    }
  }

  // --- ENEMY AI (5 DISTINCT ARCHETYPES + MINI-BOSS MẠNH BÀ) ---

  private damageCompanion(rawDamage: number, knockDir: number, attacker?: EnemyEntity) {
    const c = this.activeCompanion;
    if (!c || c.state === 'dissipating' || c.state === 'summoning') return;
    if (c.invulnTimer > 0) return;

    // Nerfed defensive guard: strict 20% proc chance with 3.0s cooldown + 35% chip damage (no infinite parry spam)
    if (
      c.deflectCooldown <= 0 &&
      (!attacker || !attacker.perilousWarning) &&
      Math.random() < 0.2
    ) {
      const chipDmg = Math.max(4, Math.round(rawDamage * 0.35));
      c.hp = Math.max(0, c.hp - chipDmg);
      c.state = 'deflect';
      c.stateTimer = 0.22;
      c.deflectCooldown = 3.0;
      c.invulnTimer = 0.3;
      c.vx = knockDir * 32;
      this.sound.playDeflectClang(false);
      const cx = c.x + c.w / 2 + c.facing * 8;
      const cy = c.y + c.h * 0.42;
      for (let k = 0; k < 8; k++) {
        const ang = (Math.PI * 2 * k) / 8;
        this.spawnParticle(
          cx,
          cy,
          Math.cos(ang) * (42 + Math.random() * 55),
          Math.sin(ang) * (42 + Math.random() * 55) - 14,
          0.22,
          2,
          k % 2 === 0 ? '#fef08a' : '#e2e8f0',
          90,
          'spark',
        );
      }
      this.spawnFloatingText(c.x + c.w / 2, c.y - 16, `ĐỠ ĐÒN -${chipDmg}`, '#fef08a');
      if (attacker && attacker.state !== 'dead' && attacker.state !== 'dying') {
        const posCounter = Math.round(c.posturePower * 0.75);
        attacker.posture = Math.min(attacker.maxPosture, attacker.posture + posCounter);
        attacker.postureDecayDelay = 3.0;
        attacker.hitFlashTimer = 0.08;
        if (attacker.posture >= attacker.maxPosture && attacker.state !== 'staggered') {
          this.staggerEnemy(attacker);
        }
      }
      if (c.hp <= 0) {
        this.dissipateCompanion('fall');
      }
      this.pushHud();
      return;
    }

    const dmg = Math.max(10, Math.round(rawDamage * 0.85));
    c.hp = Math.max(0, c.hp - dmg);
    c.hitFlashTimer = 0.16;
    c.invulnTimer = 0.36;
    c.vx = knockDir * 78;
    const cx = c.x + c.w / 2;
    const cy = c.y + c.h * 0.45;
    for (let k = 0; k < 8; k++) {
      this.spawnParticle(
        cx,
        cy,
        (Math.random() - 0.5) * 90,
        -25 - Math.random() * 55,
        0.32,
        2,
        k % 2 === 0 ? '#fde047' : '#34d399',
        60,
        'spirit',
      );
    }
    this.spawnFloatingText(cx, c.y - 12, `-${dmg}`, '#86efac');
    if (c.hp <= 0) {
      this.dissipateCompanion('fall');
    } else {
      c.state = 'hurt';
      c.stateTimer = 0.2;
    }
    this.pushHud();
  }

  private updateCompanion(dt: number) {
    const c = this.activeCompanion;
    if (!c) return;
    if (c.mapId !== this.currentMap) {
      this.activeCompanion = null;
      return;
    }
    const p = this.player;
    const cfg = getSummonCompanionById(c.configId);
    c.animTime += dt;
    if (c.attackCooldown > 0) c.attackCooldown = Math.max(0, c.attackCooldown - dt);
    if (c.spellCooldown > 0) c.spellCooldown = Math.max(0, c.spellCooldown - dt);
    if (c.dodgeCooldown > 0) c.dodgeCooldown = Math.max(0, c.dodgeCooldown - dt);
    if (c.deflectCooldown > 0) c.deflectCooldown = Math.max(0, c.deflectCooldown - dt);
    if (c.invulnTimer > 0) c.invulnTimer = Math.max(0, c.invulnTimer - dt);
    if (c.hitFlashTimer > 0) c.hitFlashTimer = Math.max(0, c.hitFlashTimer - dt);
    if (c.wardPulseCooldown > 0) c.wardPulseCooldown = Math.max(0, c.wardPulseCooldown - dt);

    if (c.state === 'summoning') {
      c.stateTimer -= dt;
      if (Math.random() < dt * 26) {
        this.spawnParticle(
          c.x + Math.random() * c.w,
          c.y + c.h - Math.random() * 14,
          (Math.random() - 0.5) * 18,
          -34 - Math.random() * 44,
          0.45,
          2,
          Math.random() > 0.5 ? '#fde047' : '#34d399',
          -14,
          'spirit',
        );
      }
      if (c.stateTimer <= 0) {
        c.state = 'follow';
      }
      return;
    }

    if (c.state === 'dissipating') {
      c.stateTimer -= dt;
      if (Math.random() < dt * 32) {
        this.spawnParticle(
          c.x + Math.random() * c.w,
          c.y + Math.random() * c.h,
          (Math.random() - 0.5) * 32,
          -28 - Math.random() * 48,
          0.45,
          2,
          Math.random() > 0.5 ? '#fde047' : '#5eead4',
          -16,
          'spirit',
        );
      }
      if (c.stateTimer <= 0) {
        this.activeCompanion = null;
        this.pushHud();
      }
      return;
    }

    const pCx = p.x + p.w / 2;
    const cCx = c.x + c.w / 2;

    // Seamless warp across boss fog gate if player enters arena while ally is still outside
    const playerInArena = pCx >= c.arenaBounds.minX + 6 && pCx <= c.arenaBounds.maxX;
    const compOutsideArena = cCx < c.arenaBounds.minX;
    if (playerInArena && compOutsideArena) {
      c.x = Math.max(c.arenaBounds.minX + 8, p.x - 24);
      c.y = p.y;
      c.vx = 0;
      c.vy = 0;
      c.invulnTimer = Math.max(c.invulnTimer, 0.5);
      for (let k = 0; k < 14; k++) {
        this.spawnParticle(
          c.x + c.w / 2,
          c.y + c.h * 0.5,
          (Math.random() - 0.5) * 65,
          -25 - Math.random() * 45,
          0.38,
          2,
          k % 2 === 0 ? '#fde047' : '#34d399',
          -12,
          'spirit',
        );
      }
      this.syncBossSummonScaling();
    }

    // Target acquisition: prioritize active arena boss, then nearest engaged enemy
    let target: EnemyEntity | null = null;
    let bestScore = Infinity;
    for (const en of this.enemies) {
      if (en.mapId !== this.currentMap || en.state === 'dead' || en.state === 'dying') continue;
      const ex = en.x + en.w / 2;
      const distPlayer = Math.abs(ex - pCx);
      const distComp = Math.abs(ex - cCx);
      const dy = Math.abs(en.y + en.h - (c.y + c.h));
      const isBossTarget = en.isBoss && c.bossTypes.includes(en.type);
      if (isBossTarget) {
        const arenaActive =
          (en.type === 'moc_vuong' && this.mocVuongFogGatesActive) ||
          (en.type === 'ly_thiet_y' && this.lyThietYFogGatesActive) ||
          (en.type === 'thuy_tinh' && this.thuyTinhFogGatesActive) ||
          (en.type === 'son_tinh' && this.sonTinhFogGatesActive);
        if (arenaActive || distPlayer < 360 || distComp < 340) {
          target = en;
          break;
        }
      } else if (distPlayer < 250 && distComp < 260 && dy < 110) {
        if (distComp < bestScore) {
          bestScore = distComp;
          target = en;
        }
      }
    }

    // Companion relies on limited 20% reactive guard on hit (no proactive auto-deflect or dodge-roll spam)

    if (c.state === 'deflect') {
      c.stateTimer -= dt;
      c.vx *= Math.pow(0.08, dt);
      if (c.stateTimer <= 0) c.state = target ? 'engage' : 'follow';
    } else if (c.state === 'dodge') {
      c.stateTimer -= dt;
      c.vx *= Math.pow(0.18, dt);
      if (c.stateTimer <= 0) c.state = target ? 'engage' : 'follow';
    } else if (c.state === 'hurt') {
      c.stateTimer -= dt;
      c.vx *= Math.pow(0.08, dt);
      if (c.stateTimer <= 0) c.state = target ? 'engage' : 'follow';
    } else if (c.state === 'attack') {
      c.stateTimer -= dt;
      c.vx *= Math.pow(0.08, dt);
      if (!c.attackHasHit && c.stateTimer <= 0.16) {
        c.attackHasHit = true;
        this.sound.playSlash((((c.comboStep % 3) + 1) as 1 | 2 | 3));
        const reach = c.meleeRange + 22;
        const hitX = c.facing === 1 ? c.x + c.w - 4 : c.x - reach + 4;
        for (const en of this.enemies) {
          if (en.mapId !== this.currentMap || en.state === 'dead' || en.state === 'dying') continue;
          if (en.type === 'le_thanh_ha' && !en.duelSparring) continue;
          const overlap =
            hitX < en.x + en.w &&
            hitX + reach > en.x &&
            c.y - 10 < en.y + en.h &&
            c.y + c.h + 6 > en.y;
          if (!overlap) continue;
          const dmg = Math.round(c.attackPower * (c.comboStep === 1 ? 1.15 : 1.0));
          const posDmg = Math.round(c.posturePower * (c.comboStep === 1 ? 1.15 : 1.0));
          const prevHp = en.hp;
          en.hp = Math.max(0, en.hp - dmg);
          applyEnemyDamageTrail(en, dmg, prevHp);
          en.posture = Math.min(en.maxPosture, en.posture + posDmg);
          en.postureDecayDelay = 3.0;
          en.hitFlashTimer = 0.1;
          this.sound.playFleshHit(c.comboStep === 1);
          this.spawnFloatingText(en.x + en.w / 2, en.y - 14, `-${dmg}`, '#fde047');
          for (let s = 0; s < 8; s++) {
            this.spawnParticle(
              en.x + en.w / 2,
              en.y + en.h * 0.45,
              c.facing * (35 + Math.random() * 85),
              -20 - Math.random() * 55,
              0.28,
              2,
              s % 2 === 0 ? '#fde047' : '#34d399',
              110,
              'spark',
            );
          }
          if (en.hp <= 0) {
            this.killEnemy(en);
          } else if (en.posture >= en.maxPosture && en.state !== 'staggered') {
            this.staggerEnemy(en);
          }
          this.pushHud();
          break;
        }
      }
      if (c.stateTimer <= 0) {
        c.state = target ? 'engage' : 'follow';
      }
    } else if (c.state === 'cast') {
      c.stateTimer -= dt;
      c.vx *= Math.pow(0.05, dt);
      if (!c.attackHasHit && c.stateTimer <= 0.18) {
        c.attackHasHit = true;
        if (target) {
          const tx = target.x + target.w / 2;
          const ty = target.y + target.h * 0.45;
          const sx = cCx + c.facing * 10;
          const sy = c.y + c.h * 0.4;
          const dxT = tx - sx;
          const dyT = ty - sy;
          const len = Math.max(1, Math.hypot(dxT, dyT));
          if (c.spellType === 'ha_bac_sword_wave') {
            this.sound.playSlash(3);
            this.sound.playSpellCast();
            this.projectiles.push({
              id: `ally_sword_wave_${this.projectileSeq++}`,
              kind: 'player_acoustic_burst',
              mapId: this.currentMap,
              x: sx - 10,
              y: sy - 8,
              vx: (dxT / len) * 305,
              vy: Math.max(-65, Math.min(65, (dyT / len) * 305)),
              w: 20,
              h: 16,
              damage: Math.round(c.attackPower * 1.15),
              postureDamage: Math.round(c.posturePower * 1.2),
              reflected: true,
              piercing: true,
              hitIds: [],
              ownerEnemyId: 'player',
              life: 1.5,
              maxLife: 1.5,
            });
          } else if (c.spellType === 'tinh_hoa_seal') {
            this.sound.playSpellCast();
            this.projectiles.push({
              id: `ally_seal_${this.projectileSeq++}`,
              kind: 'player_cinnabar_seal',
              mapId: this.currentMap,
              x: sx - 8,
              y: sy - 5,
              vx: (dxT / len) * 290,
              vy: Math.max(-75, Math.min(75, (dyT / len) * 290)),
              w: 16,
              h: 10,
              damage: Math.round(c.attackPower * 1.45),
              postureDamage: Math.round(c.posturePower * 1.35),
              reflected: true,
              piercing: false,
              ownerEnemyId: 'player',
              life: 1.9,
              maxLife: 1.9,
            });
          } else {
            this.sound.playLithophoneNote(5, 0.95);
            this.projectiles.push({
              id: `ally_acoustic_${this.projectileSeq++}`,
              kind: 'player_acoustic_burst',
              mapId: this.currentMap,
              x: sx - 10,
              y: sy - 8,
              vx: (dxT / len) * 265,
              vy: Math.max(-70, Math.min(70, (dyT / len) * 265)),
              w: 20,
              h: 16,
              damage: Math.round(c.attackPower * 1.35),
              postureDamage: Math.round(c.posturePower * 2.1),
              reflected: true,
              piercing: true,
              hitIds: [],
              ownerEnemyId: 'player',
              life: 1.65,
              maxLife: 1.65,
            });
          }
        }
      }
      if (c.stateTimer <= 0) {
        c.state = target ? 'engage' : 'follow';
      }
    } else if (target) {
      c.state = 'engage';
      const tx = target.x + target.w / 2;
      const diff = tx - cCx;
      const absD = Math.abs(diff);
      c.facing = diff >= 0 ? 1 : -1;

      if (c.spellCooldown <= 0 && absD >= 68 && absD <= 245) {
        c.state = 'cast';
        c.stateTimer = 0.38;
        c.attackHasHit = false;
        c.spellCooldown = cfg?.spellCooldown ?? 6.8;
        c.vx = 0;
      } else if (absD <= c.meleeRange && c.attackCooldown <= 0) {
        c.state = 'attack';
        c.stateTimer = 0.3;
        c.attackHasHit = false;
        c.comboStep = (c.comboStep + 1) % 2;
        c.attackCooldown = c.comboStep === 1 ? 1.65 : 0.48;
        c.vx = c.facing * 44;
      } else if (absD > c.meleeRange - 8) {
        c.vx = c.facing * c.moveSpeed;
      } else {
        c.vx *= 0.8;
      }
    } else {
      // Follow smoothly behind the player
      c.state = 'follow';
      const desiredX = pCx - p.facing * 36;
      const diff = desiredX - cCx;
      if (Math.abs(diff) > 220) {
        c.x = desiredX - c.w / 2;
        c.y = p.y;
        c.vx = 0;
        c.vy = 0;
      } else if (Math.abs(diff) > 18) {
        c.facing = diff >= 0 ? 1 : -1;
        c.vx = c.facing * (Math.abs(diff) > 85 ? c.moveSpeed * 1.15 : c.moveSpeed * 0.85);
      } else {
        c.vx *= 0.78;
        c.facing = p.facing;
      }
    }

    // Horizontal movement & arena/map bounds clamping
    c.x += c.vx * dt;
    const mapW = getMapWidth(this.currentMap);
    const inArena =
      (this.currentMap === 'act2_rung_thieng' && this.mocVuongFogGatesActive) ||
      (this.currentMap === 'act2_mo_co' && this.lyThietYFogGatesActive) ||
      (this.currentMap === 'act2_bach_dang' && this.thuyTinhFogGatesActive);
    const minX = inArena ? c.arenaBounds.minX : 12;
    const maxX = inArena ? c.arenaBounds.maxX - c.w : mapW - c.w - 12;
    c.x = Math.max(minX, Math.min(maxX, c.x));

    // Gravity & swept solid platform landing
    const prevBottom = c.y + c.h;
    c.vy = Math.min(620, c.vy + PLAYER_GRAVITY * dt);
    c.y += c.vy * dt;
    c.onGround = false;
    const platforms = getPlatformsForMap(
      this.currentMap,
      this.tramThuyDrawbridgeDropped,
      this.bachDangShortcutDropped,
      this.rungThiengShortcutDropped,
    );
    for (const plat of platforms) {
      if (c.x + c.w <= plat.x + 2 || c.x >= plat.x + plat.w - 2) continue;
      if (c.vy >= 0 && prevBottom <= plat.y + 8 && c.y + c.h >= plat.y) {
        c.y = plat.y - c.h;
        c.vy = 0;
        c.onGround = true;
        break;
      }
    }
    if (c.y > p.y + 180) {
      // Safety recovery if companion ever slips off a ledge
      c.x = p.x - p.facing * 24;
      c.y = p.y;
      c.vy = 0;
    }
  }

  private updateEnemies(dt: number) {
    const p = this.player;
    const pxCenter = p.x + p.w / 2;

    // Alternating Duo Boss Aggro Coordinator (Phase 1)
    if (this.zone3FogGatesActive) {
      this.duoAggroTimer -= dt;
      if (this.duoAggroTimer <= 0) {
        this.duoAggroTimer = 2.6;
        this.duoAggroTurn = this.duoAggroTurn === 'nguu_dau' ? 'ma_dien' : 'nguu_dau';
      }
    }

    for (const e of this.enemies) {
      if (e.state === 'dead' || e.mapId !== this.currentMap) continue;
      const isSlowed = (e.slowTimer ?? 0) > 0;
      const slowMult = isSlowed ? 0.75 : 1.0; // Trì Trệ Vong Tình: -25% movement & attack speed!
      const actDt = dt * slowMult;
      e.animTime += actDt;
      if (e.hitFlashTimer > 0) e.hitFlashTimer -= dt;
      if ((e.gapCloserCooldown ?? 0) > 0) {
        e.gapCloserCooldown = Math.max(0, (e.gapCloserCooldown ?? 0) - dt);
      }
      if (isSlowed) {
        e.slowTimer = Math.max(0, (e.slowTimer ?? 0) - dt);
        if (Math.random() < dt * 8) {
          this.spawnParticle(
            e.x + Math.random() * e.w,
            e.y + e.h * (0.2 + Math.random() * 0.6),
            (Math.random() - 0.5) * 14,
            -12 - Math.random() * 14,
            0.45,
            2,
            Math.random() > 0.4 ? '#10b981' : '#a7f3d0',
            -6,
            'spirit',
          );
        }
      }
      stepEnemyDamageTrail(e, dt);

      // Bleed & Frost accumulation decay + Chấn Lôi (Shock posture vulnerability) timer
      if ((e.bleedAccum ?? 0) > 0 && e.state !== 'dying') {
        e.bleedAccum = Math.max(0, (e.bleedAccum ?? 0) - dt * (e.isBoss ? 6.5 : 4.5));
      }
      if ((e.frostAccum ?? 0) > 0 && e.state !== 'dying') {
        e.frostAccum = Math.max(0, (e.frostAccum ?? 0) - dt * (e.isBoss ? 6.0 : 4.0));
      }
      if ((e.shockVulnTimer ?? 0) > 0 && e.state !== 'dying') {
        e.shockVulnTimer = Math.max(0, (e.shockVulnTimer ?? 0) - dt);
        if (Math.random() < dt * 9) {
          this.spawnParticle(
            e.x + Math.random() * e.w,
            e.y + e.h * (0.15 + Math.random() * 0.65),
            (Math.random() - 0.5) * 32,
            (Math.random() - 0.5) * 32,
            0.22,
            2,
            Math.random() > 0.4 ? '#facc15' : '#fef08a',
            0,
            'spark',
          );
        }
      }

      // Fire Elemental / Bùa Hỏa Ngục Burn DoT (Thiêu Đốt / Cháy Rụi)
      if ((e.burnTimer ?? 0) > 0 && e.state !== 'dying') {
        if (e.type === 'thuy_tinh') {
          e.burnTimer = 0;
          e.burnRate = undefined;
        } else {
          e.burnTimer = Math.max(0, (e.burnTimer ?? 0) - dt);
          const dps = e.burnRate ?? (isFireVulnerableEnemy(e.type) ? 11 : 7);
          const burnTick = dps * dt;
          const preBurn = e.hp;
          e.hp = Math.max(0, e.hp - burnTick);
          applyEnemyDamageTrail(e, burnTick, preBurn);
          if (Math.random() < dt * 20) {
            this.spawnParticle(
              e.x + Math.random() * e.w,
              e.y + e.h * (0.15 + Math.random() * 0.65),
              (Math.random() - 0.5) * 24,
              -26 - Math.random() * 32,
              0.34,
              2,
              Math.random() > 0.55 ? '#ff4500' : Math.random() > 0.35 ? '#fb923c' : '#fde047',
              -14,
              'ember',
            );
          }
          if (e.burnTimer <= 0) {
            e.burnRate = undefined;
          }
          if (this.resolveLeThanhHaDuelYield(e)) {
            this.pushHud();
            continue;
          }
          if (e.hp <= 0) {
            this.killEnemy(e);
            this.pushHud();
            continue;
          }
        }
      }

      if (e.state === 'dying') {
        e.stateTimer -= dt;
        e.x += e.vx * dt;
        e.vx *= Math.pow(0.05, dt);
        const deathElapsed = ENEMY_DEATH_DURATION_SEC - e.stateTimer;
        // Phase 2 of Death (0.5s -> 1.4s): Continuous rising grey-crimson ash & ember dissolution!
        if (deathElapsed >= ENEMY_DEATH_COLLAPSE_SEC && Math.random() < dt * (e.isBoss ? 52 : 30)) {
          this.spawnParticle(
            e.x + Math.random() * e.w,
            e.y + e.h * (0.35 + Math.random() * 0.6),
            (Math.random() - 0.5) * 28,
            -26 - Math.random() * 44,
            0.55 + Math.random() * 0.4,
            Math.random() > 0.65 ? 2 : 1,
            Math.random() > 0.42 ? '#8f8488' : e.isBoss ? '#e03546' : '#b8323c',
            -12,
            'ash',
          );
        }
        if (e.stateTimer <= 0) e.state = 'dead';
        continue;
      }

      // Trigger Illustrated Combat Tutorial Card when approaching the very first enemy in Zone 1!
      if (
        this.phase === 'playing' &&
        this.currentMap === 'main' &&
        !this.seenTutorials.has('combat') &&
        !e.isBoss &&
        e.x < 3550 &&
        Math.abs(e.x + e.w / 2 - pxCenter) <= 155 &&
        Math.abs(e.y - p.y) < 90
      ) {
        this.triggerTutorial('combat');
        return;
      }

      // Trigger Mạnh Bà Boss Fog Gates (strictly bounded inside Mạnh Bà arena X range!)
      if (
        e.type === 'manh_ba' &&
        !this.fogGatesActive &&
        !this.manhBaDefeated &&
        p.x >= FOG_GATE_LEFT_X + 34 &&
        p.x <= FOG_GATE_RIGHT_X - 20 &&
        p.action !== 'dead'
      ) {
        this.fogGatesActive = true;
        this.syncBossSummonScaling();
        this.sound.playPerilousWarning();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
        this.showToast(
          'MẠNH BÀ (BIẾN DỊ) — VẠC CANH VONG TÌNH',
          'Cẩn thận: Mạnh Bà có thể đọc hành vi uống rượu [R] để trừng phạt!',
          'jade',
        );
        this.pushHud();
      }

      // Trigger Zone 3 Final Duo Boss Fog Gates (Ngưu Đầu – Mã Diện Hắc Hóa)
      if (
        (e.type === 'nguu_dau' || e.type === 'ma_dien') &&
        !this.zone3FogGatesActive &&
        !this.duoBossDefeated &&
        p.x >= ZONE3_FOG_LEFT_X + 30 &&
        p.y + p.h <= SHRINE3_Y + 50 &&
        p.action !== 'dead'
      ) {
        this.zone3FogGatesActive = true;
        this.syncBossSummonScaling();
        this.sound.playPerilousWarning();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.58);
        this.showToast(
          'NGƯU ĐẦU & MÃ DIỆN (HẮC HÓA) — CHÂN NAM THIÊN MÔN',
          'Song Trùm Hồi 1! Khi một kẻ ngã xuống, kẻ còn lại sẽ Hắc Linh Hợp Thể!',
          'crimson',
        );
        this.pushHud();
      }

      // Phase 2 Enrage Transition (< 50% HP) for Mạnh Bà
      if (e.type === 'manh_ba' && !e.phase2Triggered && isManhBaPhase2(e.hp, e.maxHp)) {
        e.phase2Triggered = true;
        this.sound.playBossEnrage();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.68);
        this.spawnFloatingText(e.x + e.w / 2, e.y - 30, 'BÙNG NỔ ÂM KHÍ — GIAI ĐOẠN II!', '#ff3b3b');
        this.showToast(
          'MẠNH BÀ BÙNG NỔ ÂM KHÍ — GIAI ĐOẠN II!',
          'Vạc canh bốc hỏa đỏ rực — Tốc độ +20% & đòn giáng tạo sóng xung kích!',
          'crimson',
        );
        for (let k = 0; k < 28; k++) {
          const ang = (Math.PI * 2 * k) / 28;
          this.spawnParticle(
            e.x + e.w / 2,
            e.y + e.h * 0.4,
            Math.cos(ang) * (50 + Math.random() * 85),
            Math.sin(ang) * (50 + Math.random() * 85) - 25,
            0.55 + Math.random() * 0.3,
            3,
            k % 2 === 0 ? '#ff3838' : '#ffe594',
            90,
            'ember',
          );
        }
        this.pushHud();
      }

      // Phase 2 Enrage Transition (< 50% HP) for Thủy Tinh — Hắc Thủy Long Vương!
      if (e.type === 'thuy_tinh' && !e.phase2Triggered && e.hp <= e.maxHp * 0.5) {
        e.phase2Triggered = true;
        e.posture = 0;
        if (e.state === 'staggered') e.state = 'chase';
        this.sound.playBossEnrage();
        this.sound.playTsunamiRoar();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.82);
        this.spawnFloatingText(
          e.x + e.w / 2,
          e.y - 36,
          'CUỒNG NỘ THỦY THẦN — GIAI ĐOẠN II!',
          '#38bdf8',
        );
        this.showToast(
          'THỦY TINH — CUỒNG NỘ THỦY THẦN (GIAI ĐOẠN II)!',
          'Đại Hồng Thủy & Lôi Bão Thủy Cung giáng xuống — Tận dụng 2 Trụ Đá Cổ để sinh tồn!',
          'jade',
        );
        for (let k = 0; k < 32; k++) {
          const ang = (Math.PI * 2 * k) / 32;
          this.spawnParticle(
            e.x + e.w / 2,
            e.y + e.h * 0.4,
            Math.cos(ang) * (65 + Math.random() * 115),
            Math.sin(ang) * (65 + Math.random() * 115) - 24,
            0.65,
            3,
            k % 2 === 0 ? '#22d3ee' : '#fde047',
            70,
            'spark',
          );
        }
        this.syncBgm();
        this.pushHud();
      }

      // Phase 2 Transition (< 50% HP) for Thạch Cầm Sư – Mạc Thanh Âm!
      if (e.type === 'mac_thanh_am') {
        if ((e.orbitSlabsTimer ?? 0) > 0) {
          e.orbitSlabsTimer = Math.max(0, (e.orbitSlabsTimer ?? 0) - dt);
        }
        if ((e.counterStanceTimer ?? 0) > 0) {
          e.counterStanceTimer = Math.max(0, (e.counterStanceTimer ?? 0) - dt);
        }
        if ((e.beamTelegraphTimer ?? 0) > 0) {
          e.beamTelegraphTimer = Math.max(0, (e.beamTelegraphTimer ?? 0) - dt);
        }
        if (!e.phase2Triggered && e.hp <= e.maxHp * 0.5) {
          e.phase2Triggered = true;
          e.posture = 0;
          if (e.state === 'staggered') e.state = 'chase';
          this.sound.playLithophoneUnseal();
          this.sound.playBossEnrage();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
          this.spawnFloatingText(
            e.x + e.w / 2,
            e.y - 36,
            'TUYỆT KHÚC TRẤN THỦY — GIAI ĐOẠN II!',
            '#5eead4',
          );
          this.showToast(
            'MẠC THANH ÂM — TUYỆT KHÚC TRẤN THỦY (GIAI ĐOẠN II)!',
            'Ngũ cung cộng hưởng dồn dập! Cẩn trọng Đoạn Hồn Âm Tiễn & Thiên Địa Cộng Hưởng!',
            'jade',
          );
          for (let k = 0; k < 28; k++) {
            const ang = (Math.PI * 2 * k) / 28;
            this.spawnParticle(
              e.x + e.w / 2,
              e.y + e.h * 0.4,
              Math.cos(ang) * (60 + Math.random() * 100),
              Math.sin(ang) * (60 + Math.random() * 100) - 20,
              0.6,
              3,
              k % 2 === 0 ? '#5eead4' : '#fde047',
              40,
              'spark',
            );
          }
          this.syncBgm();
          this.pushHud();
        }
      }

      // Phase 2 Transition (< 50% HP) & Full 8-Move Hazard Timers for Cổ Thụ Thành Tinh – Mộc Vương!
      if (e.type === 'moc_vuong') {
        const mvCenterX = e.x + e.w / 2;
        // 1. Sequential 4-fissure Địa Mạch Xuyên Tâm (eruptSpikes)
        if (e.eruptSpikes && e.eruptSpikes.length > 0) {
          for (let si = e.eruptSpikes.length - 1; si >= 0; si--) {
            const sp = e.eruptSpikes[si];
            if (sp.telegraph > 0) {
              sp.telegraph -= dt;
              if (sp.telegraph <= 0) {
                this.sound.playGateOpen();
                this.shakeTrauma = Math.max(this.shakeTrauma, 0.48);
                for (let k = 0; k < 12; k++) {
                  this.spawnParticle(
                    sp.x + (Math.random() - 0.5) * 34,
                    ACT2_Z4_FLOOR_Y - 4,
                    (Math.random() - 0.5) * 65,
                    -75 - Math.random() * 90,
                    0.42,
                    2,
                    k % 2 === 0 ? '#fb923c' : '#573620',
                    180,
                    'ember',
                  );
                }
              }
            } else {
              sp.activeTimer -= dt;
              if (
                !sp.hasHit &&
                p.action !== 'dead' &&
                p.invulnTimer <= 0 &&
                Math.abs(pxCenter - sp.x) <= 24 &&
                p.y + p.h >= ACT2_Z4_FLOOR_Y - 52
              ) {
                sp.hasHit = true;
                const dmg = e.phase2Triggered ? 28 : 22;
                p.hp = Math.max(0, p.hp - dmg);
                p.hitFlashTimer = 0.24;
                p.invulnTimer = 0.45;
                p.vy = -195;
                p.vx = (pxCenter >= sp.x ? 1 : -1) * 115;
                p.action = 'hurt';
                p.actionTimer = HIT_STUN_DURATION_SEC;
                p.actionDuration = HIT_STUN_DURATION_SEC;
                this.sound.playPlayerHurt();
                this.spawnFloatingText(pxCenter, p.y - 18, `-${dmg} ĐỊA MẠCH XUYÊN TÂM!`, '#ff3845');
                if (p.hp <= 0) {
                  this.triggerPlayerDeath();
                }
              }
              if (sp.activeTimer <= 0) {
                e.eruptSpikes.splice(si, 1);
              }
            }
          }
        }

        // 2. Thiên La Dây Leo (3 lashing hanging thorny vines across floor while Đèn Hồn glow!)
        if (e.canopyVines && e.canopyVines.length > 0) {
          for (let vi = e.canopyVines.length - 1; vi >= 0; vi--) {
            const v = e.canopyVines[vi];
            v.timer -= dt;
            const swayX = v.x + Math.sin(e.animTime * 6.5 + v.phase) * 34;
            if (
              v.timer < 1.35 &&
              v.timer > 0.15 &&
              !v.hasHit &&
              p.action !== 'dead' &&
              p.invulnTimer <= 0 &&
              Math.abs(pxCenter - swayX) <= 22 &&
              p.y + p.h >= ACT2_Z4_FLOOR_Y - 62
            ) {
              v.hasHit = true;
              const dmg = e.phase2Triggered ? 24 : 19;
              p.hp = Math.max(0, p.hp - dmg);
              p.hitFlashTimer = 0.22;
              p.invulnTimer = 0.42;
              p.vx = (pxCenter >= swayX ? 1 : -1) * 110;
              p.action = 'hurt';
              p.actionTimer = HIT_STUN_DURATION_SEC;
              p.actionDuration = HIT_STUN_DURATION_SEC;
              this.sound.playPlayerHurt();
              this.spawnFloatingText(pxCenter, p.y - 18, `-${dmg} DÂY LEO GAI!`, '#fb923c');
              if (p.hp <= 0) {
                this.triggerPlayerDeath();
              }
            }
            if (v.timer <= 0) {
              e.canopyVines.splice(vi, 1);
            }
          }
        }

        // 3. Tận Thế Rừng Thiêng: Vertical Ash-Beam Telegraphs -> Falling Burning Branches!
        if (e.branchTelegraphs && e.branchTelegraphs.length > 0) {
          for (let bi = e.branchTelegraphs.length - 1; bi >= 0; bi--) {
            const bt = e.branchTelegraphs[bi];
            bt.telegraph -= dt;
            if (bt.telegraph <= 0 && !bt.spawned) {
              bt.spawned = true;
              this.projectiles.push({
                id: `fbranch_${this.projectileSeq++}`,
                kind: 'falling_branch',
                mapId: e.mapId,
                x: bt.x - 9,
                y: -26,
                vx: (Math.random() - 0.5) * 10,
                vy: 235 + Math.random() * 35,
                w: 18,
                h: 22,
                damage: 24,
                postureDamage: 22,
                reflected: false,
                ownerEnemyId: e.id,
                life: 2.2,
                maxLife: 2.2,
              });
            }
            if (bt.telegraph <= -0.18) {
              e.branchTelegraphs.splice(bi, 1);
            }
          }
        }

        // 4. Bão Gai Thiết Mộc: 2nd staggered deflectable thorn volley
        if ((e.thornVolleySecondPending ?? 0) > 0) {
          e.thornVolleySecondPending = Math.max(0, (e.thornVolleySecondPending ?? 0) - dt);
          if (e.thornVolleySecondPending <= 0 && e.state !== 'staggered') {
            this.sound.playSlash(2);
            const count = e.phase2Triggered ? 6 : 5;
            for (let idx = 0; idx < count; idx++) {
              const spread = ((idx / (count - 1)) - 0.5) * 0.58;
              this.projectiles.push({
                id: `mvthorn2_${this.projectileSeq++}`,
                kind: 'thorn_spike',
                mapId: e.mapId,
                x: mvCenterX + e.facing * 24 - 7,
                y: e.y + e.h * 0.34,
                vx: e.facing * Math.cos(spread) * 260,
                vy: Math.sin(spread) * 195 - 10,
                w: 14,
                h: 6,
                damage: 18,
                postureDamage: 18,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.85,
                maxLife: 1.85,
              });
            }
          }
        }

        // 5. Hơi Thở Tro Tàn: Ember suction inhale particle telegraph
        if ((e.inhaleTimer ?? 0) > 0) {
          e.inhaleTimer = Math.max(0, (e.inhaleTimer ?? 0) - dt);
          if (Math.random() < dt * 28) {
            const ang = Math.random() * Math.PI * 2;
            const dist = 36 + Math.random() * 48;
            const coreX = mvCenterX + e.facing * 8;
            const coreY = e.y + e.h * 0.42;
            const sx = coreX + Math.cos(ang) * dist;
            const sy = coreY + Math.sin(ang) * dist;
            this.spawnParticle(
              sx,
              sy,
              (coreX - sx) * 2.8,
              (coreY - sy) * 2.8,
              0.34,
              2,
              Math.random() > 0.4 ? '#fb923c' : '#fef08a',
              0,
              'ember',
            );
          }
        }

        // 6. Phase 2 Transition (< 50% HP): "Hắc Linh Cổ Mộc Thức Tỉnh" — Crimson-Violet Shockwave + Knockback!
        if (!e.phase2Triggered && e.hp <= e.maxHp * 0.5) {
          e.phase2Triggered = true;
          e.posture = 0;
          if (e.state === 'staggered') e.state = 'chase';
          this.sound.playBossEnrage();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.88);
          this.spawnFloatingText(
            mvCenterX,
            e.y - 44,
            'HẮC LINH CỔ MỘC THỨC TỈNH — GIAI ĐOẠN II!',
            '#e879f9',
          );
          this.showToast(
            'HẮC LINH CỔ MỘC THỨC TỈNH (GIAI ĐOẠN II)!',
            'Lớp vỏ cổ thụ bùng cháy hắc hỏa tím-hổ phách — Thức tỉnh Cổ Mộc Liên Hoàn Trảm & Tận Thế Rừng Thiêng!',
            'crimson',
          );
          // Push player back with crimson-violet roar shockwave
          if (p.action !== 'dead' && Math.abs(pxCenter - mvCenterX) < 230) {
            p.vx = (pxCenter >= mvCenterX ? 1 : -1) * 235;
            p.vy = -125;
            p.onGround = false;
          }
          this.weaponShockBursts.push({
            x: mvCenterX,
            y: e.y + e.h * 0.48,
            life: 0.45,
            maxLife: 0.45,
            radius: 120,
            primaryColor: '#c026d3',
            secondaryColor: '#fb923c',
            kind: 'crimson',
            mapId: e.mapId,
          });
          for (let k = 0; k < 38; k++) {
            const ang = (Math.PI * 2 * k) / 38;
            this.spawnParticle(
              mvCenterX,
              e.y + e.h * 0.45,
              Math.cos(ang) * (80 + Math.random() * 125),
              Math.sin(ang) * (80 + Math.random() * 125) - 20,
              0.72,
              3,
              k % 2 === 0 ? '#c026d3' : '#fb923c',
              55,
              'ember',
            );
          }
          this.syncBgm();
          this.pushHud();
        }
      }
      if (e.type === 'yeu_cay_gai_doc' && (e.burrowTimer ?? 0) > 0) {
        e.burrowTimer = Math.max(0, (e.burrowTimer ?? 0) - dt);
      }

      if (e.type === 'son_tinh') {
        if ((e.stoneWallTimer ?? 0) > 0) {
          e.stoneWallTimer = Math.max(0, (e.stoneWallTimer ?? 0) - dt);
          if ((e.stoneWallTimer ?? 0) <= 0) e.stoneWallX = undefined;
        }
        if ((e.vortexTimer ?? 0) > 0) {
          e.vortexTimer = Math.max(0, (e.vortexTimer ?? 0) - dt);
          if ((e.vortexTimer ?? 0) <= 0 && e.sonTinhPose === 'hover_vortex') {
            e.sonTinhPose = null;
          }
        }
        if (e.stonePillars && e.stonePillars.length > 0) {
          for (let pi = e.stonePillars.length - 1; pi >= 0; pi--) {
            const sp = e.stonePillars[pi];
            if (sp.telegraph > 0) {
              sp.telegraph -= dt;
              if (sp.telegraph <= 0) {
                this.sound.playGateOpen();
                this.shakeTrauma = Math.max(this.shakeTrauma, 0.44);
                this.spawnBossVfx('st_stone_pillars', sp.x, ACT2_Z5_SUMMIT_Y, { scale: 0.9 });
                for (let k = 0; k < 10; k++) {
                  this.spawnParticle(
                    sp.x + (Math.random() - 0.5) * 26,
                    ACT2_Z5_SUMMIT_Y - 4,
                    (Math.random() - 0.5) * 65,
                    -80 - Math.random() * 70,
                    0.38,
                    2,
                    k % 2 === 0 ? '#a855f7' : '#94a3b8',
                    180,
                    'dust',
                  );
                }
              }
            } else {
              sp.activeTimer -= dt;
              if (
                !sp.hasHit &&
                p.action !== 'dead' &&
                p.invulnTimer <= 0 &&
                Math.abs(pxCenter - sp.x) <= 22 &&
                p.y + p.h >= ACT2_Z5_SUMMIT_Y - 68
              ) {
                sp.hasHit = true;
                const dmg = e.phase2Triggered ? 29 : 23;
                p.hp = Math.max(0, p.hp - dmg);
                p.hitFlashTimer = 0.24;
                p.invulnTimer = 0.48;
                p.vy = -215;
                p.vx = (pxCenter >= sp.x ? 1 : -1) * 115;
                p.action = 'hurt';
                p.actionTimer = HIT_STUN_DURATION_SEC;
                p.actionDuration = HIT_STUN_DURATION_SEC;
                this.sound.playPlayerHurt();
                this.spawnFloatingText(pxCenter, p.y - 18, `-${dmg} THẠCH TRỤ ĐỘT KHỞI!`, '#c084fc');
                if (p.hp <= 0) {
                  this.triggerPlayerDeath();
                }
              }
              if (sp.activeTimer <= 0) {
                e.stonePillars.splice(pi, 1);
              }
            }
          }
        }
      }

      // Posture decay when not recently struck
      if (e.postureDecayDelay > 0) {
        e.postureDecayDelay -= dt;
      } else if (e.posture > 0 && e.state !== 'staggered') {
        e.posture = Math.max(0, e.posture - (e.isElite ? 6 : 10) * dt);
      }

      const exCenter = e.x + e.w / 2;
      let targetCenterX = pxCenter;
      const comp = this.activeCompanion;
      if (
        comp &&
        comp.mapId === this.currentMap &&
        comp.state !== 'dissipating' &&
        comp.state !== 'summoning' &&
        comp.hp > 0
      ) {
        const compCx = comp.x + comp.w / 2;
        const distPlayer = Math.abs(pxCenter - exCenter);
        const distComp = Math.abs(compCx - exCenter);
        const compDy = Math.abs(comp.y + comp.h - (e.y + e.h));
        if (
          compDy < 95 &&
          (distComp + 16 < distPlayer ||
            (e.isBoss && Math.sin(this.elapsedTime * 0.72) > 0.3 && distComp < 200))
        ) {
          targetCenterX = compCx;
        }
      }
      const dx = targetCenterX - exCenter;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(p.y + p.h - (e.y + e.h));

      if (absDx < (e.isBoss ? 480 : 220) && absDy < 140 && p.action !== 'dead') {
        this.combatTimer = Math.max(this.combatTimer, 1.5);
      }

      const bossSpd =
        e.type === 'manh_ba'
          ? getManhBaSpeedMultiplier(e.hp, e.maxHp)
          : e.type === 'nguu_dau' || e.type === 'ma_dien'
            ? getDuoBossSpeedMultiplier(Boolean(e.phase2Triggered))
            : e.type === 'thuy_tinh' ||
                e.type === 'mac_thanh_am' ||
                e.type === 'moc_vuong' ||
                e.type === 'ly_thiet_y' ||
                e.type === 'son_tinh'
              ? e.phase2Triggered
                ? 1.24
                : 1.0
              : 1;

      if (e.type === 'hac_thach_dai_tuong' && (e.stuckInWallTimer ?? 0) > 0) {
        e.stuckInWallTimer = Math.max(0, (e.stuckInWallTimer ?? 0) - dt);
      }
      if ((e.flintSparkTimer ?? 0) > 0) {
        e.flintSparkTimer = Math.max(0, (e.flintSparkTimer ?? 0) - actDt);
      }
      if (e.type === 'le_thanh_ha' && !e.duelSparring) {
        e.state = 'idle';
        e.vx = 0;
        e.perilousWarning = false;
        if (absDx < 160) e.facing = dx >= 0 ? 1 : -1;
        continue;
      }

      if (e.type === 'ly_thiet_y' && !e.phase2Triggered && e.hp <= e.maxHp * 0.5) {
        e.phase2Triggered = true;
        this.sound.playBossEnrage();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.55);
        this.spawnFloatingText(exCenter, e.y - 32, 'THIẾT HỎA CUỒNG NỘ!', '#fb923c');
      }

      if (e.type === 'son_tinh' && !e.phase2Triggered && e.hp > 0 && e.hp < e.maxHp * 0.55) {
        e.phase2Triggered = true;
        this.sound.playBossEnrage();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
        this.spawnBossVfx('st_black_thunder_wrath', exCenter, e.y + e.h, {
          flip: e.facing === -1,
          scale: 1.2,
        });
        this.spawnFloatingText(exCenter, e.y - 36, 'HẮC LÔI TẢN VIÊN — GIAI ĐOẠN II!', '#c084fc');
        this.showToast(
          'SƠN TINH — GIAI ĐOẠN II: THẦN TRƯỢNG HẮC LÔI!',
          'Tam Linh Tàn Ảnh và Đầu Nguồn Cuồng Lốc bùng phát trên Thượng Điện!',
          'crimson',
        );
        // Immediate Phase 2 transition shockwave + 5 sky black-lightning strikes
        for (let i = 0; i < 5; i++) {
          const sx = ACT2_Z5_ARENA_LEFT_X + 110 + i * 195 + (Math.random() - 0.5) * 40;
          this.skyPillars.push({
            id: `st_p2_bolt_${this.projectileSeq++}`,
            x: sx,
            yTop: -24,
            yBottom: ACT2_Z5_SUMMIT_Y + 6,
            width: 34,
            timer: 0.65 + i * 0.12 + SKY_LIGHTNING_STRIKE_SEC,
            maxTelegraph: 0.65 + i * 0.12,
            struck: false,
            hasHitPlayer: false,
            lethalSkyStrike: false,
            ownerEnemyId: e.id,
            mapId: 'act2_dinh_tan_vien',
          });
        }
        this.syncBgm();
        this.pushHud();
      }

      if (e.state === 'staggered') {
        e.perilousWarning = false;
        e.aerialPhase = 0;
        e.staggerTimer -= dt;
        e.vx *= 0.85;
        if (e.staggerTimer <= 0) {
          e.posture = 0;
          e.state = e.isBoss ? 'chase' : e.isElite ? 'guard' : 'chase';
        }
      } else if (e.state === 'hurt') {
        e.perilousWarning = false;
        e.stateTimer -= dt;
        e.vx *= 0.86;
        if (e.stateTimer <= 0) e.state = 'chase';
      } else if (e.state === 'recover') {
        e.perilousWarning = false;
        e.aerialPhase = 0;
        e.stateTimer -= actDt;
        e.vx *= 0.86;
        if (e.stateTimer <= 0) {
          e.state =
            e.type === 'cung_thu' ||
            e.type === 'cung_thu_lua_den' ||
            e.type === 'phu_thuy_suong_mu' ||
            e.type === 'xa_thu_ngon_coc' ||
            e.type === 'dao_si_sa_doa' ||
            e.type === 'phao_thu_sa_doa'
              ? 'idle'
              : e.isBoss
                ? 'chase'
                : e.isElite
                  ? 'guard'
                  : 'chase';
        }
      } else if (e.state === 'guard' && (e.type === 'tran_hac_thuy' || e.type === 'ly_thiet_y')) {
        // Guard stance: faces player steadily awaiting a deflect/shield-counter!
        e.stateTimer -= actDt;
        e.facing = dx >= 0 ? 1 : -1;
        e.vx = 0;
        if (e.stateTimer <= 0) {
          e.attackIndex = (e.attackIndex + 1) % 4;
          e.frontalHitStreak = 0;
          e.state = 'recover';
          e.stateTimer = 0.24;
        }
      } else if (e.state === 'windup') {
        e.stateTimer -= actDt;
        e.vx *= 0.82;
        if (e.stateTimer <= 0) {
          e.state = 'attack';
          e.attackHasHit = false;
          this.spawnBossMovePixelFx(e);
          if (this.beginBossGapCloserAttack(e, pxCenter)) {
            // Gap-closer or aerial leap-slam initialized
          } else if (e.type === 'cung_thu' || e.type === 'cung_thu_lua_den') {
            e.stateTimer = 0.22;
            const aimDx = pxCenter - exCenter;
            const aimDy = p.y + p.h * 0.45 - (e.y + 10);
            const len = Math.max(1, Math.hypot(aimDx, aimDy));
            const isBlackFlame = e.type === 'cung_thu_lua_den';
            const spd = isBlackFlame ? 215 : 195;
            this.projectiles.push({
              id: `arrow_${this.projectileSeq++}`,
              kind: isBlackFlame ? 'black_flame_arrow' : 'fire_arrow',
              mapId: e.mapId,
              x: exCenter + e.facing * 10 - 6,
              y: e.y + 8,
              vx: (aimDx / len) * spd,
              vy: Math.max(-55, Math.min(55, (aimDy / len) * spd)),
              w: 14,
              h: 6,
              damage: isBlackFlame ? 21 : 16,
              postureDamage: isBlackFlame ? 22 : 18,
              reflected: false,
              ownerEnemyId: e.id,
              life: 2.5,
              maxLife: 2.5,
            });
            this.sound.playBowShot();
          } else if (e.type === 'phu_thuy_suong_mu') {
            e.stateTimer = 0.28;
            const aimDx = pxCenter - exCenter;
            const aimDy = p.y + p.h * 0.42 - (e.y + 8);
            const len = Math.max(1, Math.hypot(aimDx, aimDy));
            const spd = 168;
            this.projectiles.push({
              id: `ht_orb_${this.projectileSeq++}`,
              kind: 'hac_thuy_orb',
              mapId: e.mapId,
              x: exCenter + e.facing * 10 - 6,
              y: e.y + 6,
              vx: (aimDx / len) * spd,
              vy: Math.max(-85, Math.min(85, (aimDy / len) * spd)),
              w: 12,
              h: 12,
              damage: 22,
              postureDamage: 24,
              reflected: false,
              ownerEnemyId: e.id,
              life: 3.1,
              maxLife: 3.1,
            });
            this.sound.playSoupSplash();
          } else if (e.type === 'manh_ba') {
            if (e.bossMove === 'soup_splash') {
              // 3 spreading emerald Canh Vong Tình ground waves!
              e.stateTimer = 0.3 / bossSpd;
              const waveSpeeds = [118, 154, 192];
              for (let wIdx = 0; wIdx < 3; wIdx++) {
                this.projectiles.push({
                  id: `soup_${this.projectileSeq++}`,
                  kind: 'soup_wave',
                  mapId: e.mapId,
                  x: exCenter + e.facing * (12 + wIdx * 10) - 12,
                  y: GROUND_Y - 15,
                  vx: e.facing * waveSpeeds[wIdx] * (e.phase2Triggered ? 1.12 : 1),
                  vy: 0,
                  w: 24,
                  h: 15,
                  damage: 17,
                  postureDamage: 15,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.4,
                  maxLife: 2.4,
                });
              }
              this.sound.playSoupSplash();
            } else if (e.bossMove === 'spirit_orbs') {
              // Cauldron slam summoning 3 slow homing purple Spirit Wisps (deflectable with [K]!)
              e.stateTimer = 0.32 / bossSpd;
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.35);
              const launchAngles = [-0.85, -0.45, -0.15];
              for (let sIdx = 0; sIdx < 3; sIdx++) {
                const ang = launchAngles[sIdx];
                this.projectiles.push({
                  id: `wisp_${this.projectileSeq++}`,
                  kind: 'spirit_wisp',
                  mapId: e.mapId,
                  x: exCenter + e.facing * 6,
                  y: e.y + 8 - sIdx * 6,
                  vx: e.facing * Math.cos(ang) * 76,
                  vy: Math.sin(ang) * 76 - 20,
                  w: 10,
                  h: 10,
                  damage: 16,
                  postureDamage: 16,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 4.2,
                  maxLife: 4.2,
                });
              }
              this.sound.playHeavySlam();
              this.spawnFloatingText(exCenter, e.y - 22, 'OAN HỒN NỒI CANH!', '#c77dff');
            } else if (e.bossMove === 'perilous_spin') {
              // Unblockable spinning cauldron charge!
              e.stateTimer = 0.56 / bossSpd;
              e.vx = e.facing * (e.phase2Triggered ? 168 : 146);
              this.sound.playHeavySlam();
            } else if (e.bossMove === 'gap_closer_lunge') {
              // Estus-Punish fast gap-closer lunge slam!
              e.stateTimer = 0.28 / bossSpd;
              e.vx = e.facing * 225;
              this.sound.playHeavySlam();
              if (e.phase2Triggered) {
                this.spawnBossCrimsonShockwave(e);
              }
            } else {
              // Liên Hoàn Muôi Đồng (3-hit combo: 0 & 1 horizontal sweeps, 2 delayed overhead slam!)
              const swingIdx = e.comboSwingIndex ?? 0;
              e.stateTimer = (swingIdx === 2 ? 0.26 : 0.2) / bossSpd;
              e.vx = e.facing * (swingIdx === 2 ? 112 : 82);
              if (swingIdx === 2) {
                this.sound.playHeavySlam();
                if (e.phase2Triggered) {
                  this.spawnBossCrimsonShockwave(e);
                }
              } else {
                this.sound.playSlash(2);
              }
            }
          } else if (e.type === 'huyet_ma') {
            if (e.bossMove === 'flame_dash') {
              e.stateTimer = 0.62;
              e.vx = e.facing * 255;
              e.comboSwingIndex = 0;
              this.sound.playHorseRoar();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.42);
            } else if (e.bossMove === 'fire_sweep_180') {
              e.stateTimer = 0.84;
              e.vx = 0;
              e.comboSwingIndex = 0;
              this.sound.playFireBreath();
              this.spawnFloatingText(exCenter, e.y - 26, 'PHUN LỬA QUÉT 180°!', '#ff6a2b');
            } else {
              // blood_bite (Perilous vampiric lunge)
              e.stateTimer = 0.34;
              e.vx = e.facing * 265;
              this.sound.playHorseRoar();
            }
          } else if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
            if (e.bossMove === 'black_lightning_throw') {
              // SKY-SUMMONED LIGHTNING (LÔI PHẠT THIÊN GIÁNG):
              // Massive vertical black-gold heavens bolt crashing down after 0.85s telegraph!
              // Grounded = 100% Instant Death; Double Jump [Space x2] = Absorb -> Press [J] mid-air for Lưỡi Kiếm Sét!
              e.stateTimer = 0.42 / bossSpd;
              e.vx = 0;
              this.skyPillars.push({
                id: `skylight_${this.projectileSeq++}`,
                x: Math.max(ZONE3_FOG_LEFT_X + 40, Math.min(ZONE3_FOG_RIGHT_X - 40, pxCenter)),
                yTop: NAM_THIEN_ARENA_Y - 280,
                yBottom: NAM_THIEN_ARENA_Y + 8,
                width: 56,
                timer: SKY_LIGHTNING_TELEGRAPH_SEC + SKY_LIGHTNING_STRIKE_SEC,
                maxTelegraph: SKY_LIGHTNING_TELEGRAPH_SEC,
                struck: false,
                hasHitPlayer: false,
                lethalSkyStrike: true,
                ownerEnemyId: e.id,
                mapId: e.mapId,
              });
              this.sound.playPerilousWarning();
              this.spawnFloatingText(
                exCenter,
                e.y - 28,
                'LÔI PHẠT THIÊN GIÁNG! [NHẢY ĐÔI BẮT SÉT + J]',
                '#ffe878',
              );
            } else if (e.bossMove === 'sky_lightning_pillar') {
              // Mã Diện Anti-Air Sky Lightning Pillars punishing prolonged airtime!
              e.stateTimer = 0.36 / bossSpd;
              e.vx = 0;
              this.sound.playTelegraphGlint();
              this.skyPillars.push(
                {
                  id: `skypil_${this.projectileSeq++}`,
                  x: pxCenter,
                  yTop: NAM_THIEN_ARENA_Y - 260,
                  yBottom: NAM_THIEN_ARENA_Y + 8,
                  width: 30,
                  timer: 0.92,
                  maxTelegraph: 0.64,
                  struck: false,
                  hasHitPlayer: false,
                  mapId: e.mapId,
                },
                {
                  id: `skypil_${this.projectileSeq++}`,
                  x: pxCenter + p.facing * 46,
                  yTop: NAM_THIEN_ARENA_Y - 260,
                  yBottom: NAM_THIEN_ARENA_Y + 8,
                  width: 28,
                  timer: 1.08,
                  maxTelegraph: 0.8,
                  struck: false,
                  hasHitPlayer: false,
                  mapId: e.mapId,
                },
              );
              this.spawnFloatingText(exCenter, e.y - 26, 'THIÊN LÔI TRỤ — KHẮC KHÔNG!', '#e8a8ff');
            } else if (e.bossMove === 'axe_anti_air') {
              // Ngưu Đầu diagonal upward greataxe anti-air sweep covering Double Jump height!
              e.stateTimer = 0.28 / bossSpd;
              e.vx = e.facing * 98;
              this.sound.playSlash(3);
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.36);
              this.spawnFloatingText(exCenter, e.y - 26, 'TRẢM KHÔNG ĐẠI PHỦ!', '#ff6a4d');
            } else if (e.bossMove === 'axe_shockwave') {
              e.stateTimer = 0.3 / bossSpd;
              e.vx = e.facing * 65;
              this.sound.playHeavySlam();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
              this.projectiles.push({
                id: `axewave_${this.projectileSeq++}`,
                kind: 'crimson_shockwave',
                mapId: e.mapId,
                x: exCenter + e.facing * 20 - 14,
                y: e.y + e.h - 14,
                vx: e.facing * (e.phase2Triggered ? 235 : 195),
                vy: 0,
                w: 28,
                h: 14,
                damage: 26,
                postureDamage: 28,
                reflected: false,
                ownerEnemyId: e.id,
                life: 2.0,
                maxLife: 2.0,
              });
            } else if (e.bossMove === 'perilous_charge') {
              e.stateTimer = 0.5 / bossSpd;
              e.vx = e.facing * (e.phase2Triggered ? 245 : 205);
              this.sound.playHeavySlam();
            } else if (e.bossMove === 'chain_pull') {
              e.stateTimer = 0.32 / bossSpd;
              this.projectiles.push({
                id: `chain_${this.projectileSeq++}`,
                kind: 'chain_pull',
                mapId: e.mapId,
                x: exCenter + e.facing * 12 - 10,
                y: e.y + 14,
                vx: e.facing * (e.phase2Triggered ? 295 : 245),
                vy: 0,
                w: 22,
                h: 10,
                damage: 18,
                postureDamage: 20,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.4,
                maxLife: 1.4,
              });
              this.sound.playGrappleHook();
            } else if (e.bossMove === 'spear_lunge' || e.bossMove === 'flank_dash') {
              e.stateTimer = 0.28 / bossSpd;
              e.vx = e.facing * (e.bossMove === 'flank_dash' ? 270 : 225);
              this.sound.playSlash(3);
            } else {
              // axe_slam
              e.stateTimer = 0.28 / bossSpd;
              e.vx = e.facing * 105;
              this.sound.playHeavySlam();
            }
          } else if (e.type === 'tran_hac_thuy') {
            if (e.bossMove === 'duelist_flintlock') {
              // Quick off-hand flintlock shot (deflectable with [K] or dodgeable)
              e.stateTimer = 0.24;
              e.vx = -e.facing * 36;
              this.sound.playGunshot(false);
              this.projectiles.push({
                id: `adm_bullet_${this.projectileSeq++}`,
                kind: 'enemy_flintlock_bullet',
                mapId: e.mapId,
                x: exCenter + e.facing * 12 - 5,
                y: e.y + 13,
                vx: e.facing * 430,
                vy: 0,
                w: 10,
                h: 4,
                damage: 20,
                postureDamage: 18,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.5,
                maxLife: 1.5,
              });
              for (let m = 0; m < 8; m++) {
                this.spawnParticle(
                  exCenter + e.facing * 14,
                  e.y + 14,
                  e.facing * (70 + Math.random() * 90),
                  (Math.random() - 0.5) * 42,
                  0.22,
                  2,
                  m % 2 === 0 ? '#ffe08a' : '#cbd5e1',
                  10,
                  'spark',
                );
              }
            } else if (e.bossMove === 'duelist_riposte') {
              // Lightning-fast perilous riposte thrust after deflecting the player!
              e.stateTimer = 0.22;
              e.vx = e.facing * 265;
              this.sound.playSlash(3);
            } else if (e.bossMove === 'duelist_backstep') {
              // Agile human duelist backward hop!
              e.stateTimer = 0.24;
              e.vx = -e.facing * 220;
              e.vy = -105;
              this.sound.playDash();
            } else if (e.bossMove === 'duelist_dash_slash') {
              // Explosive forward dash-lunge saber slash!
              e.stateTimer = 0.26;
              e.vx = e.facing * 295;
              this.sound.playDash();
              this.sound.playSlash(3);
            } else {
              // duelist_combo: crisp 3-hit horizontal & diagonal curved-saber combo
              const swingIdx = e.comboSwingIndex ?? 0;
              e.stateTimer = swingIdx === 2 ? 0.26 : 0.2;
              e.vx = e.facing * (swingIdx === 2 ? 150 : 105);
              this.sound.playSlash(swingIdx === 2 ? 3 : swingIdx === 1 ? 2 : 1);
            }
          } else if (e.type === 'xa_thu_ngon_coc') {
            e.stateTimer = 0.24;
            const aimDx = pxCenter - exCenter;
            const aimDy = p.y + p.h * 0.45 - (e.y + 8);
            const len = Math.max(1, Math.hypot(aimDx, aimDy));
            const spd = 215;
            this.projectiles.push({
              id: `stake_arrow_${this.projectileSeq++}`,
              kind: 'poison_stake_arrow',
              mapId: e.mapId,
              x: exCenter + e.facing * 10 - 6,
              y: e.y + 8,
              vx: (aimDx / len) * spd,
              vy: Math.max(-75, Math.min(75, (aimDy / len) * spd)),
              w: 14,
              h: 6,
              damage: 19,
              postureDamage: 18,
              reflected: false,
              ownerEnemyId: e.id,
              life: 2.6,
              maxLife: 2.6,
            });
            this.sound.playBowShot();
          } else if (e.type === 'giao_long_con') {
            if (e.attackIndex === 1) {
              // Pressurized water jet breath at mid-range!
              e.stateTimer = 0.34;
              e.vx = -e.facing * 20;
              this.projectiles.push({
                id: `wjet_${this.projectileSeq++}`,
                kind: 'water_jet_breath',
                mapId: e.mapId,
                x: exCenter + e.facing * 14 - 14,
                y: e.y + 10,
                vx: e.facing * 250,
                vy: 0,
                w: 30,
                h: 12,
                damage: 22,
                postureDamage: 22,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.5,
                maxLife: 1.5,
              });
              this.sound.playSoupSplash();
            } else {
              e.stateTimer = 0.24;
              e.vx = e.facing * 155;
              this.sound.playSlash(2);
            }
          } else if (e.type === 'tuong_dam_tau') {
            e.stateTimer = 0.28;
            e.vx = e.facing * 92;
            this.sound.playHeavySlam();
          } else if (e.type === 'thuy_tinh') {
            if (e.bossMove === 'thuy_tinh_beam') {
              // Fast unblockable horizontal high-pressure dark-cyan water lance!
              e.stateTimer = 0.38 / bossSpd;
              e.vx = -e.facing * 32;
              this.projectiles.push({
                id: `tt_beam_${this.projectileSeq++}`,
                kind: 'thuy_tinh_beam',
                mapId: e.mapId,
                x: exCenter + e.facing * 20 - 28,
                y: e.y + 18,
                vx: e.facing * 355,
                vy: 0,
                w: 58,
                h: 14,
                damage: 30,
                postureDamage: 34,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.8,
                maxLife: 1.8,
              });
              this.sound.playTsunamiRoar();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.44);
            } else if (e.bossMove === 'thuy_tinh_crescents') {
              // 3 spreading deflectable water crescent arcs!
              e.stateTimer = 0.32 / bossSpd;
              for (let c = 0; c < 3; c++) {
                this.projectiles.push({
                  id: `tt_cresc_${this.projectileSeq++}`,
                  kind: 'thuy_tinh_crescent',
                  mapId: e.mapId,
                  x: exCenter + e.facing * 14 - 8,
                  y: e.y + 12,
                  vx: e.facing * (195 + c * 32),
                  vy: (c - 1) * 34,
                  w: 16,
                  h: 16,
                  damage: 22,
                  postureDamage: 22,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.4,
                  maxLife: 2.4,
                });
              }
              this.sound.playSlash(3);
            } else if (e.bossMove === 'thuy_tinh_meteor_rain') {
              // 4 suspended sky Hắc Thủy meteors with telegraph ripples plunging onto arena floor!
              e.stateTimer = 0.44 / bossSpd;
              const offsets = [-120, -40, 40, 120];
              for (let m = 0; m < offsets.length; m++) {
                const mx = Math.max(
                  ACT2_Z3_ARENA_LEFT_X + 34,
                  Math.min(ACT2_Z3_ARENA_RIGHT_X - 34, pxCenter + offsets[m]),
                );
                const lifeSec = 2.35 + m * 0.16;
                this.projectiles.push({
                  id: `tt_meteor_${this.projectileSeq++}`,
                  kind: 'thuy_tinh_meteor',
                  mapId: e.mapId,
                  x: mx - 8,
                  y: 78,
                  vx: 0,
                  vy: 0,
                  w: 16,
                  h: 16,
                  damage: 26,
                  postureDamage: 26,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: lifeSec,
                  maxLife: lifeSec,
                });
              }
              this.sound.playSoupSplash();
              this.spawnFloatingText(exCenter, e.y - 26, 'THIÊN HÀ NGHỊCH LƯU!', '#38bdf8');
            } else if (e.bossMove === 'thuy_tinh_tsunami') {
              // Phase 2 Signature: Massive full-arena tidal wall (must climb Stone Pillars to survive!)
              e.stateTimer = 0.52 / bossSpd;
              e.vx = -e.facing * 24;
              this.projectiles.push({
                id: `tt_tsunami_${this.projectileSeq++}`,
                kind: 'thuy_tinh_tsunami',
                mapId: e.mapId,
                x: exCenter + e.facing * 22 - 28,
                y: ACT2_Z3_ARENA_FLOOR_Y - 58,
                vx: e.facing * 235,
                vy: 0,
                w: 56,
                h: 58,
                damage: 40,
                postureDamage: 45,
                reflected: false,
                piercing: true,
                ownerEnemyId: e.id,
                life: 3.4,
                maxLife: 3.4,
              });
              this.sound.playTsunamiRoar();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
              this.spawnFloatingText(
                exCenter,
                e.y - 30,
                'ĐẠI HỒNG THỦY! NHẢY LÊN TRỤ ĐÁ!',
                '#22d3ee',
              );
            } else if (e.bossMove === 'thuy_tinh_aerial_assault') {
              // Phase 2 Aerial Levitation + 5-Spear Fan Downward Barrage!
              e.aerialPhase = 1;
              e.y = 112;
              e.stateTimer = 0.65 / bossSpd;
              e.vx = 0;
              const baseAngle = Math.atan2(p.y + p.h * 0.4 - (e.y + 16), pxCenter - exCenter);
              for (let sIdx = -2; sIdx <= 2; sIdx++) {
                const ang = baseAngle + sIdx * 0.22;
                const spd = 245;
                this.projectiles.push({
                  id: `tt_spear_${this.projectileSeq++}`,
                  kind: 'thuy_tinh_spear',
                  mapId: e.mapId,
                  x: exCenter - 7,
                  y: e.y + 16,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd,
                  w: 14,
                  h: 10,
                  damage: 24,
                  postureDamage: 24,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.2,
                  maxLife: 2.2,
                });
              }
              this.sound.playThunderStrike();
              this.spawnFloatingText(exCenter, e.y - 22, 'THỦY KÍCH THIÊN LA!', '#67e8f9');
            } else if (e.bossMove === 'thuy_tinh_storm_lightning') {
              // Phase 2 Storm Lightning: 3 Sky Pillars + Electrifies Arena Water Floor for 3.2s!
              e.stateTimer = 0.48 / bossSpd;
              e.vx = 0;
              const pillarXs = [
                pxCenter,
                ACT2_Z3_ARENA_LEFT_PILLAR.x + ACT2_Z3_ARENA_LEFT_PILLAR.w * 0.5 + 95,
                ACT2_Z3_ARENA_RIGHT_PILLAR.x - 95,
              ];
              for (let pIdx = 0; pIdx < pillarXs.length; pIdx++) {
                const clampedX = Math.max(
                  ACT2_Z3_ARENA_LEFT_X + 36,
                  Math.min(ACT2_Z3_ARENA_RIGHT_X - 36, pillarXs[pIdx]),
                );
                this.skyPillars.push({
                  id: `tt_pil_${this.projectileSeq++}`,
                  x: clampedX,
                  yTop: 18,
                  yBottom: ACT2_Z3_ARENA_FLOOR_Y + 6,
                  width: 34,
                  timer: 0.92 + pIdx * 0.14,
                  maxTelegraph: 0.92 + pIdx * 0.14,
                  struck: false,
                  hasHitPlayer: false,
                  lethalSkyStrike: false,
                  ownerEnemyId: e.id,
                  mapId: 'act2_bach_dang',
                });
              }
              this.arenaWaterElectrifiedTimer = 3.2;
              this.sound.playThunderStrike();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.58);
              this.spawnFloatingText(
                exCenter,
                e.y - 30,
                'LÔI BÃO THỦY CUNG! TRÈO LÊN TRỤ ĐÁ!',
                '#fde047',
              );
            } else {
              // thuy_tinh_combo: 3-hit trident lunge combo!
              const swingIdx = e.comboSwingIndex ?? 0;
              e.stateTimer = (swingIdx === 2 ? 0.28 : 0.22) / bossSpd;
              e.vx = e.facing * (swingIdx === 2 ? 175 : 115);
              this.sound.playSlash(swingIdx === 2 ? 3 : 2);
            }
          } else if (e.type === 'mac_thanh_am') {
            // Secret Boss: Thạch Cầm Sư – Mạc Thanh Âm (7-Move Pentatonic Acoustic Lithophone Kit!)
            const move = e.bossMove ?? 'mac_ngu_cung';
            e.activeNoteBar = (e.attackIndex + (e.comboSwingIndex ?? 0)) % 8;
            if (move === 'mac_ngu_cung') {
              // Ngũ Cung Liên Đàn: 3 crisp rhythmic deflectable jade-gold acoustic crescents!
              e.stateTimer = 0.56 / bossSpd;
              e.vx = 0;
              const notes = [2, 4, 7];
              for (let c = 0; c < 3; c++) {
                const spd = (195 + c * 32) * bossSpd;
                this.projectiles.push({
                  id: `mac_cresc_${this.projectileSeq++}`,
                  kind: 'acoustic_crescent',
                  mapId: e.mapId,
                  x: exCenter + e.facing * (14 + c * 22) - 10,
                  y: e.y + 12 + (c === 1 ? -10 : 4),
                  vx: e.facing * spd,
                  vy: 0,
                  w: 22,
                  h: 24,
                  damage: e.phase2Triggered ? 24 : 20,
                  postureDamage: 24,
                  acousticNote: notes[c],
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.2,
                  maxLife: 2.2,
                });
              }
              this.sound.playLithophoneNote(2, 1.0);
              this.sound.playLithophoneNote(5, 0.85);
            } else if (move === 'mac_tram_am') {
              // Trầm Âm Chấn Địa: heavy resonant ground slam sending twin floor acoustic quake waves!
              e.stateTimer = 0.44 / bossSpd;
              e.vx = 0;
              for (const dirW of [-1, 1] as const) {
                this.projectiles.push({
                  id: `mac_quake_${this.projectileSeq++}`,
                  kind: 'acoustic_quake_wave',
                  mapId: e.mapId,
                  x: exCenter + dirW * 18 - 14,
                  y: THACH_CAM_FLOOR_Y - 18,
                  vx: dirW * (215 * bossSpd),
                  vy: 0,
                  w: 28,
                  h: 18,
                  damage: e.phase2Triggered ? 28 : 24,
                  postureDamage: 30,
                  acousticNote: 0,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.3,
                  maxLife: 2.3,
                });
              }
              this.sound.playLithophoneNote(0, 1.1);
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.48);
            } else if (move === 'mac_hoi_am') {
              // Hồi Âm Vách Đá: launches 2 rebounding echo orbs that bounce off cavern arena walls!
              e.stateTimer = 0.48 / bossSpd;
              e.vx = 0;
              for (let o = 0; o < 2; o++) {
                this.projectiles.push({
                  id: `mac_echo_${this.projectileSeq++}`,
                  kind: 'acoustic_echo_orb',
                  mapId: e.mapId,
                  x: exCenter + e.facing * 16 - 8,
                  y: e.y + 8 + o * 16,
                  vx: e.facing * (210 + o * 35),
                  vy: o === 0 ? -42 : 24,
                  w: 16,
                  h: 16,
                  damage: 20,
                  postureDamage: 22,
                  bouncesLeft: 2,
                  acousticNote: o === 0 ? 6 : 8,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 3.4,
                  maxLife: 3.4,
                });
              }
              this.sound.playLithophoneNote(6, 1.0);
            } else if (move === 'mac_cam_vay') {
              // Cầm Vây Tứ Phương: raises orbiting lithophone slabs & lunges withjade mallet sweep!
              e.orbitSlabsTimer = 4.5;
              e.stateTimer = 0.34 / bossSpd;
              e.vx = e.facing * 155;
              this.sound.playLithophoneNote(3, 1.0);
              this.sound.playSlash(2);
            } else if (move === 'mac_doan_hon') {
              // Đoạn Hồn Âm Tiễn (Perilous): fires piercing jade-gold sonic beam along telegraphed height!
              e.stateTimer = 0.48 / bossSpd;
              e.vx = 0;
              e.beamTelegraphTimer = 0;
              const beamY = e.beamTargetY ?? e.y + 18;
              this.projectiles.push({
                id: `mac_beam_${this.projectileSeq++}`,
                kind: 'acoustic_sonic_beam',
                mapId: e.mapId,
                x: e.facing === 1 ? exCenter + 12 : exCenter - 352,
                y: beamY - 9,
                vx: e.facing * 18,
                vy: 0,
                w: 340,
                h: 18,
                damage: 36,
                postureDamage: 40,
                acousticNote: 9,
                reflected: false,
                piercing: true,
                ownerEnemyId: e.id,
                life: 0.34,
                maxLife: 0.34,
              });
              this.sound.playLithophoneNote(9, 1.15);
              this.sound.playThunderStrike();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.62);
            } else if (move === 'mac_thien_dia') {
              // Thiên Địa Cộng Hưởng: full-hall pentatonic crescendo (4 crescents + twin floor shockwaves)!
              e.stateTimer = 0.62 / bossSpd;
              e.vx = 0;
              for (let c = 0; c < 4; c++) {
                const dirC = c % 2 === 0 ? e.facing : -e.facing;
                this.projectiles.push({
                  id: `mac_td_${this.projectileSeq++}`,
                  kind: 'acoustic_crescent',
                  mapId: e.mapId,
                  x: exCenter + dirC * (16 + Math.floor(c / 2) * 28) - 10,
                  y: e.y + 6 + (c % 2) * 14,
                  vx: dirC * (215 + Math.floor(c / 2) * 45),
                  vy: 0,
                  w: 22,
                  h: 24,
                  damage: 24,
                  postureDamage: 26,
                  acousticNote: (c * 2 + 1) % 10,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.3,
                  maxLife: 2.3,
                });
              }
              for (const dirW of [-1, 1] as const) {
                this.projectiles.push({
                  id: `mac_tdq_${this.projectileSeq++}`,
                  kind: 'acoustic_quake_wave',
                  mapId: e.mapId,
                  x: exCenter + dirW * 20 - 14,
                  y: THACH_CAM_FLOOR_Y - 18,
                  vx: dirW * 235,
                  vy: 0,
                  w: 28,
                  h: 18,
                  damage: 26,
                  postureDamage: 28,
                  acousticNote: 0,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.3,
                  maxLife: 2.3,
                });
              }
              this.sound.playLithophoneUnseal();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
            } else {
              // mac_phan_chan: reflective poise burst launching counter sonic arcs both ways
              e.counterStanceTimer = 0;
              e.stateTimer = 0.36 / bossSpd;
              e.vx = e.facing * 90;
              for (const dirB of [-1, 1] as const) {
                this.projectiles.push({
                  id: `mac_pc_${this.projectileSeq++}`,
                  kind: 'acoustic_crescent',
                  mapId: e.mapId,
                  x: exCenter + dirB * 14 - 10,
                  y: e.y + 10,
                  vx: dirB * 245,
                  vy: 0,
                  w: 22,
                  h: 24,
                  damage: 24,
                  postureDamage: 28,
                  acousticNote: 5,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 1.9,
                  maxLife: 1.9,
                });
              }
              this.sound.playLithophoneNote(5, 1.1);
            }
          } else if (e.type === 'thach_linh_ho_ve') {
            // Thạch Linh Hộ Vệ: heavy stone-crystal mallet smash & periodic ground acoustic ripple!
            e.stateTimer = 0.24;
            e.vx = e.facing * 85;
            this.sound.playLithophoneNote(1, 0.85);
            this.sound.playSlash(3);
            if (e.attackIndex === 1) {
              this.projectiles.push({
                id: `thach_quake_${this.projectileSeq++}`,
                kind: 'acoustic_quake_wave',
                mapId: e.mapId,
                x: exCenter + e.facing * 18 - 12,
                y: THACH_CAM_FLOOR_Y - 16,
                vx: e.facing * 185,
                vy: 0,
                w: 24,
                h: 16,
                damage: 22,
                postureDamage: 24,
                acousticNote: 1,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.4,
                maxLife: 1.4,
              });
            }
          } else if (e.type === 'moc_tinh_kho_heo') {
            // Mộc Tinh Khô Héo: blazing gnarled branch-whip lunge!
            e.stateTimer = 0.24;
            e.vx = e.facing * 115;
            this.sound.playSlash(2);
            for (let k = 0; k < 6; k++) {
              this.spawnParticle(
                exCenter + e.facing * 12,
                e.y + e.h * 0.45,
                e.facing * (35 + Math.random() * 55),
                -15 - Math.random() * 25,
                0.3,
                2,
                k % 2 === 0 ? '#fb923c' : '#78350f',
                90,
                'ember',
              );
            }
          } else if (e.type === 'tan_binh_hoa_nguc') {
            // Tàn Binh Hỏa Ngục: close flaming halberd thrust OR mid-range arcing ember bomb!
            if (e.attackIndex === 1) {
              e.stateTimer = 0.26;
              e.vx = 0;
              this.sound.playGunshot();
              const targetDx = Math.max(70, Math.min(220, absDx));
              this.projectiles.push({
                id: `ebomb_${this.projectileSeq++}`,
                kind: 'ember_bomb',
                mapId: e.mapId,
                x: exCenter + e.facing * 10 - 6,
                y: e.y + 8,
                vx: e.facing * (targetDx * 1.12),
                vy: -165,
                w: 12,
                h: 12,
                damage: 20,
                postureDamage: 18,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.6,
                maxLife: 1.6,
              });
            } else {
              e.stateTimer = 0.22;
              e.vx = e.facing * 105;
              this.sound.playSlash(2);
            }
          } else if (e.type === 'yeu_cay_gai_doc') {
            // Yêu Cây Gai Độc: 3-needle venomous thorn burst + brief underground burrow reposition!
            e.stateTimer = 0.28;
            e.vx = 0;
            this.sound.playSlash(1);
            for (let tIdx = -1; tIdx <= 1; tIdx++) {
              const ang = tIdx * 0.16;
              this.projectiles.push({
                id: `thorn_${this.projectileSeq++}`,
                kind: 'thorn_spike',
                mapId: e.mapId,
                x: exCenter + e.facing * 12 - 6,
                y: e.y + e.h * 0.42 - 3,
                vx: e.facing * Math.cos(ang) * 230,
                vy: Math.sin(ang) * 230 - 12,
                w: 12,
                h: 6,
                damage: 16,
                postureDamage: 14,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.5,
                maxLife: 1.5,
              });
            }
          } else if (e.type === 'chu_xich_viem') {
            // Mini-Boss: Hỏa Quỷ Tướng Quân – Chu Xích Viêm
            if (e.bossMove === 'cxv_ember_dash') {
              e.stateTimer = 0.46;
              e.comboSwingIndex = 0;
              e.vx = e.facing * 245;
              this.sound.playSlash(3);
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.34);
            } else if (e.bossMove === 'cxv_fire_slam') {
              e.stateTimer = 0.34;
              e.vx = e.facing * 50;
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
              for (const waveDir of [-1, 1] as const) {
                this.projectiles.push({
                  id: `fwave_${this.projectileSeq++}`,
                  kind: 'flame_ground_wave',
                  mapId: e.mapId,
                  x: exCenter + waveDir * 16 - 14,
                  y: ACT2_Z4_FLOOR_Y - 18,
                  vx: waveDir * 205,
                  vy: 0,
                  w: 28,
                  h: 18,
                  damage: 24,
                  postureDamage: 26,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 1.65,
                  maxLife: 1.65,
                });
              }
            } else {
              // cxv_flame_arc (2-hit flaming Trường Đao)
              e.stateTimer = 0.22;
              e.vx = e.facing * 125;
              this.sound.playSlash(3);
            }
          } else if (e.type === 'moc_vuong') {
            // Major Boss: Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc (Full 2-Phase, 8-Move Boss Battle!)
            if (e.bossMove === 'mv_erupt_roots') {
              // Move 2: Địa Mạch Xuyên Tâm — 4 sequential ground fissures erupting toward player!
              e.stateTimer = 0.52;
              e.vx = 0;
              const startX = exCenter + e.facing * 56;
              const dir = e.facing;
              e.eruptSpikes = [];
              for (let s = 0; s < 4; s++) {
                const rawX = s === 3 ? pxCenter : startX + dir * s * 78;
                const clampedX = Math.max(
                  ACT2_Z4_ARENA_LEFT_X + 36,
                  Math.min(ACT2_Z4_ARENA_RIGHT_X - 36, rawX),
                );
                e.eruptSpikes.push({
                  x: clampedX,
                  telegraph: (e.phase2Triggered ? 0.48 : 0.6) + s * 0.24,
                  activeTimer: 0.45,
                  hasHit: false,
                });
              }
              this.sound.playPerilousWarning();
              this.spawnFloatingText(exCenter, e.y - 30, '危 ĐỊA MẠCH XUYÊN TÂM!', '#fb923c');
            } else if (e.bossMove === 'mv_thorn_volley') {
              // Move 3: Bão Gai Thiết Mộc — 2 staggered deflectable ironwood thorn volleys!
              e.stateTimer = 0.48;
              e.vx = 0;
              e.thornVolleySecondPending = 0.36;
              this.sound.playSlash(2);
              const count = e.phase2Triggered ? 6 : 5;
              for (let idx = 0; idx < count; idx++) {
                const spread = ((idx / (count - 1)) - 0.5) * 0.62;
                this.projectiles.push({
                  id: `mvthorn_${this.projectileSeq++}`,
                  kind: 'thorn_spike',
                  mapId: e.mapId,
                  x: exCenter + e.facing * 24 - 7,
                  y: e.y + e.h * 0.38,
                  vx: e.facing * Math.cos(spread) * 245,
                  vy: Math.sin(spread) * 205 - 14,
                  w: 14,
                  h: 6,
                  damage: 18,
                  postureDamage: 18,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 1.8,
                  maxLife: 1.8,
                });
              }
            } else if (e.bossMove === 'mv_canopy_vines') {
              // Move 4: Thiên La Dây Leo — Drops 3 thorny lashing vines + highlights arena Đèn Hồn for [F] grapple + plunging strike!
              e.stateTimer = 0.56;
              e.vx = 0;
              e.canopyVines = [
                { x: ACT2_Z4_ARENA_LEFT_X + 165, phase: 0, timer: 1.85, hasHit: false },
                { x: ACT2_Z4_ARENA_LEFT_X + 385, phase: 2.1, timer: 1.85, hasHit: false },
                { x: ACT2_Z4_ARENA_LEFT_X + 615, phase: 4.2, timer: 1.85, hasHit: false },
              ];
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
              this.spawnFloatingText(exCenter, e.y - 36, 'THIÊN LA DÂY LEO · MÓC ĐÈN HỒN [F]!', '#fef08a');
            } else if (e.bossMove === 'mv_ash_breath') {
              // Move 5: Hơi Thở Tro Tàn — Slow-moving wall of burning ash across floor!
              e.stateTimer = 0.52;
              e.vx = 0;
              e.inhaleTimer = 0;
              this.sound.playBossEnrage();
              for (let k = 0; k < 5; k++) {
                this.projectiles.push({
                  id: `ashbreath_${this.projectileSeq++}`,
                  kind: 'ash_breath_plume',
                  mapId: e.mapId,
                  x: exCenter + e.facing * (26 + k * 14) - 16,
                  y: ACT2_Z4_FLOOR_Y - 30 - (k % 2) * 14,
                  vx: e.facing * (128 + k * 16),
                  vy: 0,
                  w: 34,
                  h: 28,
                  damage: 24,
                  postureDamage: 24,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.1,
                  maxLife: 2.1,
                });
              }
            } else if (e.bossMove === 'mv_sword_frenzy') {
              // Move 7 (Phase 2): Cổ Mộc Liên Hoàn Trảm — Fast 4-hit rhythmic ancient-sword & root combo!
              e.stateTimer = 0.19;
              e.vx = e.facing * (125 + (e.comboSwingIndex ?? 0) * 14);
              this.sound.playSlash(3);
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.34);
            } else if (e.bossMove === 'mv_vine_frenzy') {
              // Move 8 (Phase 2 Ultimate): Tận Thế Rừng Thiêng — Vertical ash-beam telegraphed falling branches + low sweeping root-flame wave!
              e.stateTimer = 0.55;
              e.vx = 0;
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
              e.branchTelegraphs = [];
              for (let bIdx = 0; bIdx < 5; bIdx++) {
                const bx =
                  ACT2_Z4_ARENA_LEFT_X +
                  85 +
                  bIdx * 165 +
                  (Math.random() - 0.5) * 55;
                e.branchTelegraphs.push({
                  x: Math.max(ACT2_Z4_ARENA_LEFT_X + 44, Math.min(ACT2_Z4_ARENA_RIGHT_X - 44, bx)),
                  telegraph: 0.62 + bIdx * 0.12,
                  spawned: false,
                });
              }
              // Sweeping low flaming root wave across the arena floor (jump or grapple over!)
              this.projectiles.push({
                id: `mvrootwave_${this.projectileSeq++}`,
                kind: 'flame_ground_wave',
                mapId: e.mapId,
                x: exCenter + e.facing * 26 - 18,
                y: ACT2_Z4_FLOOR_Y - 22,
                vx: e.facing * 205,
                vy: 0,
                w: 36,
                h: 22,
                damage: 28,
                postureDamage: 26,
                reflected: false,
                ownerEnemyId: e.id,
                life: 2.3,
                maxLife: 2.3,
              });
            } else {
              // Move 1: Song Căn Hoành Tảo (2-hit alternating: Hit 0 = jumpable low sweep, Hit 1 = heavy overhead slam!)
              const isOverhead = (e.comboSwingIndex ?? 0) >= 1;
              e.stateTimer = isOverhead ? 0.3 : 0.25;
              e.vx = e.facing * (isOverhead ? 110 : 88);
              this.sound.playSlash(3);
              this.shakeTrauma = Math.max(this.shakeTrauma, isOverhead ? 0.45 : 0.3);
            }
          } else if (e.type === 'ly_thiet_y') {
            // Sub-Area 4B Mini-Boss: Hắc Giáp Cấm Vệ – Lý Thiết Y
            if (e.bossMove === 'lty_shield_bash' || e.bossMove === 'lty_counter_bash') {
              e.stateTimer = e.bossMove === 'lty_counter_bash' ? 0.3 : 0.42;
              e.vx = e.facing * (e.bossMove === 'lty_counter_bash' ? 235 : 215);
              this.sound.playSlash(3);
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.4);
            } else if (e.bossMove === 'lty_fire_slam') {
              e.stateTimer = 0.34;
              e.vx = e.facing * 42;
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
              for (const waveDir of [-1, 1] as const) {
                this.projectiles.push({
                  id: `ltywave_${this.projectileSeq++}`,
                  kind: 'flame_ground_wave',
                  mapId: e.mapId,
                  x: exCenter + waveDir * 16 - 14,
                  y: MO_CO_FLOOR_Y - 18,
                  vx: waveDir * (e.phase2Triggered ? 225 : 195),
                  vy: 0,
                  w: 28,
                  h: 18,
                  damage: 24,
                  postureDamage: 26,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 1.7,
                  maxLife: 1.7,
                });
              }
            } else {
              // lty_mace_combo (2-hit heavy iron-flame mace)
              e.stateTimer = 0.24;
              e.vx = e.facing * 115;
              this.sound.playSlash(3);
            }
          } else if (e.type === 'oan_hon_kiem_si') {
            if (e.bossMove === 'duelist_dash_slash') {
              e.stateTimer = 0.28;
              e.vx = e.facing * 235;
              this.sound.playSlash(3);
            } else {
              e.stateTimer = 0.2;
              e.vx = e.facing * 120;
              this.sound.playSlash(2);
            }
          } else if (e.type === 'linh_gac_lang_mo') {
            e.stateTimer = 0.22;
            e.vx = e.facing * 105;
            this.sound.playSlash(2);
          } else if (e.type === 'dao_si_sa_doa') {
            e.stateTimer = 0.24;
            const aimDx = pxCenter - exCenter;
            const aimDy = p.y + p.h * 0.45 - (e.y + 10);
            const len = Math.max(1, Math.hypot(aimDx, aimDy));
            const spd = 182;
            this.projectiles.push({
              id: `z5_tal_${this.projectileSeq++}`,
              kind: 'black_lightning_talisman',
              mapId: e.mapId,
              x: exCenter + e.facing * 10 - 6,
              y: e.y + 8,
              vx: (aimDx / len) * spd,
              vy: Math.max(-95, Math.min(95, (aimDy / len) * spd)),
              w: 12,
              h: 12,
              damage: 22,
              postureDamage: 22,
              reflected: false,
              ownerEnemyId: e.id,
              life: 2.8,
              maxLife: 2.8,
            });
            this.sound.playLithophoneNote(4, 0.7);
          } else if (e.type === 'thach_binh') {
            e.stateTimer = 0.24;
            e.vx = e.facing * 88;
            this.sound.playSlash(2);
          } else if (e.type === 'son_yeu_gio_den') {
            e.stateTimer = 0.24;
            e.vx = e.facing * 165;
            this.sound.playSlash(1);
          } else if (e.type === 'hac_linh_lang') {
            e.stateTimer = e.attackIndex === 1 ? 0.28 : 0.2;
            e.vx = e.facing * (e.attackIndex === 1 ? 265 : 145);
            this.sound.playSlash(2);
          } else if (e.type === 'tan_quan_hoa_mai') {
            e.flintSparkTimer = 0;
            e.stateTimer = 0.24;
            e.vx = 0;
            this.sound.playGunshot(false);
            this.spawnBossVfx('flint_muzzle_flash', exCenter + e.facing * 14, e.y + e.h * 0.48, {
              flip: e.facing === -1,
              scale: 0.9,
            });
            const aimDx = targetCenterX - exCenter;
            const aimDy = p.y + p.h * 0.45 - (e.y + e.h * 0.42);
            const aimLen = Math.max(1, Math.hypot(aimDx, aimDy));
            this.projectiles.push({
              id: `tqhm_${this.projectileSeq++}`,
              kind: 'enemy_flintlock_bullet',
              mapId: e.mapId,
              x: exCenter + e.facing * 12,
              y: e.y + e.h * 0.42,
              vx: (aimDx / aimLen) * 320,
              vy: Math.max(-75, Math.min(75, (aimDy / aimLen) * 320)),
              w: 8,
              h: 4,
              damage: 20,
              postureDamage: 20,
              reflected: false,
              ownerEnemyId: e.id,
              life: 1.8,
              maxLife: 1.8,
            });
          } else if (e.type === 'thiet_giap_cam_ve') {
            if (e.attackIndex === 0) {
              e.stateTimer = 0.24;
              e.vx = e.facing * 135;
              e.shieldBlockActive = true;
              this.sound.playDeflectClang(false);
            } else {
              e.stateTimer = 0.26;
              e.vx = e.facing * 105;
              e.shieldBlockActive = false;
              this.sound.playSlash(2);
            }
          } else if (e.type === 'phao_thu_sa_doa') {
            e.stateTimer = 0.3;
            e.vx = 0;
            this.sound.playGunshot(true);
            this.spawnBossVfx('cannon_blast_burst', exCenter + e.facing * 16, e.y + e.h * 0.45, {
              flip: e.facing === -1,
              scale: 0.75,
            });
            const rawVx = (targetCenterX - exCenter) * 0.92;
            const vx =
              Math.abs(rawVx) < 110
                ? e.facing * 110
                : Math.max(-260, Math.min(260, rawVx));
            this.projectiles.push({
              id: `ptsd_${this.projectileSeq++}`,
              kind: 'cannonball_explosive',
              mapId: e.mapId,
              x: exCenter + e.facing * 12 - 7,
              y: e.y + e.h * 0.36 - 7,
              vx,
              vy: -215,
              gravity: 390,
              w: 14,
              h: 14,
              damage: 28,
              postureDamage: 28,
              reflected: false,
              ownerEnemyId: e.id,
              life: 2.8,
              maxLife: 2.8,
            });
          } else if (e.type === 'doi_truong_hoa_mai') {
            e.flintSparkTimer = 0;
            if (e.bossMove === 'dthm_volley') {
              e.stateTimer = 0.38;
              e.vx = 0;
              this.sound.playGunshot(true);
              this.spawnBossVfx('flint_muzzle_flash', exCenter + e.facing * 15, e.y + e.h * 0.45, {
                flip: e.facing === -1,
                scale: 1.1,
              });
              for (let vi = 0; vi < 3; vi++) {
                this.projectiles.push({
                  id: `dthm_vol_${this.projectileSeq++}`,
                  kind: 'flintlock_volley_shot',
                  mapId: e.mapId,
                  x: exCenter + e.facing * (14 + vi * 18),
                  y: e.y + e.h * 0.42 + (vi - 1) * 4,
                  vx: e.facing * (285 + vi * 45),
                  vy: (vi - 1) * 18,
                  w: 10,
                  h: 5,
                  damage: 18,
                  postureDamage: 18,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 1.85,
                  maxLife: 1.85,
                });
              }
            } else if (e.bossMove === 'dthm_clay_bomb') {
              e.stateTimer = 0.36;
              e.vx = 0;
              this.sound.playSlash(2);
              for (let bi = 0; bi < 2; bi++) {
                this.projectiles.push({
                  id: `dthm_bomb_${this.projectileSeq++}`,
                  kind: 'clay_bomb',
                  mapId: e.mapId,
                  x: exCenter + e.facing * 10 - 6,
                  y: e.y + 8,
                  vx: e.facing * (145 + bi * 85),
                  vy: -205 - bi * 35,
                  gravity: 410,
                  w: 12,
                  h: 12,
                  damage: 24,
                  postureDamage: 22,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.5,
                  maxLife: 2.5,
                });
              }
            } else {
              e.stateTimer = 0.26;
              e.vx = e.facing * 185;
              this.sound.playSlash(3);
              this.spawnBossVfx('dthm_bayonet_arc', exCenter + e.facing * 14, e.y + e.h, {
                flip: e.facing === -1,
                scale: 1.05,
              });
            }
          } else if (e.type === 'thiet_giap_thu_thanh') {
            if (e.bossMove === 'tgtt_shield_charge') {
              e.stateTimer = 0.72;
              e.vx = e.facing * 260;
              e.shieldBlockActive = true;
              this.sound.playSlash(3);
              this.spawnBossVfx('tgtt_shield_ram', exCenter + e.facing * 14, e.y + e.h, {
                flip: e.facing === -1,
                scale: 1.1,
              });
            } else if (e.bossMove === 'tgtt_iron_slam') {
              e.stateTimer = 0.36;
              e.vx = 0;
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.55);
              this.spawnBossVfx('tgtt_iron_slam_quake', exCenter, e.y + e.h, {
                flip: e.facing === -1,
                scale: 1.15,
              });
              for (const waveDir of [-1, 1] as const) {
                this.projectiles.push({
                  id: `tgtt_wave_${this.projectileSeq++}`,
                  kind: 'halberd_shockwave',
                  mapId: e.mapId,
                  x: exCenter + waveDir * 18 - 14,
                  y: ACT3_Z2_FLOOR_Y - 18,
                  vx: waveDir * 215,
                  vy: 0,
                  w: 28,
                  h: 18,
                  damage: 24,
                  postureDamage: 26,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 1.9,
                  maxLife: 1.9,
                });
              }
            } else {
              e.stateTimer = 0.26;
              e.vx = e.facing * 115;
              this.sound.playSlash(3);
              this.spawnBossVfx('tgtt_halberd_cleave', exCenter + e.facing * 16, e.y + e.h, {
                flip: e.facing === -1,
                scale: 1.1,
              });
            }
          } else if (e.type === 'le_thanh_ha') {
            if (e.bossMove === 'lth_iaijutsu_dash') {
              e.stateTimer = 0.32;
              e.vx = e.facing * 350;
              this.sound.playSlash(3);
              this.spawnBossVfx('lth_petal_dash', exCenter + e.facing * 10, e.y + e.h, {
                flip: e.facing === -1,
                scale: 1.1,
              });
            } else if (e.bossMove === 'lth_blossom_cross') {
              e.stateTimer = 0.28;
              e.vx = e.facing * 60;
              this.sound.playSlash(3);
              this.projectiles.push({
                id: `lth_petal_${this.projectileSeq++}`,
                kind: 'samurai_petal_wave',
                mapId: e.mapId,
                x: exCenter + e.facing * 14 - 11,
                y: e.y + 8,
                vx: e.facing * 260,
                vy: 0,
                w: 22,
                h: 24,
                damage: 22,
                postureDamage: 22,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.7,
                maxLife: 1.7,
              });
            } else {
              e.stateTimer = 0.24;
              e.vx = e.facing * 155;
              this.sound.playSlash(2);
              this.spawnBossVfx('lth_dual_slash', exCenter + e.facing * 12, e.y + e.h, {
                flip: e.facing === -1,
                scale: 1.05,
              });
            }
          } else if (e.type === 'hac_thach_dai_tuong') {
            if (e.bossMove === 'htdt_earth_stomp') {
              e.stateTimer = 0.36;
              e.vx = 0;
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.58);
              for (const waveDir of [-1, 1] as const) {
                this.projectiles.push({
                  id: `htdt_sw_${this.projectileSeq++}`,
                  kind: 'stone_shockwave',
                  mapId: e.mapId,
                  x: exCenter + waveDir * 18 - 14,
                  y: ACT2_Z5_MINIBOSS_Y - 18,
                  vx: waveDir * 190,
                  vy: 0,
                  w: 28,
                  h: 18,
                  damage: 25,
                  postureDamage: 24,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.0,
                  maxLife: 2.0,
                });
              }
              const stalCount = 4;
              for (let si = 0; si < stalCount; si++) {
                const sx = Math.max(
                  ACT2_Z5_MINIBOSS_LEFT_X + 45,
                  Math.min(
                    ACT2_Z5_MINIBOSS_RIGHT_X - 45,
                    pxCenter + (si - 1.5) * 95 + (Math.random() - 0.5) * 35,
                  ),
                );
                this.projectiles.push({
                  id: `htdt_stal_${this.projectileSeq++}`,
                  kind: 'falling_stalactite',
                  mapId: e.mapId,
                  x: sx - 7,
                  y: ACT2_Z5_MINIBOSS_Y - 195 - si * 14,
                  vx: 0,
                  vy: 55,
                  gravity: 340,
                  w: 14,
                  h: 20,
                  damage: 23,
                  postureDamage: 22,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 2.4,
                  maxLife: 2.4,
                });
              }
            } else if (e.bossMove === 'htdt_mountain_charge') {
              e.stateTimer = 0.92;
              e.vx = e.facing * 290;
              this.sound.playSlash(3);
            } else {
              e.stateTimer = 0.26;
              e.vx = e.facing * 115;
              this.sound.playSlash(3);
            }
          } else if (e.type === 'son_tinh') {
            if (e.bossMove === 'st_stone_pillars') {
              e.stateTimer = 0.42;
              e.vx = 0;
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.5);
              e.stonePillars = [];
              const count = e.phase2Triggered ? 4 : 3;
              for (let pi = 0; pi < count; pi++) {
                const targetX = Math.max(
                  ACT2_Z5_ARENA_LEFT_X + 36,
                  Math.min(ACT2_Z5_ARENA_RIGHT_X - 36, pxCenter + (pi - (count - 1) * 0.5) * 62),
                );
                e.stonePillars.push({
                  x: targetX,
                  y: ACT2_Z5_SUMMIT_Y,
                  telegraph: 0.45 + pi * 0.22,
                  activeTimer: 0.72,
                  hasHit: false,
                });
              }
            } else if (e.bossMove === 'st_meteor_boulder') {
              e.stateTimer = 0.34;
              e.vx = 0;
              this.sound.playSlash(3);
              const aimDx = pxCenter - exCenter;
              this.projectiles.push({
                id: `st_boulder_${this.projectileSeq++}`,
                kind: 'stone_boulder',
                mapId: e.mapId,
                x: exCenter + e.facing * 14 - 11,
                y: e.y + 12,
                vx: Math.max(-260, Math.min(260, aimDx * 0.72)),
                vy: -220,
                gravity: 440,
                w: 22,
                h: 22,
                damage: 28,
                postureDamage: 28,
                reflected: false,
                ownerEnemyId: e.id,
                life: 3.0,
                maxLife: 3.0,
              });
            } else if (e.bossMove === 'st_earth_rend') {
              e.stateTimer = 0.38;
              e.vx = 0;
              e.stoneWallX = Math.max(
                ACT2_Z5_ARENA_LEFT_X + 60,
                Math.min(ACT2_Z5_ARENA_RIGHT_X - 60, exCenter + e.facing * 68),
              );
              e.stoneWallTimer = 4.6;
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
              this.projectiles.push({
                id: `st_rend_${this.projectileSeq++}`,
                kind: 'stone_shockwave',
                mapId: e.mapId,
                x: exCenter + e.facing * 24 - 14,
                y: ACT2_Z5_SUMMIT_Y - 18,
                vx: e.facing * 225,
                vy: 0,
                w: 28,
                h: 18,
                damage: 26,
                postureDamage: 26,
                reflected: false,
                ownerEnemyId: e.id,
                life: 2.2,
                maxLife: 2.2,
              });
            } else if (e.bossMove === 'st_black_thunder_wrath') {
              e.stateTimer = 0.45;
              e.vx = 0;
              this.sound.playBossEnrage();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.68);
              if (p.action !== 'dead' && Math.abs(pxCenter - exCenter) < 165 && p.invulnTimer <= 0) {
                p.vx = (pxCenter >= exCenter ? 1 : -1) * 245;
                p.vy = -125;
                p.onGround = false;
              }
              for (let i = 0; i < 5; i++) {
                const sx = ACT2_Z5_ARENA_LEFT_X + 95 + i * 190 + (Math.random() - 0.5) * 38;
                this.skyPillars.push({
                  id: `st_wrath_${this.projectileSeq++}`,
                  x: sx,
                  yTop: -24,
                  yBottom: ACT2_Z5_SUMMIT_Y + 6,
                  width: 34,
                  timer: 0.62 + i * 0.14 + SKY_LIGHTNING_STRIKE_SEC,
                  maxTelegraph: 0.62 + i * 0.14,
                  struck: false,
                  hasHitPlayer: false,
                  lethalSkyStrike: false,
                  ownerEnemyId: e.id,
                  mapId: e.mapId,
                });
              }
            } else if (e.bossMove === 'st_tam_linh_phantoms') {
              e.stateTimer = 0.42;
              e.vx = 0;
              this.sound.playBossEnrage();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.55);
              // 1. Elephant ground charge
              const eleDir = e.facing;
              this.projectiles.push({
                id: `st_ele_${this.projectileSeq++}`,
                kind: 'phantom_elephant',
                mapId: e.mapId,
                x: (eleDir === 1 ? ACT2_Z5_ARENA_LEFT_X + 20 : ACT2_Z5_ARENA_RIGHT_X - 52),
                y: ACT2_Z5_SUMMIT_Y - 34,
                vx: eleDir * 240,
                vy: 0,
                w: 36,
                h: 34,
                damage: 30,
                postureDamage: 30,
                reflected: false,
                ownerEnemyId: e.id,
                life: 4.5,
                maxLife: 4.5,
              });
              // 2. Rooster aerial diagonal dive
              this.projectiles.push({
                id: `st_roo_${this.projectileSeq++}`,
                kind: 'phantom_rooster',
                mapId: e.mapId,
                x: pxCenter - eleDir * 150,
                y: ACT2_Z5_SUMMIT_Y - 175,
                vx: eleDir * 185,
                vy: 165,
                w: 24,
                h: 20,
                damage: 24,
                postureDamage: 22,
                reflected: false,
                ownerEnemyId: e.id,
                life: 2.5,
                maxLife: 2.5,
              });
              // 3. Horse gallop across arena dropping FireTrailHazard
              const horseDir = -eleDir as 1 | -1;
              this.projectiles.push({
                id: `st_hor_${this.projectileSeq++}`,
                kind: 'phantom_horse',
                mapId: e.mapId,
                x: (horseDir === 1 ? ACT2_Z5_ARENA_LEFT_X + 20 : ACT2_Z5_ARENA_RIGHT_X - 52),
                y: ACT2_Z5_SUMMIT_Y - 30,
                vx: horseDir * 275,
                vy: 0,
                w: 34,
                h: 30,
                damage: 26,
                postureDamage: 24,
                reflected: false,
                ownerEnemyId: e.id,
                life: 4.2,
                maxLife: 4.2,
              });
            } else if (e.bossMove === 'st_headwater_vortex') {
              e.stateTimer = 4.2;
              e.vortexTimer = 4.2;
              e.comboSwingIndex = 0;
              e.sonTinhPose = 'hover_vortex';
              e.x = (ACT2_Z5_ARENA_LEFT_X + ACT2_Z5_ARENA_RIGHT_X) * 0.5 - e.w * 0.5;
              e.y = 42;
              e.vx = 0;
              this.sound.playTsunamiRoar();
              this.showToast(
                'ĐẦU NGUỒN CUỒNG LỐC!',
                'Móc câu [F] lên hai Đèn Hồn trên không để né xoáy đá & hắc lôi mặt đất!',
                'crimson',
              );
            } else {
              // st_tan_vien_combo (3-hit: sweep [parryable] -> thrust -> leaping slam)
              const idx = e.comboSwingIndex ?? 0;
              e.stateTimer = idx === 2 ? 0.32 : 0.24;
              e.vx = e.facing * (idx === 2 ? 155 : idx === 1 ? 135 : 95);
              this.sound.playSlash(3);
              if (idx === 2) {
                this.shakeTrauma = Math.max(this.shakeTrauma, 0.5);
                this.projectiles.push({
                  id: `st_cslam_${this.projectileSeq++}`,
                  kind: 'stone_shockwave',
                  mapId: e.mapId,
                  x: exCenter + e.facing * 20 - 14,
                  y: ACT2_Z5_SUMMIT_Y - 18,
                  vx: e.facing * 205,
                  vy: 0,
                  w: 28,
                  h: 18,
                  damage: 24,
                  postureDamage: 24,
                  reflected: false,
                  ownerEnemyId: e.id,
                  life: 1.8,
                  maxLife: 1.8,
                });
              }
            }
          } else {
            e.stateTimer = e.type === 'quy_sai' || e.type === 'quy_sai_hac_am' ? 0.2 : 0.18;
            e.vx = e.facing * (e.type === 'oan_hon' ? 175 : e.type === 'quy_sai_hac_am' ? 115 : e.type === 'quy_sai' ? 95 : 65);
            this.sound.playSlash(e.isElite ? 3 : 1);
            if (e.type === 'quy_sai_hac_am' && e.attackIndex === 1) {
              this.projectiles.push({
                id: `darkwave_${this.projectileSeq++}`,
                kind: 'crimson_shockwave',
                mapId: e.mapId,
                x: exCenter + e.facing * 16 - 12,
                y: e.y + e.h - 14,
                vx: e.facing * 175,
                vy: 0,
                w: 24,
                h: 14,
                damage: 22,
                postureDamage: 22,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.4,
                maxLife: 1.4,
              });
            }
          }
        }
      } else if (e.state === 'attack') {
        e.stateTimer -= actDt;
        const isAerialLeapBossMove =
          e.bossMove === 'duo_aerial_slam' ||
          e.bossMove === 'thuy_tinh_sky_slam' ||
          e.bossMove === 'mac_aerial_sonic_slam' ||
          e.bossMove === 'cxv_aerial_fire_slam' ||
          e.bossMove === 'lty_aerial_fire_slam' ||
          e.bossMove === 'mv_sky_root_slam' ||
          e.bossMove === 'st_heaven_sunder';
        const isDashGapCloserMove =
          e.bossMove === 'manh_ba_mist_blink' ||
          e.bossMove === 'huyet_ma_phantom_charge' ||
          e.bossMove === 'tran_tidal_surge' ||
          e.bossMove === 'thuy_tinh_wave_rocket' ||
          e.bossMove === 'mac_sonic_dash' ||
          e.bossMove === 'mv_root_catapult';
        const isRangedBossMove =
          isAerialLeapBossMove ||
          (e.type === 'manh_ba' && (e.bossMove === 'soup_splash' || e.bossMove === 'spirit_orbs')) ||
          (e.type === 'huyet_ma' && e.bossMove === 'fire_sweep_180') ||
          (e.type === 'tran_hac_thuy' &&
            (e.bossMove === 'duelist_flintlock' || e.bossMove === 'duelist_backstep')) ||
          (e.type === 'giao_long_con' && e.attackIndex === 1) ||
          (e.type === 'tan_binh_hoa_nguc' && e.attackIndex === 1) ||
          e.type === 'yeu_cay_gai_doc' ||
          (e.type === 'hac_thach_dai_tuong' && e.bossMove === 'htdt_earth_stomp') ||
          (e.type === 'son_tinh' && e.bossMove !== 'st_tan_vien_combo') ||
          (e.type === 'moc_vuong' &&
            (e.bossMove === 'mv_erupt_roots' ||
              e.bossMove === 'mv_thorn_volley' ||
              e.bossMove === 'mv_canopy_vines' ||
              e.bossMove === 'mv_ash_breath' ||
              e.bossMove === 'mv_vine_frenzy')) ||
          (e.type === 'thuy_tinh' &&
            e.bossMove !== 'thuy_tinh_combo' &&
            e.bossMove !== 'thuy_tinh_wave_rocket') ||
          (e.type === 'mac_thanh_am' &&
            e.bossMove !== 'mac_cam_vay' &&
            e.bossMove !== 'mac_sonic_dash') ||
          ((e.type === 'nguu_dau' || e.type === 'ma_dien') &&
            (e.bossMove === 'black_lightning_throw' ||
              e.bossMove === 'chain_pull' ||
              e.bossMove === 'sky_lightning_pillar'));
        if (
          e.type !== 'cung_thu' &&
          e.type !== 'cung_thu_lua_den' &&
          e.type !== 'phu_thuy_suong_mu' &&
          e.type !== 'xa_thu_ngon_coc' &&
          e.type !== 'dao_si_sa_doa' &&
          !isRangedBossMove
        ) {
          if (e.type === 'thuy_quy_phuc_kich') {
            e.vx = e.facing * 118;
          }
          if (!e.attackHasHit) {
            this.checkEnemyHitOnPlayer(e);
          }
        }
        // Hắc Thạch Đại Tướng Mountain Charge: crashes into wall -> 2.3s staggered punish window!
        if (e.type === 'hac_thach_dai_tuong' && e.bossMove === 'htdt_mountain_charge') {
          e.vx = e.facing * 290;
          const hitLeftWall = e.facing === -1 && e.x <= ACT2_Z5_MINIBOSS_LEFT_X + 20;
          const hitRightWall = e.facing === 1 && e.x + e.w >= ACT2_Z5_MINIBOSS_RIGHT_X - 20;
          if (hitLeftWall || hitRightWall) {
            e.stuckInWallTimer = 2.3;
            e.state = 'staggered';
            e.staggerTimer = 2.3;
            e.stateTimer = 2.3;
            e.vx = 0;
            e.perilousWarning = false;
            e.posture = e.maxPosture;
            this.sound.playGateOpen();
            this.shakeTrauma = Math.max(this.shakeTrauma, 0.65);
            this.spawnFloatingText(exCenter, e.y - 26, 'HÚC TƯỜNG — CHOÁNG VÁNG!', '#fde047');
            for (let k = 0; k < 18; k++) {
              this.spawnParticle(
                e.x + (e.facing === 1 ? e.w : 0),
                e.y + e.h * 0.45,
                -e.facing * (45 + Math.random() * 75),
                -45 - Math.random() * 65,
                0.45,
                2,
                k % 2 === 0 ? '#94a3b8' : '#a855f7',
                180,
                'dust',
              );
            }
          }
        }
        // Sơn Tinh Headwater Vortex: hovers at center spawning whirling vortex_rock + ground black-lightning!
        if (e.type === 'son_tinh' && e.bossMove === 'st_headwater_vortex') {
          e.vx = 0;
          e.sonTinhPose = 'hover_vortex';
          e.x = (ACT2_Z5_ARENA_LEFT_X + ACT2_Z5_ARENA_RIGHT_X) * 0.5 - e.w * 0.5;
          e.y = 42 + Math.sin(this.elapsedTime * 4.5) * 4;
          const elapsedVortex = 4.2 - Math.max(0, e.stateTimer);
          const targetTicks = Math.floor(elapsedVortex / 0.42);
          if (targetTicks > (e.comboSwingIndex ?? 0)) {
            e.comboSwingIndex = targetTicks;
            const rockDir = targetTicks % 2 === 0 ? 1 : -1;
            const ang = (targetTicks * 0.85) % (Math.PI * 2);
            this.projectiles.push({
              id: `st_vrock_${this.projectileSeq++}`,
              kind: 'vortex_rock',
              mapId: e.mapId,
              x: exCenter + Math.cos(ang) * 28 - 8,
              y: e.y + e.h * 0.5 + Math.sin(ang) * 14 - 8,
              vx: rockDir * (145 + (targetTicks % 3) * 35),
              vy: 95 + (targetTicks % 2) * 35,
              w: 16,
              h: 16,
              damage: 22,
              postureDamage: 20,
              reflected: false,
              ownerEnemyId: e.id,
              life: 2.6,
              maxLife: 2.6,
            });
            if (targetTicks % 2 === 1) {
              const strikeX = Math.max(
                ACT2_Z5_ARENA_LEFT_X + 40,
                Math.min(ACT2_Z5_ARENA_RIGHT_X - 40, pxCenter + (Math.random() - 0.5) * 60),
              );
              this.skyPillars.push({
                id: `st_vbolt_${this.projectileSeq++}`,
                x: strikeX,
                yTop: -24,
                yBottom: ACT2_Z5_SUMMIT_Y + 6,
                width: 32,
                timer: 0.65 + SKY_LIGHTNING_STRIKE_SEC,
                maxTelegraph: 0.65,
                struck: false,
                hasHitPlayer: false,
                lethalSkyStrike: false,
                ownerEnemyId: e.id,
                mapId: e.mapId,
              });
            }
          }
          if (e.stateTimer <= 0.05) {
            e.sonTinhPose = null;
            e.y = ACT2_Z5_SUMMIT_Y - e.h;
          }
        }
        // Chu Xích Viêm Ember Dash leaves blazing ground fire trails!
        if (e.type === 'chu_xich_viem' && e.bossMove === 'cxv_ember_dash') {
          e.vx = e.facing * 245;
          const stepIdx = Math.floor((0.46 - Math.max(0, e.stateTimer)) / 0.09);
          if (stepIdx > (e.comboSwingIndex ?? 0)) {
            e.comboSwingIndex = stepIdx;
            this.fireTrails.push({
              id: `cxvtrail_${this.projectileSeq++}`,
              x: e.x + e.w * 0.25,
              y: ACT2_Z4_FLOOR_Y,
              w: 24,
              life: 2.4,
              maxLife: 2.4,
              mapId: e.mapId,
            });
          }
        }
        // Huyết Mã Flame Dash leaves blazing ground fire trails!
        if (e.type === 'huyet_ma' && e.bossMove === 'flame_dash') {
          e.vx = e.facing * 245;
          const stepIdx = Math.floor((0.62 - Math.max(0, e.stateTimer)) / 0.085);
          if (stepIdx > (e.comboSwingIndex ?? 0)) {
            e.comboSwingIndex = stepIdx;
            this.fireTrails.push({
              id: `ftrail_${this.projectileSeq++}`,
              x: e.x + e.w * 0.25,
              y: INFERNO_FLOOR_Y,
              w: 26,
              life: 2.8,
              maxLife: 2.8,
              mapId: e.mapId,
            });
          }
        } else if (e.type === 'huyet_ma' && e.bossMove === 'fire_sweep_180') {
          // Sweeps 6 crimson fireballs smoothly from ground (0°) across high sky (-165°) to punish double-jump spam!
          e.vx = 0;
          const elapsed = 0.84 - Math.max(0, e.stateTimer);
          const firedCount = e.comboSwingIndex ?? 0;
          const targetCount = Math.min(6, Math.floor(elapsed / 0.12) + 1);
          if (targetCount > firedCount) {
            for (let sIdx = firedCount; sIdx < targetCount; sIdx++) {
              const deg = sIdx * 31; // 0°, 31°, 62°, 93°, 124°, 155° upward sweep!
              const rad = (deg * Math.PI) / 180;
              const spd = 215;
              const vx = e.facing * Math.cos(rad) * spd;
              const vy = -Math.sin(rad) * spd;
              this.projectiles.push({
                id: `hfire_${this.projectileSeq++}`,
                kind: 'horse_fire_arc',
                mapId: e.mapId,
                x: exCenter + e.facing * 18 - 7,
                y: e.y + 8,
                vx,
                vy,
                w: 14,
                h: 12,
                damage: 20,
                postureDamage: 18,
                reflected: false,
                ownerEnemyId: e.id,
                life: 1.9,
                maxLife: 1.9,
              });
            }
            e.comboSwingIndex = targetCount;
          }
        } else if (
          (e.type === 'manh_ba' && e.bossMove === 'perilous_spin') ||
          (e.type === 'nguu_dau' && e.bossMove === 'perilous_charge')
        ) {
          e.vx = e.facing * (e.phase2Triggered ? 210 : 165);
          if (Math.random() < dt * 24) {
            this.spawnParticle(
              e.x + e.w / 2 + (Math.random() - 0.5) * 18,
              e.y + e.h * 0.5,
              -e.facing * 45,
              -20 - Math.random() * 35,
              0.3,
              2,
              e.type === 'nguu_dau' ? '#d28cff' : e.phase2Triggered ? '#ff3b3b' : '#57e3a6',
              40,
              'spark',
            );
          }
        } else if (isDashGapCloserMove) {
          const dashSpd =
            e.bossMove === 'mac_sonic_dash'
              ? 355
              : e.bossMove === 'tran_tidal_surge'
                ? 345
                : e.bossMove === 'thuy_tinh_wave_rocket'
                  ? 338
                  : e.bossMove === 'huyet_ma_phantom_charge'
                    ? 330
                    : e.bossMove === 'manh_ba_mist_blink'
                      ? 320
                      : 312;
          e.vx = e.facing * dashSpd;
          if (Math.random() < dt * 36) {
            const pCol =
              e.bossMove === 'huyet_ma_phantom_charge'
                ? '#ff4500'
                : e.bossMove === 'thuy_tinh_wave_rocket' || e.bossMove === 'tran_tidal_surge'
                  ? '#38bdf8'
                  : e.bossMove === 'mac_sonic_dash'
                    ? '#fde047'
                    : '#34d399';
            this.spawnParticle(
              e.x + e.w * 0.5,
              e.y + e.h * (0.25 + Math.random() * 0.55),
              -e.facing * (45 + Math.random() * 55),
              -12 - Math.random() * 24,
              0.28,
              2,
              pCol,
              0,
              e.bossMove === 'huyet_ma_phantom_charge' ? 'ember' : 'spirit',
            );
          }
        } else if (e.aerialLeap) {
          const leap = e.aerialLeap;
          leap.elapsed += actDt;
          const t = Math.min(1, leap.elapsed / Math.max(0.05, leap.duration));
          e.vx = 0;
          e.x = leap.startX + (leap.targetX - e.w / 2 - leap.startX) * t;
          const arcY = 4 * leap.peakHeight * t * (1 - t);
          e.y = leap.startY - arcY;
          if (t < 1 && Math.random() < dt * 28) {
            this.spawnParticle(
              e.x + e.w / 2 + (Math.random() - 0.5) * 14,
              e.y + e.h * 0.75,
              (Math.random() - 0.5) * 24,
              15 + Math.random() * 25,
              0.26,
              2,
              leap.color,
              20,
              'spark',
            );
          }
          if (t >= 1 && !leap.slammed) {
            leap.slammed = true;
            e.y = e.spawnY;
            this.resolveBossAerialLeapSlam(e);
            e.aerialLeap = undefined;
          }
        } else {
          e.vx *= Math.pow(0.15, dt);
        }
        if (e.stateTimer <= 0) {
          e.perilousWarning = false;
          if (e.aerialLeap) {
            if (!e.aerialLeap.slammed) {
              e.aerialLeap.slammed = true;
              e.y = e.spawnY;
              this.resolveBossAerialLeapSlam(e);
            }
            e.aerialLeap = undefined;
          }
          if ((e.type === 'quy_sai' || e.type === 'quy_sai_hac_am') && e.attackIndex === 0 && absDx < 68 && p.action !== 'dead') {
            e.attackIndex = 1;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = e.type === 'quy_sai_hac_am' ? 0.36 : 0.42;
            this.sound.playTelegraphGlint();
          } else if (
            e.type === 'manh_ba' &&
            e.bossMove === 'ladle_combo' &&
            (e.comboSwingIndex ?? 0) < 2 &&
            absDx < 96 &&
            p.action !== 'dead'
          ) {
            // Chain seamlessly into Hit 2 (sweep) and Hit 3 (delayed overhead slam)!
            const nextSwing = (e.comboSwingIndex ?? 0) + 1;
            e.comboSwingIndex = nextSwing;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = (nextSwing === 2 ? 0.66 : 0.38) / bossSpd;
            this.sound.playTelegraphGlint();
          } else if (
            e.type === 'nguu_dau' &&
            e.bossMove === 'axe_slam' &&
            absDx < 120 &&
            p.action !== 'dead'
          ) {
            // Ngưu Đầu chains ground slam into upward diagonal Anti-Air Greataxe Sweep!
            e.bossMove = 'axe_anti_air';
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = 0.34 / bossSpd;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'manh_ba') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % 4;
            e.state = 'recover';
            e.stateTimer = (e.bossMove === 'perilous_spin' ? 0.9 : 0.68) / bossSpd;
          } else if (e.type === 'huyet_ma') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % 3;
            e.state = 'recover';
            e.stateTimer = e.bossMove === 'blood_bite' ? 0.85 : 0.72;
          } else if (
            e.type === 'tran_hac_thuy' &&
            e.bossMove === 'duelist_combo' &&
            (e.comboSwingIndex ?? 0) < 2 &&
            absDx < 96 &&
            p.action !== 'dead'
          ) {
            // Player-mirror 3-hit curved saber combo chain!
            const nextSwing = (e.comboSwingIndex ?? 0) + 1;
            e.comboSwingIndex = nextSwing;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = nextSwing === 2 ? 0.32 : 0.24;
            this.sound.playTelegraphGlint();
          } else if (
            e.type === 'tran_hac_thuy' &&
            e.bossMove === 'duelist_combo' &&
            (e.comboSwingIndex ?? 0) >= 2 &&
            p.action !== 'dead'
          ) {
            // Disengage cleanly with an agile duelist backstep after the 3rd slash!
            e.bossMove = 'duelist_backstep';
            e.comboSwingIndex = 0;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = 0.14;
          } else if (
            e.type === 'tran_hac_thuy' &&
            e.bossMove === 'duelist_backstep' &&
            absDx >= 72 &&
            absDx < 235 &&
            p.action !== 'dead' &&
            Math.random() < 0.58
          ) {
            // Follow backstep with an explosive Dash-Lunge!
            e.bossMove = 'duelist_dash_slash';
            e.comboSwingIndex = 0;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = 0.36;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'tran_hac_thuy') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % 4;
            e.state = 'recover';
            e.stateTimer = e.bossMove === 'duelist_riposte' ? 0.62 : 0.46;
          } else if (
            e.type === 'thuy_tinh' &&
            e.bossMove === 'thuy_tinh_combo' &&
            (e.comboSwingIndex ?? 0) < 2 &&
            absDx < 110 &&
            p.action !== 'dead'
          ) {
            const nextSwing = (e.comboSwingIndex ?? 0) + 1;
            e.comboSwingIndex = nextSwing;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = (nextSwing === 2 ? 0.36 : 0.26) / bossSpd;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'thuy_tinh') {
            e.comboSwingIndex = 0;
            e.aerialPhase = 0;
            e.attackIndex = (e.attackIndex + 1) % (e.phase2Triggered ? 7 : 4);
            e.state = 'recover';
            e.stateTimer = (e.phase2Triggered ? 0.56 : 0.72) / bossSpd;
          } else if (e.type === 'mac_thanh_am') {
            e.activeNoteBar = -1;
            e.attackIndex = (e.attackIndex + 1) % (e.phase2Triggered ? 7 : 4);
            e.state = 'recover';
            e.stateTimer = (e.phase2Triggered ? 0.54 : 0.7) / bossSpd;
          } else if (e.type === 'thach_linh_ho_ve') {
            e.attackIndex = (e.attackIndex + 1) % 2;
            e.state = 'recover';
            e.stateTimer = 0.72;
          } else if (
            e.type === 'chu_xich_viem' &&
            e.bossMove === 'cxv_flame_arc' &&
            (e.comboSwingIndex ?? 0) < 1 &&
            absDx < 96 &&
            p.action !== 'dead'
          ) {
            e.comboSwingIndex = 1;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = 0.28;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'chu_xich_viem') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % 3;
            e.state = 'recover';
            e.stateTimer = 0.62;
          } else if (
            e.type === 'ly_thiet_y' &&
            e.bossMove === 'lty_mace_combo' &&
            (e.comboSwingIndex ?? 0) < 1 &&
            absDx < 96 &&
            p.action !== 'dead'
          ) {
            e.comboSwingIndex = 1;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = 0.3 / bossSpd;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'ly_thiet_y') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % 4;
            e.state = 'recover';
            e.stateTimer = (e.bossMove === 'lty_counter_bash' ? 0.54 : 0.64) / bossSpd;
          } else if (
            e.type === 'oan_hon_kiem_si' &&
            e.bossMove === 'duelist_combo' &&
            (e.comboSwingIndex ?? 0) < 1 &&
            absDx < 88 &&
            p.action !== 'dead'
          ) {
            e.comboSwingIndex = 1;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = 0.24;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'oan_hon_kiem_si') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % 2;
            e.state = 'recover';
            e.stateTimer = 0.56;
          } else if (e.type === 'linh_gac_lang_mo') {
            e.state = 'recover';
            e.stateTimer = 0.78;
          } else if (
            e.type === 'moc_vuong' &&
            e.bossMove === 'mv_root_combo' &&
            (e.comboSwingIndex ?? 0) < 1 &&
            absDx < 145 &&
            p.action !== 'dead'
          ) {
            // Song Căn Hoành Tảo Hit 2: Heavy overhead root slam (deflectable!)
            e.comboSwingIndex = 1;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = 0.36 / bossSpd;
            this.sound.playTelegraphGlint();
          } else if (
            e.type === 'moc_vuong' &&
            e.bossMove === 'mv_sword_frenzy' &&
            (e.comboSwingIndex ?? 0) < 3 &&
            absDx < 165 &&
            p.action !== 'dead'
          ) {
            // Phase 2 Cổ Mộc Liên Hoàn Trảm: 4-hit rhythmic ancient sword & root combo!
            e.comboSwingIndex = (e.comboSwingIndex ?? 0) + 1;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = (e.comboSwingIndex === 3 ? 0.3 : 0.2) / bossSpd;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'moc_vuong') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % (e.phase2Triggered ? 7 : 5);
            e.state = 'recover';
            e.stateTimer = (e.phase2Triggered ? 0.56 : 0.74) / bossSpd;
          } else if (e.type === 'doi_truong_hoa_mai') {
            e.attackIndex = (e.attackIndex + 1) % 3;
            e.state = 'recover';
            e.stateTimer = 0.72;
          } else if (e.type === 'thiet_giap_thu_thanh') {
            e.shieldBlockActive = false;
            e.attackIndex = (e.attackIndex + 1) % 3;
            e.state = 'recover';
            e.stateTimer = 0.76;
          } else if (e.type === 'le_thanh_ha') {
            e.attackIndex = (e.attackIndex + 1) % 3;
            e.state = 'recover';
            e.stateTimer = 0.52;
          } else if (e.type === 'hac_thach_dai_tuong') {
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % 3;
            e.state = 'recover';
            e.stateTimer = 0.72;
          } else if (
            e.type === 'son_tinh' &&
            e.bossMove === 'st_tan_vien_combo' &&
            (e.comboSwingIndex ?? 0) < 2 &&
            absDx < 155 &&
            p.action !== 'dead'
          ) {
            e.comboSwingIndex = (e.comboSwingIndex ?? 0) + 1;
            e.facing = dx >= 0 ? 1 : -1;
            e.state = 'windup';
            e.stateTimer = (e.comboSwingIndex === 2 ? 0.36 : 0.26) / bossSpd;
            this.sound.playTelegraphGlint();
          } else if (e.type === 'son_tinh') {
            e.sonTinhPose = null;
            e.comboSwingIndex = 0;
            e.attackIndex = (e.attackIndex + 1) % (e.phase2Triggered ? 8 : 4);
            e.state = 'recover';
            e.stateTimer = (e.phase2Triggered ? 0.54 : 0.72) / bossSpd;
          } else if (e.type === 'hac_linh_lang') {
            e.attackIndex = (e.attackIndex + 1) % 2;
            e.state = 'recover';
            e.stateTimer = 0.56;
          } else if (e.type === 'thach_binh' || e.type === 'son_yeu_gio_den' || e.type === 'dao_si_sa_doa') {
            e.attackIndex = 0;
            e.state = 'recover';
            e.stateTimer = e.type === 'dao_si_sa_doa' ? 1.05 : 0.78;
          } else if (e.type === 'tan_quan_hoa_mai' || e.type === 'phao_thu_sa_doa') {
            e.attackIndex = 0;
            e.state = 'recover';
            e.stateTimer = e.type === 'phao_thu_sa_doa' ? 1.45 : 1.05;
          } else if (e.type === 'thiet_giap_cam_ve') {
            e.attackIndex = (e.attackIndex + 1) % 2;
            e.state = 'recover';
            e.stateTimer = 0.78;
          } else if (e.type === 'tan_binh_hoa_nguc') {
            e.attackIndex = (e.attackIndex + 1) % 2;
            e.state = 'recover';
            e.stateTimer = 0.78;
          } else if (e.type === 'yeu_cay_gai_doc') {
            e.burrowTimer = 0.85;
            e.state = 'recover';
            e.stateTimer = 1.05;
          } else if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
            e.attackIndex = (e.attackIndex + 1) % 4;
            e.state = 'recover';
            e.stateTimer = (e.phase2Triggered ? 0.56 : 0.82) / bossSpd;
          } else {
            e.attackIndex = 0;
            e.state = 'recover';
            e.stateTimer =
              e.type === 'cung_thu' || e.type === 'xa_thu_ngon_coc'
                ? 1.25
                : e.type === 'tuong_dam_tau'
                  ? 0.76
                  : e.type === 'giao_long_con' || e.type === 'moc_tinh_kho_heo'
                    ? 0.72
                    : e.type === 'quy_sai_hac_am'
                      ? 0.68
                      : e.type === 'quy_sai'
                        ? 0.78
                        : e.type === 'oan_hon'
                          ? 0.95
                          : 0.85;
          }
        }
      } else {
        // Archetype-specific neutral/decision policy
        if (
          e.isBoss &&
          p.action !== 'dead' &&
          this.tryTriggerBossGapCloser(e, dx, absDx, absDy, exCenter, pxCenter, bossSpd)
        ) {
          // Boss triggered an aggressive gap-closer or aerial leap-slam!
        } else if (e.type === 'cung_thu' || e.type === 'cung_thu_lua_den') {
          if (absDx < 275 && absDy < 145 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            e.vx = 0;
            e.state = 'windup';
            e.stateTimer = e.type === 'cung_thu_lua_den' ? 0.68 : 0.75;
            this.sound.playTelegraphGlint();
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'moc_tinh') {
          if (e.ambushHidden) {
            // Waits disguised inside dark-violet shadowy brush until player walks close, then bursts out!
            e.vx = 0;
            if (absDx < 108 && absDy < 65 && p.action !== 'dead') {
              e.ambushHidden = false;
              e.facing = dx >= 0 ? 1 : -1;
              e.state = 'windup';
              e.stateTimer = 0.36;
              this.sound.playPerilousWarning();
              this.spawnFloatingText(exCenter, e.y - 18, 'MỘC TINH PHỤC KÍCH!', '#c084fc');
              for (let k = 0; k < 12; k++) {
                this.spawnParticle(
                  exCenter + (Math.random() - 0.5) * 18,
                  e.y + e.h - 6,
                  (Math.random() - 0.5) * 90,
                  -30 - Math.random() * 65,
                  0.4,
                  2,
                  k % 2 === 0 ? '#a855f7' : '#4d7c0f',
                  130,
                  'dust',
                );
              }
            }
          } else if (absDx < 220 && absDy < 75 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 44) {
              e.state = 'windup';
              e.stateTimer = 0.42;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 68;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 32;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'tan_binh') {
          if (absDx < 245 && absDy < 75 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 50) {
              e.state = 'windup';
              e.stateTimer = 0.48;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 58;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 28;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'linh_thuy_binh') {
          if (absDx < 260 && absDy < 85 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 58) {
              e.state = 'windup';
              e.stateTimer = 0.52;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 54;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 26;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'thuy_quy_phuc_kich') {
          if (e.ambushHidden) {
            e.vx = 0;
            if (absDx < 135 && absDy < 88 && p.action !== 'dead') {
              e.ambushHidden = false;
              e.facing = dx >= 0 ? 1 : -1;
              e.state = 'windup';
              e.stateTimer = 0.34;
              this.sound.playPerilousWarning();
              this.sound.playSoupSplash();
              this.spawnFloatingText(exCenter, e.y - 18, 'THỦY QUỶ TRỒI LÊN!', '#22d3ee');
              const eruptSurfaceY = getHacThuySurfaceY(exCenter, e.mapId) ?? e.y + e.h - 14;
              this.spawnWaterSplash(exCenter, eruptSurfaceY, 1.65);
            }
          } else if (absDx < 240 && absDy < 85 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 48) {
              e.state = 'windup';
              e.stateTimer = 0.4;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 76;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 32;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'phu_thuy_suong_mu') {
          if (absDx < 295 && absDy < 185 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            e.vx = 0;
            e.state = 'windup';
            e.stateTimer = 0.8;
            this.sound.playTelegraphGlint();
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'xa_thu_ngon_coc') {
          // Perched mangrove/stake sniper — never walks off perch!
          if (absDx < 290 && absDy < 175 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            e.vx = 0;
            e.state = 'windup';
            e.stateTimer = 0.72;
            this.sound.playTelegraphGlint();
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'tuong_dam_tau') {
          if (absDx < 260 && absDy < 85 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 58) {
              e.state = 'windup';
              e.stateTimer = 0.56;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 52;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 24;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'giao_long_con') {
          if (absDx < 275 && absDy < 90 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 48) {
              e.attackIndex = 0;
              e.state = 'windup';
              e.stateTimer = 0.42;
              this.sound.playTelegraphGlint();
            } else if (absDx > 115 && absDx < 245) {
              e.attackIndex = 1;
              e.state = 'windup';
              e.stateTimer = 0.54;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 78;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 32;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'thuy_tinh') {
          // Act 2 Zone 3 Main Boss: Thủy Tinh — Hắc Thủy Long Vương (2-Phase 7-Move Kit!)
          if (this.thuyTinhFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const phase1Moves: BossMoveType[] = [
              'thuy_tinh_combo',
              'thuy_tinh_crescents',
              'thuy_tinh_beam',
              'thuy_tinh_meteor_rain',
            ];
            const phase2Moves: BossMoveType[] = [
              'thuy_tinh_tsunami',
              'thuy_tinh_combo',
              'thuy_tinh_storm_lightning',
              'thuy_tinh_crescents',
              'thuy_tinh_aerial_assault',
              'thuy_tinh_beam',
              'thuy_tinh_meteor_rain',
            ];
            const pool = e.phase2Triggered ? phase2Moves : phase1Moves;
            let nextMove = pool[e.attackIndex % pool.length];
            // Anti-camping on elevated Stone Pillars: prefer aerial assault, meteor rain, or storm lightning!
            if (p.y + p.h < ACT2_Z3_ARENA_FLOOR_Y - 35 && nextMove === 'thuy_tinh_combo') {
              nextMove = e.phase2Triggered ? 'thuy_tinh_aerial_assault' : 'thuy_tinh_meteor_rain';
            }
            const triggerDist =
              nextMove === 'thuy_tinh_combo'
                ? 88
                : nextMove === 'thuy_tinh_tsunami' ||
                    nextMove === 'thuy_tinh_beam' ||
                    nextMove === 'thuy_tinh_meteor_rain' ||
                    nextMove === 'thuy_tinh_storm_lightning' ||
                    nextMove === 'thuy_tinh_aerial_assault'
                  ? 440
                  : 320;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'thuy_tinh_tsunami' || nextMove === 'thuy_tinh_beam') {
                e.perilousWarning = true;
                e.stateTimer = (nextMove === 'thuy_tinh_tsunami' ? 0.78 : 0.62) / bossSpd;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(
                  exCenter,
                  e.y - 28,
                  nextMove === 'thuy_tinh_tsunami' ? '危 ĐẠI HỒNG THỦY!' : '危 THỦY TIỄN XUYÊN TÂM!',
                  '#ff3845',
                );
              } else {
                e.perilousWarning = false;
                e.stateTimer =
                  (nextMove === 'thuy_tinh_storm_lightning'
                    ? 0.58
                    : nextMove === 'thuy_tinh_aerial_assault'
                      ? 0.52
                      : nextMove === 'thuy_tinh_meteor_rain'
                        ? 0.56
                        : 0.42) / bossSpd;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * (e.phase2Triggered ? 98 : 78);
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'mac_thanh_am') {
          // Act 2 Secret Boss: Thạch Cầm Sư – Mạc Thanh Âm (2-Phase 7-Move Lithophone Maestro!)
          if (this.thachCamFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const phase1Moves: BossMoveType[] = [
              'mac_ngu_cung',
              'mac_tram_am',
              'mac_hoi_am',
              'mac_cam_vay',
            ];
            const phase2Moves: BossMoveType[] = [
              'mac_doan_hon',
              'mac_ngu_cung',
              'mac_thien_dia',
              'mac_hoi_am',
              'mac_phan_chan',
              'mac_tram_am',
              'mac_cam_vay',
            ];
            const pool = e.phase2Triggered ? phase2Moves : phase1Moves;
            const nextMove = pool[e.attackIndex % pool.length];
            const triggerDist =
              nextMove === 'mac_cam_vay'
                ? 115
                : nextMove === 'mac_phan_chan'
                  ? 165
                  : 420;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'mac_doan_hon') {
                e.perilousWarning = true;
                e.beamTelegraphTimer = 0.72 / bossSpd;
                e.beamTargetY = p.y + p.h * 0.5;
                e.stateTimer = 0.72 / bossSpd;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 28, '危 ĐOẠN HỒN ÂM TIỄN!', '#ff3845');
              } else {
                e.perilousWarning = false;
                if (nextMove === 'mac_phan_chan') {
                  e.counterStanceTimer = 0.68 / bossSpd;
                }
                e.stateTimer =
                  (nextMove === 'mac_thien_dia'
                    ? 0.66
                    : nextMove === 'mac_phan_chan'
                      ? 0.62
                      : nextMove === 'mac_tram_am'
                        ? 0.56
                        : 0.48) / bossSpd;
                this.sound.playLithophoneNote((e.attackIndex * 2) % 8, 0.75);
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * (e.phase2Triggered ? 94 : 74);
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'thach_linh_ho_ve') {
          if (absDx < 245 && absDy < 85 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < (e.attackIndex === 1 ? 135 : 58)) {
              e.state = 'windup';
              e.stateTimer = e.attackIndex === 1 ? 0.58 : 0.5;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'guard';
              e.vx = e.facing * 52;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 24;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'moc_tinh_kho_heo') {
          if (absDx < 220 && absDy < 85 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 56) {
              e.state = 'windup';
              e.stateTimer = 0.44;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 68;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 26;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'tan_binh_hoa_nguc') {
          if (absDx < 270 && absDy < 100 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 62) {
              e.attackIndex = 0;
              e.state = 'windup';
              e.stateTimer = 0.48;
              this.sound.playTelegraphGlint();
            } else if (absDx > 105 && absDx < 235) {
              e.attackIndex = 1;
              e.state = 'windup';
              e.stateTimer = 0.56;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'guard';
              e.vx = e.facing * 56;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 24;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'yeu_cay_gai_doc') {
          if (absDx < 265 && absDy < 110 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if ((e.burrowTimer ?? 0) > 0) {
              e.state = 'chase';
              e.vx = (absDx < 95 ? -e.facing : e.facing) * 76;
            } else if (absDx < 235) {
              e.state = 'windup';
              e.stateTimer = 0.54;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 42;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'chu_xich_viem') {
          // Mini-Boss: Hỏa Quỷ Tướng Quân – Chu Xích Viêm
          if (this.chuXichViemFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = ['cxv_flame_arc', 'cxv_ember_dash', 'cxv_fire_slam'];
            let nextMove = moves[e.attackIndex % moves.length];
            if (absDx > 160 && nextMove === 'cxv_flame_arc') {
              nextMove = 'cxv_ember_dash';
            }
            const triggerDist =
              nextMove === 'cxv_ember_dash' ? 245 : nextMove === 'cxv_fire_slam' ? 165 : 74;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'cxv_fire_slam') {
                e.perilousWarning = true;
                e.stateTimer = 0.64;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 26, '危 CHẤN ĐỊA HỎA BA!', '#fb923c');
              } else {
                e.perilousWarning = false;
                e.stateTimer = nextMove === 'cxv_ember_dash' ? 0.46 : 0.4;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * 92;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'moc_vuong') {
          // Major Boss: Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc (2-Phase, 8-Move Boss Battle!)
          if (this.mocVuongFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const phase1Moves: BossMoveType[] = [
              'mv_root_combo',
              'mv_erupt_roots',
              'mv_thorn_volley',
              'mv_canopy_vines',
              'mv_ash_breath',
            ];
            const phase2Moves: BossMoveType[] = [
              'mv_sword_frenzy',
              'mv_vine_frenzy',
              'mv_erupt_roots',
              'mv_canopy_vines',
              'mv_root_combo',
              'mv_ash_breath',
              'mv_thorn_volley',
            ];
            const pool = e.phase2Triggered ? phase2Moves : phase1Moves;
            const nextMove = pool[e.attackIndex % pool.length];
            const triggerDist =
              nextMove === 'mv_root_combo' || nextMove === 'mv_sword_frenzy'
                ? 118
                : nextMove === 'mv_ash_breath'
                  ? 250
                  : 460;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'mv_erupt_roots' || nextMove === 'mv_vine_frenzy') {
                e.perilousWarning = true;
                e.stateTimer = (nextMove === 'mv_vine_frenzy' ? 0.72 : 0.58) / bossSpd;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(
                  exCenter,
                  e.y - 34,
                  nextMove === 'mv_vine_frenzy' ? '危 TẬN THẾ RỪNG THIÊNG!' : '危 ĐỊA MẠCH XUYÊN TÂM!',
                  '#ff3845',
                );
              } else if (nextMove === 'mv_ash_breath') {
                e.perilousWarning = true;
                e.stateTimer = 0.64 / bossSpd;
                e.inhaleTimer = e.stateTimer;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 34, '危 HƠI THỞ TRO TÀN!', '#fb923c');
              } else {
                e.perilousWarning = false;
                e.stateTimer =
                  (nextMove === 'mv_sword_frenzy'
                    ? 0.36
                    : nextMove === 'mv_canopy_vines'
                      ? 0.52
                      : 0.46) / bossSpd;
                this.sound.playTelegraphGlint();
                if (nextMove === 'mv_sword_frenzy') {
                  this.spawnFloatingText(exCenter, e.y - 32, 'CỔ MỘC LIÊN HOÀN TRẢM!', '#e879f9');
                }
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * (e.phase2Triggered ? 78 : 56);
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'tran_hac_thuy') {
          // Act 2 Zone 2 Mini-Boss: Đô Đốc Sa Ngã – Trần Hắc Thủy (Player-Mirror Master Duelist)
          if (absDx < 360 && absDy < 150 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = [
              'duelist_combo',
              'duelist_guard',
              'duelist_dash_slash',
              'duelist_flintlock',
            ];
            let nextMove: BossMoveType = moves[e.attackIndex % 4];
            if (absDx > 165) {
              nextMove = e.attackIndex % 2 === 0 ? 'duelist_dash_slash' : 'duelist_flintlock';
            }
            const triggerDist =
              nextMove === 'duelist_flintlock'
                ? 275
                : nextMove === 'duelist_dash_slash'
                  ? 195
                  : nextMove === 'duelist_guard'
                    ? 112
                    : 64;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.vx = 0;
              if (nextMove === 'duelist_guard') {
                e.perilousWarning = false;
                e.state = 'guard';
                e.stateTimer = 0.92;
                this.sound.playDeflectClang(false);
                this.spawnFloatingText(exCenter, e.y - 22, 'THẾ THỦ PHẢN ĐÒN', '#e2e8f0');
              } else if (nextMove === 'duelist_flintlock') {
                e.perilousWarning = false;
                e.state = 'windup';
                e.stateTimer = 0.38;
                this.sound.playTelegraphGlint();
              } else if (nextMove === 'duelist_dash_slash') {
                e.perilousWarning = false;
                e.state = 'windup';
                e.stateTimer = 0.42;
                this.sound.playTelegraphGlint();
              } else {
                e.perilousWarning = false;
                e.state = 'windup';
                e.stateTimer = 0.36;
                this.sound.playTelegraphGlint();
              }
            } else {
              // Noble upright duelist stride
              e.state = 'chase';
              e.vx = e.facing * 92;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'huyet_ma') {
          // Mini-Boss: Huyết Mã (Quỷ Hút Máu) in Huyết Hỏa Địa Ngục (X: 10100..11080, Y: 2300)
          if (
            absDx < 420 &&
            absDy < 185 &&
            p.x >= HUYET_MA_ARENA_MIN_X - 40 &&
            p.x <= HUYET_MA_ARENA_MAX_X + 40 &&
            p.action !== 'dead'
          ) {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = ['flame_dash', 'fire_sweep_180', 'blood_bite'];
            const nextMove: BossMoveType =
              !p.onGround && absDx < 260 ? 'fire_sweep_180' : moves[e.attackIndex % 3];
            const triggerDist =
              nextMove === 'fire_sweep_180' ? 260 : nextMove === 'flame_dash' ? 240 : 120;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.state = 'windup';
              e.vx = 0;
              if (nextMove === 'blood_bite') {
                e.perilousWarning = true;
                e.stateTimer = 0.62;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 26, '危 CẮN HÚT HUYẾT!', '#ff2b38');
              } else if (nextMove === 'fire_sweep_180') {
                e.perilousWarning = false;
                e.stateTimer = 0.56;
                this.sound.playTelegraphGlint();
              } else {
                e.perilousWarning = false;
                e.stateTimer = 0.52;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * 92;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
          if (this.zone3FogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const isActiveTurn = Boolean(e.phase2Triggered) || this.duoAggroTurn === e.type;
            if (!isActiveTurn && absDx > 95) {
              // Off-turn twin circles warily at mid distance to prevent unfair simultaneous spam
              e.state = 'chase';
              const desiredDist = e.type === 'ma_dien' ? 165 : 140;
              e.vx = absDx < desiredDist ? -e.facing * 42 : e.facing * 48;
            } else {
              const moves: BossMoveType[] =
                e.type === 'nguu_dau'
                  ? e.phase2Triggered
                    ? ['axe_slam', 'black_lightning_throw', 'axe_shockwave', 'perilous_charge']
                    : ['axe_slam', 'axe_shockwave', 'black_lightning_throw', 'perilous_charge']
                  : e.phase2Triggered
                    ? ['spear_lunge', 'black_lightning_throw', 'sky_lightning_pillar', 'flank_dash']
                    : ['spear_lunge', 'chain_pull', 'black_lightning_throw', 'flank_dash'];
              let nextMove = moves[e.attackIndex % moves.length];
              // Mã Diện punishes players lingering mid-air with Sky Lightning Pillars!
              if (e.type === 'ma_dien' && !p.onGround && absDx < 290 && this.skyPillars.length === 0) {
                nextMove = 'sky_lightning_pillar';
              }
              const triggerDist =
                nextMove === 'black_lightning_throw' || nextMove === 'sky_lightning_pillar'
                  ? 320
                  : nextMove === 'chain_pull' || nextMove === 'axe_shockwave'
                    ? 240
                    : nextMove === 'perilous_charge' || nextMove === 'flank_dash'
                      ? 175
                      : 84;

              if (absDx <= triggerDist) {
                e.bossMove = nextMove;
                e.state = 'windup';
                e.vx = 0;
                if (nextMove === 'black_lightning_throw' || nextMove === 'perilous_charge') {
                  e.perilousWarning = true;
                  e.stateTimer = (nextMove === 'black_lightning_throw' ? 0.9 : 0.72) / bossSpd;
                  this.sound.playPerilousWarning();
                  this.spawnFloatingText(
                    exCenter,
                    e.y - 26,
                    nextMove === 'black_lightning_throw'
                      ? '危 TRIỆU HỒI LÔI PHẠT THIÊN GIÁNG!'
                      : '危 XUNG PHONG!',
                    '#ff3845',
                  );
                } else {
                  e.perilousWarning = false;
                  e.stateTimer = (nextMove === 'sky_lightning_pillar' ? 0.44 : 0.5) / bossSpd;
                  this.sound.playTelegraphGlint();
                }
              } else {
                e.state = 'chase';
                const chaseSpeed = (e.type === 'ma_dien' ? 92 : 70) * bossSpd;
                e.vx = e.facing * chaseSpeed;
              }
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'manh_ba') {
          // Mini-Boss: Mạnh Bà (Biến Dị) — 4 rotating main moves + Estus Punish Lunge + Phase 2 Enrage!
          if (this.fogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = ['ladle_combo', 'soup_splash', 'spirit_orbs', 'perilous_spin'];
            const nextMove = moves[e.attackIndex % 4];
            const triggerDist =
              nextMove === 'ladle_combo'
                ? 62
                : nextMove === 'perilous_spin'
                  ? 150
                  : nextMove === 'spirit_orbs'
                    ? 210
                    : 205;

            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.state = 'windup';
              e.vx = 0;
              if (nextMove === 'perilous_spin') {
                e.perilousWarning = true;
                e.stateTimer = 0.76 / bossSpd;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 24, '危 XOAY VẠC ĐỘC!', '#ff3845');
              } else if (nextMove === 'spirit_orbs') {
                e.perilousWarning = false;
                e.stateTimer = 0.62 / bossSpd;
                this.sound.playTelegraphGlint();
              } else if (nextMove === 'soup_splash') {
                e.perilousWarning = false;
                e.stateTimer = 0.54 / bossSpd;
                this.sound.playTelegraphGlint();
              } else {
                e.perilousWarning = false;
                e.stateTimer = 0.44 / bossSpd;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * (e.phase2Triggered ? 70 : 58);
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'ly_thiet_y') {
          if (this.lyThietYFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = [
              'lty_mace_combo',
              'lty_shield_guard',
              'lty_shield_bash',
              'lty_fire_slam',
            ];
            const nextMove = moves[e.attackIndex % moves.length];
            const triggerDist =
              nextMove === 'lty_shield_bash'
                ? 175
                : nextMove === 'lty_fire_slam'
                  ? 165
                  : nextMove === 'lty_shield_guard'
                    ? 115
                    : 80;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.vx = 0;
              if (nextMove === 'lty_shield_guard') {
                e.state = 'guard';
                e.stateTimer = (e.phase2Triggered ? 0.95 : 1.15) / bossSpd;
                e.perilousWarning = false;
                this.spawnFloatingText(exCenter, e.y - 24, 'THIẾT THUẪN THỦ THẾ!', '#f59e0b');
              } else if (nextMove === 'lty_fire_slam') {
                e.state = 'windup';
                e.stateTimer = 0.62 / bossSpd;
                e.perilousWarning = true;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 26, '危 HỎA CHẤN ĐỊA!', '#fb923c');
              } else if (nextMove === 'lty_shield_bash') {
                e.state = 'windup';
                e.stateTimer = 0.46 / bossSpd;
                e.perilousWarning = false;
                this.sound.playTelegraphGlint();
              } else {
                e.state = 'windup';
                e.stateTimer = 0.42 / bossSpd;
                e.perilousWarning = false;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * (e.phase2Triggered ? 82 : 68);
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'oan_hon_kiem_si') {
          if (absDx < 320 && absDy < 95 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const wantDash = e.attackIndex % 2 === 1 && absDx >= 65 && absDx <= 165;
            if (wantDash) {
              e.bossMove = 'duelist_dash_slash';
              e.comboSwingIndex = 0;
              e.state = 'windup';
              e.stateTimer = 0.36;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else if (absDx < 58) {
              e.bossMove = 'duelist_combo';
              e.comboSwingIndex = 0;
              e.state = 'windup';
              e.stateTimer = 0.32;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 108;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'linh_gac_lang_mo') {
          if (absDx < 250 && absDy < 75 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 56) {
              e.state = 'windup';
              e.stateTimer = 0.48;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 58;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 28;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'vong_hon') {
          if (absDx < 175 && absDy < 55 && p.action !== 'dead') {
            e.state = 'chase';
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 34) {
              e.state = 'windup';
              e.stateTimer = 0.52;
              this.sound.playTelegraphGlint();
            } else {
              e.vx = e.facing * 42;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 24;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'quy_sai' || e.type === 'quy_sai_hac_am') {
          if (absDx < 250 && absDy < 75 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < (e.type === 'quy_sai_hac_am' ? 54 : 46)) {
              e.state = 'windup';
              e.attackIndex = 0;
              e.stateTimer = e.type === 'quy_sai_hac_am' ? 0.48 : 0.56;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'guard';
              e.vx = e.facing * (e.type === 'quy_sai_hac_am' ? 62 : 52);
            }
          } else {
            e.state = 'guard';
            e.vx = 0;
          }
        } else if (e.type === 'thach_binh') {
          if (e.ambushHidden) {
            e.vx = 0;
            e.state = 'guard';
            if (absDx <= 135 && absDy < 85 && p.action !== 'dead') {
              e.ambushHidden = false;
              e.facing = dx >= 0 ? 1 : -1;
              e.state = 'chase';
              this.sound.playGateOpen();
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
              this.spawnFloatingText(exCenter, e.y - 16, 'THẠCH BINH THỨC TỈNH!', '#94a3b8');
              for (let k = 0; k < 10; k++) {
                this.spawnParticle(
                  exCenter + (Math.random() - 0.5) * 20,
                  e.y + e.h - 2,
                  (Math.random() - 0.5) * 65,
                  -35 - Math.random() * 45,
                  0.36,
                  2,
                  '#94a3b8',
                  150,
                  'dust',
                );
              }
            }
          } else if (absDx < 260 && absDy < 95 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 58) {
              e.state = 'windup';
              e.stateTimer = 0.56;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 54;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 22;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'son_yeu_gio_den') {
          const hoverY = e.spawnY + Math.sin(e.animTime * 4.2) * 10;
          if (absDx < 245 && absDy < 145 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const targetY = p.y - 6;
            e.y += Math.sign(targetY - e.y) * Math.min(Math.abs(targetY - e.y), 62 * actDt);
            if (absDx < 52 && Math.abs(e.y - p.y) < 34) {
              e.state = 'windup';
              e.stateTimer = 0.42;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 94;
            }
          } else {
            e.state = 'patrol';
            e.y += (hoverY - e.y) * Math.min(1, actDt * 4);
            e.vx = e.facing * 38;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'dao_si_sa_doa') {
          if (absDx < 290 && absDy < 140 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 66) {
              e.state = 'chase';
              e.vx = -e.facing * 45;
            } else if (absDx < 265) {
              e.state = 'windup';
              e.stateTimer = 0.62;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 44;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'hac_linh_lang') {
          if (absDx < 270 && absDy < 95 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 58) {
              e.attackIndex = 0;
              e.state = 'windup';
              e.stateTimer = 0.34;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else if (absDx >= 68 && absDx <= 165) {
              e.attackIndex = 1;
              e.state = 'windup';
              e.stateTimer = 0.38;
              e.vx = 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.vx = e.facing * 170;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 56;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'hac_thach_dai_tuong') {
          if (this.hacThachFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = [
              'htdt_stone_sweep',
              'htdt_earth_stomp',
              'htdt_mountain_charge',
            ];
            let nextMove = moves[e.attackIndex % moves.length];
            if (absDx > 165 && nextMove === 'htdt_stone_sweep') {
              nextMove = 'htdt_mountain_charge';
            }
            const triggerDist =
              nextMove === 'htdt_mountain_charge'
                ? 360
                : nextMove === 'htdt_earth_stomp'
                  ? 185
                  : 86;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'htdt_mountain_charge') {
                e.perilousWarning = true;
                e.stateTimer = 0.62;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 28, '危 SƠN THẠCH XUNG PHONG!', '#c084fc');
              } else if (nextMove === 'htdt_earth_stomp') {
                e.perilousWarning = true;
                e.stateTimer = 0.62;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 28, '危 ĐỊA CHẤN THẠCH LẠC!', '#f59e0b');
              } else {
                e.perilousWarning = false;
                e.stateTimer = 0.46;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * 72;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'tan_quan_hoa_mai') {
          if (absDx < 320 && absDy < 140 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            e.vx = 0;
            e.state = 'windup';
            e.stateTimer = 0.72;
            e.flintSparkTimer = 0.72;
            this.sound.playTelegraphGlint();
          } else {
            e.flintSparkTimer = 0;
            e.state = 'patrol';
            e.vx = e.facing * 30;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'thiet_giap_cam_ve') {
          if (absDx < 270 && absDy < 90 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 58) {
              e.state = 'windup';
              e.stateTimer = 0.48;
              e.shieldBlockActive = e.attackIndex === 0;
              this.sound.playTelegraphGlint();
            } else {
              e.state = 'chase';
              e.shieldBlockActive = true;
              e.vx = e.facing * 48;
            }
          } else {
            e.state = 'patrol';
            e.shieldBlockActive = true;
            e.vx = e.facing * 26;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        } else if (e.type === 'phao_thu_sa_doa') {
          if (absDx < 420 && absDy < 230 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            e.vx = 0;
            e.state = 'windup';
            e.stateTimer = 0.92;
            this.sound.playTelegraphGlint();
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'doi_truong_hoa_mai') {
          if (this.doiTruongFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = ['dthm_volley', 'dthm_clay_bomb', 'dthm_bayonet_slash'];
            let nextMove = moves[e.attackIndex % moves.length];
            if (absDx > 115 && nextMove === 'dthm_bayonet_slash') {
              nextMove = 'dthm_volley';
            }
            const triggerDist = nextMove === 'dthm_bayonet_slash' ? 105 : 390;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'dthm_volley') {
                e.perilousWarning = false;
                e.stateTimer = 0.56;
                e.flintSparkTimer = 0.56;
                this.sound.playTelegraphGlint();
              } else if (nextMove === 'dthm_clay_bomb') {
                e.perilousWarning = false;
                e.stateTimer = 0.58;
                this.sound.playTelegraphGlint();
              } else {
                e.perilousWarning = false;
                e.stateTimer = 0.42;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * 78;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'thiet_giap_thu_thanh') {
          if (this.thietGiapFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = ['tgtt_shield_charge', 'tgtt_halberd_sweep', 'tgtt_iron_slam'];
            let nextMove = moves[e.attackIndex % moves.length];
            if (absDx > 140 && nextMove === 'tgtt_halberd_sweep') {
              nextMove = 'tgtt_shield_charge';
            }
            const triggerDist =
              nextMove === 'tgtt_shield_charge' ? 350 : nextMove === 'tgtt_iron_slam' ? 190 : 108;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'tgtt_shield_charge') {
                e.perilousWarning = true;
                e.shieldBlockActive = true;
                e.stateTimer = 0.58;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 28, '危 THIẾT THUẪN XUNG PHONG!', '#f59e0b');
              } else if (nextMove === 'tgtt_iron_slam') {
                e.perilousWarning = true;
                e.stateTimer = 0.58;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 28, '危 THIẾT KÍCH TRẤN ĐỊA!', '#fb923c');
              } else {
                e.perilousWarning = false;
                e.stateTimer = 0.44;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.shieldBlockActive = true;
              e.vx = e.facing * 64;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'le_thanh_ha') {
          if (e.duelSparring && !e.duelYielded && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const moves: BossMoveType[] = ['lth_dual_flash', 'lth_iaijutsu_dash', 'lth_blossom_cross'];
            let nextMove = moves[e.attackIndex % moves.length];
            if (absDx > 120 && nextMove === 'lth_dual_flash') {
              nextMove = absDx > 210 ? 'lth_iaijutsu_dash' : 'lth_blossom_cross';
            }
            const triggerDist =
              nextMove === 'lth_iaijutsu_dash' ? 320 : nextMove === 'lth_blossom_cross' ? 270 : 105;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.vx = 0;
              e.state = 'windup';
              if (nextMove === 'lth_iaijutsu_dash') {
                e.perilousWarning = true;
                e.stateTimer = 0.48;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(exCenter, e.y - 26, '危 HOA LẠC NHẤT THIỂM!', '#fda4af');
              } else {
                e.perilousWarning = false;
                e.stateTimer = nextMove === 'lth_blossom_cross' ? 0.44 : 0.34;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * 135;
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else if (e.type === 'son_tinh') {
          if (this.sonTinhFogGatesActive && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            const phase1Moves: BossMoveType[] = [
              'st_tan_vien_combo',
              'st_stone_pillars',
              'st_meteor_boulder',
              'st_earth_rend',
            ];
            const phase2Moves: BossMoveType[] = [
              'st_black_thunder_wrath',
              'st_tan_vien_combo',
              'st_tam_linh_phantoms',
              'st_stone_pillars',
              'st_headwater_vortex',
              'st_meteor_boulder',
              'st_heaven_sunder',
              'st_earth_rend',
            ];
            const pool = e.phase2Triggered ? phase2Moves : phase1Moves;
            const nextMove = pool[e.attackIndex % pool.length];
            const triggerDist = nextMove === 'st_tan_vien_combo' ? 115 : 520;
            if (absDx <= triggerDist) {
              e.bossMove = nextMove;
              e.comboSwingIndex = 0;
              e.vx = 0;
              e.state = 'windup';
              if (
                nextMove === 'st_black_thunder_wrath' ||
                nextMove === 'st_headwater_vortex' ||
                nextMove === 'st_heaven_sunder'
              ) {
                e.perilousWarning = true;
                e.stateTimer = 0.68 / bossSpd;
                this.sound.playPerilousWarning();
                this.spawnFloatingText(
                  exCenter,
                  e.y - 34,
                  nextMove === 'st_headwater_vortex'
                    ? '危 ĐẦU NGUỒN CUỒNG LỐC!'
                    : nextMove === 'st_heaven_sunder'
                      ? '危 THIÊN ĐỊA PHÂN TRANH!'
                      : '危 HẮC LÔI TẢN VIÊN!',
                  '#c084fc',
                );
              } else {
                e.perilousWarning = false;
                e.stateTimer =
                  (nextMove === 'st_tan_vien_combo'
                    ? 0.42
                    : nextMove === 'st_stone_pillars'
                      ? 0.54
                      : 0.5) / bossSpd;
                this.sound.playTelegraphGlint();
              }
            } else {
              e.state = 'chase';
              e.vx = e.facing * (e.phase2Triggered ? 96 : 76);
            }
          } else {
            e.state = 'idle';
            e.vx = 0;
          }
        } else {
          // Oán Hồn Sông Cạn
          e.y = e.spawnY + Math.sin(e.animTime * 3.2) * 8;
          if (absDx < 200 && p.action !== 'dead') {
            e.facing = dx >= 0 ? 1 : -1;
            if (absDx < 66 && absDx > 24) {
              e.state = 'windup';
              e.stateTimer = 0.46;
              this.sound.playTelegraphGlint();
            } else if (absDx <= 24) {
              e.vx = -e.facing * 46;
            } else {
              e.vx = e.facing * 56;
            }
          } else {
            e.state = 'patrol';
            e.vx = e.facing * 30;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
        }
      }

      e.x += e.vx * actDt;
      const isElevatedLedge =
        e.type === 'cung_thu' ||
        e.type === 'cung_thu_lua_den' ||
        e.type === 'phu_thuy_suong_mu' ||
        e.type === 'xa_thu_ngon_coc' ||
        e.type === 'phao_thu_sa_doa' ||
        e.mapId === 'watchtower' ||
        (e.mapId === 'act3_ngoai_vi' && e.spawnY < ACT3_Z2_FLOOR_Y - 35) ||
        (e.mapId === 'act2_tram_thuy' && e.spawnY < GROUND_Y - 35) ||
        (e.mapId === 'act2_bach_dang' && e.spawnY < ACT2_Z3_SWAMP_FLOOR_Y - 35) ||
        (e.mapId === 'act2_rung_thieng' && e.spawnY < ACT2_Z4_FLOOR_Y - 35) ||
        (e.mapId === 'crypt' && e.spawnY < CRYPT_FLOOR_Y - 40) ||
        (e.spawnY > 1400 && e.type !== 'huyet_ma');
      const leashPad = isElevatedLedge ? 6 : 80;
      const maxRight =
        e.mapId === 'act2_tan_vien'
          ? Math.min(e.patrolMaxX + leashPad, ACT2_SANCTUARY_START_X - 44)
          : e.patrolMaxX + leashPad;
      e.x = Math.max(e.patrolMinX - leashPad, Math.min(maxRight, e.x));
      if (e.aerialLeap) {
        // Vertical arc controlled directly by active parabolic leap-slam
      } else if (e.type === 'phu_thuy_suong_mu') {
        e.y = e.spawnY + Math.sin(this.elapsedTime * 2.8 + e.animTime) * 4;
      } else if (e.type === 'thuy_tinh' && (e.aerialPhase ?? 0) > 0) {
        e.y = 112 + Math.sin(this.elapsedTime * 5.2) * 4;
      } else if (e.type === 'son_tinh' && e.sonTinhPose === 'hover_vortex') {
        // Floating during st_headwater_vortex
      } else if (e.type === 'son_yeu_gio_den') {
        // Flying mountain spirit controls its own Y
      } else if (e.mapId === 'act2_dinh_tan_vien' && !e.isBoss) {
        const footCenterX = e.x + e.w * 0.5;
        let bestTopY: number | null = null;
        let bestDiff = 36;
        for (const plat of ACT2_Z5_PLATFORMS) {
          if (plat.kind !== 'ground' && !(plat.kind === 'stone' && plat.h >= 24)) continue;
          if (footCenterX < plat.x || footCenterX > plat.x + plat.w) continue;
          const diff = Math.abs(plat.y - (e.y + e.h));
          if (diff <= bestDiff) {
            bestDiff = diff;
            bestTopY = plat.y;
          }
        }
        e.y = bestTopY !== null ? bestTopY - e.h : e.spawnY;
      } else if (e.mapId === 'act3_thon_nho' && !e.isBoss) {
        const footCenterX = e.x + e.w * 0.5;
        let bestTopY: number | null = null;
        let bestDiff = 36;
        for (const plat of ACT3_Z1_PLATFORMS) {
          if (plat.kind !== 'ground' && !(plat.kind === 'stone' && plat.h >= 24)) continue;
          if (footCenterX < plat.x || footCenterX > plat.x + plat.w) continue;
          const diff = Math.abs(plat.y - (e.y + e.h));
          if (diff <= bestDiff) {
            bestDiff = diff;
            bestTopY = plat.y;
          }
        }
        e.y = bestTopY !== null ? bestTopY - e.h : e.spawnY;
      } else if (e.mapId === 'act3_ngoai_vi' && !e.isBoss && e.spawnY >= ACT3_Z2_FLOOR_Y - 35) {
        const footCenterX = e.x + e.w * 0.5;
        let bestTopY: number | null = null;
        let bestDiff = 40;
        for (const plat of ACT3_Z2_PLATFORMS) {
          if (plat.kind !== 'ground') continue;
          if (footCenterX < plat.x || footCenterX > plat.x + plat.w) continue;
          const diff = Math.abs(plat.y - (e.y + e.h));
          if (diff <= bestDiff) {
            bestDiff = diff;
            bestTopY = plat.y;
          }
        }
        e.y = bestTopY !== null ? bestTopY - e.h : e.spawnY;
      } else if (e.type !== 'oan_hon') {
        e.y = e.spawnY;
      }
    }
  }

  private isBossEngaged(e: EnemyEntity, absDx: number, absDy: number): boolean {
    const p = this.player;
    if (e.type === 'manh_ba') return this.fogGatesActive;
    if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
      return this.zone3FogGatesActive && (Boolean(e.phase2Triggered) || this.duoAggroTurn === e.type);
    }
    if (e.type === 'huyet_ma') {
      return (
        absDx < 460 &&
        absDy < 190 &&
        p.x >= HUYET_MA_ARENA_MIN_X - 40 &&
        p.x <= HUYET_MA_ARENA_MAX_X + 40
      );
    }
    if (e.type === 'tran_hac_thuy') return absDx < 420 && absDy < 160;
    if (e.type === 'thuy_tinh') return this.thuyTinhFogGatesActive;
    if (e.type === 'mac_thanh_am') return this.thachCamFogGatesActive;
    if (e.type === 'chu_xich_viem') return this.chuXichViemFogGatesActive;
    if (e.type === 'ly_thiet_y') return this.lyThietYFogGatesActive;
    if (e.type === 'moc_vuong') return this.mocVuongFogGatesActive;
    if (e.type === 'hac_thach_dai_tuong') return this.hacThachFogGatesActive;
    if (e.type === 'son_tinh') return this.sonTinhFogGatesActive;
    if (e.type === 'doi_truong_hoa_mai') return this.doiTruongFogGatesActive;
    if (e.type === 'thiet_giap_thu_thanh') return this.thietGiapFogGatesActive;
    if (e.type === 'le_thanh_ha') return Boolean(e.duelSparring && !e.duelYielded);
    return false;
  }

  private spawnBossMovePixelFx(e: EnemyEntity): void {
    if (e.mapId !== this.currentMap) return;
    const cx = e.x + e.w * 0.5;
    const fy = e.y + e.h;
    const flip = e.facing === -1;
    const mv = e.bossMove;

    switch (e.type) {
      case 'manh_ba':
        if (mv === 'spirit_orbs' || mv === 'perilous_spin' || mv === 'manh_ba_mist_blink') {
          vfxManager.spawn('manh_ba_soul_burst', cx, fy, { flip, scale: 1.0 });
        } else {
          vfxManager.spawn('manh_ba_curse', cx + e.facing * 10, fy, { flip, scale: 1.0 });
        }
        break;
      case 'huyet_ma':
        if (mv === 'fire_sweep_180' || mv === 'flame_dash' || mv === 'huyet_ma_phantom_charge') {
          vfxManager.spawn('huyet_ma_fire_ring', cx, fy, { flip, scale: 1.0 });
        } else {
          vfxManager.spawn('huyet_ma_cleave', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        }
        break;
      case 'nguu_dau':
      case 'ma_dien':
        if (
          mv === 'axe_shockwave' ||
          mv === 'duo_aerial_slam' ||
          mv === 'sky_lightning_pillar'
        ) {
          vfxManager.spawn('nguu_ma_ground_slam', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        } else {
          vfxManager.spawn('nguu_ma_chain_reap', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        }
        break;
      case 'tran_hac_thuy':
        if (mv === 'tran_tidal_surge') {
          vfxManager.spawn('tran_tidal_surge', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        } else {
          vfxManager.spawn('tran_water_slash', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        }
        break;
      case 'thuy_tinh':
        if (
          mv === 'thuy_tinh_storm_lightning' ||
          mv === 'thuy_tinh_beam' ||
          mv === 'thuy_tinh_meteor_rain'
        ) {
          vfxManager.spawn('thuy_tinh_lightning', cx + e.facing * 18, fy, { flip, scale: 1.05 });
        } else if (
          mv === 'thuy_tinh_tsunami' ||
          mv === 'thuy_tinh_wave_rocket' ||
          mv === 'thuy_tinh_sky_slam'
        ) {
          vfxManager.spawn('thuy_tinh_tsunami', cx + e.facing * 16, fy, { flip, scale: 1.0 });
        } else {
          vfxManager.spawn('thuy_tinh_trident_cleave', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        }
        break;
      case 'mac_thanh_am':
        if (mv === 'mac_aerial_sonic_slam' || mv === 'mac_sonic_dash') {
          vfxManager.spawn('mac_stone_spike', cx + e.facing * 16, fy, { flip, scale: 1.0 });
        } else {
          vfxManager.spawn('mac_sonic_ring', cx, fy, { flip, scale: 1.05 });
        }
        break;
      case 'chu_xich_viem':
        if (mv === 'cxv_ember_dash' || mv === 'cxv_aerial_fire_slam') {
          vfxManager.spawn('chu_fire_vortex', cx + e.facing * 12, fy, { flip, scale: 1.0 });
        } else {
          vfxManager.spawn('huyet_ma_fire_ring', cx, fy, { flip, scale: 1.0 });
        }
        break;
      case 'ly_thiet_y':
        if (mv === 'lty_fire_slam' || mv === 'lty_aerial_fire_slam') {
          vfxManager.spawn('ly_furnace_slam', cx + e.facing * 10, fy, { flip, scale: 1.05 });
        } else {
          vfxManager.spawn('ly_molten_cleave', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        }
        break;
      case 'moc_vuong':
        if (mv === 'mv_erupt_roots' || mv === 'mv_canopy_vines' || mv === 'mv_vine_frenzy' || mv === 'mv_sky_root_slam') {
          vfxManager.spawn('moc_root_eruption', cx + e.facing * 16, fy, { flip, scale: 1.05 });
        } else {
          vfxManager.spawn('moc_leaf_vortex', cx + e.facing * 10, fy, { flip, scale: 1.05 });
        }
        break;
      case 'hac_thach_dai_tuong':
        if (mv === 'htdt_earth_stomp') {
          this.spawnBossVfx('htdt_earth_stomp', cx, fy, { flip, scale: 1.1 });
        } else if (mv === 'htdt_mountain_charge') {
          this.spawnBossVfx('htdt_mountain_charge', cx + e.facing * 10, fy, { flip, scale: 1.05 });
        } else {
          this.spawnBossVfx('htdt_stone_sweep', cx + e.facing * 14, fy, { flip, scale: 1.05 });
        }
        break;
      case 'son_tinh':
        if (
          mv === 'st_stone_pillars' ||
          mv === 'st_meteor_boulder' ||
          mv === 'st_earth_rend' ||
          mv === 'st_black_thunder_wrath' ||
          mv === 'st_tam_linh_phantoms' ||
          mv === 'st_headwater_vortex' ||
          mv === 'st_heaven_sunder'
        ) {
          this.spawnBossVfx(mv, cx + e.facing * 10, fy, { flip, scale: 1.1 });
        } else {
          this.spawnBossVfx('st_tan_vien_combo', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        }
        break;
      case 'doi_truong_hoa_mai':
        if (mv === 'dthm_bayonet_slash') {
          this.spawnBossVfx('dthm_bayonet_arc', cx + e.facing * 14, fy, { flip, scale: 1.05 });
        } else if (mv === 'dthm_volley') {
          this.spawnBossVfx('flint_muzzle_flash', cx + e.facing * 15, fy - e.h * 0.5, { flip, scale: 1.05 });
        }
        break;
      case 'thiet_giap_thu_thanh':
        if (mv === 'tgtt_shield_charge') {
          this.spawnBossVfx('tgtt_shield_ram', cx + e.facing * 14, fy, { flip, scale: 1.1 });
        } else if (mv === 'tgtt_iron_slam') {
          this.spawnBossVfx('tgtt_iron_slam_quake', cx, fy, { flip, scale: 1.15 });
        } else {
          this.spawnBossVfx('tgtt_halberd_cleave', cx + e.facing * 16, fy, { flip, scale: 1.1 });
        }
        break;
      case 'le_thanh_ha':
        if (mv === 'lth_iaijutsu_dash') {
          this.spawnBossVfx('lth_petal_dash', cx + e.facing * 10, fy, { flip, scale: 1.1 });
        } else {
          this.spawnBossVfx('lth_dual_slash', cx + e.facing * 12, fy, { flip, scale: 1.05 });
        }
        break;
      default:
        break;
    }
  }

  private tryTriggerBossGapCloser(
    e: EnemyEntity,
    dx: number,
    absDx: number,
    absDy: number,
    exCenter: number,
    _pxCenter: number,
    bossSpd: number,
  ): boolean {
    if ((e.gapCloserCooldown ?? 0) > 0) return false;
    if (!this.isBossEngaged(e, absDx, absDy)) return false;

    const isPunish = this.playerPunishSignalTimer > 0 && absDx > 135;
    const isLongRange = absDx > 280;
    if (!isPunish && !isLongRange) return false;

    e.facing = dx >= 0 ? 1 : -1;
    e.vx = 0;
    e.comboSwingIndex = 0;

    let move: BossMoveType | null = null;
    let label = '';
    let color = '#fb923c';
    let windup = 0.48;
    let perilous = false;

    if (e.type === 'manh_ba') {
      move = 'manh_ba_mist_blink';
      label = isPunish ? '危 ẢNH VỤ TRUY HỒN!' : 'ẢNH VỤ ĐỘT KÍCH!';
      color = '#57e3a6';
      windup = 0.42;
      perilous = isPunish;
    } else if (e.type === 'huyet_ma') {
      move = 'huyet_ma_phantom_charge';
      label = '危 HUYẾT ẢNH XUNG PHONG!';
      color = '#ff3845';
      windup = 0.44;
      perilous = true;
    } else if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
      move = 'duo_aerial_slam';
      label = e.type === 'nguu_dau' ? '危 THIÊN PHỦ GIÁNG ĐỊA!' : '危 LÔI THƯƠNG KHÔNG KÍCH!';
      color = '#c084fc';
      windup = 0.48;
      perilous = true;
    } else if (e.type === 'tran_hac_thuy') {
      move = 'tran_tidal_surge';
      label = 'TRÀO LƯU ĐOẠT MỆNH!';
      color = '#38bdf8';
      windup = 0.36;
      perilous = false;
    } else if (e.type === 'thuy_tinh') {
      const useLeap = e.phase2Triggered || absDx > 315 || Math.random() < 0.55;
      move = useLeap ? 'thuy_tinh_sky_slam' : 'thuy_tinh_wave_rocket';
      label = useLeap ? '危 LONG VƯƠNG GIÁNG THỦY!' : 'HẮC THỦY XUNG KÍCH!';
      color = '#38bdf8';
      windup = useLeap ? 0.5 : 0.38;
      perilous = useLeap;
    } else if (e.type === 'mac_thanh_am') {
      const useLeap = e.phase2Triggered || Math.random() < 0.5;
      move = useLeap ? 'mac_aerial_sonic_slam' : 'mac_sonic_dash';
      label = useLeap ? '危 KHÔNG CHẤN THẠCH CẦM!' : 'ÂM ẢNH THUẤN DI!';
      color = '#fde047';
      windup = useLeap ? 0.46 : 0.34;
      perilous = useLeap;
    } else if (e.type === 'chu_xich_viem') {
      move = 'cxv_aerial_fire_slam';
      label = '危 XÍCH VIÊM GIÁNG THIÊN!';
      color = '#fb923c';
      windup = 0.48;
      perilous = true;
    } else if (e.type === 'ly_thiet_y') {
      move = 'lty_aerial_fire_slam';
      label = '危 THIẾT CHÙY VẪN THẠCH!';
      color = '#f59e0b';
      windup = 0.5;
      perilous = true;
    } else if (e.type === 'moc_vuong') {
      const useLeap = e.phase2Triggered || absDx > 320 || Math.random() < 0.55;
      move = useLeap ? 'mv_sky_root_slam' : 'mv_root_catapult';
      label = useLeap ? '危 CỔ MỘC GIÁNG THẾ!' : 'RỄ CỔ ĐỘT KÍCH!';
      color = '#4ade80';
      windup = useLeap ? 0.54 : 0.44;
      perilous = useLeap;
    } else if (e.type === 'son_tinh' && e.phase2Triggered) {
      move = 'st_heaven_sunder';
      label = '危 THIÊN ĐỊA PHÂN TRANH!';
      color = '#c084fc';
      windup = 0.54;
      perilous = true;
    }

    if (!move) return false;
    e.bossMove = move;
    e.state = 'windup';
    e.stateTimer = windup / bossSpd;
    e.perilousWarning = perilous;
    e.gapCloserCooldown = isPunish ? 3.2 : 4.4;
    if (perilous) {
      this.sound.playPerilousWarning();
    } else {
      this.sound.playTelegraphGlint();
    }
    this.spawnFloatingText(exCenter, e.y - 28, label, color);
    return true;
  }

  private beginBossGapCloserAttack(e: EnemyEntity, pxCenter: number): boolean {
    const m = e.bossMove;
    if (
      m === 'manh_ba_mist_blink' ||
      m === 'huyet_ma_phantom_charge' ||
      m === 'tran_tidal_surge' ||
      m === 'thuy_tinh_wave_rocket' ||
      m === 'mac_sonic_dash' ||
      m === 'mv_root_catapult'
    ) {
      e.stateTimer =
        m === 'manh_ba_mist_blink' || m === 'mac_sonic_dash' || m === 'tran_tidal_surge'
          ? 0.42
          : 0.52;
      e.vx = e.facing * 325;
      this.sound.playSlash(3);
      for (let k = 0; k < 10; k++) {
        this.spawnParticle(
          e.x + e.w / 2,
          e.y + e.h * 0.5,
          -e.facing * (35 + Math.random() * 65),
          -20 - Math.random() * 35,
          0.32,
          2,
          m === 'huyet_ma_phantom_charge' ? '#ff4500' : '#fde047',
          40,
          'spark',
        );
      }
      return true;
    }

    if (
      m === 'duo_aerial_slam' ||
      m === 'thuy_tinh_sky_slam' ||
      m === 'mac_aerial_sonic_slam' ||
      m === 'cxv_aerial_fire_slam' ||
      m === 'lty_aerial_fire_slam' ||
      m === 'mv_sky_root_slam' ||
      m === 'st_heaven_sunder'
    ) {
      const targetX =
        m === 'st_heaven_sunder'
          ? (ACT2_Z5_ARENA_LEFT_X + ACT2_Z5_ARENA_RIGHT_X) * 0.5
          : Math.max(e.patrolMinX + 18, Math.min(e.patrolMaxX - 18, pxCenter));
      const duration =
        m === 'st_heaven_sunder'
          ? 0.7
          : m === 'mv_sky_root_slam'
            ? 0.64
            : m === 'thuy_tinh_sky_slam'
              ? 0.6
              : 0.56;
      const arcHeight =
        m === 'st_heaven_sunder'
          ? 148
          : m === 'mv_sky_root_slam' || m === 'thuy_tinh_sky_slam'
            ? 122
            : 108;
      const radius =
        m === 'st_heaven_sunder'
          ? 92
          : m === 'mv_sky_root_slam'
            ? 76
            : m === 'thuy_tinh_sky_slam'
              ? 68
              : 58;
      const ringColor =
        m === 'st_heaven_sunder'
          ? '#a855f7'
          : m === 'thuy_tinh_sky_slam'
            ? '#38bdf8'
          : m === 'mac_aerial_sonic_slam'
            ? '#fde047'
            : m === 'duo_aerial_slam'
              ? '#c084fc'
              : m === 'mv_sky_root_slam'
                ? '#4ade80'
                : '#fb923c';
      e.aerialLeap = {
        startX: e.x,
        targetX,
        startY: e.spawnY,
        peakHeight: arcHeight,
        duration,
        elapsed: 0,
        radius,
        color: ringColor,
        slammed: false,
      };
      e.stateTimer = duration + 0.14;
      e.vx = 0;
      this.sound.playSlash(3);
      return true;
    }

    return false;
  }

  private resolveBossAerialLeapSlam(e: EnemyEntity) {
    const leap = e.aerialLeap;
    const cx = e.x + e.w / 2;
    const floorY = e.spawnY + e.h;
    const radius = leap ? leap.radius : 62;
    const ringColor = leap ? leap.color : '#fb923c';

    this.sound.playBossEnrage();
    this.shakeTrauma = Math.max(this.shakeTrauma, 0.72);
    for (let k = 0; k < 26; k++) {
      const ang = (Math.PI * k) / 25;
      const spd = 65 + Math.random() * 110;
      this.spawnParticle(
        cx + (Math.random() - 0.5) * 20,
        floorY - 4,
        Math.cos(ang) * spd * (k % 2 === 0 ? 1 : -1),
        -Math.abs(Math.sin(ang)) * spd - 20,
        0.48 + Math.random() * 0.2,
        3,
        k % 2 === 0 ? ringColor : '#fff7cc',
        160,
        'ember',
      );
    }

    // Dual directional ground shockwaves radiating outward on landing!
    if (e.bossMove === 'st_heaven_sunder') {
      this.spawnBossVfx('st_heaven_sunder', cx, floorY, { scale: 1.25 });
    }
    const projKind =
      e.bossMove === 'thuy_tinh_sky_slam'
        ? 'thuy_tinh_crescent'
        : e.bossMove === 'mac_aerial_sonic_slam'
          ? 'acoustic_quake_wave'
          : e.bossMove === 'st_heaven_sunder'
            ? 'stone_shockwave'
            : 'crimson_shockwave';
    for (const dir of [-1, 1] as const) {
      this.projectiles.push({
        id: `leap_wave_${this.projectileSeq++}`,
        kind: projKind,
        mapId: e.mapId,
        x: cx + dir * 16 - 12,
        y: floorY - 16,
        vx: dir * 205,
        vy: 0,
        w: 24,
        h: 16,
        damage: e.phase2Triggered ? 28 : 24,
        postureDamage: 24,
        reflected: false,
        ownerEnemyId: e.id,
        life: 1.35,
        maxLife: 1.35,
      });
    }

    if (e.bossMove === 'cxv_aerial_fire_slam' || e.bossMove === 'lty_aerial_fire_slam') {
      for (const offset of [-32, 0, 32]) {
        this.fireTrails.push({
          id: `leapfire_${this.projectileSeq++}`,
          x: cx + offset - 12,
          y: floorY,
          w: 24,
          life: 2.6,
          maxLife: 2.6,
          mapId: e.mapId,
        });
      }
    }

    // Direct landing impact check against companion
    if (
      this.activeCompanion &&
      this.activeCompanion.mapId === this.currentMap &&
      this.activeCompanion.state !== 'dissipating' &&
      this.activeCompanion.state !== 'summoning'
    ) {
      const cCx = this.activeCompanion.x + this.activeCompanion.w / 2;
      if (Math.abs(cCx - cx) <= radius && Math.abs(this.activeCompanion.y + this.activeCompanion.h - floorY) < 42) {
        this.damageCompanion(e.phase2Triggered ? 42 : 34, cCx >= cx ? 1 : -1, e);
      }
    }

    // Direct landing impact check against player (dodgeable via i-frames or jumping over slam!)
    const p = this.player;
    const pCx = p.x + p.w / 2;
    const inRadius = Math.abs(pCx - cx) <= radius && Math.abs(p.y + p.h - floorY) < 36;
    if (p.action !== 'dead' && inRadius && p.invulnTimer <= 0 && p.action !== 'dash') {
      const slamDmg = e.phase2Triggered ? 38 : 32;
      const knockDir = pCx >= cx ? 1 : -1;
      p.hp = Math.max(0, p.hp - slamDmg);
      p.invulnTimer = 0.55;
      p.hitFlashTimer = 0.22;
      p.vx = knockDir * 145;
      p.vy = -120;
      p.action = 'hurt';
      p.actionTimer = 0.28;
      this.sound.playFleshHit(true);
      this.spawnFloatingText(pCx, p.y - 14, `-${slamDmg}`, '#ff4d4d');
      if (p.hp <= 0) {
        this.triggerPlayerDeath();
      }
      this.pushHud();
    }
  }

  private spawnBossCrimsonShockwave(e: EnemyEntity) {
    const exCenter = e.x + e.w / 2;
    this.projectiles.push({
      id: `shock_${this.projectileSeq++}`,
      kind: 'crimson_shockwave',
      mapId: e.mapId,
      x: exCenter + e.facing * 18 - 14,
      y: GROUND_Y - 14,
      vx: e.facing * 195,
      vy: 0,
      w: 28,
      h: 14,
      damage: 22,
      postureDamage: 24,
      reflected: false,
      ownerEnemyId: e.id,
      life: 1.9,
      maxLife: 1.9,
    });
  }

  private updateProjectiles(dt: number) {
    const p = this.player;
    const mapW = getMapWidth(this.currentMap);
    const boundsY = getMapProjectileBoundsY(this.currentMap);
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      if (proj.mapId !== this.currentMap) {
        this.projectiles.splice(i, 1);
        continue;
      }
      proj.life -= dt;

      // Gentle homing steering for unreflected Mạnh Bà purple Spirit Wisps!
      if (proj.kind === 'spirit_wisp' && !proj.reflected && p.action !== 'dead') {
        const tx = p.x + p.w / 2 - (proj.x + proj.w / 2);
        const ty = p.y + p.h * 0.45 - (proj.y + proj.h / 2);
        const dist = Math.max(1, Math.hypot(tx, ty));
        const desiredVx = (tx / dist) * 86;
        const desiredVy = (ty / dist) * 86;
        proj.vx += (desiredVx - proj.vx) * Math.min(1, dt * 2.6);
        proj.vy += (desiredVy - proj.vy) * Math.min(1, dt * 2.6);
      }

      // Thủy Tinh suspended sky meteors hover with ground target warning, then plunge fast!
      if (proj.kind === 'thuy_tinh_meteor' && !proj.reflected) {
        if (proj.life <= 1.65 && proj.vy === 0) {
          proj.vy = 345;
          this.sound.playSoupSplash();
        }
      }

      if (proj.kind === 'ember_bomb') {
        proj.vy += 420 * dt;
      } else if (proj.gravity) {
        proj.vy += proj.gravity * dt;
      }
      proj.x += proj.vx * dt;
      proj.y += proj.vy * dt;

      if (
        proj.kind === 'ember_bomb' &&
        proj.vy > 0 &&
        proj.y + proj.h >= ACT2_Z4_FLOOR_Y
      ) {
        this.sound.playGunshot();
        this.fireTrails.push({
          id: `ebombtrail_${this.projectileSeq++}`,
          x: proj.x - 10,
          y: ACT2_Z4_FLOOR_Y,
          w: 30,
          life: 2.2,
          maxLife: 2.2,
          mapId: proj.mapId,
        });
        for (let k = 0; k < 12; k++) {
          this.spawnParticle(
            proj.x + proj.w / 2,
            ACT2_Z4_FLOOR_Y - 3,
            (Math.random() - 0.5) * 95,
            -35 - Math.random() * 65,
            0.38,
            2,
            k % 2 === 0 ? '#fb923c' : '#fef08a',
            140,
            'ember',
          );
        }
        this.projectiles.splice(i, 1);
        continue;
      }

      if (
        proj.kind === 'falling_branch' &&
        proj.vy > 0 &&
        proj.y + proj.h >= ACT2_Z4_FLOOR_Y
      ) {
        for (let k = 0; k < 10; k++) {
          this.spawnParticle(
            proj.x + proj.w / 2,
            ACT2_Z4_FLOOR_Y - 4,
            (Math.random() - 0.5) * 85,
            -30 - Math.random() * 55,
            0.35,
            2,
            k % 2 === 0 ? '#fb923c' : '#573620',
            160,
            'ember',
          );
        }
        this.projectiles.splice(i, 1);
        continue;
      }

      if (
        proj.kind === 'thuy_tinh_meteor' &&
        proj.vy > 0 &&
        proj.y + proj.h >= ACT2_Z3_ARENA_FLOOR_Y
      ) {
        this.spawnWaterSplash(proj.x + proj.w / 2, ACT2_Z3_WATER_SURFACE_Y, 1.35);
        this.projectiles.splice(i, 1);
        continue;
      }

      if (
        proj.kind === 'stone_boulder' &&
        proj.vy > 0 &&
        proj.y + proj.h >= ACT2_Z5_SUMMIT_Y
      ) {
        this.sound.playGateOpen();
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.48);
        const bx = proj.x + proj.w * 0.5;
        const shrapnelSpeeds = [
          { vx: -175, vy: -190 },
          { vx: -75, vy: -245 },
          { vx: 75, vy: -245 },
          { vx: 175, vy: -190 },
        ];
        for (const s of shrapnelSpeeds) {
          this.projectiles.push({
            id: `st_shrap_${this.projectileSeq++}`,
            kind: 'stone_shrapnel',
            mapId: proj.mapId,
            x: bx - 5,
            y: ACT2_Z5_SUMMIT_Y - 12,
            vx: s.vx,
            vy: s.vy,
            gravity: 420,
            w: 10,
            h: 10,
            damage: 18,
            postureDamage: 18,
            reflected: false,
            ownerEnemyId: proj.ownerEnemyId,
            life: 1.6,
            maxLife: 1.6,
          });
        }
        this.projectiles.splice(i, 1);
        continue;
      }

      if (
        (proj.kind === 'cannonball_explosive' || proj.kind === 'clay_bomb') &&
        proj.vy > 0 &&
        proj.mapId === 'act3_ngoai_vi'
      ) {
        let hitFloorY: number | null = null;
        for (const plat of ACT3_Z2_PLATFORMS) {
          if (plat.kind !== 'ground' && plat.kind !== 'stone') continue;
          if (proj.x + proj.w * 0.5 < plat.x || proj.x + proj.w * 0.5 > plat.x + plat.w) continue;
          if (proj.y + proj.h >= plat.y && proj.y + proj.h <= plat.y + 32) {
            hitFloorY = plat.y;
            break;
          }
        }
        if (hitFloorY !== null || proj.y + proj.h >= ACT3_Z2_TRENCH_Y) {
          const ex = proj.x + proj.w * 0.5;
          const ey = hitFloorY ?? ACT3_Z2_TRENCH_Y;
          this.sound.playGunshot(true);
          this.shakeTrauma = Math.max(this.shakeTrauma, proj.kind === 'cannonball_explosive' ? 0.52 : 0.4);
          this.spawnBossVfx(
            proj.kind === 'cannonball_explosive' ? 'cannon_blast_burst' : 'clay_bomb_explode',
            ex,
            ey,
            { scale: proj.kind === 'cannonball_explosive' ? 1.05 : 0.95 },
          );
          if (p.action !== 'dead' && p.action !== 'dash' && p.invulnTimer <= 0) {
            const blastDist = Math.hypot(p.x + p.w * 0.5 - ex, p.y + p.h * 0.5 - ey);
            if (blastDist <= 56) {
              const aoeDmg = Math.max(10, Math.round(proj.damage * 0.85));
              p.hp = Math.max(0, p.hp - aoeDmg);
              p.hitFlashTimer = 0.22;
              p.invulnTimer = 0.45;
              this.sound.playPlayerHurt();
              this.spawnFloatingText(p.x + p.w * 0.5, p.y - 16, `NỔ ĐẠN PHÁO! -${aoeDmg}`, '#fb923c');
              if (p.hp <= 0) this.triggerPlayerDeath();
            }
          }
          this.projectiles.splice(i, 1);
          continue;
        }
      }

      if (
        proj.kind === 'falling_stalactite' &&
        proj.vy > 0 &&
        proj.y + proj.h >= ACT2_Z5_MINIBOSS_Y
      ) {
        for (let k = 0; k < 8; k++) {
          this.spawnParticle(
            proj.x + proj.w * 0.5,
            ACT2_Z5_MINIBOSS_Y - 3,
            (Math.random() - 0.5) * 80,
            -25 - Math.random() * 50,
            0.34,
            2,
            k % 2 === 0 ? '#94a3b8' : '#a855f7',
            160,
            'dust',
          );
        }
        this.projectiles.splice(i, 1);
        continue;
      }

      if (proj.kind === 'phantom_horse' && Math.random() < dt * 11) {
        this.fireTrails.push({
          id: `st_htrail_${this.projectileSeq++}`,
          x: proj.x + proj.w * 0.2,
          y: ACT2_Z5_SUMMIT_Y,
          w: 22,
          life: 2.1,
          maxLife: 2.1,
          mapId: proj.mapId,
        });
      }

      // Acoustic Echo Orb rebounds off Thạch Cầm arena walls!
      if (proj.kind === 'acoustic_echo_orb' && (proj.bouncesLeft ?? 0) > 0) {
        if (proj.x <= THACH_CAM_ARENA_LEFT_X + 6 && proj.vx < 0) {
          proj.x = THACH_CAM_ARENA_LEFT_X + 6;
          proj.vx = -proj.vx;
          proj.bouncesLeft = (proj.bouncesLeft ?? 1) - 1;
          this.sound.playLithophoneNote(proj.acousticNote ?? 6, 0.65);
        } else if (proj.x + proj.w >= THACH_CAM_ARENA_RIGHT_X - 6 && proj.vx > 0) {
          proj.x = THACH_CAM_ARENA_RIGHT_X - 6 - proj.w;
          proj.vx = -proj.vx;
          proj.bouncesLeft = (proj.bouncesLeft ?? 1) - 1;
          this.sound.playLithophoneNote(proj.acousticNote ?? 7, 0.65);
        }
        if (proj.y <= 54 && proj.vy < 0) {
          proj.vy = -proj.vy;
        } else if (proj.y + proj.h >= THACH_CAM_FLOOR_Y - 4 && proj.vy > 0) {
          proj.vy = -proj.vy;
        }
      }

      if (
        proj.life <= 0 ||
        proj.x < -36 ||
        proj.x > mapW + 36 ||
        proj.y < boundsY.minY ||
        proj.y > boundsY.maxY
      ) {
        if (proj.kind === 'explosive_fire_talisman') {
          this.triggerExplosiveFireTalismanBlast(
            proj.x + proj.w / 2,
            proj.y + proj.h / 2,
            proj.damage,
            proj.postureDamage,
          );
        }
        this.projectiles.splice(i, 1);
        continue;
      }

      if (proj.reflected && this.currentMap === 'act2_rung_thieng') {
        let hitOilJar = false;
        for (const jar of this.z4OilJars) {
          if (jar.broken) continue;
          if (
            proj.x < jar.x + 11 &&
            proj.x + proj.w > jar.x - 11 &&
            proj.y < jar.y &&
            proj.y + proj.h > jar.y - 22
          ) {
            this.detonateOilJar(jar);
            hitOilJar = true;
            break;
          }
        }
        if (hitOilJar) {
          if (proj.kind === 'explosive_fire_talisman') {
            this.triggerExplosiveFireTalismanBlast(
              proj.x + proj.w / 2,
              proj.y + proj.h / 2,
              proj.damage,
              proj.postureDamage,
            );
          }
          if (!proj.piercing) {
            this.projectiles.splice(i, 1);
            continue;
          }
        }
        if (
          !this.z4BurnableWallBroken &&
          (proj.kind === 'hellfire_talisman' ||
            proj.kind === 'flame_dash_wave' ||
            proj.kind === 'explosive_fire_talisman') &&
          proj.x + proj.w > ACT2_Z4_BURNABLE_WALL_X - 8 &&
          proj.x < ACT2_Z4_BURNABLE_WALL_X + 14 &&
          proj.y + proj.h > 168 &&
          proj.y < ACT2_Z4_FLOOR_Y + 4
        ) {
          if (proj.kind === 'explosive_fire_talisman') {
            this.triggerExplosiveFireTalismanBlast(
              ACT2_Z4_BURNABLE_WALL_X,
              proj.y + proj.h / 2,
              proj.damage,
              proj.postureDamage,
            );
          } else {
            this.breakZone4BurnableWall();
          }
          if (!proj.piercing) {
            this.projectiles.splice(i, 1);
            continue;
          }
        }
        if (
          !this.z4TombWallBroken &&
          (proj.kind === 'hellfire_talisman' ||
            proj.kind === 'flame_dash_wave' ||
            proj.kind === 'explosive_fire_talisman') &&
          proj.x + proj.w > ACT2_Z4_TOMB_ENTRANCE_X - 16 &&
          proj.x < ACT2_Z4_TOMB_ENTRANCE_X + 18 &&
          proj.y + proj.h > ACT2_Z4_LOWER_FLOOR_Y - 52 &&
          proj.y < ACT2_Z4_LOWER_FLOOR_Y + 6
        ) {
          if (proj.kind === 'explosive_fire_talisman') {
            this.triggerExplosiveFireTalismanBlast(
              ACT2_Z4_TOMB_ENTRANCE_X,
              proj.y + proj.h / 2,
              proj.damage,
              proj.postureDamage,
            );
          } else {
            this.breakZone4TombWall();
          }
          if (!proj.piercing) {
            this.projectiles.splice(i, 1);
            continue;
          }
        }
      }

      // Projectile trail particles
      if (Math.random() < dt * (proj.kind === 'heavy_slug' ? 42 : 26)) {
        const trailCol =
          proj.kind === 'heavy_slug'
            ? Math.random() > 0.45
              ? '#9ca3af'
              : '#ff9d3b'
            : proj.kind === 'player_acoustic_burst' ||
                proj.kind === 'acoustic_crescent' ||
                proj.kind === 'acoustic_quake_wave' ||
                proj.kind === 'acoustic_echo_orb' ||
                proj.kind === 'acoustic_sonic_beam'
              ? Math.random() > 0.45
                ? '#5eead4'
                : '#fde047'
              : proj.kind === 'azure_sword_wave'
                ? Math.random() > 0.45
                  ? '#38bdf8'
                  : '#e0f2fe'
                : proj.kind === 'player_cinnabar_seal'
                  ? Math.random() > 0.45
                    ? '#ef4444'
                    : '#fde047'
                  : proj.kind === 'player_heavy_arrow'
                    ? '#86efac'
                    : proj.kind === 'player_arrow'
                      ? '#e8dcc4'
                      : proj.reflected
                        ? '#ffe57a'
                    : proj.kind === 'black_lightning'
                      ? '#d28cff'
                      : proj.kind === 'chain_pull'
                        ? '#b8c4d4'
                        : proj.kind === 'soup_wave'
                          ? '#57e3a6'
                          : proj.kind === 'spirit_wisp'
                            ? '#b975ff'
                            : proj.kind === 'crimson_shockwave'
                              ? '#ff3838'
                              : '#ff6b2b';
        this.spawnParticle(
          proj.x + proj.w / 2,
          proj.y + proj.h / 2,
          -proj.vx * 0.1 + (Math.random() - 0.5) * 18,
          -12 - Math.random() * 18,
          proj.kind === 'heavy_slug' ? 0.34 : 0.25,
          proj.kind === 'heavy_slug' ? 3 : 2,
          trailCol,
          proj.kind === 'heavy_slug' ? -14 : 15,
          proj.kind === 'heavy_slug' ? 'ash' : 'spark',
        );
      }

      if (proj.reflected) {
        // Player ranged shots can also sever the Act 2 Zone 3 Rope Winch shortcut from afar!
        if (
          this.currentMap === 'act2_bach_dang' &&
          !this.bachDangShortcutDropped &&
          (proj.kind === 'player_arrow' ||
            proj.kind === 'player_heavy_arrow' ||
            proj.kind === 'heavy_slug' ||
            proj.kind === 'flintlock_bullet') &&
          proj.x < ACT2_Z3_SHORTCUT_WINCH_X + 20 &&
          proj.x + proj.w > ACT2_Z3_SHORTCUT_WINCH_X - 20 &&
          proj.y < ACT2_Z3_SHORTCUT_WINCH_Y + 20 &&
          proj.y + proj.h > ACT2_Z3_SHORTCUT_WINCH_Y - 26
        ) {
          this.bachDangShortcutDropped = true;
          this.sound.playDeflectClang(true);
          this.sound.playLeverPull();
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.56);
          this.spawnFloatingText(
            ACT2_Z3_SHORTCUT_WINCH_X,
            ACT2_Z3_SHORTCUT_WINCH_Y - 24,
            'BẮN ĐỨT DÂY TỜI!',
            '#facc15',
          );
          this.showToast(
            'ĐÃ HẠ CẦU GỖ RỪNG ĐƯỚC!',
            'Mở lối tắt nối thẳng từ Lư Hương Rừng Đước sang Sảnh Thủy Cung!',
            'gold',
          );
          this.saveProgress();
          this.pushHud();
          this.projectiles.splice(i, 1);
          continue;
        }
        let hitEnemy = false;
        for (const e of this.enemies) {
          if (e.mapId !== this.currentMap || e.state === 'dead' || e.state === 'dying') continue;
          if (e.type === 'le_thanh_ha' && !e.duelSparring) continue;
          if (proj.piercing && proj.hitIds?.includes(e.id)) continue;
          const overlaps =
            proj.x < e.x + e.w &&
            proj.x + proj.w > e.x &&
            proj.y < e.y + e.h &&
            proj.y + proj.h > e.y;
          if (!overlaps) continue;

          this.combatTimer = 5.0;

          if (proj.kind === 'flintlock_bullet') {
            // Starter Súng Hỏa Mai: DEX+INT scaled damage, 100ms precision Gun Parry OR Counter-Shot Posture boost!
            hitEnemy = true;
            if (e.type === 'thiet_giap_cam_ve' && e.shieldBlockActive) {
              e.shieldBlockActive = false;
              this.spawnFloatingText(e.x + e.w / 2, e.y - 24, 'ĐẠN PHÁ ĐỒNG THUẪN!', '#fde047');
            }
            const shot = resolveFlintlockShot({
              enemyState: e.state,
              enemyStateTimer: e.stateTimer,
              enemyMaxPosture: e.maxPosture,
              baseDamage: proj.damage,
              scaledPostureDamage: proj.postureDamage,
              canGunParry: proj.canGunParry ?? true,
            });
            const bossNeg =
              e.isBoss && !shot.isGunParry && e.state !== 'staggered'
                ? getBossDamageNegation(e.type) * 0.5
                : 0;
            const bulletHpDmg = Math.max(1, Math.round(shot.hpDamage * (1 - bossNeg)));
            const shockMult = (e.shockVulnTimer ?? 0) > 0 ? 1.3 : 1.0;
            const bulletPostureDmg = Math.round(shot.postureDamage * shockMult);
            const prevHp = e.hp;
            e.hp = Math.max(0, e.hp - bulletHpDmg);
            applyEnemyDamageTrail(e, bulletHpDmg, prevHp);
            e.posture = Math.min(e.maxPosture, e.posture + bulletPostureDmg);
            e.postureDecayDelay = 3.5;
            e.hitFlashTimer = shot.isGunParry ? 0.28 : shot.isCounterShot ? 0.18 : 0.12;
            if (shot.isGunParry) {
              this.stats.perfectDeflects += 1;
              this.sound.playGunshot(true);
              this.hitstopTimer = 0.14;
              this.deflectFlashTimer = 0.2;
              this.shakeTrauma = 0.72;
              this.spawnFloatingText(e.x + e.w / 2, e.y - 22, 'PHẢN SÚNG — PHÁ THẾ!', '#ffd866');
              for (let k = 0; k < 20; k++) {
                const ang = (Math.PI * 2 * k) / 20;
                this.spawnParticle(
                  e.x + e.w / 2,
                  e.y + e.h * 0.4,
                  Math.cos(ang) * (60 + Math.random() * 110),
                  Math.sin(ang) * (60 + Math.random() * 110),
                  0.36,
                  2,
                  k % 2 === 0 ? '#ffe57a' : '#ff6b2b',
                  80,
                  'spark',
                );
              }
              if (e.hp <= 0) {
                this.killEnemy(e);
              } else if (this.resolveLeThanhHaDuelYield(e)) {
                // Rival yielded honorably
              } else {
                e.posture = e.maxPosture;
                this.staggerEnemy(e);
              }
            } else {
              this.sound.playFleshHit(shot.isCounterShot);
              if (shot.isCounterShot) {
                this.shakeTrauma = Math.max(this.shakeTrauma, 0.28);
                this.spawnFloatingText(e.x + e.w / 2, e.y - 18, 'BẮN PHẢN CÔNG — CHẤN THẾ!', '#fde047');
              }
              if (e.hp <= 0) {
                this.killEnemy(e);
              } else if (this.resolveLeThanhHaDuelYield(e)) {
                // Rival yielded honorably
              } else if (e.posture >= e.maxPosture && e.state !== 'staggered') {
                this.staggerEnemy(e);
              }
            }
            this.pushHud();
            break;
          }

          if (
            proj.kind === 'player_arrow' ||
            proj.kind === 'player_heavy_arrow' ||
            proj.kind === 'heavy_slug'
          ) {
            // Heavy Arquebuses & Bows: NO Gun Parry instant-stagger — massive raw ranged damage + knockback!
            if (proj.hitIds) proj.hitIds.push(e.id);
            if (!proj.piercing) hitEnemy = true;
            if (proj.kind === 'heavy_slug' && e.type === 'thiet_giap_cam_ve' && e.shieldBlockActive) {
              e.shieldBlockActive = false;
              this.spawnFloatingText(e.x + e.w / 2, e.y - 24, 'ĐẠN PHÁ ĐỒNG THUẪN!', '#fde047');
            }
            const stMatchupRanged =
              e.type === 'son_tinh'
                ? resolveSonTinhWeaponMatchup({
                    rangedWeaponId: this.inventory.equippedRanged ?? undefined,
                  })
                : null;
            const rangedDmg = Math.max(
              1,
              Math.round(proj.damage * (stMatchupRanged ? stMatchupRanged.mult : 1)),
            );
            if (stMatchupRanged?.label) {
              this.spawnFloatingText(
                e.x + e.w / 2,
                e.y - 28,
                stMatchupRanged.label,
                stMatchupRanged.relation === 'weak' ? '#86efac' : '#cbd5e1',
              );
            }
            const prevHp = e.hp;
            e.hp = Math.max(0, e.hp - rangedDmg);
            applyEnemyDamageTrail(e, rangedDmg, prevHp);
            const rangedShockMult = (e.shockVulnTimer ?? 0) > 0 ? 1.3 : 1.0;
            e.posture = Math.min(
              e.maxPosture,
              e.posture +
                Math.round(
                  proj.postureDamage *
                    rangedShockMult *
                    (stMatchupRanged
                      ? stMatchupRanged.relation === 'weak'
                        ? 1.2
                        : stMatchupRanged.relation === 'resist'
                          ? 0.8
                          : 1
                      : 1),
                ),
            );
            e.postureDecayDelay = 3.2;
            e.hitFlashTimer = proj.kind === 'heavy_slug' ? 0.22 : 0.14;
            if (proj.knockback && !e.isBoss) {
              const pushDir = proj.vx >= 0 ? 1 : -1;
              e.vx += pushDir * proj.knockback;
            }
            this.sound.playFleshHit(proj.kind === 'heavy_slug');
            if (proj.kind === 'heavy_slug') {
              this.shakeTrauma = Math.max(this.shakeTrauma, 0.34);
            }
            this.spawnFloatingText(
              e.x + e.w / 2,
              e.y - 14,
              `-${proj.damage}`,
              proj.kind === 'heavy_slug' ? '#ffb74d' : '#d9f99d',
            );
            for (let k = 0; k < (proj.kind === 'heavy_slug' ? 14 : 8); k++) {
              this.spawnParticle(
                e.x + e.w / 2,
                e.y + e.h * 0.45,
                (Math.random() - 0.5) * 110,
                -30 - Math.random() * 65,
                0.3,
                2,
                proj.kind === 'heavy_slug' ? '#ff9d3b' : '#dc2626',
                110,
                proj.kind === 'heavy_slug' ? 'spark' : 'blood',
              );
            }
            if (e.hp <= 0) {
              this.killEnemy(e);
            } else if (e.posture >= e.maxPosture && e.state !== 'staggered') {
              this.staggerEnemy(e);
            }
            this.pushHud();
            if (hitEnemy) break;
            continue;
          }

          if (proj.kind === 'explosive_fire_talisman') {
            hitEnemy = true;
            this.triggerExplosiveFireTalismanBlast(
              proj.x + proj.w / 2,
              proj.y + proj.h / 2,
              proj.damage,
              proj.postureDamage,
            );
            break;
          }

          if (
            proj.kind === 'hellfire_talisman' ||
            proj.kind === 'forget_mist_wave' ||
            proj.kind === 'flame_dash_wave' ||
            proj.kind === 'sky_thunder_bolt' ||
            proj.kind === 'player_water_dragon' ||
            proj.kind === 'azure_sword_wave' ||
            proj.kind === 'player_cinnabar_seal' ||
            proj.kind === 'player_acoustic_burst'
          ) {
            if (proj.hitIds) proj.hitIds.push(e.id);
            if (!proj.piercing) hitEnemy = true;

            const isFireSpell = proj.kind === 'hellfire_talisman' || proj.kind === 'flame_dash_wave';
            const isWaterBossFireResist =
              isFireSpell &&
              (e.type === 'thuy_tinh' || e.type === 'chu_xich_viem' || e.type === 'ly_thiet_y');
            const isMocVuongFireWeak = isFireSpell && e.type === 'moc_vuong';
            const fireVuln = isFireSpell && !isWaterBossFireResist && isFireVulnerableEnemy(e.type);
            const isExorcism = proj.kind === 'player_cinnabar_seal';
            const spiritBanish = isExorcism && isSpiritOrUndeadEnemy(e.type);
            const spellBossNeg =
              e.isBoss && !isMocVuongFireWeak && !fireVuln && !spiritBanish
                ? getBossDamageNegation(e.type) * 0.6
                : 0;
            const mappedSpellId =
              proj.kind === 'hellfire_talisman'
                ? 'bua_hoa_nguc'
                : proj.kind === 'forget_mist_wave'
                  ? 'bua_vong_tinh'
                  : proj.kind === 'flame_dash_wave'
                    ? 'hoa_nguc_xung_kich'
                    : proj.kind === 'sky_thunder_bolt'
                      ? 'thien_loi_giang_the'
                      : proj.kind === 'player_water_dragon'
                        ? 'thuy_long_cuong_no'
                        : proj.kind === 'player_cinnabar_seal'
                          ? 'tran_ta_chu'
                          : proj.kind === 'player_acoustic_burst'
                            ? 'thach_cam_chan_hon'
                            : this.inventory.equippedSpell ?? undefined;
            const stMatchupSpell =
              e.type === 'son_tinh'
                ? resolveSonTinhWeaponMatchup({ spellId: mappedSpellId })
                : null;
            const finalDmg = Math.max(
              1,
              Math.round(
                proj.damage *
                  (1 - spellBossNeg) *
                  (stMatchupSpell ? stMatchupSpell.mult : 1) *
                  (e.type === 'thuy_tinh' && isFireSpell
                    ? 0.4
                    : (e.type === 'chu_xich_viem' || e.type === 'ly_thiet_y') && isFireSpell
                      ? 0.55
                      : isMocVuongFireWeak
                        ? 1.55
                        : fireVuln
                          ? 1.25
                          : spiritBanish
                            ? 1.55
                            : 1.0),
              ),
            );
            if (stMatchupSpell?.label) {
              this.spawnFloatingText(
                e.x + e.w / 2,
                e.y - 32,
                stMatchupSpell.label,
                stMatchupSpell.relation === 'weak' ? '#86efac' : '#cbd5e1',
              );
            }
            const spellShockMult = (e.shockVulnTimer ?? 0) > 0 ? 1.3 : 1.0;
            const finalPosture = Math.round(
              proj.postureDamage *
                spellShockMult *
                (stMatchupSpell
                  ? stMatchupSpell.relation === 'weak'
                    ? 1.2
                    : stMatchupSpell.relation === 'resist'
                      ? 0.8
                      : 1
                  : 1) *
                (isWaterBossFireResist
                  ? 0.6
                  : isMocVuongFireWeak
                    ? 1.45
                    : fireVuln
                      ? 1.35
                      : spiritBanish
                        ? 1.55
                        : 1.0),
            );

            const prevHp = e.hp;
            e.hp = Math.max(0, e.hp - finalDmg);
            applyEnemyDamageTrail(e, finalDmg, prevHp);
            e.posture = Math.min(e.maxPosture, e.posture + finalPosture);
            e.postureDecayDelay = 3.2;
            e.hitFlashTimer = 0.22;

            if (proj.kind === 'hellfire_talisman') {
              if (isWaterBossFireResist) {
                this.sound.playSoupSplash();
                this.spawnFloatingText(
                  e.x + e.w / 2,
                  e.y - 16,
                  `KHÁNG HỎA! -${finalDmg}`,
                  '#38bdf8',
                );
              } else {
                // Strong bark ignition against Mộc Vương; modest early-game burn elsewhere
                e.burnTimer = Math.max(e.burnTimer ?? 0, isMocVuongFireWeak ? 5.2 : fireVuln ? 3.4 : 2.4);
                e.burnRate = Math.max(e.burnRate ?? 7, isMocVuongFireWeak ? 18 : fireVuln ? 11 : 7);
                this.sound.playFireBreath();
                this.spawnFloatingText(
                  e.x + e.w / 2,
                  e.y - 16,
                  isMocVuongFireWeak || fireVuln ? `CHÁY RỤI! -${finalDmg}` : `THIÊU ĐỐT! -${finalDmg}`,
                  isMocVuongFireWeak || fireVuln ? '#fde047' : '#fb923c',
                );
                if (fireVuln && !e.isBoss && e.state !== 'staggered') {
                  e.state = 'hurt';
                  e.stateTimer = 0.24;
                }
              }
            } else if (proj.kind === 'azure_sword_wave') {
              // Thiên Thanh Pháp Kiếm Heavy Sword-Aura Wave: frost buildup + crisp slash!
              e.slowTimer = Math.max(e.slowTimer ?? 0, 1.8);
              this.sound.playFleshHit(true);
              this.spawnFloatingText(e.x + e.w / 2, e.y - 18, `KIẾM KHÍ THIÊN THANH! -${finalDmg}`, '#7dd3fc');
              const frostThreshold = e.isBoss ? 260 : e.isElite ? 125 : 100;
              e.frostAccum = (e.frostAccum ?? 0) + 24;
              if (e.frostAccum >= frostThreshold) {
                e.frostAccum = 0;
                const frostPct = e.isBoss ? 0.036 : 0.12;
                const frostCap = e.isBoss ? 65 : 110;
                const frostDmg = Math.min(frostCap, Math.round(e.maxHp * frostPct));
                const preFrostHp = e.hp;
                e.hp = Math.max(0, e.hp - frostDmg);
                applyEnemyDamageTrail(e, frostDmg, preFrostHp);
                e.slowTimer = Math.max(e.slowTimer ?? 0, 4.0);
                this.spawnFloatingText(e.x + e.w / 2, e.y - 32, `HÀN SƯƠNG BỘC PHÁT! -${frostDmg}`, '#67e8f9');
              }
            } else if (proj.kind === 'player_cinnabar_seal') {
              // Trấn Tà Chu Sa Chú: massive Posture impact + fierce banishing blast vs Âm Linh / Oan Hồn!
              this.sound.playDeflectClang(spiritBanish);
              const pushDir = proj.vx >= 0 ? 1 : -1;
              if (!e.isBoss) {
                e.vx += pushDir * (spiritBanish ? 135 : 75);
                if (spiritBanish && e.state !== 'staggered') {
                  e.state = 'hurt';
                  e.stateTimer = 0.36;
                }
              }
              this.spawnFloatingText(
                e.x + e.w / 2,
                e.y - 18,
                spiritBanish ? `TRẤN TÀ KHU TRỤC! -${finalDmg}` : `CHU SA PHÁ THẾ! -${finalDmg}`,
                spiritBanish ? '#fde047' : '#f87171',
              );
            } else if (proj.kind === 'player_acoustic_burst') {
              // Thạch Cầm Chấn Hồn Khúc: heavy sonic knockback & posture shock!
              const pushDir = proj.vx >= 0 ? 1 : -1;
              if (!e.isBoss) {
                e.vx += pushDir * (proj.knockback ?? 165);
                if (e.state !== 'staggered') {
                  e.state = 'hurt';
                  e.stateTimer = 0.32;
                }
              }
              this.sound.playLithophoneNote(6, 0.9);
              this.spawnFloatingText(
                e.x + e.w / 2,
                e.y - 18,
                `CHẤN HỒN! -${finalDmg}`,
                '#5eead4',
              );
            } else if (proj.kind === 'forget_mist_wave') {
              e.slowTimer = Math.max(e.slowTimer ?? 0, 4.0);
              this.sound.playSoupSplash();
            } else if (proj.kind === 'player_water_dragon') {
              const pushDir = proj.vx >= 0 ? 1 : -1;
              if (!e.isBoss) e.vx += pushDir * 130;
              this.sound.playSoupSplash();
            } else if (proj.kind === 'sky_thunder_bolt') {
              e.shockVulnTimer = Math.max(e.shockVulnTimer ?? 0, 4.8);
              this.sound.playThunderStrike();
              this.spawnFloatingText(e.x + e.w / 2, e.y - 20, `CHẤN LÔI! -${finalDmg}`, '#fde047');
            } else {
              if (!isWaterBossFireResist) {
                e.burnTimer = Math.max(e.burnTimer ?? 0, 2.4);
                this.sound.playFireBreath();
              } else {
                this.sound.playSoupSplash();
                this.spawnFloatingText(e.x + e.w / 2, e.y - 16, `KHÁNG HỎA! -${finalDmg}`, '#38bdf8');
              }
            }

            this.shakeTrauma = Math.max(this.shakeTrauma, 0.3);
            const colA =
              proj.kind === 'azure_sword_wave'
                ? '#38bdf8'
                : proj.kind === 'player_acoustic_burst'
                  ? '#2dd4bf'
                  : proj.kind === 'forget_mist_wave'
                    ? '#34d399'
                    : proj.kind === 'player_water_dragon'
                      ? '#22d3ee'
                      : proj.kind === 'sky_thunder_bolt'
                        ? '#fde047'
                        : proj.kind === 'player_cinnabar_seal'
                          ? '#ef4444'
                          : '#ff4224';
            const colB =
              proj.kind === 'azure_sword_wave'
                ? '#f0f9ff'
                : proj.kind === 'player_acoustic_burst'
                  ? '#fde047'
                  : proj.kind === 'forget_mist_wave'
                    ? '#a7f3d0'
                    : proj.kind === 'player_water_dragon'
                      ? '#cffafe'
                      : proj.kind === 'sky_thunder_bolt'
                        ? '#c084fc'
                        : proj.kind === 'player_cinnabar_seal'
                          ? '#fde047'
                          : '#ffd878';
            for (let k = 0; k < 14; k++) {
              this.spawnParticle(
                e.x + e.w / 2,
                e.y + e.h * 0.45,
                (Math.random() - 0.5) * 110,
                -30 - Math.random() * 75,
                0.38,
                2,
                k % 2 === 0 ? colA : colB,
                80,
                'ember',
              );
            }
            if (e.hp <= 0) {
              this.killEnemy(e);
            } else if (e.posture >= e.maxPosture && e.state !== 'staggered') {
              this.staggerEnemy(e);
            }
            this.pushHud();
            if (hitEnemy) break;
            continue;
          }

          hitEnemy = true;
          const isLightningRev = proj.kind === 'black_lightning' || proj.kind === 'lightning_blade';
          const reflDmg =
            proj.kind === 'lightning_blade'
              ? LIGHTNING_BLADE_DAMAGE
              : proj.kind === 'black_lightning'
                ? LIGHTNING_BLADE_DAMAGE
                : proj.kind === 'thuy_tinh_crescent'
                  ? 65
                  : proj.kind === 'spirit_wisp'
                    ? 36
                    : 28;
          const reflPos = isLightningRev
            ? e.maxPosture
            : proj.kind === 'thuy_tinh_crescent'
              ? 60
              : 45;
          const prevHp = e.hp;
          e.hp = Math.max(0, e.hp - reflDmg);
          applyEnemyDamageTrail(e, reflDmg, prevHp);
          e.posture = Math.min(e.maxPosture, e.posture + reflPos);
          e.postureDecayDelay = 3.5;
          e.hitFlashTimer = isLightningRev ? 0.3 : 0.16;
          if (isLightningRev) {
            e.shockVulnTimer = Math.max(e.shockVulnTimer ?? 0, 5.5);
            this.sound.playThunderStrike();
            this.hitstopTimer = 0.11;
            this.shakeTrauma = 0.78;
            for (let k = 0; k < 24; k++) {
              const ang = (Math.PI * 2 * k) / 24;
              this.spawnParticle(
                e.x + e.w / 2,
                e.y + e.h * 0.45,
                Math.cos(ang) * (70 + Math.random() * 120),
                Math.sin(ang) * (70 + Math.random() * 120),
                0.42,
                2,
                k % 2 === 0 ? '#ffe878' : '#d28cff',
                60,
                'spark',
              );
            }
          } else {
            this.sound.playFleshHit(true);
            this.hitstopTimer = 0.045;
            this.shakeTrauma = Math.max(this.shakeTrauma, 0.35);
          }
          this.spawnFloatingText(
            e.x + e.w / 2,
            e.y - 16,
            proj.kind === 'lightning_blade'
              ? 'LƯỠI KIẾM SÉT! PHÁ THẾ!'
              : isLightningRev
                ? 'PHẢN LÔI!'
                : proj.kind === 'thuy_tinh_crescent'
                  ? 'PHẢN THỦY NGUYỆT!'
                  : proj.kind === 'spirit_wisp'
                    ? 'PHẢN OAN HỒN!'
                    : 'PHẢN TIỄN!',
            isLightningRev ? '#ffe878' : proj.kind === 'thuy_tinh_crescent' ? '#67e8f9' : '#ffd24d',
          );
          if (e.hp <= 0) {
            this.killEnemy(e);
          } else if (this.resolveLeThanhHaDuelYield(e)) {
            // Rival yielded honorably
          } else if (isLightningRev || (e.posture >= e.maxPosture && e.state !== 'staggered')) {
            e.posture = e.maxPosture;
            this.staggerEnemy(e);
          }
          this.pushHud();
          break;
        }
        if (hitEnemy && !proj.piercing) {
          this.projectiles.splice(i, 1);
        }
        continue;
      }

      if (p.action === 'dead') continue;
      // Allow enemy projectiles to strike active summoned companion when overlapping
      const compProjTarget = this.activeCompanion;
      if (
        compProjTarget &&
        compProjTarget.mapId === this.currentMap &&
        compProjTarget.state !== 'dissipating' &&
        compProjTarget.state !== 'summoning' &&
        proj.x < compProjTarget.x + compProjTarget.w &&
        proj.x + proj.w > compProjTarget.x &&
        proj.y < compProjTarget.y + compProjTarget.h &&
        proj.y + proj.h > compProjTarget.y
      ) {
        if (compProjTarget.invulnTimer <= 0) {
          this.damageCompanion(proj.damage, proj.vx >= 0 ? 1 : -1);
          if (!proj.piercing) {
            this.projectiles.splice(i, 1);
            continue;
          }
        }
      }
      const overlapsPlayer =
        proj.x < p.x + p.w &&
        proj.x + proj.w > p.x &&
        proj.y < p.y + p.h &&
        proj.y + proj.h > p.y;
      if (!overlapsPlayer) continue;

      // LETHAL WEAPON LIGHTNING CHECK (Ngưu Đầu & Mã Diện): Grounded/uncountered = 100% INSTANT DEATH!
      if (proj.kind === 'black_lightning' && proj.lethal) {
        const contact = resolveLethalLightningContact({
          playerOnGround: p.onGround,
          playerAttackingMidAir: !p.onGround && (p.action === 'attack' || p.action === 'heavy_attack'),
        });
        if (contact.kind === 'reversal') {
          proj.reflected = true;
          const boss = this.enemies.find(
            (en) => (en.type === 'nguu_dau' || en.type === 'ma_dien') && en.state !== 'dead' && en.state !== 'dying',
          );
          if (boss) {
            const tx = boss.x + boss.w / 2 - (proj.x + proj.w / 2);
            const ty = boss.y + boss.h * 0.45 - (proj.y + proj.h / 2);
            const len = Math.max(1, Math.hypot(tx, ty));
            proj.vx = (tx / len) * 580;
            proj.vy = (ty / len) * 580;
          } else {
            proj.vx = p.facing * 580;
            proj.vy = 0;
          }
          proj.life = 2.2;
          p.invulnTimer = Math.max(p.invulnTimer, 0.4);
          this.hitstopTimer = 0.12;
          this.deflectFlashTimer = 0.22;
          this.shakeTrauma = 0.65;
          this.sound.playLightningReversal();
          vfxManager.spawn('player_parry_deflect', p.x + p.w * 0.5, p.y + p.h, {
            flip: p.facing === -1,
            scale: 1.15,
          });
          this.spawnFloatingText(p.x + p.w / 2, p.y - 22, 'PHẢN LÔI!', '#ffe878');
          this.pushHud();
          continue;
        }
        // Instant lethal death bypassing guard & armor!
        this.projectiles.splice(i, 1);
        this.sound.playThunderStrike();
        this.shakeTrauma = 0.9;
        this.spawnFloatingText(p.x + p.w / 2, p.y - 22, 'LÔI PHẠT CHÍ MẠNG — TỬ VONG!', '#ff2a38');
        this.triggerPlayerDeath();
        return;
      }

      // Perfect Deflect [K] reflects Arrows, Spirit Wisps, Hắc Thủy Orbs, Flintlock Bullets, Thủy Tinh Crescents & Acoustic Waves!
      const effectiveDeflectWin = getDeflectWindowSec(this.inventory.equippedRings);
      if (
        (proj.kind === 'fire_arrow' ||
          proj.kind === 'black_flame_arrow' ||
          proj.kind === 'poison_stake_arrow' ||
          proj.kind === 'thorn_spike' ||
          proj.kind === 'spirit_wisp' ||
          proj.kind === 'hac_thuy_orb' ||
          proj.kind === 'thuy_tinh_crescent' ||
          proj.kind === 'acoustic_crescent' ||
          proj.kind === 'acoustic_echo_orb' ||
          proj.kind === 'black_lightning_talisman' ||
          proj.kind === 'enemy_flintlock_bullet' ||
          proj.kind === 'flintlock_volley_shot' ||
          proj.kind === 'samurai_petal_wave') &&
        p.action === 'deflect' &&
        p.deflectTimer <= effectiveDeflectWin
      ) {
        proj.reflected = true;
        proj.vx =
          -proj.vx *
          (proj.kind === 'spirit_wisp' ||
          proj.kind === 'hac_thuy_orb' ||
          proj.kind === 'thuy_tinh_crescent' ||
          proj.kind === 'acoustic_crescent' ||
          proj.kind === 'acoustic_echo_orb'
            ? 2.0
            : 1.38);
        proj.vy = -proj.vy * 1.1;
        proj.life = 2.0;
        if (proj.kind === 'acoustic_crescent' || proj.kind === 'acoustic_echo_orb') {
          proj.postureDamage = Math.round(
            proj.postureDamage * 1.65 * getDeflectPostureBonusMultiplier(this.inventory.equippedRings),
          );
          this.sound.playLithophoneNote(proj.acousticNote ?? 7, 1.0);
        }
        const manaGainMult = getManaRegenMultiplier(this.inventory.equippedRings);
        const deflectManaBonus = getDeflectManaRestore(this.inventory.equippedRings);
        p.mana = Math.min(p.maxMana, p.mana + 8 * manaGainMult + deflectManaBonus);
        const deflectStam = getDeflectStaminaRestore(this.inventory.equippedRings);
        if (deflectStam > 0) {
          p.stamina = Math.min(p.maxStamina, p.stamina + deflectStam);
        }
        this.stats.perfectDeflects += 1;
        this.hitstopTimer = 0.05;
        this.deflectFlashTimer = 0.14;
        this.shakeTrauma = Math.max(this.shakeTrauma, 0.32);
        this.sound.playDeflectClang(true);
        vfxManager.spawn('player_parry_deflect', p.x + p.w * 0.5, p.y + p.h, {
          flip: p.facing === -1,
          scale: 0.95,
        });
        this.spawnFloatingText(
          p.x + p.w / 2,
          p.y - 16,
          proj.kind === 'enemy_flintlock_bullet' || proj.kind === 'flintlock_volley_shot'
            ? 'PHẢN ĐẠN!'
            : proj.kind === 'samurai_petal_wave'
              ? 'PHẢN KIẾM KHÍ!'
              : proj.kind === 'acoustic_crescent' || proj.kind === 'acoustic_echo_orb'
              ? 'PHẢN THANH ÂM!'
              : proj.kind === 'thuy_tinh_crescent'
                ? 'PHẢN THỦY NGUYỆT!'
                : proj.kind === 'hac_thuy_orb'
                  ? 'PHẢN HẮC THỦY!'
                  : proj.kind === 'spirit_wisp'
                    ? 'PHẢN OAN HỒN!'
                    : 'PHẢN TIỄN!',
          proj.kind === 'acoustic_crescent' || proj.kind === 'acoustic_echo_orb'
            ? '#5eead4'
            : proj.kind === 'thuy_tinh_crescent'
              ? '#67e8f9'
              : '#ffd24d',
        );
        for (let s = 0; s < 14; s++) {
          this.spawnParticle(
            p.x + p.w / 2 + p.facing * 8,
            p.y + p.h * 0.4,
            (Math.random() - 0.5) * 110,
            -35 - Math.random() * 65,
            0.3,
            2,
            s % 2 === 0 ? '#ffd954' : '#ffffff',
            180,
            'spark',
          );
        }
        this.pushHud();
        continue;
      }

      const isFireEnemyProj =
        proj.kind === 'ember_bomb' ||
        proj.kind === 'flame_ground_wave' ||
        proj.kind === 'ash_breath_plume' ||
        proj.kind === 'falling_branch' ||
        proj.kind === 'fire_arrow' ||
        proj.kind === 'black_flame_arrow';
      const projElement =
        proj.kind === 'hac_thuy_orb' ||
        proj.kind === 'hac_thuy_wave' ||
        proj.kind === 'water_jet_breath' ||
        proj.kind === 'thuy_tinh_beam' ||
        proj.kind === 'thuy_tinh_crescent' ||
        proj.kind === 'thuy_tinh_meteor' ||
        proj.kind === 'thuy_tinh_tsunami' ||
        proj.kind === 'thuy_tinh_spear' ||
        proj.kind === 'player_water_dragon'
          ? 'water'
          : proj.kind === 'black_lightning' ||
              proj.kind === 'sky_thunder_bolt' ||
              proj.kind === 'black_lightning_talisman'
            ? 'lightning'
            : isFireEnemyProj || proj.kind === 'phantom_horse'
              ? 'fire'
              : 'physical';
      const activeWeaponSpeedProj =
        WEAPON_DEFINITIONS[p.equippedWeapon ?? 'huyet_linh_dao']?.speedMult ?? 1.0;
      const projPlayerInWindup =
        p.action === 'attack' || p.action === 'heavy_windup' || p.action === 'heavy_attack';
      const projPlayerHasHyperArmor =
        p.action === 'heavy_attack' && activeWeaponSpeedProj <= 0.9;
      const outcome = resolveIncomingEnemyHit({
        damage: proj.damage,
        postureDamage: proj.postureDamage,
        isInvulnerable: p.invulnTimer > 0,
        isPerfectDodgeWindow: p.perfectDodgeWindowTimer > 0,
        isGuarding: p.action === 'deflect',
        deflectTimer: p.deflectTimer,
        activeBuffs: p.activeBuffs,
        currentPosture: p.posture,
        maxPosture: p.maxPosture,
        armorLevel: p.armorLevel,
        equippedArmor: p.equippedArmor,
        equippedRings: this.inventory.equippedRings,
        damageElement: projElement,
        unblockable:
          proj.kind === 'black_lightning' ||
          proj.kind === 'thuy_tinh_tsunami' ||
          proj.kind === 'thuy_tinh_beam' ||
          proj.kind === 'acoustic_sonic_beam' ||
          proj.kind === 'ash_breath_plume' ||
          proj.kind === 'phantom_elephant' ||
          proj.kind === 'stone_boulder',
        playerInAttackWindup: projPlayerInWindup,
        playerHasHyperArmor: projPlayerHasHyperArmor,
      });

      if (proj.kind !== 'thuy_tinh_tsunami' && proj.kind !== 'acoustic_sonic_beam') {
        this.projectiles.splice(i, 1);
      }

      if (outcome.kind === 'perfect_dodge') {
        p.perfectDodgeWindowTimer = 0;
        p.posture = Math.max(0, p.posture - outcome.playerPostureRelief);
        p.stamina = Math.min(p.maxStamina, p.stamina + outcome.staminaGain);
        this.stats.perfectDodges += 1;
        this.hitstopTimer = PERFECT_DODGE_HITSTOP_SEC;
        this.perfectDodgeFlashTimer = 0.16;
        this.sound.playPerfectDodge();
        vfxManager.spawn('player_perfect_dodge', p.x + p.w * 0.5, p.y + p.h, {
          flip: p.facing === -1,
          scale: 1.0,
        });
        this.spawnAfterimage(p.x - p.facing * 8, p.y, p.facing, 'silver');
        this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'NÉ HOÀN HẢO!', '#e6f4ff');
        this.pushHud();
        continue;
      }
      if (outcome.kind === 'evaded') {
        continue;
      }

      const projFireWardMult = projElement === 'fire' && (p.fireWardTimer ?? 0) > 0 ? 0.5 : 1.0;
      const projHpLoss = Math.round(outcome.hpLoss * projFireWardMult);
      p.hp = Math.max(0, p.hp - projHpLoss);
      p.stamina = Math.max(0, p.stamina - outcome.staminaLoss);
      if (outcome.staminaGain > 0) {
        p.stamina = Math.min(p.maxStamina, p.stamina + outcome.staminaGain);
      }
      p.posture = Math.min(p.maxPosture, p.posture + outcome.playerPostureGain);
      p.postureDecayDelay = 2.6;
      this.combatTimer = 5.0;

      if (outcome.kind === 'perfect_deflect' || outcome.kind === 'guard') {
        this.sound.playDeflectClang(outcome.kind === 'perfect_deflect');
        this.spawnFloatingText(
          p.x + p.w / 2,
          p.y - 14,
          outcome.kind === 'perfect_deflect' ? 'ĐỠ HOÀN HẢO!' : 'CHẶN ĐÒN',
          '#ffd24d',
        );
      } else {
        this.sound.playPlayerHurt();
        if (proj.kind === 'cannonball_explosive' || proj.kind === 'clay_bomb') {
          this.sound.playGunshot(true);
          this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
          this.spawnBossVfx(
            proj.kind === 'cannonball_explosive' ? 'cannon_blast_burst' : 'clay_bomb_explode',
            proj.x + proj.w * 0.5,
            proj.y + proj.h * 0.5,
            { scale: 1.0 },
          );
        }
        p.hitFlashTimer = 0.22;
        p.invulnTimer = 0.42;
        if (proj.kind === 'soup_wave') {
          p.quenLangTimer = QUEN_LANG_DURATION_SEC;
          this.spawnFloatingText(p.x + p.w / 2, p.y - 20, 'QUÊN LÃNG 7S!', '#57e3a6');
          this.showToast(
            'TRÚNG CANH VONG TÌNH — QUÊN LÃNG!',
            'Khóa Trọng Kích [U] & Lướt [Shift] trong 7 giây (Mật Đắng Mạnh Bà giải độc)',
            'jade',
          );
        } else if (proj.kind === 'hac_thuy_wave') {
          p.hacThuyCorrosionTimer = 1.6;
          this.spawnFloatingText(p.x + p.w / 2, p.y - 18, 'SÓNG HẮC THỦY!', '#2dd4bf');
        } else if (proj.kind === 'chain_pull') {
          const pullDir = proj.vx > 0 ? -1 : 1;
          p.vx = pullDir * 240;
          this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'XÍCH SẮT KÉO!', '#c9d8eb');
        } else if (proj.kind === 'black_lightning') {
          this.sound.playThunderStrike();
          this.spawnFloatingText(p.x + p.w / 2, p.y - 18, 'HẮC LÔI!', '#d28cff');
        }
        if (outcome.interruptsPlayer) {
          p.action = 'hurt';
          p.actionTimer = HIT_STUN_DURATION_SEC;
          p.actionDuration = HIT_STUN_DURATION_SEC;
        } else if (projPlayerHasHyperArmor || projPlayerInWindup) {
          this.spawnFloatingText(p.x + p.w / 2, p.y - 14, 'BẤT ĐỘNG!', '#fde047');
        }
      }
      if (p.hp <= 0) {
        this.triggerPlayerDeath();
      }
      this.pushHud();
    }
  }

  private checkEnemyHitOnPlayer(e: EnemyEntity) {
    const p = this.player;
    if (p.action === 'dead') return;

    const isPerilousSpin =
      (e.type === 'manh_ba' && (e.bossMove === 'perilous_spin' || e.bossMove === 'manh_ba_mist_blink')) ||
      (e.type === 'nguu_dau' && e.bossMove === 'perilous_charge') ||
      (e.type === 'huyet_ma' &&
        (e.bossMove === 'blood_bite' || e.bossMove === 'huyet_ma_phantom_charge')) ||
      (e.type === 'tran_hac_thuy' && e.bossMove === 'duelist_riposte') ||
      (e.type === 'mac_thanh_am' && e.bossMove === 'mac_doan_hon') ||
      (e.type === 'chu_xich_viem' && e.bossMove === 'cxv_fire_slam') ||
      (e.type === 'moc_vuong' && e.bossMove === 'mv_vine_frenzy') ||
      (e.type === 'hac_thach_dai_tuong' &&
        (e.bossMove === 'htdt_mountain_charge' || e.bossMove === 'htdt_earth_stomp')) ||
      (e.type === 'son_tinh' &&
        (e.bossMove === 'st_heaven_sunder' || e.bossMove === 'st_black_thunder_wrath')) ||
      (e.type === 'thiet_giap_thu_thanh' &&
        (e.bossMove === 'tgtt_shield_charge' || e.bossMove === 'tgtt_iron_slam')) ||
      (e.type === 'le_thanh_ha' && e.bossMove === 'lth_iaijutsu_dash') ||
      (e.type === 'ly_thiet_y' &&
        (e.bossMove === 'lty_fire_slam' || e.bossMove === 'lty_counter_bash'));
    const isAntiAir = e.type === 'nguu_dau' && e.bossMove === 'axe_anti_air';
    const reach =
      e.type === 'son_tinh'
        ? 68
        : e.type === 'thiet_giap_thu_thanh'
          ? 60
          : e.type === 'doi_truong_hoa_mai'
            ? 48
            : e.type === 'le_thanh_ha'
              ? e.bossMove === 'lth_iaijutsu_dash'
                ? 52
                : 44
              : e.type === 'thiet_giap_cam_ve'
                ? 46
                : e.type === 'tan_quan_hoa_mai'
                  ? 38
                  : e.type === 'phao_thu_sa_doa'
                    ? 36
                    : e.type === 'hac_thach_dai_tuong'
          ? 60
          : e.type === 'thach_binh'
            ? 46
            : e.type === 'hac_linh_lang'
              ? 44
              : e.type === 'son_yeu_gio_den'
                ? 36
                : e.type === 'moc_vuong'
        ? 72
        : e.type === 'ly_thiet_y'
          ? e.bossMove === 'lty_shield_bash' || e.bossMove === 'lty_counter_bash'
            ? 50
            : 58
          : e.type === 'oan_hon_kiem_si'
            ? e.bossMove === 'duelist_dash_slash'
              ? 48
              : 42
            : e.type === 'linh_gac_lang_mo'
              ? 50
              : e.type === 'chu_xich_viem'
          ? e.bossMove === 'cxv_ember_dash'
            ? 50
            : 56
          : e.type === 'tan_binh_hoa_nguc'
            ? 46
            : e.type === 'moc_tinh_kho_heo'
              ? 40
              : e.type === 'mac_thanh_am'
        ? e.bossMove === 'mac_doan_hon'
          ? 62
          : 52
        : e.type === 'thach_linh_ho_ve'
          ? 44
          : e.type === 'thuy_tinh'
            ? 58
            : e.type === 'tuong_dam_tau'
              ? 48
              : e.type === 'giao_long_con'
                ? 40
                : e.type === 'tran_hac_thuy'
                  ? e.bossMove === 'duelist_riposte'
                    ? 52
                    : e.bossMove === 'duelist_dash_slash'
                      ? 48
                      : 42
                  : e.type === 'huyet_ma'
                    ? e.bossMove === 'flame_dash'
                      ? 36
                      : 44
                    : e.type === 'nguu_dau'
                      ? isAntiAir
                        ? 56
                        : 46
                      : e.type === 'ma_dien'
                        ? 44
                        : e.type === 'manh_ba'
                          ? isPerilousSpin
                            ? 34
                            : 40
                          : e.type === 'quy_sai_hac_am'
                            ? 40
                            : e.type === 'quy_sai'
                              ? 36
                              : e.type === 'linh_thuy_binh'
                                ? 54
                                : e.type === 'tan_binh'
                                  ? 36
                                  : e.type === 'thuy_quy_phuc_kich'
                                    ? 34
                                    : e.type === 'moc_tinh'
                                      ? 30
                                      : e.type === 'oan_hon'
                                        ? 24
                                        : 25;
    const hitX =
      isPerilousSpin &&
      e.type !== 'huyet_ma' &&
      e.type !== 'tran_hac_thuy' &&
      !(e.type === 'ly_thiet_y' && e.bossMove === 'lty_counter_bash')
        ? e.x - 10
        : e.facing === 1
          ? e.x + e.w - 4
          : e.x - reach + 4;
    const hitW =
      isPerilousSpin &&
      e.type !== 'huyet_ma' &&
      e.type !== 'tran_hac_thuy' &&
      !(e.type === 'ly_thiet_y' && e.bossMove === 'lty_counter_bash')
        ? e.w + 20
        : reach;
    const isMocVuongLowSweep =
      e.type === 'moc_vuong' && e.bossMove === 'mv_root_combo' && (e.comboSwingIndex ?? 0) === 0;
    const hitTop = isAntiAir
      ? e.y - 70
      : isMocVuongLowSweep
        ? ACT2_Z4_FLOOR_Y - 22
        : e.y - 4;
    const overlapsCompanion =
      this.activeCompanion &&
      this.activeCompanion.mapId === this.currentMap &&
      this.activeCompanion.state !== 'dissipating' &&
      this.activeCompanion.state !== 'summoning' &&
      hitX < this.activeCompanion.x + this.activeCompanion.w &&
      hitX + hitW > this.activeCompanion.x &&
      hitTop < this.activeCompanion.y + this.activeCompanion.h &&
      e.y + e.h + 4 > this.activeCompanion.y;
    const overlaps =
      hitX < p.x + p.w &&
      hitX + hitW > p.x &&
      hitTop < p.y + p.h &&
      e.y + e.h + 4 > p.y;
    if (overlapsCompanion && !overlaps) {
      e.attackHasHit = true;
      const allyDmg = e.isBoss ? (e.phase2Triggered ? 34 : 28) : 20;
      this.damageCompanion(allyDmg, e.facing, e);
      return;
    }
    if (!overlaps) return;
    if (overlapsCompanion) {
      const allyDmg = e.isBoss ? (e.phase2Triggered ? 32 : 26) : 18;
      this.damageCompanion(allyDmg, e.facing, e);
    }

    e.attackHasHit = true;

    const damage =
      e.type === 'son_tinh'
        ? e.phase2Triggered
          ? 36
          : 30
        : e.type === 'thiet_giap_thu_thanh'
          ? e.bossMove === 'tgtt_shield_charge'
            ? 30
            : 27
          : e.type === 'doi_truong_hoa_mai'
            ? 26
            : e.type === 'le_thanh_ha'
              ? e.bossMove === 'lth_iaijutsu_dash'
                ? 26
                : 22
              : e.type === 'thiet_giap_cam_ve'
                ? 24
                : e.type === 'phao_thu_sa_doa'
                  ? 22
                  : e.type === 'tan_quan_hoa_mai'
                    ? 20
                    : e.type === 'hac_thach_dai_tuong'
          ? e.bossMove === 'htdt_mountain_charge'
            ? 31
            : 26
          : e.type === 'thach_binh'
            ? 25
            : e.type === 'hac_linh_lang'
              ? 23
              : e.type === 'son_yeu_gio_den'
                ? 21
                : e.type === 'moc_vuong'
        ? e.bossMove === 'mv_sword_frenzy'
          ? 30
          : e.phase2Triggered
            ? 38
            : 32
        : e.type === 'ly_thiet_y'
          ? e.bossMove === 'lty_fire_slam' || e.bossMove === 'lty_counter_bash'
            ? 34
            : 28
          : e.type === 'oan_hon_kiem_si'
            ? e.bossMove === 'duelist_dash_slash'
              ? 28
              : 24
            : e.type === 'linh_gac_lang_mo'
              ? 26
              : e.type === 'chu_xich_viem'
          ? e.bossMove === 'cxv_fire_slam'
            ? 32
            : 26
          : e.type === 'tan_binh_hoa_nguc'
            ? 25
            : e.type === 'moc_tinh_kho_heo'
              ? 23
              : e.type === 'mac_thanh_am'
        ? e.phase2Triggered
          ? 34
          : 28
        : e.type === 'thach_linh_ho_ve'
          ? 26
          : e.type === 'thuy_tinh'
            ? e.phase2Triggered
              ? 36
              : 32
            : e.type === 'tuong_dam_tau'
              ? 28
              : e.type === 'giao_long_con'
                ? 24
                : e.type === 'tran_hac_thuy'
                  ? e.bossMove === 'duelist_riposte'
                    ? 32
                    : e.bossMove === 'duelist_dash_slash'
                      ? 27
                      : 23
                  : e.type === 'huyet_ma'
                    ? e.bossMove === 'blood_bite'
                      ? 34
                      : 28
                    : e.type === 'nguu_dau'
                      ? isPerilousSpin
                        ? 38
                        : isAntiAir
                          ? 34
                          : 32
                      : e.type === 'ma_dien'
                        ? 28
                        : e.type === 'manh_ba'
                          ? isPerilousSpin
                            ? 32
                            : 28
                          : e.type === 'quy_sai_hac_am'
                            ? 30
                            : e.type === 'quy_sai'
                              ? 26
                              : e.type === 'linh_thuy_binh'
                                ? 26
                                : e.type === 'tan_binh' || e.type === 'thuy_quy_phuc_kich'
                                  ? 24
                                  : e.type === 'moc_tinh'
                                    ? 22
                                    : e.type === 'oan_hon'
                                      ? 18
                                      : 15;
    const postureDamage =
      e.type === 'son_tinh'
        ? 36
        : e.type === 'thiet_giap_thu_thanh'
          ? 32
          : e.type === 'le_thanh_ha'
            ? 26
            : e.type === 'doi_truong_hoa_mai' || e.type === 'thiet_giap_cam_ve'
              ? 24
              : e.type === 'phao_thu_sa_doa' || e.type === 'tan_quan_hoa_mai'
                ? 20
                : e.type === 'hac_thach_dai_tuong'
          ? 30
          : e.type === 'thach_binh' || e.type === 'hac_linh_lang'
            ? 24
            : e.type === 'son_yeu_gio_den'
              ? 20
              : e.type === 'moc_vuong'
        ? 38
        : e.type === 'ly_thiet_y'
          ? 35
          : e.type === 'oan_hon_kiem_si'
            ? 28
            : e.type === 'linh_gac_lang_mo'
              ? 28
              : e.type === 'chu_xich_viem'
          ? 32
          : e.type === 'tan_binh_hoa_nguc'
            ? 26
            : e.type === 'moc_tinh_kho_heo'
              ? 22
              : e.type === 'mac_thanh_am'
        ? 34
        : e.type === 'thach_linh_ho_ve'
          ? 28
          : e.type === 'thuy_tinh'
            ? 36
            : e.type === 'tuong_dam_tau'
              ? 30
              : e.type === 'giao_long_con'
                ? 24
                : e.type === 'tran_hac_thuy'
                  ? e.bossMove === 'duelist_riposte'
                    ? 36
                    : 26
                  : e.type === 'huyet_ma'
                    ? 36
                    : e.type === 'nguu_dau'
                      ? 38
                      : e.type === 'ma_dien' || e.type === 'manh_ba'
                        ? 34
                        : e.type === 'quy_sai_hac_am'
                          ? 32
                          : e.type === 'quy_sai'
                            ? 28
                            : e.type === 'linh_thuy_binh'
                              ? 24
                              : 18;

    const meleeElement =
      e.type === 'chu_xich_viem' ||
      e.type === 'tan_binh_hoa_nguc' ||
      e.type === 'ly_thiet_y' ||
      e.type === 'linh_gac_lang_mo'
        ? 'fire'
        : 'physical';
    const activeWeaponSpeed =
      WEAPON_DEFINITIONS[p.equippedWeapon ?? 'huyet_linh_dao']?.speedMult ?? 1.0;
    const playerInAttackWindup =
      p.action === 'attack' || p.action === 'heavy_windup' || p.action === 'heavy_attack';
    const playerHasHyperArmor = p.action === 'heavy_attack' && activeWeaponSpeed <= 0.9;
    const outcome = resolveIncomingEnemyHit({
      damage,
      postureDamage,
      isInvulnerable: p.invulnTimer > 0,
      isPerfectDodgeWindow: p.perfectDodgeWindowTimer > 0,
      isGuarding: p.action === 'deflect',
      deflectTimer: p.deflectTimer,
      activeBuffs: p.activeBuffs,
      currentPosture: p.posture,
      maxPosture: p.maxPosture,
      armorLevel: p.armorLevel,
      equippedArmor: p.equippedArmor,
      equippedRings: this.inventory.equippedRings,
      damageElement: meleeElement,
      unblockable: isPerilousSpin,
      playerInAttackWindup,
      playerHasHyperArmor,
    });

    if (outcome.kind === 'perfect_dodge') {
      // PERFECT DODGE (180ms window): zero HP loss, silver-white afterimages, 50ms hitstop, -35% Posture & +15 Stamina!
      p.perfectDodgeWindowTimer = 0;
      p.posture = Math.max(0, p.posture - outcome.playerPostureRelief);
      p.stamina = Math.min(p.maxStamina, p.stamina + outcome.staminaGain);
      const manaGainMult = getManaRegenMultiplier(this.inventory.equippedRings);
      p.mana = Math.min(p.maxMana, p.mana + 8 * manaGainMult);
      p.staminaRegenDelay = 0;
      this.stats.perfectDodges += 1;
      this.hitstopTimer = PERFECT_DODGE_HITSTOP_SEC; // 50ms crisp hitstop
      this.perfectDodgeFlashTimer = 0.16;
      this.sound.playPerfectDodge();
      vfxManager.spawn('player_perfect_dodge', p.x + p.w * 0.5, p.y + p.h, {
        flip: p.facing === -1,
        scale: 1.05,
      });

      // Leave gleaming silver-white afterimage trail!
      this.spawnAfterimage(p.x - p.facing * 12, p.y, p.facing, 'silver');
      this.spawnAfterimage(p.x - p.facing * 5, p.y, p.facing, 'silver');
      this.spawnAfterimage(p.x, p.y, p.facing, 'silver');

      for (let i = 0; i < 14; i++) {
        this.spawnParticle(
          p.x + p.w / 2,
          p.y + p.h * 0.5,
          -p.facing * (45 + Math.random() * 95),
          (Math.random() - 0.5) * 65,
          0.32 + Math.random() * 0.18,
          i % 2 === 0 ? 2 : 1,
          i % 3 === 0 ? '#ffffff' : '#b8dcff',
          40,
          'spark',
        );
      }

      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'NÉ HOÀN HẢO!', '#e6f4ff');
      this.pushHud();
      return;
    }

    if (outcome.kind === 'evaded') {
      this.spawnFloatingText(p.x + p.w / 2, p.y - 12, 'NÉ ĐÒN', '#d6c2ad');
      return;
    }

    const meleeFireWardMult = meleeElement === 'fire' && (p.fireWardTimer ?? 0) > 0 ? 0.5 : 1.0;
    p.hp = Math.max(0, p.hp - Math.round(outcome.hpLoss * meleeFireWardMult));
    p.stamina = Math.max(0, p.stamina - outcome.staminaLoss);
    if (outcome.staminaGain > 0) {
      p.stamina = Math.min(p.maxStamina, p.stamina + outcome.staminaGain);
    }
    p.staminaRegenDelay = 0.55;
    p.posture = Math.min(p.maxPosture, p.posture + outcome.playerPostureGain);
    p.postureDecayDelay = 2.8;
    this.combatTimer = 5.5;

    if (outcome.kind === 'perfect_deflect') {
      // SEKIRO-STYLE PERFECT DEFLECT!
      this.stats.perfectDeflects += 1;
      const manaGainMult = getManaRegenMultiplier(this.inventory.equippedRings);
      const deflectManaBonus = getDeflectManaRestore(this.inventory.equippedRings);
      p.mana = Math.min(p.maxMana, p.mana + (8 + deflectManaBonus) * manaGainMult);
      e.posture = Math.min(e.maxPosture, e.posture + outcome.enemyPostureDamage);
      e.postureDecayDelay = 3.8;
      e.vx = -e.facing * 52;
      p.vx = e.facing * 26;
      this.hitstopTimer = 0.065;
      this.deflectFlashTimer = 0.14;
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.45);
      this.sound.playDeflectClang(true);
      vfxManager.spawn('player_parry_deflect', p.x + p.w * 0.5, p.y + p.h, {
        flip: p.facing === -1,
        scale: 1.05,
      });
      vfxManager.spawn('player_hit_impact', p.x + p.w * 0.5 + p.facing * 10, p.y + p.h * 0.45, {
        flip: p.facing === -1,
        scale: 0.9,
      });

      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'ĐỠ HOÀN HẢO!', '#ffd24d');

      // Brilliant golden/crimson spark spray!
      const sparkX = p.x + p.w / 2 + p.facing * 9;
      const sparkY = p.y + p.h * 0.42;
      for (let i = 0; i < 22; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 115;
        this.spawnParticle(
          sparkX,
          sparkY,
          Math.cos(ang) * spd,
          Math.sin(ang) * spd - 25,
          0.32 + Math.random() * 0.25,
          Math.random() > 0.4 ? 2 : 1,
          i % 3 === 0 ? '#ff3b3b' : i % 2 === 0 ? '#ffd954' : '#fff7d6',
          210,
          'spark',
        );
      }

      if (e.posture >= e.maxPosture) {
        this.staggerEnemy(e);
      }
    } else if (outcome.kind === 'guard') {
      this.sound.playDeflectClang(false);
      this.hitstopTimer = 0.03;
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.2);
      p.vx = e.facing * 58;
      this.spawnFloatingText(p.x + p.w / 2, p.y - 12, 'CHẶN ĐÒN', '#d6b778');
      for (let i = 0; i < 8; i++) {
        this.spawnParticle(
          p.x + p.w / 2 + p.facing * 6,
          p.y + p.h * 0.4,
          -p.facing * (25 + Math.random() * 55),
          -30 - Math.random() * 40,
          0.25,
          2,
          '#e0b45c',
          190,
          'spark',
        );
      }
    } else if (outcome.kind === 'guard_break') {
      this.sound.playPlayerHurt();
      this.hitstopTimer = 0.055;
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.55);
      p.action = 'guard_break';
      p.actionTimer = 0.65;
      p.actionDuration = 0.65;
      p.posture = 0;
      p.hitFlashTimer = 0.2;
      p.vx = e.facing * 95;
      this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'VỠ THẾ!', '#ff4d4d');
    } else {
      // Direct unblocked hit -> 0.35s Hit Stun / Poise Break (unless Tro Tàn poise buff is active!)
      this.sound.playPlayerHurt();
      this.hitstopTimer = 0.05;
      this.shakeTrauma = Math.max(this.shakeTrauma, 0.48);
      p.hitFlashTimer = 0.22;
      p.invulnTimer = 0.45;
      p.vx = e.facing * 105;
      if (outcome.interruptsPlayer) {
        p.action = 'hurt';
        p.actionTimer = HIT_STUN_DURATION_SEC; // 0.35s full Hit Stun lock!
        p.actionDuration = HIT_STUN_DURATION_SEC;
        p.heavyChargeHoldTimer = 0;
        p.attackBufferTimer = 0;
        p.heavyAttackBufferTimer = 0;
        p.dashBufferTimer = 0;
      } else if (playerHasHyperArmor || playerInAttackWindup) {
        this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'BẤT ĐỘNG!', '#fde047');
      }
      // Huyết Mã Vampiric Bite heals +120 HP on successful hit!
      if (e.type === 'huyet_ma' && e.bossMove === 'blood_bite') {
        e.hp = Math.min(e.maxHp, e.hp + HUYET_MA_BITE_HEAL);
        this.spawnFloatingText(e.x + e.w / 2, e.y - 22, `+${HUYET_MA_BITE_HEAL} HP HÚT HUYẾT!`, '#ff4a68');
      }
      for (let i = 0; i < 12; i++) {
        this.spawnParticle(
          p.x + p.w / 2,
          p.y + p.h * 0.45,
          e.facing * (30 + Math.random() * 75),
          -35 - Math.random() * 65,
          0.4,
          2,
          '#c91c28',
          220,
          'blood',
        );
      }
    }

    if (p.hp <= 0) {
      this.triggerPlayerDeath();
    }
    this.pushHud();
  }

  private triggerPlayerDeath(dropAtSafeLedge = false) {
    if (this.phase === 'dying' || this.phase === 'memory_defeat' || this.player.action === 'dead') {
      return;
    }
    this.dissipateCompanion('silent');
    this.pendingSummonId = null;
    const p = this.player;
    p.hp = 0;
    p.ashHeatAccum = 0;
    p.action = 'dead';
    p.vx = 0;
    p.vy = 0;
    if (this.isMemoryRematch) {
      this.phase = 'memory_defeat';
      this.sound.playDeathGong();
      this.shakeTrauma = 0.65;
      this.clearInputs();
      this.syncBodyState();
      this.pushHud();
      return;
    }
    // Drop unspent Hồn Phách at death spot (or last safe solid ledge when falling into a bottomless abyss!)
    if (this.inventory.honPhach > 0) {
      this.droppedSouls = dropAtSafeLedge
        ? {
            x: this.lastSafeLedgeX + p.w / 2,
            y: this.lastSafeLedgeY + p.h,
            mapId: this.lastSafeLedgeMap,
            amount: this.inventory.honPhach,
          }
        : {
            x: p.x + p.w / 2,
            y: Math.min(p.y + p.h, INFERNO_FLOOR_Y - 4),
            mapId: this.currentMap,
            amount: this.inventory.honPhach,
          };
      this.inventory.honPhach = 0;
    }
    this.phase = 'dying';
    this.deathSlowMoTimer = DEATH_SLOWMO_SEC;
    this.deathSequenceTimer = DEATH_BANNER_DURATION_SEC;
    this.sound.playDeathGong();
    this.shakeTrauma = 0.72;
    this.clearInputs();
    this.syncBodyState();
    this.pushHud();
  }

  private updateCamera(dt: number) {
    const mapW = getMapWidth(this.currentMap);
    const targetX = this.player.x + this.player.facing * 32 - VIRTUAL_WIDTH * 0.44;
    const clampedX = Math.max(0, Math.min(Math.max(0, mapW - VIRTUAL_WIDTH), targetX));
    this.cameraX += (clampedX - this.cameraX) * Math.min(1, dt * 6.5);

    const targetY = computeVerticalCameraTarget(
      this.currentMap,
      this.player.x,
      this.player.y + this.player.h / 2,
    );
    this.cameraY += (targetY - this.cameraY) * Math.min(1, dt * 6.0);
  }

  // --- POOLED PARTICLES & AMBIENCE ---

  private spawnParticle(
    x: number,
    y: number,
    vx: number,
    vy: number,
    life: number,
    size: number,
    color: string,
    gravity: number,
    kind: Particle['kind'],
  ) {
    const p = this.particles[this.particleCursor];
    this.particleCursor = (this.particleCursor + 1) % PARTICLE_POOL_SIZE;
    p.active = true;
    p.x = x;
    p.y = y;
    p.vx = vx;
    p.vy = vy;
    p.life = life;
    p.maxLife = life;
    p.size = size;
    p.color = color;
    p.gravity = gravity;
    p.kind = kind;
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string) {
    const ft = this.floatingTexts[this.floatTextCursor];
    this.floatTextCursor = (this.floatTextCursor + 1) % FLOAT_TEXT_POOL_SIZE;
    ft.active = true;
    ft.x = x;
    ft.y = y;
    ft.vy = -22;
    ft.text = text;
    ft.color = color;
    ft.life = 1.05;
    ft.maxLife = 1.05;
  }

  private spawnAfterimage(x: number, y: number, facing: 1 | -1, tone: 'crimson' | 'silver' = 'crimson') {
    const a = this.afterimages[this.afterimageCursor];
    this.afterimageCursor = (this.afterimageCursor + 1) % AFTERIMAGE_POOL_SIZE;
    a.active = true;
    a.x = x;
    a.y = y;
    a.facing = facing;
    a.life = tone === 'silver' ? 0.34 : 0.22;
    a.maxLife = tone === 'silver' ? 0.34 : 0.22;
    a.tone = tone;
  }

  private spawnWaterRipple(
    x: number,
    y: number,
    maxRadius = 18,
    duration = 0.68,
    color = '#99f6e4',
  ) {
    if (this.waterRipples.length === 0) return;
    const r = this.waterRipples[this.waterRippleCursor % this.waterRipples.length];
    this.waterRippleCursor = (this.waterRippleCursor + 1) % this.waterRipples.length;
    if (!r) return;
    r.active = true;
    r.x = x;
    r.y = y;
    r.radius = 2;
    r.maxRadius = maxRadius;
    r.life = duration;
    r.maxLife = duration;
    r.color = color;
  }

  private spawnWaterSplash(x: number, surfaceY: number, intensity = 1) {
    const count = Math.round(9 * intensity);
    this.spawnWaterRipple(x, surfaceY + 1, 16 * intensity, 0.72, '#ccfbf1');
    if (intensity >= 1.1) {
      this.spawnWaterRipple(x, surfaceY + 1, 26 * intensity, 0.92, '#5eead4');
    }
    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * 96 * intensity;
      const upSpeed = -(38 + Math.random() * 68) * Math.min(1.4, intensity);
      this.spawnParticle(
        x + (Math.random() - 0.5) * 12,
        surfaceY + 1,
        spread,
        upSpeed,
        0.38 + Math.random() * 0.24,
        i % 3 === 0 ? 2 : 1,
        i % 3 === 0 ? '#e6fffb' : i % 2 === 0 ? '#5eead4' : '#14b8a6',
        215,
        'dust',
      );
    }
  }

  private updateAmbientParticles(dt: number) {
    const inZone2 = this.currentMap !== 'main' || this.cameraX >= 3400;
    this.ashSpawnTimer += dt;
    if (this.ashSpawnTimer >= (inZone2 ? 0.065 : 0.11)) {
      this.ashSpawnTimer = 0;
      const color =
        this.currentMap === 'crypt'
          ? Math.random() > 0.4
            ? '#60d6a0'
            : '#8c9ba3'
          : inZone2
            ? Math.random() > 0.25
              ? '#ebe6e0'
              : '#c92a2a'
            : Math.random() > 0.22
              ? '#8f8488'
              : '#b83c3c';
      this.spawnParticle(
        this.cameraX + Math.random() * (VIRTUAL_WIDTH + 40),
        this.cameraY - 4,
        -6 - Math.random() * 10,
        12 + Math.random() * 15,
        4.2,
        Math.random() > 0.72 ? 2 : 1,
        color,
        0,
        'ash',
      );
    }

    if (this.currentMap === 'main') {
      this.emberSpawnTimer += dt;
      const camCenter = this.cameraX + VIRTUAL_WIDTH / 2;
      const nearShrine =
        Math.abs(camCenter - SHRINE3_X) < 360
          ? { x: SHRINE3_X, y: SHRINE3_Y }
          : Math.abs(camCenter - SHRINE2_X) < 360
            ? { x: SHRINE2_X, y: GROUND_Y }
            : Math.abs(camCenter - SHRINE_X) < 360
              ? { x: SHRINE_X, y: GROUND_Y }
              : null;
      if (this.emberSpawnTimer >= 0.08 && nearShrine !== null) {
        this.emberSpawnTimer = 0;
        this.spawnParticle(
          nearShrine.x + (Math.random() - 0.5) * 14,
          nearShrine.y - 30,
          (Math.random() - 0.5) * 14,
          -22 - Math.random() * 28,
          1.2 + Math.random() * 0.7,
          Math.random() > 0.5 ? 2 : 1,
          Math.random() > 0.4 ? '#ff7b29' : '#ffd27d',
          -6,
          'ember',
        );
      }
    }
  }

  private updateParticles(dt: number) {
    for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'ash') {
        p.x += Math.sin(this.elapsedTime * 2 + i) * 6 * dt;
      }
      if (
        this.currentMap === 'main' &&
        (p.kind === 'blood' || p.kind === 'mud') &&
        p.x < 8200 &&
        p.y >= GROUND_Y &&
        p.y <= GROUND_Y + 36
      ) {
        p.y = GROUND_Y - 1;
        p.vx *= 0.2;
        p.vy = 0;
      }
    }
    for (let i = 0; i < this.waterRipples.length; i++) {
      const wr = this.waterRipples[i];
      if (!wr.active) continue;
      wr.life -= dt;
      if (wr.life <= 0) {
        wr.active = false;
        continue;
      }
      const progress = 1 - wr.life / Math.max(0.05, wr.maxLife);
      const easeOut = 1 - (1 - progress) * (1 - progress);
      wr.radius = 2 + easeOut * (wr.maxRadius - 2);
    }
  }

  private updateFloatingTexts(dt: number) {
    for (let i = 0; i < FLOAT_TEXT_POOL_SIZE; i++) {
      const ft = this.floatingTexts[i];
      if (!ft.active) continue;
      ft.life -= dt;
      ft.y += ft.vy * dt;
      if (ft.life <= 0) ft.active = false;
    }
  }

  private updateAfterimages(dt: number) {
    for (let i = 0; i < AFTERIMAGE_POOL_SIZE; i++) {
      const a = this.afterimages[i];
      if (!a.active) continue;
      a.life -= dt;
      if (a.life <= 0) a.active = false;
    }
  }

  // --- CONTEXT PROMPT & HUD SNAPSHOT ---

  private computeContextPrompt(): ContextPrompt | null {
    if (this.phase !== 'playing' || this.isMemoryRematch) return null;
    if (
      this.player.action === 'incense' ||
      this.player.action === 'grapple' ||
      this.player.action === 'pickup'
    ) {
      return null;
    }
    const p = this.player;
    const pxCenter = p.x + p.w / 2;
    const footY = p.y + p.h;

    const nearbySign = this.getCurrentSummonSigns().find((s) => s.highlighted);
    if (nearbySign) {
      return {
        key: 'E',
        text: `Khai Ấn Triệu Hồi — ${nearbySign.name}`,
        kind: 'interact',
      };
    }

    for (const item of this.items) {
      if (item.collected || item.mapId !== this.currentMap) continue;
      if (Math.abs(pxCenter - item.x) < 36 && Math.abs(footY - item.y) < 42) {
        if (item.kind === 'ruong_than_loi_dinh' && !this.thuyTinhDefeated) {
          return {
            key: 'E',
            text: 'Đàn Rồng Chìm (Cần Hạ Gục Thủy Tinh)',
            kind: 'locked',
          };
        }
        if (item.kind === 'ruong_thuy_mon_z4' && !this.z4WaterChannelOpened) {
          return {
            key: 'KHÓA',
            text: 'Tường Lửa Hắc Ám Chắn Lối — Khai Thông Mạch Nước Núi Trên Cao',
            kind: 'locked',
          };
        }
        if (item.kind === 'ruong_hang_te_co_thu' && !this.z4BurnableWallBroken) {
          return {
            key: 'KHÓA',
            text: 'Bức Tường Rễ Khô Phong Ấn — Thiêu Rụi Hoặc Chém Vỡ Cửa Hang',
            kind: 'locked',
          };
        }
        const isChest =
          item.kind === 'ruong_co' ||
          item.kind === 'ruong_than_thiet' ||
          item.kind === 'ruong_khoi_than_thiet_lon' ||
          item.kind === 'ruong_than_thiet_nguyen_khoi' ||
          item.kind === 'ruong_chia_khoa' ||
          item.kind === 'ruong_giap_tran_nam' ||
          item.kind === 'ruong_chia_khoa_nam_thien' ||
          item.kind === 'ruong_thuy_hanh_phu' ||
          item.kind === 'ruong_manh_bau_ruou' ||
          item.kind === 'ruong_hat_giong_co_thu' ||
          item.kind === 'ruong_bach_dang_secret' ||
          item.kind === 'ruong_rung_thieng_secret' ||
          item.kind === 'ruong_thuy_mon_z4' ||
          item.kind === 'ruong_hang_te_co_thu' ||
          item.kind === 'ruong_than_huyet_sat' ||
          item.kind === 'ruong_than_loi_dinh';
        return {
          key: 'E',
          text: isChest ? `Mở ${item.label}` : `Nhặt ${item.label}`,
          kind: 'interact',
        };
      }
    }

    if (
      this.currentMap === 'watchtower' &&
      !this.watchtowerLeverPulled &&
      Math.abs(pxCenter - WATCHTOWER_LEVER_X) < 40 &&
      Math.abs(footY - WATCHTOWER_LEVER_Y) < 42
    ) {
      return {
        key: 'E',
        text: 'Gạt Cần Mở Cổng Sắt Tầng Trên Cầu Nại Hà',
        kind: 'interact',
      };
    }

    if (
      this.currentMap === 'main' &&
      !this.pit2LeverPulled &&
      Math.abs(pxCenter - PIT2_LEVER_X) < 42 &&
      Math.abs(footY - PIT2_LEVER_Y) < 44
    ) {
      return {
        key: 'E',
        text: 'Gạt Cần Kích Hoạt 3 Đèn Hồn Đỏ Lên Chân Cổng Trời',
        kind: 'interact',
      };
    }

    const door = this.findNearestDoorway();
    if (door) {
      return {
        key: 'E',
        text: door.promptText,
        kind: 'portal',
      };
    }

    if (this.currentMap === 'main') {
      if (!this.gateUnlocked && Math.abs(pxCenter - GATE_X) < 46) {
        return this.inventory.hasLenhBai
          ? { key: 'E', text: 'Mở Cánh Cổng Sắt Âm Ti (Dùng Lệnh Bài)', kind: 'interact' }
          : { key: 'KHÓA', text: 'Cần Lệnh Bài Âm Ti cạnh ngai Diêm Vương', kind: 'locked' };
      }

      if (!this.bridgeGateUnlocked && Math.abs(pxCenter - BRIDGE_GATE_X) < 46 && footY >= GROUND_Y - 20) {
        return this.inventory.hasChiaKhoaCauNaiHa
          ? { key: 'E', text: 'Mở Cổng Sắt Cầu Nại Hà (Dùng Chìa Khóa)', kind: 'interact' }
          : { key: 'KHÓA', text: 'Cần Chìa Khóa Cầu Nại Hà (trong Hầm Mộ Bỉ Ngạn)', kind: 'locked' };
      }

      if (
        !this.upperBridgeGateUnlocked &&
        footY <= BRIDGE_UPPER_Y + 12 &&
        Math.abs(pxCenter - UPPER_BRIDGE_GATE_X) < 46
      ) {
        return {
          key: 'KHÓA',
          text: 'Cổng Cầu Trên Bị Khóa — Leo Đỉnh Tháp Canh Vong Hồn để gạt cần',
          kind: 'locked',
        };
      }

      const nearGateTight =
        !this.namThienGateUnlocked &&
        Math.abs(pxCenter - NAM_THIEN_GATE_X) < 26 &&
        Math.abs(footY - SHRINE3_Y) < 46;

      if (
        !nearGateTight &&
        Math.abs(pxCenter - POETRY_STATUE_X) < 42 &&
        Math.abs(footY - SHRINE3_Y) < 46
      ) {
        return { key: 'E', text: 'Đọc Văn Bia — Bia Tượng Đá Cổ', kind: 'interact' };
      }

      if (
        !this.namThienGateUnlocked &&
        Math.abs(pxCenter - NAM_THIEN_GATE_X) < 50 &&
        Math.abs(footY - SHRINE3_Y) < 46
      ) {
        return this.inventory.hasChiaKhoaNamThienMon
          ? { key: 'E', text: 'Mở Cổng Ngọc Nam Thiên Môn (Dùng Chìa Khóa)', kind: 'interact' }
          : { key: 'KHÓA', text: 'Cần Chìa Khóa Nam Thiên Môn (Đáy Hố Sâu 2)', kind: 'locked' };
      }

      if (Math.abs(pxCenter - SHRINE_X) < 44 && Math.abs(footY - GROUND_Y) < 22) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Chấp Niệm (Hồi Phục & Tu Luyện)', kind: 'shrine' };
      }

      if (Math.abs(pxCenter - SHRINE2_X) < 44 && Math.abs(footY - GROUND_Y) < 22) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Đầu Cầu (Điểm Nghỉ Khu Vực 2)', kind: 'shrine' };
      }

      if (Math.abs(pxCenter - SHRINE3_X) < 46 && Math.abs(footY - SHRINE3_Y) < 30) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Chân Cổng Trời (Điểm Nghỉ Khu Vực 3)', kind: 'shrine' };
      }

      if (
        (this.duoBossDefeated || this.shrineDienPhanXetLit) &&
        Math.abs(pxCenter - DIEN_PHAN_XET_SHRINE_X) < 48 &&
        Math.abs(footY - NAM_THIEN_ARENA_Y) < 38
      ) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Điện Phán Xét (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }

      if (Math.abs(pxCenter - KNIGHT_NPC_X) < 50 && Math.abs(footY - KNIGHT_NPC_Y) < 46) {
        return {
          key: 'E',
          text:
            this.inventory.hasVongCuongHuyetMa && this.knightQuestState !== 'completed'
              ? 'Trao Vòng Cương Huyết Mã cho Linh Hồn Kỵ Sĩ (Nhận Súng Hỏa Mai)'
              : 'Trò chuyện với Linh Hồn Kỵ Sĩ Vô Danh',
          kind: 'interact',
        };
      }

      if (
        this.duoBossDefeated &&
        Math.abs(pxCenter - OLD_MAN_NPC_X) < 52 &&
        Math.abs(footY - NAM_THIEN_ARENA_Y) < 48
      ) {
        return {
          key: 'E',
          text: this.oldManMet
            ? 'Trò chuyện với Ông Lão Quét Lá'
            : 'Nói chuyện với Ông Lão Quét Lá (Nhận Phép Thuật Bùa Hỏa Ngục)',
          kind: 'interact',
        };
      }

      if (!this.manhBaDefeated && Math.abs(pxCenter - PORTAL_ZONE3_X) < 46) {
        return { key: 'KHÓA', text: 'Hạ Mạnh Bà (Biến Dị) để mở lối sang Vực Vạn Trượng', kind: 'locked' };
      }

      if (Math.abs(pxCenter - NAM_THIEN_PORTAL_X) < 64 && Math.abs(footY - SHRINE3_Y) < 48) {
        return this.duoBossDefeated
          ? { key: 'E', text: 'Bước Qua Nam Thiên Môn — Sang Hồi 2: Tản Viên', kind: 'portal' }
          : { key: 'KHÓA', text: 'Hạ Ngưu Đầu & Mã Diện (Hắc Hóa) để khai mở Nam Thiên Môn', kind: 'locked' };
      }
    }

    if (this.currentMap === 'act2_tan_vien') {
      if (Math.abs(pxCenter - ACT2_SHRINE_SUOI_REU_X) < 46 && Math.abs(footY - GROUND_Y) < 28) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Suối Rêu (Nghỉ & Lưu Tiến Trình)', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT2_SHRINE_X) < 46 && Math.abs(footY - GROUND_Y) < 28) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Đền Tản Viên (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
      if (
        !(this.sonTinhDefeated || this.act3Entered) &&
        Math.abs(pxCenter - ACT2_MINH_DUC_X) < 54 &&
        Math.abs(footY - GROUND_Y) < 36
      ) {
        return { key: 'E', text: 'Trò Chuyện Với Quan Võ Minh Đức', kind: 'interact' };
      }
      if (
        (this.macThanhAmDefeated || this.getWorldState().defeatedBosses.includes('mac_thanh_am')) &&
        Math.abs(pxCenter - ACT2_MUSICIAN_X) < 56 &&
        Math.abs(footY - GROUND_Y) < 36
      ) {
        return { key: 'E', text: 'Cổ Nhạc & Bí Thuật — Nhạc Sư Mạc Thanh Âm', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_BLACKSMITH_X) < 56 && Math.abs(footY - GROUND_Y) < 34) {
        return { key: 'E', text: 'Lò Rèn & Mua Binh Khí (Lão Tượng Thần)', kind: 'interact' };
      }
      if (
        this.z4BaoQuyenState === 'completed' &&
        Math.abs(pxCenter - ACT2_BAO_QUYEN_X) < 52 &&
        Math.abs(footY - GROUND_Y) < 34
      ) {
        return { key: 'E', text: 'Trò Chuyện & Luyện Đan — Bảo Quyên', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_TAOIST_X) < 52 && Math.abs(footY - GROUND_Y) < 34) {
        return { key: 'E', text: 'Đối Thoại — Đạo Sĩ Thủ Đền', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_EXIT_GATE_X) < 56 && Math.abs(footY - GROUND_Y) < 38) {
        return { key: 'E', text: 'Tiến Vào Cánh Đồng Trầm Thủy', kind: 'portal' };
      }
    }

    if (this.currentMap === 'act2_tram_thuy') {
      if (pxCenter < 85 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 42) {
        return { key: 'E', text: 'Trở Lại Đền Tản Viên', kind: 'portal' };
      }
      if (Math.abs(pxCenter - ACT2_Z2_SHRINE1_X) < 46 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 34) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Đầu Đê (Nghỉ & Lưu Tiến Trình)', kind: 'shrine' };
      }
      if (
        Math.abs(pxCenter - ACT2_Z2_SHRINE2_X) < 46 &&
        Math.abs(footY - ACT2_Z2_SHRINE2_Y) < 34
      ) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Đình Ngập Nước (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT2_Z2_SEALED_DOCK_X) < 64 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 55) {
        if (this.thachCamDongUnsealed) {
          return { key: 'E', text: 'Bước Xuống Thạch Cầm Cổ Động (Bậc Đá Ngọc)', kind: 'portal' };
        }
        if (this.thuyTinhDefeated || (this.inventory.bossAshes?.tan_tro_thuy_tinh ?? 0) > 0) {
          return { key: 'E', text: 'Giải Ấn Hắc Thủy bằng Tàn Tro Thủy Tinh', kind: 'interact' };
        }
        return { key: 'E', text: 'Kiểm Tra Bia Phong Ấn — Bến Đò Sương Mù', kind: 'interact' };
      }
      if (
        Math.abs(pxCenter - ACT2_Z2_FERRYMAN_X) < 56 &&
        Math.abs(footY - ACT2_Z2_FERRYMAN_Y) < 38
      ) {
        return { key: 'E', text: 'Giao Dịch — Lão Lái Đò Mù', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_Z2_WINCH_X) < 56 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 40) {
        return this.tramThuySluiceOpen
          ? { key: 'E', text: 'Trục Tời Thủy Lực (Đã Khai Mở Cửa Cống)', kind: 'interact' }
          : { key: 'E', text: 'Kéo Trục Tời Thủy Lực (Mở Cửa Cống Bạch Đằng)', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_Z2_EXIT_PORTAL_X) < 58 && Math.abs(footY - ACT2_Z2_DRY_GROUND_Y) < 42) {
        return this.tramThuySluiceOpen
          ? { key: 'E', text: 'Tiến Xuống Đầm Lầy Bạch Đằng', kind: 'portal' }
          : { key: 'KHÓA', text: 'Cửa Cống Đóng — Kéo Trục Tời Trên Đập Tràn Cổ', kind: 'locked' };
      }
    }

    if (this.currentMap === 'act2_bach_dang') {
      if (pxCenter < 85 && Math.abs(footY - ACT2_Z3_DRY_DECK_Y) < 46) {
        return { key: 'E', text: 'Trở Lại Cánh Đồng Trầm Thủy', kind: 'portal' };
      }
      if (Math.abs(pxCenter - ACT2_Z3_SHRINE1_X) < 46 && Math.abs(footY - ACT2_Z3_DRY_DECK_Y) < 36) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Bến Cọc Bạch Đằng (Nghỉ & Lưu)', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT2_Z3_SHRINE2_X) < 46 && Math.abs(footY - ACT2_Z3_SHRINE2_Y) < 36) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Rừng Đước (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
      if (
        (this.shrineThuyCungLit || this.thuyTinhDefeated) &&
        Math.abs(pxCenter - ACT2_Z3_SHRINE3_X) < 52 &&
        Math.abs(footY - ACT2_Z3_ARENA_FLOOR_Y) < 38
      ) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Thủy Cung (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT2_Z3_DAN_DA_X) < 56 && Math.abs(footY - ACT2_Z3_SWAMP_FLOOR_Y) < 54) {
        return { key: 'E', text: 'Kiểm Tra Đàn Đá Dưới Đáy Đầm (Phong Ấn)', kind: 'interact' };
      }
      if (
        !this.bachDangShortcutDropped &&
        Math.abs(pxCenter - ACT2_Z3_SHORTCUT_WINCH_X) < 52 &&
        Math.abs(footY - ACT2_Z3_SHORTCUT_WINCH_Y) < 44
      ) {
        return { key: 'E', text: 'Kéo Dây Tời Hạ Cầu Gỗ Lối Tắt (Hoặc Chém [J])', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_Z3_EXIT_GATE_X) < 62 && Math.abs(footY - ACT2_Z3_ARENA_FLOOR_Y) < 46) {
        return this.thuyTinhDefeated
          ? { key: 'E', text: 'Mở Cổng Rừng Thiêng Cháy Rụi (Khu Vực 4)', kind: 'portal' }
          : { key: 'KHÓA', text: 'Cổng Bị Thủy Ấn Phong Tỏa — Hạ Gục Thủy Tinh', kind: 'locked' };
      }
    }

    if (this.currentMap === 'act2_thach_cam_dong') {
      if (Math.abs(pxCenter - THACH_CAM_RETURN_X) < 58 && Math.abs(footY - THACH_CAM_FLOOR_Y) < 46) {
        return { key: 'E', text: 'Trở Lên Bến Đò Sương Mù (Cánh Đồng Trầm Thủy)', kind: 'portal' };
      }
      if (
        (this.macThanhAmDefeated || this.shrineThachCamLit) &&
        Math.abs(pxCenter - THACH_CAM_SHRINE_X) < 50 &&
        Math.abs(footY - THACH_CAM_FLOOR_Y) < 38
      ) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Thạch Cầm Động (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
    }

    if (this.currentMap === 'act2_mo_co') {
      if (Math.abs(pxCenter - MO_CO_RETURN_X) < 58 && Math.abs(footY - MO_CO_FLOOR_Y) < 46) {
        return { key: 'E', text: 'Trở Lên Rừng Thiêng Cháy Rụi (Hang Rễ)', kind: 'portal' };
      }
      if (
        (this.lyThietYDefeated || this.shrineMoCoLit) &&
        Math.abs(pxCenter - MO_CO_SHRINE_X) < 52 &&
        Math.abs(footY - MO_CO_FLOOR_Y) < 40
      ) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Mộ Cổ (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
      if (
        !this.z4HasKhacMinhRelics &&
        this.z4BaoQuyenState !== 'completed' &&
        Math.abs(pxCenter - MO_CO_KHAC_MINH_X) < 54 &&
        Math.abs(footY - MO_CO_FLOOR_Y) < 42
      ) {
        return { key: 'E', text: 'Kiểm Tra Di Thể Đạo Sĩ Khắc Minh', kind: 'interact' };
      }
    }

    if (this.currentMap === 'act2_rung_thieng') {
      if (pxCenter < 96 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 48) {
        return { key: 'E', text: 'Trở Lại Thủy Cung Sụp Đổ (Bạch Đằng)', kind: 'portal' };
      }
      if (Math.abs(pxCenter - ACT2_Z4_SHRINE1_X) < 48 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 40) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Bìa Rừng Cháy (Nghỉ & Lưu)', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT2_Z4_SHRINE2_X) < 48 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 40) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Thung Lũng Tro (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
      if (
        (this.mocVuongDefeated || this.shrineRungThiengLit) &&
        Math.abs(pxCenter - ACT2_Z4_SHRINE3_X) < 52 &&
        Math.abs(footY - ACT2_Z4_FLOOR_Y) < 42
      ) {
        return { key: 'E', text: 'Thắp Nhang Lư Hương Rừng Thiêng (Nghỉ & Dịch Chuyển)', kind: 'shrine' };
      }
      if (
        !this.rungThiengShortcutDropped &&
        Math.abs(pxCenter - ACT2_Z4_SHORTCUT_X) < 54 &&
        Math.abs(footY - ACT2_Z4_SHORTCUT_Y) < 46
      ) {
        return { key: 'E', text: 'Đẩy Đổ Thân Cây Cháy Mở Lối Tắt (Hoặc Chém [J])', kind: 'interact' };
      }
      if (
        !this.z4WaterChannelOpened &&
        Math.abs(pxCenter - ACT2_Z4_WATER_CHANNEL_X) < 52 &&
        Math.abs(footY - ACT2_Z4_WATER_CHANNEL_Y) < 42
      ) {
        return { key: 'E', text: 'Khai Thông Mạch Nước Núi (Dập Tắt Tường Lửa)', kind: 'interact' };
      }
      if (
        Math.abs(pxCenter - ACT2_Z4_SHRINE_KEEPER_X) < 52 &&
        Math.abs(footY - ACT2_Z4_FLOOR_Y) < 42
      ) {
        return {
          key: 'E',
          text:
            this.z4HasNgocBoiTranSon && this.z4ShrineKeeperState !== 'completed'
              ? 'Trao Ngọc Bội Trấn Sơn Cho Người Canh Miếu'
              : 'Trò Chuyện Người Canh Miếu Hấp Hối',
          kind: 'interact',
        };
      }
      if (
        Math.abs(pxCenter - ACT2_Z4_TOMB_ENTRANCE_X) < 56 &&
        Math.abs(footY - ACT2_Z4_LOWER_FLOOR_Y) < 44
      ) {
        return this.z4TombWallBroken
          ? { key: 'E', text: 'Tiến Vào Mộ Cổ Tướng Quân (Hầm Tro Ngàn Năm)', kind: 'portal' }
          : { key: 'KHÓA', text: 'Tường Đá Cổ Bị Nứt — Dùng Chum Dầu hoặc Hỏa Phù phá mở', kind: 'locked' };
      }
      if (
        this.z4BaoQuyenState !== 'completed' &&
        Math.abs(pxCenter - ACT2_Z4_BAO_QUYEN_X) < 52 &&
        Math.abs(footY - ACT2_Z4_BAO_QUYEN_Y) < 44
      ) {
        return {
          key: 'E',
          text: this.z4HasKhacMinhRelics
            ? 'Trao Di Vật Khắc Minh Cho Nữ Đạo Sĩ Bảo Quyên'
            : 'Trò Chuyện Nữ Đạo Sĩ Lạc Đường — Bảo Quyên',
          kind: 'interact',
        };
      }
      for (const bell of ACT2_Z4_BELL_LOCATIONS) {
        if (this.z4BellsCleared.includes(bell.index)) continue;
        const alreadyActive = this.enemies.some(
          (en) =>
            en.type === 'oan_hon_kiem_si' &&
            en.bellIndex === bell.index &&
            en.state !== 'dead' &&
            en.state !== 'dying',
        );
        if (alreadyActive) continue;
        if (Math.abs(pxCenter - bell.x) < 48 && Math.abs(footY - bell.y) < 44) {
          return { key: 'E', text: `Thỉnh Chuông Chiêu Hồn (${bell.tierLabel})`, kind: 'interact' };
        }
      }
      if (
        this.z4BellsCleared.length >= 3 &&
        !this.z4BellRewardClaimed &&
        Math.abs(pxCenter - ACT2_Z4_BELL_ALTAR_X) < 56 &&
        Math.abs(footY - ACT2_Z4_FLOOR_Y) < 44
      ) {
        return { key: 'E', text: 'Đáp Lễ Anh Linh Triều Đình', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_Z4_EXIT_GATE_X) < 62 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 48) {
        return this.mocVuongDefeated
          ? { key: 'E', text: 'Mở Cổng Đỉnh Tản Viên (Khu Vực 5)', kind: 'portal' }
          : { key: 'KHÓA', text: 'Rễ Cổ Thụ Phong Ấn — Hạ Gục Mộc Vương Thần Mộc', kind: 'locked' };
      }
    }

    if (this.currentMap === 'act2_dinh_tan_vien') {
      if (Math.abs(pxCenter - ACT2_Z5_SHRINE1_X) < 50 && Math.abs(footY - ACT2_Z5_FOOT_Y) < 38) {
        return { key: 'E', text: 'Nghỉ Ngơi — Lư Hương Chân Dốc Tản Viên', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT2_Z5_SHRINE2_X) < 50 && Math.abs(footY - ACT2_Z5_SHRINE2_Y) < 38) {
        return { key: 'E', text: 'Nghỉ Ngơi — Lư Hương Thềm Cổ Điện', kind: 'shrine' };
      }
      if (
        Math.abs(pxCenter - ACT2_Z5_BIA_DA_X) < 56 &&
        Math.abs(footY - getAct2Z5BaseY(ACT2_Z5_BIA_DA_X)) < 48
      ) {
        return { key: 'E', text: 'Đọc Bia Đá Ký Ức', kind: 'interact' };
      }
      const nearReturnGate =
        Math.abs(pxCenter - ACT2_Z5_SHORTCUT_RETURN_X) < 58 &&
        Math.abs(footY - ACT2_Z5_FOOT_Y) < 48;
      const nearUpperGate =
        Math.abs(pxCenter - ACT2_Z5_SHORTCUT_GATE_X) < 58 &&
        Math.abs(footY - getAct2Z5BaseY(ACT2_Z5_SHORTCUT_GATE_X)) < 48;
      if (nearReturnGate || nearUpperGate) {
        return this.z5ShortcutUnlocked
          ? { key: 'E', text: 'Dịch Chuyển Cổng Tắt', kind: 'portal' }
          : { key: 'KHÓA', text: 'Cổng Tắt Phong Ấn (Hạ Gục Hắc Thạch Đại Tướng)', kind: 'locked' };
      }
      if (
        Math.abs(pxCenter - ACT2_Z5_ACT3_GATE_X) < 62 &&
        Math.abs(footY - ACT2_Z5_SUMMIT_Y) < 48
      ) {
        return this.sonTinhDefeated
          ? { key: 'E', text: 'Tiến Về Thôn Nhỏ', kind: 'portal' }
          : { key: 'KHÓA', text: 'Lối Xuống Thôn Nhỏ — Phong Ấn Thượng Điện', kind: 'locked' };
      }
    }

    if (this.currentMap === 'act3_thon_nho') {
      if (Math.abs(pxCenter - ACT3_Z1_SHRINE_X) < 48 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 34) {
        return { key: 'E', text: 'Nghỉ Ngơi — Lư Hương Đầu Thôn', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT3_DUC_TRI_X) < 56 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 38) {
        return { key: 'E', text: 'Trò Chuyện Trưởng Thôn Đức Trí', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT3_HUY_HOANG_X) < 56 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 38) {
        return {
          key: 'E',
          text:
            this.huyHoangQuestState === 'active' && (this.inventory.herbs.thao_duoc_bach_cot ?? 0) >= 1
              ? 'Giao Thảo Dược Bạch Cốt Cho Lương Y Huy Hoàng'
              : 'Trò Chuyện Lương Y Huy Hoàng',
          kind: 'interact',
        };
      }
      if (Math.abs(pxCenter - ACT3_MINH_DUC_X) < 56 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 38) {
        return { key: 'E', text: 'Trò Chuyện Quan Võ Minh Đức', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT3_Z1_EXIT_GATE_X) < 62 && Math.abs(footY - ACT3_Z1_HUB_FLOOR_Y) < 42) {
        return this.hasCongThanhCoKey
          ? { key: 'E', text: 'Mở Cổng Thành Cổ — Tiến Ra Ngoại Vi Chiến Hào', kind: 'portal' }
          : { key: 'KHÓA', text: 'Cổng Thành Cổ Khóa Chặt — Tìm Trưởng Thôn Đức Trí', kind: 'locked' };
      }
    }

    if (this.currentMap === 'act3_ngoai_vi') {
      if (Math.abs(pxCenter - ACT3_Z2_SHRINE1_X) < 48 && Math.abs(footY - ACT3_Z2_FLOOR_Y) < 34) {
        return { key: 'E', text: 'Nghỉ Ngơi — Lư Hương Chiến Hào Ngoại Vi', kind: 'shrine' };
      }
      if (Math.abs(pxCenter - ACT3_Z2_SHRINE2_X) < 48 && Math.abs(footY - ACT3_Z2_FLOOR_Y) < 34) {
        return { key: 'E', text: 'Nghỉ Ngơi — Lư Hương Pháo Đài Đá Ong', kind: 'shrine' };
      }
      const lth = this.enemies.find(
        (en) => en.mapId === 'act3_ngoai_vi' && en.type === 'le_thanh_ha' && en.state !== 'dead',
      );
      if (lth && !lth.duelSparring) {
        const lthCx = lth.x + lth.w * 0.5;
        if (Math.abs(pxCenter - lthCx) < 68 && Math.abs(footY - (lth.y + lth.h)) < 48) {
          return {
            key: 'E',
            text: this.leThanhHaDuelWon || lth.duelYielded ? 'Trò Chuyện Lê Thanh Hà' : 'Đối Thoại & Thỉnh Giáo Lê Thanh Hà',
            kind: 'interact',
          };
        }
      }
      if (Math.abs(pxCenter - ACT3_Z2_COLOA_GATE_X) < 68 && Math.abs(footY - ACT3_Z2_FLOOR_Y) < 48) {
        return this.thietGiapThuThanhDefeated
          ? { key: 'E', text: 'Quan Sát Cổng Thành Cổ Loa', kind: 'portal' }
          : { key: 'KHÓA', text: 'Cổng Thành Cổ Loa Phong Tỏa — Hạ Gục Thiết Giáp Thủ Thành', kind: 'locked' };
      }
    }

    return null;
  }

  private findActiveBosses(): NonNullable<HudSnapshot['activeBosses']> {
    const pxCenter = this.player.x + this.player.w / 2;
    const list: NonNullable<HudSnapshot['activeBosses']> = [];
    for (const e of this.enemies) {
      if (e.mapId !== this.currentMap || e.state === 'dead' || e.state === 'dying') continue;
      // Strict guard: Regular enemies (Tàn Binh, Mộc Tinh, Cung Thủ Lửa Đen, Vong Hồn, etc.) MUST NEVER trigger bottom Boss Bar!
      const isGatekeeperElite =
        e.isElite &&
        (e.type === 'quy_sai' || e.type === 'quy_sai_hac_am' || e.type === 'oan_hon_kiem_si');
      if (!e.isBoss && !isGatekeeperElite) continue;
      const distLimit = e.isBoss ? 720 : 280;
      if (Math.abs(e.x + e.w / 2 - pxCenter) < distLimit && Math.abs(e.y - this.player.y) < 240) {
        const subtitle =
          e.type === 'manh_ba'
            ? e.phase2Triggered
              ? 'GIAI ĐOẠN II · BÙNG NỔ ÂM KHÍ'
              : 'Trùm Phụ Hồi 1 · Vạc Canh Vong Tình'
            : e.type === 'huyet_ma'
              ? 'Trùm Phụ Địa Ngục · Đáy Sông Lửa Âm Ti'
              : e.type === 'tran_hac_thuy'
                ? 'Đô Đốc Sa Ngã · Kiếm Sĩ Đập Tràn Cổ'
                : e.type === 'thuy_tinh'
                  ? e.phase2Triggered
                    ? 'GIAI ĐOẠN II · CUỒNG NỘ THỦY THẦN'
                    : 'Trùm Chính Hồi II · Thủy Cung Sa Đọa'
                  : e.type === 'mac_thanh_am'
                    ? e.phase2Triggered
                      ? 'GIAI ĐOẠN II · TUYỆT KHÚC TRẤN THỦY'
                      : 'Trùm Ẩn Hồi II · Thạch Cầm Cổ Động'
                    : e.type === 'chu_xich_viem'
                      ? 'Tiểu Trùm Hồi II · Miếu Thần Bị Thiêu Rụi'
                      : e.type === 'ly_thiet_y'
                        ? e.phase2Triggered
                          ? 'GIAI ĐOẠN II · THIẾT HỎA CUỒNG NỘ'
                          : 'Hầm Tro Ngàn Năm · Thủ Lĩnh Cấm Vệ'
                        : e.type === 'oan_hon_kiem_si'
                          ? 'Oan Hồn Triều Đình · Thử Thách Chuông Đồng'
                            : e.type === 'moc_vuong'
                              ? e.phase2Triggered
                                ? 'GIAI ĐOẠN II · CUỒNG NỘ RỪNG THIÊNG'
                                : 'Trùm Chính Hồi II · Cổ Mộc Tế Đàn'
                              : e.type === 'hac_thach_dai_tuong'
                                ? 'Tiểu Trùm Hồi II · Hang Linh Mạch & Hậu Điện'
                                : e.type === 'doi_truong_hoa_mai'
                                  ? 'Tiểu Trùm Hồi III · Pháo Đài Đá Ong Ngoại Vi'
                                  : e.type === 'thiet_giap_thu_thanh'
                                    ? 'Tiểu Trùm Hồi III · Trấn Ải Cổ Loa'
                                    : e.type === 'le_thanh_ha'
                                      ? 'Tỷ Thí Kiếm Đạo · Hoang Địa Cổ Loa'
                                      : e.type === 'son_tinh'
                                  ? e.phase2Triggered
                                    ? 'GIAI ĐOẠN II · THẦN TRƯỢNG HẮC LÔI'
                                    : 'Trùm Cuối Hồi II · Thượng Điện Tế Trời'
                                  : e.type === 'nguu_dau' || e.type === 'ma_dien'
                              ? e.phase2Triggered
                                ? 'GIAI ĐOẠN II · HẮC LINH HỢP THỂ'
                                : 'Song Trùm Cuối Hồi 1 · Chân Nam Thiên Môn'
                              : undefined;
        list.push({
          id: e.id,
          name: e.name,
          subtitle,
          isBoss: Boolean(e.isBoss),
          phase2: Boolean(e.phase2Triggered),
          hp: Math.round(e.hp),
          maxHp: e.maxHp,
          trailHp: Math.round(e.trailHp ?? e.hp),
          recentDamage: Math.round(e.recentDamage ?? 0),
          recentDamageAlpha: Number((e.recentDamageAlpha ?? 0).toFixed(2)),
          posture: Math.round(e.posture),
          maxPosture: e.maxPosture,
          staggered: e.state === 'staggered',
        });
      }
    }
    return list;
  }

  public getHudSnapshot(): HudSnapshot {
    const zone = getZoneForMapAndX(this.currentMap, this.player.x, this.player.y);
    const tpFade =
      this.teleportFadeTimer > 0
        ? Math.sin(Math.min(1, this.teleportFadeTimer / 0.72) * Math.PI)
        : 0;
    const doorFade =
      this.doorFadeTimer > 0
        ? Math.sin(Math.min(1, this.doorFadeTimer / DOOR_FADE_DURATION_SEC) * Math.PI)
        : 0;
    const fadeAlpha = Math.max(tpFade, doorFade);
    const allActiveElitesAndBosses = this.findActiveBosses();
    const activeBosses = allActiveElitesAndBosses.filter((b) => b.isBoss);
    const activeElite = activeBosses[0] ?? allActiveElitesAndBosses[0] ?? null;
    const deathBannerAlpha =
      this.phase === 'dying'
        ? Math.min(1, Math.max(0, (DEATH_BANNER_DURATION_SEC - this.deathSequenceTimer) / 0.75))
        : 0;

    return {
      phase: this.phase,
      currentMap: this.currentMap,
      zoneName: zone.name,
      zoneSubtitle: zone.subtitle,
      hp: Math.round(this.player.hp),
      maxHp: this.player.maxHp,
      stamina: Math.round(this.player.stamina),
      maxStamina: this.player.maxStamina,
      mana: Math.round(this.player.mana),
      maxMana: this.player.maxMana,
      posture: Math.round(this.player.posture),
      maxPosture: this.player.maxPosture,
      inCombat:
        this.combatTimer > 0 ||
        this.player.posture > 0 ||
        this.fogGatesActive ||
        this.zone3FogGatesActive ||
        this.thuyTinhFogGatesActive ||
        this.thachCamFogGatesActive ||
        this.chuXichViemFogGatesActive ||
        this.mocVuongFogGatesActive ||
        this.lyThietYFogGatesActive ||
        this.hacThachFogGatesActive ||
        this.sonTinhFogGatesActive,
      tramLuan: Math.round(this.player.tramLuan),
      maxTramLuan: this.player.maxTramLuan,
      inMud: this.player.inMud,
      inHacThuy: Boolean(this.player.inHacThuy),
      inAshBed: Boolean(this.player.inAshBed),
      ashHeatAccum: Math.round(this.player.ashHeatAccum ?? 0),
      emberWardTimer: Number((this.player.emberWardTimer ?? 0).toFixed(1)),
      fireWardTimer: Number((this.player.fireWardTimer ?? 0).toFixed(1)),
      hacThuyCorrosionTimer: Number((this.player.hacThuyCorrosionTimer ?? 0).toFixed(1)),
      hacThuyResistTimer: Number((this.player.hacThuyResistTimer ?? 0).toFixed(1)),
      quenLangTimer: Number(this.player.quenLangTimer.toFixed(1)),
      blackFireBurnTimer: Number(this.player.blackFireBurnTimer.toFixed(1)),
      gourdCharges: this.player.gourdCharges,
      maxGourdCharges: this.player.maxGourdCharges,
      gourdHealFlashTimer: Number((this.player.gourdHealFlashTimer ?? 0).toFixed(2)),
      gourdHealSeq: this.gourdHealSeq,
      gradualHealActive: this.player.activeBuffs.some(
        (b) => (b.hpPerSec ?? 0) > 0 && b.remaining > 0,
      ),
      steepedHerbs: [...this.player.steepedHerbs],
      activeBuffs: this.player.activeBuffs.map((b) => ({ ...b })),
      inventory: {
        hasLenhBai: this.inventory.hasLenhBai,
        hasChiaKhoaCauNaiHa: this.inventory.hasChiaKhoaCauNaiHa,
        hasChiaKhoaNamThienMon: this.inventory.hasChiaKhoaNamThienMon,
        hasAnTinNamThienMon: this.inventory.hasAnTinNamThienMon,
        hasVongCuongHuyetMa: this.inventory.hasVongCuongHuyetMa,
        hasSungHoaMai: this.inventory.hasSungHoaMai,
        hasThuyHanhPhu: Boolean(this.inventory.hasThuyHanhPhu),
        ownedRangedWeapons: [
          ...Array.from(
            new Set<RangedWeaponId>([
              ...(this.inventory.ownedRangedWeapons ?? []),
              ...(this.inventory.hasSungHoaMai ? (['sung_hoa_mai'] as RangedWeaponId[]) : []),
            ]),
          ),
        ],
        equippedRanged: this.inventory.equippedRanged,
        hasBuaHoaNguc: this.inventory.hasBuaHoaNguc,
        ownedSpells: [...(this.inventory.ownedSpells ?? (this.inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : []))],
        equippedSpells: syncEquippedSpells({
          ownedSpells: this.inventory.ownedSpells ?? (this.inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : []),
          equippedSpells: this.inventory.equippedSpells,
          equippedSpell: this.inventory.equippedSpell,
          intelligence: this.inventory.attributes.intelligence,
          spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
        }).equippedSpells,
        equippedSpell: this.inventory.equippedSpell,
        herbs: { ...this.inventory.herbs },
        steepedHerbs: [...this.inventory.steepedHerbs],
        consumables: { ...this.inventory.consumables },
        unlockedRecipes: [...this.inventory.unlockedRecipes],
        bossAshes: {
          tan_tro_manh_ba: this.inventory.bossAshes?.tan_tro_manh_ba ?? 0,
          tan_tro_huyet_ma: this.inventory.bossAshes?.tan_tro_huyet_ma ?? 0,
          tan_tro_nguu_ma: this.inventory.bossAshes?.tan_tro_nguu_ma ?? 0,
          tan_tro_thuy_tinh: this.inventory.bossAshes?.tan_tro_thuy_tinh ?? 0,
          tan_tro_moc_vuong: this.inventory.bossAshes?.tan_tro_moc_vuong ?? 0,
          tan_tro_son_tinh: this.inventory.bossAshes?.tan_tro_son_tinh ?? 0,
        },
        honPhach: this.inventory.honPhach,
        thanThiet: this.inventory.upgradeMaterials.than_thiet,
        upgradeMaterials: { ...this.inventory.upgradeMaterials },
        weaponLevel: this.inventory.weaponLevel,
        ownedWeapons: [...(this.inventory.ownedWeapons ?? ['huyet_linh_dao'])],
        equippedWeapon: this.inventory.equippedWeapon ?? 'huyet_linh_dao',
        armorLevel: this.inventory.armorLevel,
        ownedArmors: [...this.inventory.ownedArmors],
        equippedArmor: this.inventory.equippedArmor,
        ringSlotsUnlocked: Boolean(this.inventory.ringSlotsUnlocked),
        ownedRings: [...(this.inventory.ownedRings ?? [])],
        equippedRings: [
          this.inventory.equippedRings?.[0] ?? null,
          this.inventory.equippedRings?.[1] ?? null,
        ],
        manhBauRuou: this.inventory.manhBauRuou ?? 0,
        hatGiongCoThu: this.inventory.hatGiongCoThu ?? 0,
        gourdChargeUpgrades: this.inventory.gourdChargeUpgrades ?? 0,
        gourdPotencyUpgrades: this.inventory.gourdPotencyUpgrades ?? 0,
        linhChauHoanCot: this.inventory.linhChauHoanCot ?? 0,
        manhKhacPhu: this.inventory.manhKhacPhu ?? 0,
        spellSlotUpgrades: this.inventory.spellSlotUpgrades ?? 0,
        baoQuyenRespecPearlBought: Boolean(this.inventory.baoQuyenRespecPearlBought),
        baoQuyenSpellSlotBought: Boolean(this.inventory.baoQuyenSpellSlotBought),
        weaponInfusions: { ...(this.inventory.weaponInfusions ?? {}) },
        ownedEmbers: [...(this.inventory.ownedEmbers ?? [])],
        unlockedEmbers: [...(this.inventory.unlockedEmbers ?? [])],
        itemUpgrades: { ...this.inventory.itemUpgrades },
        attributes: { ...this.inventory.attributes },
      },
      selectedConsumable: syncSelectedConsumable(
        this.selectedConsumable,
        this.inventory.consumables,
      ),
      quickSlotSwapSeq: this.quickSlotSwapSeq,
      unlockedShrines: [...this.unlockedShrines],
      activeShrineId: this.activeShrineId,
      teleportFadeAlpha: fadeAlpha,
      gateUnlocked: this.gateUnlocked,
      bridgeGateUnlocked: this.bridgeGateUnlocked,
      upperBridgeGateUnlocked: this.upperBridgeGateUnlocked,
      namThienGateUnlocked: this.namThienGateUnlocked,
      watchtowerLeverPulled: this.watchtowerLeverPulled,
      pit2LeverPulled: this.pit2LeverPulled,
      manhBaDefeated: this.manhBaDefeated,
      duoBossDefeated: this.duoBossDefeated,
      huyetMaDefeated: this.huyetMaDefeated,
      tranHacThuyDefeated: this.tranHacThuyDefeated,
      thuyTinhDefeated: this.thuyTinhDefeated,
      thuyTinhIntroSeen: this.thuyTinhIntroSeen,
      blacksmithTalked: this.blacksmithTalked,
      knightQuestState: this.knightQuestState,
      oldManMet: this.oldManMet,
      gunCooldown: Number(this.player.gunCooldown.toFixed(2)),
      spellCooldown: Number(this.player.spellCooldown.toFixed(2)),
      chestOpened: this.chestOpened,
      shrineLit: this.shrineLit,
      shrine2Lit: this.shrine2Lit,
      shrine3Lit: this.shrine3Lit,
      shrineSuoiReuLit: this.shrineSuoiReuLit,
      shrineTanVienLit: this.shrineTanVienLit,
      shrineDauDeLit: this.shrineDauDeLit,
      shrineDinhNgapNuocLit: this.shrineDinhNgapNuocLit,
      shrineBenCocLit: this.shrineBenCocLit,
      shrineRungDuocLit: this.shrineRungDuocLit,
      shrineThuyCungLit: this.shrineThuyCungLit,
      shrineDienPhanXetLit: this.shrineDienPhanXetLit,
      shrineThachCamLit: this.shrineThachCamLit,
      shrineBiaRungChayLit: this.shrineBiaRungChayLit,
      shrineThungLungTroLit: this.shrineThungLungTroLit,
      shrineRungThiengLit: this.shrineRungThiengLit,
      shrineMoCoLit: this.shrineMoCoLit,
      rungThiengShortcutDropped: this.rungThiengShortcutDropped,
      chuXichViemDefeated: this.chuXichViemDefeated,
      mocVuongDefeated: this.mocVuongDefeated,
      lyThietYDefeated: this.lyThietYDefeated,
      z4TombWallBroken: this.z4TombWallBroken,
      z4BaoQuyenState: this.z4BaoQuyenState,
      z4HasKhacMinhRelics: this.z4HasKhacMinhRelics,
      z4BellsCleared: [...this.z4BellsCleared],
      z4BellRewardClaimed: this.z4BellRewardClaimed,
      z4ShrineKeeperState: this.z4ShrineKeeperState,
      z4HasNgocBoiTranSon: this.z4HasNgocBoiTranSon,
      z4WaterChannelOpened: this.z4WaterChannelOpened,
      z4BurnableWallBroken: this.z4BurnableWallBroken,
      z4EmberGaleActive: this.z4EmberGaleTimer > 0,
      z4RootSnareTimer: Number(this.z4RootSnareTimer.toFixed(2)),
      thachCamDongUnsealed: this.thachCamDongUnsealed,
      macThanhAmDefeated: this.macThanhAmDefeated,
      jukeboxTrack: this.jukeboxTrack,
      tramThuyDrawbridgeDropped: this.tramThuyDrawbridgeDropped,
      tramThuySluiceOpen: this.tramThuySluiceOpen,
      bachDangShortcutDropped: this.bachDangShortcutDropped,
      ferrymanMet: this.ferrymanMet,
      act2Unlocked: this.act2Unlocked,
      daoSiMet: this.daoSiMet,
      worldState: this.getWorldState(),
      areaBanner: this.areaBanner ? { ...this.areaBanner } : null,
      overencumbered: isArmorOverencumbered(this.player.equippedArmor, this.inventory.attributes.endurance),
      deathBannerAlpha,
      droppedSoulsAmount: this.droppedSouls ? this.droppedSouls.amount : 0,
      prompt: this.computeContextPrompt(),
      grappleAvailable: Boolean(
        this.phase === 'playing' &&
          this.player.action !== 'grapple' &&
          this.player.grappleCooldown <= 0 &&
          findNearestGrappleLantern(
            this.player.x + this.player.w / 2,
            this.player.y + this.player.h / 2,
            this.player.facing,
            getLanternsForMap(this.currentMap),
            undefined,
            this.getDisabledLanternIds(),
          ),
      ),
      activeElite,
      activeBosses,
      dialogue: this.dialogue ? { ...this.dialogue } : null,
      pendingSummon: this.pendingSummonId
        ? (() => {
            const cfg = getSummonCompanionById(this.pendingSummonId);
            return cfg
              ? {
                  companionId: cfg.id,
                  name: cfg.name,
                  title: cfg.title,
                  lore: cfg.lore,
                }
              : null;
          })()
        : null,
      minhDucCompanionAccepted: this.minhDucCompanionAccepted,
      activeCompanion:
        this.activeCompanion &&
        this.activeCompanion.mapId === this.currentMap &&
        this.activeCompanion.state !== 'dissipating'
          ? {
              id: this.activeCompanion.configId,
              name: this.activeCompanion.name,
              title: this.activeCompanion.title,
              hp: Math.ceil(this.activeCompanion.hp),
              maxHp: this.activeCompanion.maxHp,
              rigStyle: this.activeCompanion.rigStyle,
            }
          : null,
      toast: this.toast ? { ...this.toast } : null,
      pickupBanner: this.pickupBanner ? { ...this.pickupBanner } : null,
      cutscene: this.getCutsceneSnapshot(),
      muted: this.sound.muted,
      bgmMuted: this.sound.bgmMuted,
      bgmVolume: this.sound.bgmVolume,
      saveSummary: this.saveSummary
        ? {
            exists: this.saveSummary.exists,
            level: this.saveSummary.level,
            activeShrineId: this.saveSummary.activeShrineId,
          }
        : null,
      lightningCharged: this.player.lightningChargeTimer > 0,
      activeTutorial: this.activeTutorial,
      spellSwapSeq: this.spellSwapSeq,
      isMemoryRematch: this.isMemoryRematch,
      memoryBossId: this.memoryBossId,
      memoryBossName: this.memoryBossId ? this.getMemoryBossConfig(this.memoryBossId).name : null,
      stats: {
        kills: this.stats.kills,
        perfectDeflects: this.stats.perfectDeflects,
        perfectDodges: this.stats.perfectDodges,
        elapsedSec: Math.floor(this.runElapsedSec),
        distancePercent:
          this.currentMap === 'act2_dinh_tan_vien'
            ? Math.min(100, Math.round((this.player.x / ACT2_Z5_WIDTH) * 100))
            : this.currentMap === 'act2_mo_co'
            ? Math.min(100, Math.round((this.player.x / MO_CO_WIDTH) * 100))
            : this.currentMap === 'act2_rung_thieng'
              ? Math.min(100, Math.round((this.player.x / ACT2_Z4_WIDTH) * 100))
              : this.currentMap === 'act2_thach_cam_dong'
                ? Math.min(100, Math.round((this.player.x / THACH_CAM_WIDTH) * 100))
                : this.currentMap === 'act2_bach_dang'
                  ? Math.min(100, Math.round((this.player.x / ACT2_Z3_WIDTH) * 100))
                  : this.currentMap === 'act2_tram_thuy'
                    ? Math.min(100, Math.round((this.player.x / ACT2_Z2_WIDTH) * 100))
                    : this.currentMap === 'act2_tan_vien'
                      ? Math.min(100, Math.round((this.player.x / ACT2_WIDTH) * 100))
                      : this.currentMap === 'main'
                        ? Math.min(100, Math.round((this.player.x / NAM_THIEN_PORTAL_X) * 100))
                        : this.currentMap === 'watchtower'
                          ? 44
                          : 52,
      },
    };
  }

  private pushHud() {
    this.onHudUpdate(this.getHudSnapshot());
  }

  private render() {
    const shakeMag = this.shakeTrauma * this.shakeTrauma * 6;
    const shakeX = shakeMag > 0.1 ? (Math.random() * 2 - 1) * shakeMag : 0;
    const shakeY = shakeMag > 0.1 ? (Math.random() * 2 - 1) * shakeMag : 0;
    const nearestLantern =
      this.phase === 'playing' && this.player.action !== 'grapple'
        ? findNearestGrappleLantern(
            this.player.x + this.player.w / 2,
            this.player.y + this.player.h / 2,
            this.player.facing,
            getLanternsForMap(this.currentMap),
            undefined,
            this.getDisabledLanternIds(),
          )
        : null;
    const nearestDoorway = this.phase === 'playing' ? this.findNearestDoorway() : null;
    const mocVuongBoss =
      this.currentMap === 'act2_rung_thieng'
        ? this.enemies.find((en) => en.type === 'moc_vuong' && en.state !== 'dead')
        : null;

    renderWorld(this.ctx, {
      time: this.elapsedTime,
      currentMap: this.currentMap,
      cameraX: this.cameraX,
      cameraY: this.cameraY,
      cameraZoom: this.cameraZoom,
      cutsceneShockwaveTimer: this.cutsceneShockwaveTimer,
      shakeX,
      shakeY,
      gateOpenProgress: this.gateOpenProgress,
      bridgeGateOpenProgress: this.bridgeGateOpenProgress,
      upperBridgeGateOpenProgress: this.upperBridgeGateOpenProgress,
      namThienGateOpenProgress: this.namThienGateOpenProgress,
      watchtowerLeverPulled: this.watchtowerLeverPulled,
      pit2LeverPulled: this.pit2LeverPulled,
      shrineLit: this.shrineLit,
      shrineWaveTimer: this.shrineWaveTimer,
      shrine2Lit: this.shrine2Lit,
      shrine2WaveTimer: this.shrine2WaveTimer,
      shrine3Lit: this.shrine3Lit,
      shrine3WaveTimer: this.shrine3WaveTimer,
      shrineDienPhanXetLit: this.shrineDienPhanXetLit,
      shrineDienPhanXetWaveTimer: this.shrineDienPhanXetWaveTimer,
      shrineSuoiReuLit: this.shrineSuoiReuLit,
      shrineSuoiReuWaveTimer: this.shrineSuoiReuWaveTimer,
      shrineTanVienLit: this.shrineTanVienLit,
      shrineTanVienWaveTimer: this.shrineTanVienWaveTimer,
      shrineDauDeLit: this.shrineDauDeLit,
      shrineDauDeWaveTimer: this.shrineDauDeWaveTimer,
      shrineDinhNgapNuocLit: this.shrineDinhNgapNuocLit,
      shrineDinhNgapNuocWaveTimer: this.shrineDinhNgapNuocWaveTimer,
      tramThuyDrawbridgeDropped: this.tramThuyDrawbridgeDropped,
      tramThuySluiceOpen: this.tramThuySluiceOpen,
      tramThuySluiceProgress: this.tramThuySluiceProgress,
      shrineBenCocLit: this.shrineBenCocLit,
      shrineBenCocWaveTimer: this.shrineBenCocWaveTimer,
      shrineRungDuocLit: this.shrineRungDuocLit,
      shrineRungDuocWaveTimer: this.shrineRungDuocWaveTimer,
      shrineThuyCungLit: this.shrineThuyCungLit,
      shrineThuyCungWaveTimer: this.shrineThuyCungWaveTimer,
      shrineThachCamLit: this.shrineThachCamLit,
      shrineThachCamWaveTimer: this.shrineThachCamWaveTimer,
      shrineBiaRungChayLit: this.shrineBiaRungChayLit,
      shrineBiaRungChayWaveTimer: this.shrineBiaRungChayWaveTimer,
      shrineThungLungTroLit: this.shrineThungLungTroLit,
      shrineThungLungTroWaveTimer: this.shrineThungLungTroWaveTimer,
      shrineRungThiengLit: this.shrineRungThiengLit,
      shrineRungThiengWaveTimer: this.shrineRungThiengWaveTimer,
      shrineMoCoLit: this.shrineMoCoLit,
      shrineMoCoWaveTimer: this.shrineMoCoWaveTimer,
      platforms:
        this.currentMap === 'act2_dinh_tan_vien'
          ? ACT2_Z5_PLATFORMS
          : this.currentMap === 'act3_thon_nho'
            ? ACT3_Z1_PLATFORMS
            : this.currentMap === 'act3_ngoai_vi'
              ? ACT3_Z2_PLATFORMS
              : undefined,
      shrineDauThonLit: this.shrineDauThonLit,
      shrineDauThonWaveTimer: this.shrineDauThonWaveTimer,
      shrineNgoaiViLit: this.shrineNgoaiViLit,
      shrineNgoaiViWaveTimer: this.shrineNgoaiViWaveTimer,
      shrinePhaoDaiLit: this.shrinePhaoDaiLit,
      shrinePhaoDaiWaveTimer: this.shrinePhaoDaiWaveTimer,
      doiTruongHoaMaiDefeated:
        this.isMemoryRematch && this.memoryBossId === 'doi_truong_hoa_mai'
          ? false
          : this.doiTruongHoaMaiDefeated,
      doiTruongFogGatesActive: this.doiTruongFogGatesActive,
      thietGiapThuThanhDefeated:
        this.isMemoryRematch && this.memoryBossId === 'thiet_giap_thu_thanh'
          ? false
          : this.thietGiapThuThanhDefeated,
      thietGiapFogGatesActive: this.thietGiapFogGatesActive,
      ducTriQuestState: this.ducTriQuestState,
      huyHoangQuestState: this.huyHoangQuestState,
      leThanhHaDuelWon: this.leThanhHaDuelWon,
      hasCongThanhCoKey: this.hasCongThanhCoKey,
      congThanhCoUnlocked: this.hasCongThanhCoKey,
      coloaUnlocked: this.thietGiapThuThanhDefeated,
      act3Entered: this.act3Entered,
      z5ShortcutUnlocked: this.z5ShortcutUnlocked,
      shrineChanDocTanVienLit: this.shrineChanDocTanVienLit,
      shrineChanDocTanVienWaveTimer: this.shrineChanDocTanVienWaveTimer,
      shrineThemCoDienLit: this.shrineThemCoDienLit,
      shrineThemCoDienWaveTimer: this.shrineThemCoDienWaveTimer,
      hacThachDefeated:
        this.isMemoryRematch && this.memoryBossId === 'hac_thach_dai_tuong'
          ? false
          : this.hacThachDefeated,
      hacThachFogGatesActive: this.hacThachFogGatesActive,
      sonTinhDefeated:
        this.isMemoryRematch && this.memoryBossId === 'son_tinh' ? false : this.sonTinhDefeated,
      sonTinhFogGatesActive: this.sonTinhFogGatesActive,
      rungThiengShortcutDropped: this.rungThiengShortcutDropped,
      chuXichViemDefeated:
        this.isMemoryRematch && this.memoryBossId === 'chu_xich_viem' ? false : this.chuXichViemDefeated,
      chuXichViemFogGatesActive: this.chuXichViemFogGatesActive,
      mocVuongDefeated:
        this.isMemoryRematch && this.memoryBossId === 'moc_vuong' ? false : this.mocVuongDefeated,
      mocVuongFogGatesActive: this.mocVuongFogGatesActive,
      mocVuongPhase2: Boolean(mocVuongBoss?.phase2Triggered),
      lyThietYDefeated:
        this.isMemoryRematch && this.memoryBossId === 'ly_thiet_y' ? false : this.lyThietYDefeated,
      lyThietYFogGatesActive: this.lyThietYFogGatesActive,
      z4TombWallBroken: this.z4TombWallBroken,
      z4BaoQuyenState: this.z4BaoQuyenState,
      minhDucCompanionAccepted: this.minhDucCompanionAccepted,
      z4HasKhacMinhRelics: this.z4HasKhacMinhRelics,
      z4BellsCleared: [
        this.z4BellsCleared.includes(0),
        this.z4BellsCleared.includes(1),
        this.z4BellsCleared.includes(2),
      ],
      z4BellRewardClaimed: this.z4BellRewardClaimed,
      z4ShrineKeeperState: this.z4ShrineKeeperState,
      z4WaterChannelOpened: this.z4WaterChannelOpened,
      z4WaterfallTimer: this.z4WaterfallTimer,
      z4BurnableWallBroken: this.z4BurnableWallBroken,
      z4BurnableWallHp: this.z4BurnableWallHp,
      z4EmberGaleTimer: this.z4EmberGaleTimer,
      z4GaleTelegraphs: this.z4GaleTelegraphs,
      z4OilJars: this.z4OilJars,
      z4RootSnareTimer: this.z4RootSnareTimer,
      shrineEmergeTimers: { ...this.shrineEmergeTimers },
      thachCamDongUnsealed: this.thachCamDongUnsealed,
      macThanhAmDefeated:
        this.isMemoryRematch && this.memoryBossId === 'mac_thanh_am' ? false : this.macThanhAmDefeated,
      thachCamFogGatesActive: this.thachCamFogGatesActive,
      bachDangShortcutDropped: this.bachDangShortcutDropped,
      thuyTinhDefeated:
        this.isMemoryRematch && this.memoryBossId === 'thuy_tinh' ? false : this.thuyTinhDefeated,
      thuyTinhFogGatesActive: this.thuyTinhFogGatesActive,
      arenaWaterElectrifiedTimer: this.arenaWaterElectrifiedTimer,
      ferrymanMet: this.ferrymanMet,
      daoSiMet: this.daoSiMet,
      skyRiftAlpha: this.skyRiftAlpha,
      fogGatesActive: this.fogGatesActive,
      zone3FogGatesActive: this.zone3FogGatesActive,
      manhBaDefeated:
        this.isMemoryRematch && this.memoryBossId === 'manh_ba' ? false : this.manhBaDefeated,
      duoBossDefeated:
        this.isMemoryRematch && this.memoryBossId === 'nguu_dau_ma_dien' ? false : this.duoBossDefeated,
      huyetMaDefeated:
        this.isMemoryRematch && this.memoryBossId === 'huyet_ma' ? false : this.huyetMaDefeated,
      knightQuestState: this.knightQuestState,
      oldManMet: this.oldManMet,
      fireTrails: this.fireTrails,
      skyPillars: this.skyPillars,
      weaponShockBursts: this.weaponShockBursts,
      droppedSouls: this.droppedSouls,
      ghostLanternCooldowns: this.ghostLanternCooldowns,
      bellSwingPhases: this.bellSwingPhases,
      projectiles: this.projectiles,
      soulOrbs: this.soulOrbs,
      nearestLantern,
      nearestDoorway,
      deflectFlashTimer: this.deflectFlashTimer,
      perfectDodgeFlashTimer: this.perfectDodgeFlashTimer,
      player: this.player,
      enemies: this.enemies,
      items: this.items,
      particles: this.particles,
      waterRipples: this.waterRipples,
      floatingTexts: this.floatingTexts,
      afterimages: this.afterimages,
      summonSigns: this.getCurrentSummonSigns(),
      activeCompanion: this.activeCompanion,
    });

    // Pulsing ground target rings for boss aerial leap-slam attacks
    const leapBosses = this.enemies.filter(
      (en) => en.mapId === this.currentMap && en.state !== 'dead' && en.state !== 'dying' && en.aerialLeap,
    );
    if (leapBosses.length > 0) {
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(2, 2);
      const z = this.cameraZoom;
      if (z !== 1) {
        ctx.translate(VIRTUAL_WIDTH / 2, VIRTUAL_HEIGHT / 2);
        ctx.scale(z, z);
        ctx.translate(-VIRTUAL_WIDTH / 2, -VIRTUAL_HEIGHT / 2);
      }
      ctx.translate(-Math.round(this.cameraX + shakeX), -Math.round(this.cameraY + shakeY));
      for (const boss of leapBosses) {
        const leap = boss.aerialLeap!;
        const progress = Math.max(0, Math.min(1, leap.elapsed / Math.max(0.05, leap.duration)));
        const pulse = 0.55 + 0.45 * Math.sin(this.elapsedTime * 24);
        const outerR = Math.max(14, leap.radius * (0.48 + progress * 0.58));
        const innerR = Math.max(5, leap.radius * (1 - progress * 0.76));
        const floorY = boss.spawnY + boss.h;
        const tx = leap.targetX;

        ctx.save();
        ctx.globalAlpha = 0.2 + progress * 0.42;
        ctx.fillStyle = leap.color;
        ctx.beginPath();
        ctx.ellipse(tx, floorY - 1, outerR, outerR * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.6 + pulse * 0.35;
        ctx.strokeStyle = leap.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(tx, floorY - 1, outerR, outerR * 0.22, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#fff5cc';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(tx, floorY - 1, innerR, innerR * 0.22, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
  }
}

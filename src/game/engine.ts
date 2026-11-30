import { BgmTrackId, SoundEngine } from './audio';
import {
  ACT2_BLACKSMITH_X,
  ACT2_EXIT_GATE_X,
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
  ACT2_Z4_BOSS_X,
  ACT2_Z4_EXIT_GATE_X,
  ACT2_Z4_FLOOR_Y,
  ACT2_Z4_LOWER_FLOOR_Y,
  ACT2_Z4_MINIBOSS_LEFT_X,
  ACT2_Z4_MINIBOSS_RIGHT_X,
  ACT2_Z4_MINIBOSS_X,
  ACT2_Z4_SHORTCUT_X,
  ACT2_Z4_SHORTCUT_Y,
  ACT2_Z4_SHRINE1_X,
  ACT2_Z4_SHRINE2_X,
  ACT2_Z4_SHRINE3_X,
  ACT2_Z4_SPAWN_X,
  ACT2_Z4_STAGE2_X,
  ACT2_Z4_STAGE3_X,
  ACT2_Z4_STAGE4_X,
  ACT2_Z4_WIDTH,
  ALTAR_X,
  AREA_BANNER_DURATION_SEC,
  ARMOR_DEFINITIONS,
  BACH_DANG_EXIT_DIALOGUE,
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
} from './constants';
import {
  Afterimage,
  FloatingText,
  Particle,
  renderWorld,
} from './pixelSprites';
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
  getDeflectManaRestore,
  getDeflectPostureBonusMultiplier,
  getDeflectStaminaRestore,
  getDeflectWindowSec,
  getDerivedPlayerStats,
  getDuoBossSpeedMultiplier,
  getGourdHealAmount,
  getItemUpgradeLevel,
  getLightComboDuration,
  getManaRegenMultiplier,
  getManhBaSpeedMultiplier,
  getMaxGourdCharges,
  getMaxHpWithRings,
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
  normalizeItemUpgrades,
  resolveElementalMatchup,
  resolveEnemyDrop,
  resolveFlintlockShot,
  resolveIncomingEnemyHit,
  resolveLavaFall,
  resolveLethalLightningContact,
  resolvePlayerSlashOnEnemy,
  resolveSkyLightningStrike,
  stepEnemyDamageTrail,
  stepTramLuan,
  syncEquippedSpells,
  syncSelectedConsumable,
  transmuteBossSoulAsh,
  unequipRingSlot,
  unequipSpellFromMemorySlots,
  upgradeGourdChargesInInventory,
  upgradeGourdPotencyInInventory,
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
  PickupBanner,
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
  private cutsceneKind: 'opening' | 'act2_sky_fall' | 'thuy_tinh_intro' = 'opening';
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
  private shrineEmergeTimers: Record<string, number> = {};
  private thachCamDongUnsealed = false;
  private macThanhAmDefeated = false;
  private thachCamFogGatesActive = false;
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
  private virtualDropDown = false;
  private virtualDeflectHeld = false;
  private virtualAttackHeld = false;
  private dropThroughTimer = 0;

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
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Could not acquire 2D canvas context');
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
      },
      unlockedRecipes: [],
      bossAshes: {
        tan_tro_manh_ba: 0,
        tan_tro_huyet_ma: 0,
        tan_tro_nguu_ma: 0,
        tan_tro_thuy_tinh: 0,
        tan_tro_moc_vuong: 0,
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
    this.player = this.createInitialPlayer(false);
    this.enemies = createInitialEnemies(false, false, false, false, false);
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

    this.saveSummary = getSaveSummary(loadSaveData());
    this.bindEvents();
    this.pushHud();
  }

  private createInitialPlayer(hasDrawnBlade: boolean): PlayerState {
    const derived = getDerivedPlayerStats(this.inventory.attributes);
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
      muzzleFlashTimer: 0,
      lightningChargeTimer: 0,
    };
  }

  private getActiveShrineX(): number {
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
      const rawDt = (now - this.lastTs) / 1000;
      this.lastTs = now;
      const dt = clampDt(rawDt);
      const isModalOverlay =
        this.phase === 'inventory' ||
        this.phase === 'guide' ||
        this.phase === 'blacksmith' ||
        this.phase === 'ferryman' ||
        this.phase === 'musician' ||
        this.phase === 'paused';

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
      this.rafId = requestAnimationFrame(tick);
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
      mocVuongDefeated: this.mocVuongDefeated,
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
      thachCamDongUnsealed: this.thachCamDongUnsealed,
      macThanhAmDefeated: this.macThanhAmDefeated,
      tramThuyDrawbridgeDropped: this.tramThuyDrawbridgeDropped,
      tramThuySluiceOpen: this.tramThuySluiceOpen,
      bachDangShortcutDropped: this.bachDangShortcutDropped,
      rungThiengShortcutDropped: this.rungThiengShortcutDropped,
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
      mocVuongDefeated: this.mocVuongDefeated,
      blacksmithTalked: this.blacksmithTalked,
      knightQuestState: this.knightQuestState,
      oldManMet: this.oldManMet,
      firstQuySaiShardDropped: this.firstQuySaiShardDropped,
      worldState: liveWorldState,
    });
    writeSaveData(data);
    this.saveSummary = getSaveSummary(data);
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
      },
      unlockedRecipes: [...(data.unlockedRecipes ?? [])],
      bossAshes: {
        tan_tro_manh_ba: data.bossAshes?.tan_tro_manh_ba ?? 0,
        tan_tro_huyet_ma: data.bossAshes?.tan_tro_huyet_ma ?? 0,
        tan_tro_nguu_ma: data.bossAshes?.tan_tro_nguu_ma ?? 0,
        tan_tro_thuy_tinh: data.bossAshes?.tan_tro_thuy_tinh ?? 0,
        tan_tro_moc_vuong: data.bossAshes?.tan_tro_moc_vuong ?? 0,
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
    this.shrineEmergeTimers = {};
    this.thachCamDongUnsealed = Boolean(data.thachCamDongUnsealed || data.macThanhAmDefeated);
    this.macThanhAmDefeated = Boolean(data.macThanhAmDefeated);
    this.thachCamFogGatesActive = false;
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
        data.shrineRungThiengLit,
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
    this.enemies = createInitialEnemies(
      this.manhBaDefeated,
      this.duoBossDefeated,
      this.huyetMaDefeated,
      this.tranHacThuyDefeated,
      this.thuyTinhDefeated,
      this.macThanhAmDefeated,
      this.chuXichViemDefeated,
      this.mocVuongDefeated,
    );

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
      useRungThieng || useThungLungTro || useBiaRungChay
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
    const spawnX = useRungThieng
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
    const spawnGroundY =
      useRungThieng || useThungLungTro || useBiaRungChay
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
    this.enemies = createInitialEnemies(
      this.manhBaDefeated,
      this.duoBossDefeated,
      this.huyetMaDefeated,
      this.tranHacThuyDefeated,
      this.thuyTinhDefeated,
      this.macThanhAmDefeated,
      this.chuXichViemDefeated,
      this.mocVuongDefeated,
    );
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

    // 10. Nhạc Trùm Khu Vực 4 — Cổ Thụ Thành Tinh Mộc Vương & Hỏa Quỷ Tướng Quân Chu Xích Viêm
    if (this.mocVuongFogGatesActive && !this.mocVuongDefeated) {
      const mv = this.enemies.find(
        (e) => e.type === 'moc_vuong' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (mv) {
        this.sound.setBgmMode(mv.phase2Triggered ? 'boss_moc_vuong_p2' : 'boss_moc_vuong');
        return;
      }
    }
    if (this.chuXichViemFogGatesActive && !this.chuXichViemDefeated) {
      const cxv = this.enemies.find(
        (e) => e.type === 'chu_xich_viem' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (cxv) {
        this.sound.setBgmMode('boss_tran_hac_thuy');
        return;
      }
    }

    // 9. Nhạc Trùm Ẩn Hồi 2 — Thạch Cầm Sư Mạc Thanh Âm (2 phases)
    if (this.thachCamFogGatesActive && !this.macThanhAmDefeated) {
      const mac = this.enemies.find(
        (e) => e.type === 'mac_thanh_am' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (mac) {
        this.sound.setBgmMode(mac.phase2Triggered ? 'boss_mac_thanh_am_p2' : 'boss_mac_thanh_am');
        return;
      }
    }

    // 8. Nhạc Trùm Hồi 2 — Thủy Tinh – Long Vương Sa Đọa (2 phases)
    if (this.thuyTinhFogGatesActive && !this.thuyTinhDefeated) {
      const thuyTinh = this.enemies.find(
        (e) => e.type === 'thuy_tinh' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (thuyTinh) {
        this.sound.setBgmMode(thuyTinh.phase2Triggered ? 'boss_thuy_tinh_p2' : 'boss_thuy_tinh');
        return;
      }
    }

    // 7. Nhạc Tiểu Trùm — Đô Đốc Sa Ngã Trần Hắc Thủy (Duelist theme)
    if (this.currentMap === 'act2_tram_thuy' && !this.tranHacThuyDefeated) {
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
    if (this.zone3FogGatesActive && !this.duoBossDefeated) {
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
    if (this.fogGatesActive && !this.manhBaDefeated) {
      const boss = this.enemies.find(
        (e) => e.type === 'manh_ba' && e.state !== 'dead' && e.state !== 'dying',
      );
      if (boss) {
        this.sound.setBgmMode(isManhBaPhase2(boss.hp, boss.maxHp) ? 'boss_act1_p2' : 'boss_act1');
        return;
      }
    }
    if (this.currentMap === 'main' && !this.huyetMaDefeated) {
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
      const spellLimit = getSpellSlotLimit(this.inventory.attributes.intelligence);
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
      (this.currentMap === 'act2_rung_thieng'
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
              : this.currentMap === 'act2_tan_vien'
                ? Math.abs(this.player.x - ACT2_SHRINE_SUOI_REU_X) < Math.abs(this.player.x - ACT2_SHRINE_X)
                  ? 'suoi_reu'
                  : 'den_tan_vien'
                : 'bo_song_vong_xuyen');
    if (
      !shrineId &&
      this.currentMap !== 'act2_tan_vien' &&
      this.currentMap !== 'act2_tram_thuy' &&
      this.currentMap !== 'act2_bach_dang' &&
      this.currentMap !== 'act2_thach_cam_dong' &&
      this.currentMap !== 'act2_rung_thieng'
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

    if (chosenId === 'rung_thieng') {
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
    this.enemies = createInitialEnemies(
      this.manhBaDefeated,
      this.duoBossDefeated,
      this.huyetMaDefeated,
      this.tranHacThuyDefeated,
      this.thuyTinhDefeated,
      this.macThanhAmDefeated,
      this.chuXichViemDefeated,
      this.mocVuongDefeated,
    );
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
    this.arenaWaterElectrifiedTimer = 0;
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
      chosenId === 'thach_cam_dong'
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
    const prevDerived = getDerivedPlayerStats(this.inventory.attributes);
    this.inventory.honPhach = res.nextHonPhach;
    this.inventory.attributes = res.nextAttributes;
    const nextDerived = getDerivedPlayerStats(res.nextAttributes);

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
    this.sound.playBladeDraw();
    this.showToast(`ĐÃ TRANG BỊ ${def.name.toUpperCase()} +${nextLvl}`, def.description, 'crimson');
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
    this.sound.playPickup();
    const sub =
      res.action === 'added'
        ? `Đã gắn vào Ô Phép (${res.equippedSpells.length}/${res.maxSlots}) · [3] Thi Triển · [4] Đổi Phép`
        : res.action === 'replaced'
          ? `Ô Phép đã đầy (${res.maxSlots}/${res.maxSlots}) — Đã thay vào ô hiện hành · Tăng INT để mở thêm ô`
          : `Đang chọn làm phép hiện hành · [3] Thi Triển · [4] Đổi Phép`;
    this.showToast(`ĐÃ TRANG BỊ ${def.name.toUpperCase()}`, sub, 'gold');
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
    });
    this.inventory.equippedSpells = synced.equippedSpells;
    if (synced.equippedSpells.length <= 1) {
      if (synced.equippedSpells.length === 1) {
        this.inventory.equippedSpell = synced.equippedSpells[0];
        const maxSlots = getSpellSlotLimit(this.inventory.attributes.intelligence);
        if (owned.length > 1 && maxSlots === 1) {
          this.spawnFloatingText(
            this.player.x + this.player.w / 2,
            this.player.y - 14,
            'TĂNG INT (14+) ĐỂ MỞ Ô PHÉP!',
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
      useRungThieng || useThungLungTro || useBiaRungChay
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
    const spawnX = useRungThieng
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
    const spawnGroundY =
      useRungThieng || useThungLungTro || useBiaRungChay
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
    this.enemies = createInitialEnemies(
      this.manhBaDefeated,
      this.duoBossDefeated,
      this.huyetMaDefeated,
      this.tranHacThuyDefeated,
      this.thuyTinhDefeated,
      this.macThanhAmDefeated,
      this.chuXichViemDefeated,
      this.mocVuongDefeated,
    );
    this.replenishMapHerbs();
    this.projectiles = [];
    this.fireTrails = [];
    this.skyPillars = [];
    this.clearSoulOrbs();
    this.ghostLanternCooldowns.clear();
    this.fogGatesActive = false;
    this.zone3FogGatesActive = false;
    this.thuyTinhFogGatesActive = false;
    this.thachCamFogGatesActive = false;
    this.chuXichViemFogGatesActive = false;
    this.mocVuongFogGatesActive = false;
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
      },
      unlockedRecipes: [],
      bossAshes: {
        tan_tro_manh_ba: 0,
        tan_tro_huyet_ma: 0,
        tan_tro_nguu_ma: 0,
        tan_tro_thuy_tinh: 0,
        tan_tro_moc_vuong: 0,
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
    this.shrineEmergeTimers = {};
    this.thachCamDongUnsealed = false;
    this.macThanhAmDefeated = false;
    this.thachCamFogGatesActive = false;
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
    this.enemies = createInitialEnemies(false, false, false, false, false, false, false, false);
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
          : this.phase === 'gameover' || this.phase === 'victory'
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
    this.virtualDropDown = false;
    this.virtualDeflectHeld = false;
    this.virtualAttackHeld = false;
    this.dropThroughTimer = 0;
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
    this.pickupBannerTimer = 3.8;
  }

  private clearSoulOrbs() {
    for (let i = 0; i < this.soulOrbs.length; i++) {
      this.soulOrbs[i].active = false;
    }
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
      if (this.phase !== 'gameover' && this.phase !== 'victory') {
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
  public setVirtualAxis(dir: -1 | 0 | 1, dropDown = false) {
    this.sound.unlock();
    if (this.phase !== 'playing') {
      this.virtualMoveDir = 0;
      this.virtualDropDown = false;
      return;
    }
    if (dir !== 0 && !this.seenTutorials.has('movement')) {
      this.triggerTutorial('movement');
      this.virtualMoveDir = 0;
      this.virtualDropDown = false;
      return;
    }
    this.virtualMoveDir = dir;
    this.virtualDropDown = dropDown;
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
    if (p.mana < def.manaCost) {
      this.sound.playLockedRattle();
      this.spawnFloatingText(p.x + p.w / 2, p.y - 12, 'THIẾU LINH LỰC', '#7aaeff');
      return;
    }
    p.mana = Math.max(0, p.mana - def.manaCost);
    p.spellCooldown = def.cooldown;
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

  private update(dt: number) {
    this.elapsedTime += dt;

    // Ambient ash & bonfire embers always drift (including title screen!)
    this.updateAmbientParticles(dt);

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
        this.projectiles = [];
        this.fireTrails = [];
        this.skyPillars = [];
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
            loc.id === 'rung_thieng'
          ) {
            this.activeShrineId = loc.id;
          }
          this.lastSafeLedgeX = this.player.x;
          this.lastSafeLedgeY = this.player.y;
          this.lastSafeLedgeMap = targetMap;
          this.enemies = createInitialEnemies(
            this.manhBaDefeated,
            this.duoBossDefeated,
            this.huyetMaDefeated,
            this.tranHacThuyDefeated,
            this.thuyTinhDefeated,
            this.macThanhAmDefeated,
            this.chuXichViemDefeated,
            this.mocVuongDefeated,
          );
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
          this.arenaWaterElectrifiedTimer = 0;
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
    this.checkDroppedSoulsRecovery();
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
    if (p.lavaBurnCooldown > 0) p.lavaBurnCooldown = Math.max(0, p.lavaBurnCooldown - dt);
    if (p.blackFireBurnTimer > 0) p.blackFireBurnTimer = Math.max(0, p.blackFireBurnTimer - dt);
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

    // Passive Linh Lực (Mana) regen (boosted +25% by Ngọc Bội Long Vương)
    if (p.hp > 0 && p.mana < p.maxMana) {
      const manaRegenMult = getManaRegenMultiplier(this.inventory.equippedRings);
      p.mana = Math.min(p.maxMana, p.mana + 2.4 * manaRegenMult * dt);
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
      // Rapidly build Thiêu Đốt status gauge (0 -> 100) while standing/walking on fire
      if (p.invulnTimer <= 0 && p.action !== 'dash') {
        p.ashHeatAccum = Math.min(100, (p.ashHeatAccum ?? 0) + dt * 40 * resistMult);
        if (p.ashHeatAccum >= 100) {
          p.ashHeatAccum = 0;
          const burstDmg = Math.max(8, Math.round(22 * resistMult));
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
          const scorchDmg = Math.max(2, Math.round(7 * resistMult));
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
      if (dir !== 0) {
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
      // Check buffered Heavy Attack (U or Hold J >= 0.28s, costs 35 Stamina)
      else if (p.heavyAttackBufferTimer > 0 && p.onGround) {
        p.heavyAttackBufferTimer = 0;
        if (p.stamina >= HEAVY_STAMINA_COST) {
          this.startHeavyWindup();
        } else {
          this.spawnFloatingText(p.x + p.w / 2, p.y - 10, 'THIẾU THỂ LỰC', '#a89f91');
        }
      }
      // Check buffered Light Slash Combo (or Mid-Air Sky-Lightning Blade Discharge!)
      else if (p.attackBufferTimer > 0 && !p.onGround && p.lightningChargeTimer > 0) {
        p.attackBufferTimer = 0;
        this.unleashLightningBlade();
      } else if (p.attackBufferTimer > 0 && p.stamina >= 12) {
        p.attackBufferTimer = 0;
        this.startSlashCombo();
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
      if (p.heavyAttackBufferTimer > 0 && p.onGround && p.stamina >= HEAVY_STAMINA_COST) {
        p.heavyAttackBufferTimer = 0;
        this.startHeavyWindup();
      } else if (p.attackBufferTimer > 0 && p.stamina >= 12) {
        p.attackBufferTimer = 0;
        this.startSlashCombo();
      } else if (p.dashBufferTimer > 0 && p.dashCooldown <= 0 && p.stamina >= 22) {
        p.dashBufferTimer = 0;
        this.startDash(dir !== 0 ? (dir as 1 | -1) : p.facing);
      }
    }

    // Gravity & Vertical Integration (with crisp Watchtower wall-slide!)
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

    // ACT 2 ZONE 4: Rừng Thiêng Cháy Rụi — Chu Xích Viêm Mini-Boss & Mộc Vương Boss Fog Gates
    if (this.currentMap === 'act2_rung_thieng') {
      if (
        !this.chuXichViemDefeated &&
        !this.chuXichViemFogGatesActive &&
        p.x >= ACT2_Z4_MINIBOSS_LEFT_X + 20 &&
        p.x <= ACT2_Z4_MINIBOSS_RIGHT_X - 20
      ) {
        this.chuXichViemFogGatesActive = true;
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
    }

    if (this.dropThroughTimer > 0) {
      this.dropThroughTimer = Math.max(0, this.dropThroughTimer - dt);
    }
    const wantDropThrough =
      this.virtualDropDown || this.held.has('KeyS') || this.held.has('ArrowDown');

    const prevX = p.x - p.vx * dt;
    // Platform & Ground Collision per currentMap!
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
      if (p.x + p.w <= plat.x + 2 || p.x >= plat.x + plat.w - 2) continue;
      if (plat.kind === 'ground') {
        if (p.y + p.h >= plat.y && prevBottom <= plat.y + 18) {
          p.y = plat.y - p.h;
          p.vy = 0;
          p.onGround = true;
        }
      } else {
        // One-way elevated broken stone / wooden bridge / watchtower / crypt platforms
        if (
          this.dropThroughTimer <= 0 &&
          p.vy >= 0 &&
          prevBottom <= plat.y + 6 &&
          p.y + p.h >= plat.y
        ) {
          if (wantDropThrough && wasOnGround) {
            this.dropThroughTimer = 0.24;
            p.y = plat.y - p.h + 3;
            p.vy = Math.max(p.vy, 95);
          } else {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.onGround = true;
          }
        }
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
        this.currentMap === 'act2_thach_cam_dong') &&
      p.y > VIRTUAL_HEIGHT + 180
    ) {
      this.spawnFloatingText(p.x + p.w / 2, VIRTUAL_HEIGHT + 120, 'RƠI XUỐNG VỰC SÂU!', '#ff3845');
      this.triggerPlayerDeath(true);
      return;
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
        p.lavaBurnCooldown = 0.52;
        const burnDmg = Math.max(2, Math.round(12 * resistMult));
        p.hp = Math.max(0, p.hp - burnDmg);
        p.hitFlashTimer = 0.18;
        if (this.currentMap === 'act2_rung_thieng') {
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
    p.stamina = Math.max(0, p.stamina - Math.round((fatRoll ? 30 : 22) / (windAgility > 1 ? 1.2 : 1)));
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
    p.stamina = Math.max(0, p.stamina - moveSpec.staminaCost);
    p.staminaRegenDelay = Number((0.68 / Math.min(1.3, derived.lightSpeedMult)).toFixed(2));
    p.vx = p.facing * moveSpec.stepImpulseX;
    this.sound.playSlash(nextStep);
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
    const windupSec = moveSpec.windupDurationSec ?? HEAVY_WINDUP_SEC;
    p.action = 'heavy_windup';
    p.actionDuration = windupSec;
    p.actionTimer = windupSec;
    p.attackHitIds = [];
    p.doubleHitTriggered = false;
    p.heavySlamDustSpawned = false;
    p.stamina = Math.max(0, p.stamina - (moveSpec.staminaCost ?? HEAVY_STAMINA_COST));
    p.staminaRegenDelay = 0.78;
    p.vx *= 0.1;
    this.sound.playHeavyCharge();
    this.pushHud();
  }

  private launchHeavyStrike() {
    const p = this.player;
    const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
    const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, 3, true);
    const strikeSec = moveSpec.strikeDurationSec ?? HEAVY_STRIKE_SEC;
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
      shrineId === 'thach_cam_dong'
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
    const pxCenter = p.x + p.w / 2;
    const footY = p.y + p.h;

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
              : 'Rương Phế Tích Rừng Tản Viên',
            UPGRADE_MATERIAL_DEFINITIONS.khoi_than_thiet_lon.description,
            'gold',
          );
          this.spawnFloatingText(item.x, item.y - 18, '+1 KHỐI THẦN THIẾT LỚN!', '#facc15');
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
          if (!(this.inventory.ownedRings ?? []).includes('ngoc_boi_long_vuong')) {
            this.inventory.ownedRings = [...(this.inventory.ownedRings ?? []), 'ngoc_boi_long_vuong'];
          }
          this.sound.playShrineKindle();
          this.showPickupBanner(
            'hat_giong_co_thu',
            'Hạt Giống Cổ Thụ · Ngọc Bội Long Vương',
            1,
            'Rương Sắt Cổ Hang Ngầm Rễ Đước',
            'Cường hóa dược tính Hồ Lô và hóa giải thủy lôi từ các loài thủy tộc Bạch Đằng.',
            'gold',
          );
          this.spawnFloatingText(
            item.x,
            item.y - 22,
            '+ HẠT GIỐNG CỔ THỤ · NGỌC BỘI LONG VƯƠNG!',
            '#fde047',
          );
          this.showToast(
            'KHO BÁU HANG NGẦM RỄ ĐƯỚC!',
            'Nhận Hạt Giống Cổ Thụ và Ngọc Bội Long Vương!',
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
          });
          const maxSlots = getSpellSlotLimit(this.inventory.attributes.intelligence);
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

    // ACT 2 ZONE 4 SHORTCUT: Strike charred snag tree ([J]) to topple shortcut log bridge!
    if (this.currentMap === 'act2_rung_thieng' && !this.rungThiengShortcutDropped) {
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

    for (const e of this.enemies) {
      if (e.mapId !== this.currentMap || e.state === 'dead' || e.state === 'dying') continue;
      if (p.attackHitIds.includes(e.id)) continue;

      const overlaps =
        hitX < e.x + e.w && hitX + hitW > e.x && hitY < e.y + e.h && hitY + hitH > e.y;
      if (!overlaps) continue;

      p.attackHitIds.push(e.id);
      this.combatTimer = 5.0;
      const manaGainMult = getManaRegenMultiplier(this.inventory.equippedRings);
      p.mana = Math.min(p.maxMana, p.mana + (isHeavy ? 7 : 4) * manaGainMult);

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

      const enemyGuarding = e.isElite && enemyFacingPlayer && (e.state === 'guard' || e.state === 'chase');
      const isCounterHit =
        Boolean(moveSpec.counterDamageMult) && (e.state === 'windup' || e.state === 'attack');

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
      });

      const activeWeaponDef = WEAPON_DEFINITIONS[activeWeaponId];
      const activeInfusion = getWeaponInfusion(this.inventory, activeWeaponId);
      const enemyInWater =
        (this.currentMap === 'act2_tram_thuy' || this.currentMap === 'act2_bach_dang') &&
        e.y + e.h >= (getHacThuySurfaceY(e.x + e.w / 2, this.currentMap) ?? 9999) - 2;
      const elemFx = resolveElementalMatchup(activeInfusion, e.type, isHeavy, enemyInWater);
      const extraLightning = activeWeaponDef?.lightningBonus ?? 0;
      const heavyLightningBonus =
        !outcome.wasBlocked && isHeavy && activeWeaponDef?.heavyLightningBurst ? 22 : 0;
      const heavyTranThuyBonus =
        !outcome.wasBlocked && isHeavy && activeWeaponId === 'than_kich_tran_thuy' ? 24 : 0;
      const isPlungingStrike = !p.onGround && p.vy > 30;
      const plungeMult = isPlungingStrike ? 1.36 : 1.0;
      const bossNegation =
        e.isBoss && !outcome.wasBlocked && e.state !== 'staggered'
          ? getBossDamageNegation(e.type)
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
      if (outcome.wasBlocked && moveSpec.guardPierceBonus) {
        baseHpDmg = Math.round(baseHpDmg * (1 + moveSpec.guardPierceBonus));
      }
      if (!outcome.wasBlocked && isCounterHit && moveSpec.counterDamageMult) {
        baseHpDmg = Math.round(baseHpDmg * moveSpec.counterDamageMult);
      }
      const totalHpDmg = baseHpDmg + extraLightning + heavyLightningBonus + heavyTranThuyBonus;
      const prevHp = e.hp;
      e.hp = Math.max(0, e.hp - totalHpDmg);
      applyEnemyDamageTrail(e, totalHpDmg, prevHp);
      const extraPosture =
        !outcome.wasBlocked && isHeavy && activeWeaponDef?.heavyLightningBurst ? 34 : 0;
      const totalPostureDmg =
        Math.round(outcome.postureDamage * moveSpec.postureMult * elemFx.postureMult * plungeMult) +
        extraPosture;
      e.posture = Math.min(e.maxPosture, e.posture + totalPostureDmg);
      e.postureDecayDelay = 3.2;
      e.hitFlashTimer = isHeavy ? 0.16 : 0.09;
      if (isPlungingStrike && !outcome.wasBlocked) {
        this.spawnFloatingText(e.x + e.w / 2, e.y - 34, 'ĐÒN ĐÁNH XUỐNG!', '#fef08a');
      }

      // Weapon & elemental infusion matched spark palette
      const sparkPrimary =
        activeInfusion !== 'none'
          ? elemFx.accentColor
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
          : activeWeaponId === 'muoi_dong_vong_tinh'
            ? '#a7f3d0'
            : activeWeaponId === 'huyet_nha_dao'
              ? '#ff4d6d'
              : activeWeaponId === 'song_phu_loi_nguc'
                ? '#facc15'
                : activeWeaponDef?.accent ?? '#fca5a5';

      // Unique Boss Weapon Passives, Elemental Infusion Procs & Archetype Special Effects!
      if (!outcome.wasBlocked) {
        if (activeInfusion !== 'none') {
          if (elemFx.burnSec && e.type !== 'thuy_tinh' && e.type !== 'chu_xich_viem') {
            e.burnTimer = Math.max(e.burnTimer ?? 0, elemFx.burnSec);
          }
          if (elemFx.slowSec) {
            e.slowTimer = Math.max(e.slowTimer ?? 0, elemFx.slowSec);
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

        // 3. Song Phủ Lôi Ngục: Passive lightning crackle + Heavy Attack [U] Localized Lightning Shock Burst!
        if (extraLightning > 0) {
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

        // 4. Thần Kích Trấn Thủy (Thủy Tinh Boss Weapon): Heavy Attack [U] Cyan Water-Thunder Burst!
        if (heavyTranThuyBonus > 0) {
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

      // Check Posture Break -> Stagger State (2.8s, NO 1-hit Deathblow!)
      if (e.hp <= 0) {
        this.killEnemy(e);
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

    for (let i = 0; i < SOUL_ORB_POOL_SIZE; i++) {
      const o = this.soulOrbs[i];
      if (!o.active) continue;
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

  private killEnemy(e: EnemyEntity) {
    e.state = 'dying';
    e.stateTimer = ENEMY_DEATH_DURATION_SEC; // 1.4s = 0.5s kneeling collapse + 0.9s ash dissolution
    e.vx *= 0.25;
    e.perilousWarning = false;
    e.hp = 0;
    this.stats.kills += 1;

    if (!e.dropAwarded) {
      e.dropAwarded = true;
      const soulMult = getSoulGainMultiplier(this.inventory.equippedRings);
      if (e.isBoss && e.type === 'manh_ba') {
        this.manhBaDefeated = true;
        this.fogGatesActive = false;
        this.inventory.herbs.mat_dang += 2;
        this.grantUpgradeMaterial('than_thiet', 1);
        if (!this.inventory.bossAshes) {
          this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
          };
        }
        this.inventory.bossAshes.tan_tro_manh_ba += 1;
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
        if (!this.inventory.bossAshes) {
          this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
          };
        }
        this.inventory.bossAshes.tan_tro_huyet_ma += 1;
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
        if (!this.inventory.bossAshes) {
          this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
          };
        }
        this.inventory.bossAshes.tan_tro_thuy_tinh =
          (this.inventory.bossAshes.tan_tro_thuy_tinh ?? 0) + 1;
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
          const spellLimit = getSpellSlotLimit(this.inventory.attributes.intelligence);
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
          const spellLimit = getSpellSlotLimit(this.inventory.attributes.intelligence);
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
        if (!this.inventory.bossAshes) {
          this.inventory.bossAshes = {
            tan_tro_manh_ba: 0,
            tan_tro_huyet_ma: 0,
            tan_tro_nguu_ma: 0,
            tan_tro_thuy_tinh: 0,
            tan_tro_moc_vuong: 0,
          };
        }
        this.inventory.bossAshes.tan_tro_moc_vuong =
          (this.inventory.bossAshes.tan_tro_moc_vuong ?? 0) + 1;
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
          if (!this.inventory.bossAshes) {
            this.inventory.bossAshes = {
              tan_tro_manh_ba: 0,
              tan_tro_huyet_ma: 0,
              tan_tro_nguu_ma: 0,
              tan_tro_thuy_tinh: 0,
              tan_tro_moc_vuong: 0,
            };
          }
          this.inventory.bossAshes.tan_tro_nguu_ma += 1;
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

      // Bleed accumulation decay over time so Xuất Huyết requires sustained pressure
      if ((e.bleedAccum ?? 0) > 0 && e.state !== 'dying') {
        e.bleedAccum = Math.max(0, (e.bleedAccum ?? 0) - dt * (e.isBoss ? 6.5 : 4.5));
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

      // Posture decay when not recently struck
      if (e.postureDecayDelay > 0) {
        e.postureDecayDelay -= dt;
      } else if (e.posture > 0 && e.state !== 'staggered') {
        e.posture = Math.max(0, e.posture - (e.isElite ? 6 : 10) * dt);
      }

      const exCenter = e.x + e.w / 2;
      const dx = pxCenter - exCenter;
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
            : e.type === 'thuy_tinh' || e.type === 'mac_thanh_am' || e.type === 'moc_vuong'
              ? e.phase2Triggered
                ? 1.24
                : 1.0
              : 1;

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
            e.type === 'xa_thu_ngon_coc'
              ? 'idle'
              : e.isBoss
                ? 'chase'
                : e.isElite
                  ? 'guard'
                  : 'chase';
        }
      } else if (e.state === 'guard' && e.type === 'tran_hac_thuy') {
        // Player-mirror duelist guard stance: faces player steadily awaiting a deflect-and-riposte!
        e.stateTimer -= actDt;
        e.facing = dx >= 0 ? 1 : -1;
        e.vx = 0;
        if (e.stateTimer <= 0) {
          e.attackIndex = (e.attackIndex + 1) % 4;
          e.state = 'recover';
          e.stateTimer = 0.22;
        }
      } else if (e.state === 'windup') {
        e.stateTimer -= actDt;
        e.vx *= 0.82;
        if (e.stateTimer <= 0) {
          e.state = 'attack';
          e.attackHasHit = false;
          if (e.type === 'cung_thu' || e.type === 'cung_thu_lua_den') {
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
        const isRangedBossMove =
          (e.type === 'manh_ba' && (e.bossMove === 'soup_splash' || e.bossMove === 'spirit_orbs')) ||
          (e.type === 'huyet_ma' && e.bossMove === 'fire_sweep_180') ||
          (e.type === 'tran_hac_thuy' &&
            (e.bossMove === 'duelist_flintlock' || e.bossMove === 'duelist_backstep')) ||
          (e.type === 'giao_long_con' && e.attackIndex === 1) ||
          (e.type === 'tan_binh_hoa_nguc' && e.attackIndex === 1) ||
          e.type === 'yeu_cay_gai_doc' ||
          (e.type === 'moc_vuong' &&
            (e.bossMove === 'mv_erupt_roots' ||
              e.bossMove === 'mv_thorn_volley' ||
              e.bossMove === 'mv_canopy_vines' ||
              e.bossMove === 'mv_ash_breath' ||
              e.bossMove === 'mv_vine_frenzy')) ||
          (e.type === 'thuy_tinh' && e.bossMove !== 'thuy_tinh_combo') ||
          (e.type === 'mac_thanh_am' && e.bossMove !== 'mac_cam_vay') ||
          ((e.type === 'nguu_dau' || e.type === 'ma_dien') &&
            (e.bossMove === 'black_lightning_throw' ||
              e.bossMove === 'chain_pull' ||
              e.bossMove === 'sky_lightning_pillar'));
        if (
          e.type !== 'cung_thu' &&
          e.type !== 'cung_thu_lua_den' &&
          e.type !== 'phu_thuy_suong_mu' &&
          e.type !== 'xa_thu_ngon_coc' &&
          !isRangedBossMove
        ) {
          if (e.type === 'thuy_quy_phuc_kich') {
            e.vx = e.facing * 118;
          }
          if (!e.attackHasHit) {
            this.checkEnemyHitOnPlayer(e);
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
        } else {
          e.vx *= Math.pow(0.15, dt);
        }
        if (e.stateTimer <= 0) {
          e.perilousWarning = false;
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
        if (e.type === 'cung_thu' || e.type === 'cung_thu_lua_den') {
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
        e.mapId === 'watchtower' ||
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
      if (e.type === 'phu_thuy_suong_mu') {
        e.y = e.spawnY + Math.sin(this.elapsedTime * 2.8 + e.animTime) * 4;
      } else if (e.type === 'thuy_tinh' && (e.aerialPhase ?? 0) > 0) {
        e.y = 112 + Math.sin(this.elapsedTime * 5.2) * 4;
      } else if (e.type !== 'oan_hon') {
        e.y = e.spawnY;
      }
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
        this.projectiles.splice(i, 1);
        continue;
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
          if (proj.piercing && proj.hitIds?.includes(e.id)) continue;
          const overlaps =
            proj.x < e.x + e.w &&
            proj.x + proj.w > e.x &&
            proj.y < e.y + e.h &&
            proj.y + proj.h > e.y;
          if (!overlaps) continue;

          this.combatTimer = 5.0;

          if (proj.kind === 'flintlock_bullet') {
            // Starter Súng Hỏa Mai ONLY: 100ms precision Gun Parry triggers instant 100% Posture Stagger!
            hitEnemy = true;
            const shot = resolveFlintlockShot({
              enemyState: e.state,
              enemyStateTimer: e.stateTimer,
              enemyMaxPosture: e.maxPosture,
              canGunParry: proj.canGunParry ?? true,
            });
            const prevHp = e.hp;
            e.hp = Math.max(0, e.hp - shot.hpDamage);
            applyEnemyDamageTrail(e, shot.hpDamage, prevHp);
            e.posture = Math.min(e.maxPosture, e.posture + shot.postureDamage);
            e.postureDecayDelay = 3.5;
            e.hitFlashTimer = shot.isGunParry ? 0.28 : 0.12;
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
              } else {
                e.posture = e.maxPosture;
                this.staggerEnemy(e);
              }
            } else {
              this.sound.playFleshHit(false);
              if (e.hp <= 0) {
                this.killEnemy(e);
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
            const prevHp = e.hp;
            e.hp = Math.max(0, e.hp - proj.damage);
            applyEnemyDamageTrail(e, proj.damage, prevHp);
            e.posture = Math.min(e.maxPosture, e.posture + proj.postureDamage);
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

          if (
            proj.kind === 'hellfire_talisman' ||
            proj.kind === 'forget_mist_wave' ||
            proj.kind === 'flame_dash_wave' ||
            proj.kind === 'sky_thunder_bolt' ||
            proj.kind === 'player_water_dragon' ||
            proj.kind === 'player_cinnabar_seal' ||
            proj.kind === 'player_acoustic_burst'
          ) {
            if (proj.hitIds) proj.hitIds.push(e.id);
            if (!proj.piercing) hitEnemy = true;

            const isFireSpell = proj.kind === 'hellfire_talisman' || proj.kind === 'flame_dash_wave';
            const isWaterBossFireResist =
              isFireSpell && (e.type === 'thuy_tinh' || e.type === 'chu_xich_viem');
            const isMocVuongFireWeak = isFireSpell && e.type === 'moc_vuong';
            const fireVuln = isFireSpell && !isWaterBossFireResist && isFireVulnerableEnemy(e.type);
            const isExorcism = proj.kind === 'player_cinnabar_seal';
            const spiritBanish = isExorcism && isSpiritOrUndeadEnemy(e.type);
            const spellBossNeg =
              e.isBoss && !isMocVuongFireWeak && !fireVuln && !spiritBanish
                ? getBossDamageNegation(e.type) * 0.6
                : 0;
            const finalDmg = Math.max(
              1,
              Math.round(
                proj.damage *
                  (1 - spellBossNeg) *
                  (e.type === 'thuy_tinh' && isFireSpell
                    ? 0.4
                    : e.type === 'chu_xich_viem' && isFireSpell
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
            const finalPosture = Math.round(
              proj.postureDamage *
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
              this.sound.playThunderStrike();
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
              proj.kind === 'player_acoustic_burst'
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
              proj.kind === 'player_acoustic_burst'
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
          proj.kind === 'enemy_flintlock_bullet') &&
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
        this.spawnFloatingText(
          p.x + p.w / 2,
          p.y - 16,
          proj.kind === 'enemy_flintlock_bullet'
            ? 'PHẢN ĐẠN!'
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
          : proj.kind === 'black_lightning' || proj.kind === 'sky_thunder_bolt'
            ? 'lightning'
            : 'physical';
      const isFireEnemyProj =
        proj.kind === 'ember_bomb' ||
        proj.kind === 'flame_ground_wave' ||
        proj.kind === 'ash_breath_plume' ||
        proj.kind === 'falling_branch';
      const effectiveProjDamage = isFireEnemyProj
        ? Math.max(
            1,
            Math.round(proj.damage * getBurnResistanceMultiplier(this.inventory.equippedRings)),
          )
        : proj.damage;
      const outcome = resolveIncomingEnemyHit({
        damage: effectiveProjDamage,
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
          proj.kind === 'ash_breath_plume',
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
        this.spawnAfterimage(p.x - p.facing * 8, p.y, p.facing, 'silver');
        this.spawnFloatingText(p.x + p.w / 2, p.y - 16, 'NÉ HOÀN HẢO!', '#e6f4ff');
        this.pushHud();
        continue;
      }
      if (outcome.kind === 'evaded') {
        continue;
      }

      p.hp = Math.max(0, p.hp - outcome.hpLoss);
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
      (e.type === 'manh_ba' && e.bossMove === 'perilous_spin') ||
      (e.type === 'nguu_dau' && e.bossMove === 'perilous_charge') ||
      (e.type === 'huyet_ma' && e.bossMove === 'blood_bite') ||
      (e.type === 'tran_hac_thuy' && e.bossMove === 'duelist_riposte') ||
      (e.type === 'mac_thanh_am' && e.bossMove === 'mac_doan_hon') ||
      (e.type === 'chu_xich_viem' && e.bossMove === 'cxv_fire_slam') ||
      (e.type === 'moc_vuong' && e.bossMove === 'mv_vine_frenzy');
    const isAntiAir = e.type === 'nguu_dau' && e.bossMove === 'axe_anti_air';
    const reach =
      e.type === 'moc_vuong'
        ? 72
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
      isPerilousSpin && e.type !== 'huyet_ma' && e.type !== 'tran_hac_thuy'
        ? e.x - 10
        : e.facing === 1
          ? e.x + e.w - 4
          : e.x - reach + 4;
    const hitW =
      isPerilousSpin && e.type !== 'huyet_ma' && e.type !== 'tran_hac_thuy' ? e.w + 20 : reach;
    const isMocVuongLowSweep =
      e.type === 'moc_vuong' && e.bossMove === 'mv_root_combo' && (e.comboSwingIndex ?? 0) === 0;
    const hitTop = isAntiAir
      ? e.y - 70
      : isMocVuongLowSweep
        ? ACT2_Z4_FLOOR_Y - 22
        : e.y - 4;
    const overlaps =
      hitX < p.x + p.w &&
      hitX + hitW > p.x &&
      hitTop < p.y + p.h &&
      e.y + e.h + 4 > p.y;
    if (!overlaps) return;

    e.attackHasHit = true;

    const damage =
      e.type === 'moc_vuong'
        ? e.bossMove === 'mv_sword_frenzy'
          ? 30
          : e.phase2Triggered
            ? 38
            : 32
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
      e.type === 'moc_vuong'
        ? 38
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
      damageElement: 'physical',
      unblockable: isPerilousSpin,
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

    p.hp = Math.max(0, p.hp - outcome.hpLoss);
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
    if (this.phase === 'dying' || this.player.action === 'dead') return;
    const p = this.player;
    p.hp = 0;
    p.ashHeatAccum = 0;
    p.action = 'dead';
    p.vx = 0;
    p.vy = 0;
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
    const r = this.waterRipples[this.waterRippleCursor];
    this.waterRippleCursor = (this.waterRippleCursor + 1) % this.waterRipples.length;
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
    if (this.phase !== 'playing') return null;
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
        const isChest =
          item.kind === 'ruong_co' ||
          item.kind === 'ruong_than_thiet' ||
          item.kind === 'ruong_khoi_than_thiet_lon' ||
          item.kind === 'ruong_chia_khoa' ||
          item.kind === 'ruong_giap_tran_nam' ||
          item.kind === 'ruong_chia_khoa_nam_thien' ||
          item.kind === 'ruong_thuy_hanh_phu' ||
          item.kind === 'ruong_manh_bau_ruou' ||
          item.kind === 'ruong_hat_giong_co_thu' ||
          item.kind === 'ruong_bach_dang_secret' ||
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
        (this.macThanhAmDefeated || this.getWorldState().defeatedBosses.includes('mac_thanh_am')) &&
        Math.abs(pxCenter - ACT2_MUSICIAN_X) < 56 &&
        Math.abs(footY - GROUND_Y) < 36
      ) {
        return { key: 'E', text: 'Cổ Nhạc & Bí Thuật — Nhạc Sư Mạc Thanh Âm', kind: 'interact' };
      }
      if (Math.abs(pxCenter - ACT2_BLACKSMITH_X) < 56 && Math.abs(footY - GROUND_Y) < 34) {
        return { key: 'E', text: 'Lò Rèn & Mua Binh Khí (Lão Tượng Thần)', kind: 'interact' };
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
      if (Math.abs(pxCenter - ACT2_Z4_EXIT_GATE_X) < 62 && Math.abs(footY - ACT2_Z4_FLOOR_Y) < 48) {
        return this.mocVuongDefeated
          ? { key: 'E', text: 'Mở Cổng Đỉnh Tản Viên (Khu Vực 5)', kind: 'portal' }
          : { key: 'KHÓA', text: 'Rễ Cổ Thụ Phong Ấn — Hạ Gục Mộc Vương Thần Mộc', kind: 'locked' };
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
      const isGatekeeperElite = e.isElite && (e.type === 'quy_sai' || e.type === 'quy_sai_hac_am');
      if (!e.isBoss && !isGatekeeperElite) continue;
      const distLimit = e.isBoss ? 720 : 250;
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
                      : e.type === 'moc_vuong'
                        ? e.phase2Triggered
                          ? 'GIAI ĐOẠN II · CUỒNG NỘ RỪNG THIÊNG'
                          : 'Trùm Chính Hồi II · Cổ Mộc Tế Đàn'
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
        this.mocVuongFogGatesActive,
      tramLuan: Math.round(this.player.tramLuan),
      maxTramLuan: this.player.maxTramLuan,
      inMud: this.player.inMud,
      inHacThuy: Boolean(this.player.inHacThuy),
      inAshBed: Boolean(this.player.inAshBed),
      ashHeatAccum: Math.round(this.player.ashHeatAccum ?? 0),
      emberWardTimer: Number((this.player.emberWardTimer ?? 0).toFixed(1)),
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
      rungThiengShortcutDropped: this.rungThiengShortcutDropped,
      chuXichViemDefeated: this.chuXichViemDefeated,
      mocVuongDefeated: this.mocVuongDefeated,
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
      stats: {
        kills: this.stats.kills,
        perfectDeflects: this.stats.perfectDeflects,
        perfectDodges: this.stats.perfectDodges,
        elapsedSec: Math.floor(this.runElapsedSec),
        distancePercent:
          this.currentMap === 'act2_rung_thieng'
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
      rungThiengShortcutDropped: this.rungThiengShortcutDropped,
      chuXichViemDefeated: this.chuXichViemDefeated,
      chuXichViemFogGatesActive: this.chuXichViemFogGatesActive,
      mocVuongDefeated: this.mocVuongDefeated,
      mocVuongFogGatesActive: this.mocVuongFogGatesActive,
      mocVuongPhase2: Boolean(mocVuongBoss?.phase2Triggered),
      shrineEmergeTimers: { ...this.shrineEmergeTimers },
      thachCamDongUnsealed: this.thachCamDongUnsealed,
      macThanhAmDefeated: this.macThanhAmDefeated,
      thachCamFogGatesActive: this.thachCamFogGatesActive,
      bachDangShortcutDropped: this.bachDangShortcutDropped,
      thuyTinhDefeated: this.thuyTinhDefeated,
      thuyTinhFogGatesActive: this.thuyTinhFogGatesActive,
      arenaWaterElectrifiedTimer: this.arenaWaterElectrifiedTimer,
      ferrymanMet: this.ferrymanMet,
      daoSiMet: this.daoSiMet,
      skyRiftAlpha: this.skyRiftAlpha,
      fogGatesActive: this.fogGatesActive,
      zone3FogGatesActive: this.zone3FogGatesActive,
      manhBaDefeated: this.manhBaDefeated,
      duoBossDefeated: this.duoBossDefeated,
      huyetMaDefeated: this.huyetMaDefeated,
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
    });
  }
}

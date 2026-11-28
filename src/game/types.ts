export type GamePhase =
  | 'title'
  | 'cutscene'
  | 'playing'
  | 'dying'
  | 'inventory'
  | 'shrine'
  | 'blacksmith'
  | 'tutorial'
  | 'statue'
  | 'guide'
  | 'paused'
  | 'gameover'
  | 'victory';

export type TutorialId = 'movement' | 'combat' | 'grapple' | 'flintlock' | 'spell';

export type MapId = 'main' | 'watchtower' | 'crypt' | 'act2_tan_vien';

export type HerbId = 'bi_ngan' | 'bun_lanh' | 'tro_tan' | 'mat_dang' | 'hoa_u_lan';

export type ConsumableId =
  | 'dan_hoan_hoi_khi'
  | 'bot_tro_ho_than'
  | 'huyet_dan_cap_toc'
  | 'linh_tuc_dan';

export type RecipeId =
  | 'bi_kip_ho_than'
  | 'bi_kip_huyet_dan'
  | 'bi_kip_ngam_ruou_am_ty';

export type UpgradeMaterialId =
  | 'than_thiet'
  | 'khoi_than_thiet_lon'
  | 'manh_than_thiet_co'
  | 'than_thiet_nguyen_khoi';

export type ShrineLocationId =
  | 'bo_song_vong_xuyen'
  | 'dai_phan_xet'
  | 'cau_nai_ha'
  | 'chan_cong_troi'
  | 'vong_huong_dai'
  | 'den_tan_vien';

export type InventoryTab =
  | 'binh_dao'
  | 'giap_tru'
  | 'phep_thuat'
  | 'vien_chien'
  | 'duoc_lieu'
  | 'vat_pham';

export type ArmorId = 'chien_bao_lam_son' | 'giap_sat_tran_nam';

export type WeaponId =
  | 'huyet_linh_dao'
  | 'muoi_dong_vong_tinh'
  | 'huyet_nha_dao'
  | 'song_phu_loi_nguc';

export type RangedWeaponId = 'sung_hoa_mai';

export type SpellId =
  | 'bua_hoa_nguc'
  | 'bua_vong_tinh'
  | 'hoa_nguc_xung_kich'
  | 'thien_loi_giang_the';

export type BossAshId =
  | 'tan_tro_manh_ba'
  | 'tan_tro_huyet_ma'
  | 'tan_tro_nguu_ma';

export type KnightQuestState = 'not_started' | 'active' | 'completed';

export type StatKey = 'vigor' | 'endurance' | 'strength' | 'dexterity' | 'intelligence';

export interface PlayerAttributes {
  level: number;
  vigor: number; // Sinh Mệnh (+18 Max HP)
  endurance: number; // Bền Bỉ (+8 Max Stamina & Yêu Cầu Giáp)
  strength: number; // Sức Mạnh (+4% Heavy Slash & Posture dmg)
  dexterity: number; // Khéo Léo (+1.5% Light Combo speed & +3% Stagger/Crit dmg)
  intelligence: number; // Trí Tuệ (+10 Max Mana & +5% Spell Power)
}

export interface ArmorDefinition {
  id: ArmorId;
  name: string;
  weightClass: string;
  enduranceRequired: number;
  baseDamageReduction: number;
  baseMudResistance: number;
  description: string;
  lore: string;
}

export interface CutsceneState {
  active: boolean;
  kind?: 'opening' | 'act2_sky_fall';
  stage:
    | 'zoom_in'
    | 'dialogue_1'
    | 'dialogue_2'
    | 'draw_blade'
    | 'pan_out'
    | 'sky_rift'
    | 'falling'
    | 'impact';
  speaker: string;
  fullText: string;
  visibleText: string;
  lineIndex: number;
  totalLines: number;
  barProgress: number;
  canAdvance: boolean;
}

export interface AreaBannerState {
  id: number;
  title: string;
  subtitle?: string;
  elapsed: number;
  duration: number;
}

export interface WeaponDefinition {
  id: WeaponId;
  name: string;
  weaponClass: string;
  damageMult: number;
  postureMult: number;
  lifestealPerHit?: number;
  lightningBonus?: number;
  accent: string;
  description: string;
  lore: string;
}

export interface SpellDefinition {
  id: SpellId;
  name: string;
  school: string;
  manaCost: number;
  cooldown: number;
  baseDamage: number;
  postureDamage: number;
  accent: string;
  description: string;
  lore: string;
}

export interface BossAshDefinition {
  id: BossAshId;
  name: string;
  bossName: string;
  flameLabel: string;
  flameColor: string;
  flameCore: string;
  soulValue: number;
  description: string;
  lore: string;
}

export interface BossAshTransmutation {
  ashId: BossAshId;
  soulCost: number;
  weaponId: WeaponId;
  spellId: SpellId;
}

export type InspectItemId =
  | 'huyet_linh_dao'
  | 'muoi_dong_vong_tinh'
  | 'huyet_nha_dao'
  | 'song_phu_loi_nguc'
  | 'chien_bao_lam_son'
  | 'giap_sat_tran_nam'
  | 'sung_hoa_mai'
  | 'vong_cuong_huyet_ma'
  | 'bua_hoa_nguc'
  | 'bua_vong_tinh'
  | 'hoa_nguc_xung_kich'
  | 'thien_loi_giang_the'
  | 'tan_tro_manh_ba'
  | 'tan_tro_huyet_ma'
  | 'tan_tro_nguu_ma'
  | 'binh_ho_lo'
  | 'bi_ngan'
  | 'bun_lanh'
  | 'tro_tan'
  | 'mat_dang'
  | 'hoa_u_lan'
  | 'dan_hoan_hoi_khi'
  | 'bot_tro_ho_than'
  | 'huyet_dan_cap_toc'
  | 'linh_tuc_dan'
  | 'lenh_bai'
  | 'chia_khoa_cau'
  | 'chia_khoa_nam_thien'
  | 'an_tin_nam_thien'
  | 'than_thiet'
  | 'khoi_than_thiet_lon'
  | 'manh_than_thiet_co'
  | 'than_thiet_nguyen_khoi'
  | 'bi_kip_ho_than'
  | 'bi_kip_huyet_dan'
  | 'bi_kip_ngam_ruou_am_ty'
  | 'phep_thuat_locked'
  | 'vien_chien_locked';

export interface HerbDefinition {
  id: HerbId;
  name: string;
  shortEffect: string;
  description: string;
  color: string;
  accent: string;
  duration: number;
  requiredRecipe?: RecipeId;
}

export interface ConsumableDefinition {
  id: ConsumableId;
  name: string;
  shortEffect: string;
  description: string;
  herbCost: { herbId: HerbId; qty: number };
  soulCost: number;
  color: string;
  accent: string;
  requiredRecipe?: RecipeId;
}

export interface RecipeDefinition {
  id: RecipeId;
  name: string;
  shortEffect: string;
  description: string;
  accent: string;
}

export interface UpgradeMaterialDefinition {
  id: UpgradeMaterialId;
  name: string;
  tierLabel: string;
  description: string;
  accent: string;
}

export interface ShrineLocation {
  id: ShrineLocationId;
  act: 1 | 2;
  mapId?: MapId;
  name: string;
  zoneLabel: string;
  description: string;
  targetX: number;
  targetY?: number;
  shrineX: number;
  shrineY?: number;
  actAvailable: boolean;
}

export interface ActiveBuff {
  herbId: HerbId;
  remaining: number;
  duration: number;
  label?: string;
}

export interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'ground' | 'stone' | 'bridge' | 'shortcut';
}

export interface MudZone {
  x: number;
  w: number;
  y: number;
}

export type SpiritLanternKind = 'red' | 'ghost' | 'bell';

export interface SpiritLantern {
  id: string;
  x: number;
  y: number;
  label: string;
  mapId?: MapId;
  kind?: SpiritLanternKind;
  requiresLever?: boolean;
}

export interface LightningHazard {
  id: string;
  x: number;
  yTop: number;
  yBottom: number;
  period: number;
  phaseOffset: number;
  strikeWidth: number;
}

export interface LavaZone {
  id: string;
  x: number;
  w: number;
  y: number;
  h: number;
}

export interface FireTrailHazard {
  id?: string;
  x: number;
  y: number;
  w: number;
  life: number;
  maxLife: number;
  mapId: MapId;
}

export interface SkyLightningPillar {
  id?: string;
  x: number;
  yTop: number;
  yBottom: number;
  width?: number;
  timer: number;
  maxTelegraph: number;
  struck: boolean;
  hasHitPlayer: boolean;
  lethalSkyStrike?: boolean;
  ownerEnemyId?: string;
  mapId: MapId;
}

export interface DroppedSouls {
  x: number;
  y: number;
  mapId: MapId;
  amount: number;
}

export interface Doorway {
  id: string;
  mapId: MapId;
  x: number;
  y: number; // ground/floor y where arch sits
  targetMapId: MapId;
  targetX: number;
  targetY: number;
  label: string;
  promptText: string;
  tone: 'amber' | 'jade' | 'crimson';
}

export interface DestructiblePillar {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  maxHp: number;
  destroyed: boolean;
  hitFlashTimer: number;
}

export interface SoulOrb {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  value: number;
  age: number;
  lingerTimer: number;
  floorY: number;
  hue: 'gold' | 'cyan';
  mapId: MapId;
}

export interface PickupBanner {
  id: number;
  itemId: InspectItemId;
  name: string;
  quantityText: string;
  category: string;
  description: string;
  tone: 'gold' | 'silver' | 'jade' | 'crimson';
}

export interface Projectile {
  id: string;
  kind:
    | 'fire_arrow'
    | 'soup_wave'
    | 'spirit_wisp'
    | 'crimson_shockwave'
    | 'black_lightning'
    | 'chain_pull'
    | 'flintlock_bullet'
    | 'hellfire_talisman'
    | 'horse_fire_arc'
    | 'lightning_blade'
    | 'black_flame_arrow'
    | 'forget_mist_wave'
    | 'flame_dash_wave'
    | 'sky_thunder_bolt';
  mapId: MapId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  damage: number;
  postureDamage: number;
  reflected: boolean;
  lethal?: boolean;
  piercing?: boolean;
  hitIds?: string[];
  ownerEnemyId: string;
  life: number;
  maxLife: number;
}

export type EnemyType =
  | 'vong_hon'
  | 'quy_sai'
  | 'quy_sai_hac_am'
  | 'oan_hon'
  | 'cung_thu'
  | 'manh_ba'
  | 'nguu_dau'
  | 'ma_dien'
  | 'huyet_ma'
  | 'moc_tinh'
  | 'tan_binh'
  | 'cung_thu_lua_den';

export type BossMoveType =
  | 'ladle_slam'
  | 'ladle_combo'
  | 'gap_closer_lunge'
  | 'soup_splash'
  | 'spirit_orbs'
  | 'perilous_spin'
  | 'axe_slam'
  | 'axe_anti_air'
  | 'axe_shockwave'
  | 'perilous_charge'
  | 'spear_lunge'
  | 'chain_pull'
  | 'flank_dash'
  | 'sky_lightning_pillar'
  | 'black_lightning'
  | 'black_lightning_throw'
  | 'flame_dash'
  | 'fire_sweep_180'
  | 'blood_bite';

export type EnemyState =
  | 'idle'
  | 'patrol'
  | 'chase'
  | 'guard'
  | 'windup'
  | 'attack'
  | 'recover'
  | 'staggered'
  | 'hurt'
  | 'dying'
  | 'dead';

export interface EnemyEntity {
  id: string;
  mapId: MapId;
  type: EnemyType;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: 1 | -1;
  spawnX: number;
  spawnY: number;
  patrolMinX: number;
  patrolMaxX: number;
  hp: number;
  maxHp: number;
  posture: number;
  maxPosture: number;
  state: EnemyState;
  stateTimer: number;
  attackIndex: number;
  comboSwingIndex?: number; // 0, 1, 2 for Mạnh Bà's 3-hit Liên Hoàn Muôi Đồng
  attackHasHit: boolean;
  hitFlashTimer: number;
  staggerTimer: number;
  postureDecayDelay: number;
  dropHerb: HerbId;
  dropAwarded: boolean;
  isElite: boolean;
  isBoss?: boolean;
  bossMove?: BossMoveType;
  phase2Triggered?: boolean;
  perilousWarning?: boolean;
  animTime: number;
  // Elden Ring-style Yellow Damage Trail & Boss Spell slow status
  trailHp?: number;
  trailHoldTimer?: number;
  recentDamage?: number;
  recentDamageAlpha?: number;
  slowTimer?: number;
  ambushHidden?: boolean;
}

export interface WorldItem {
  id: string;
  mapId: MapId;
  kind:
    | 'lenh_bai'
    | 'chia_khoa_cau'
    | 'ruong_co'
    | 'ruong_than_thiet'
    | 'ruong_khoi_than_thiet_lon'
    | 'ruong_chia_khoa'
    | 'ruong_giap_tran_nam'
    | 'ruong_chia_khoa_nam_thien'
    | 'altar_blade'
    | 'herb_drop';
  x: number;
  y: number;
  label: string;
  collected: boolean;
  herbId?: HerbId;
  quantity?: number;
}

export interface PlayerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: 1 | -1;
  onGround: boolean;
  airJumpsLeft: number;
  somersaultTimer: number;
  somersaultDuration: number;
  wallSlideDir: -1 | 0 | 1; // -1 touching left wall, +1 touching right wall in vertical shafts
  coyoteTimer: number;
  jumpBufferTimer: number;
  attackBufferTimer: number;
  dashBufferTimer: number;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  mana: number;
  maxMana: number;
  staminaRegenDelay: number;
  posture: number;
  maxPosture: number;
  postureDecayDelay: number;
  tramLuan: number;
  maxTramLuan: number;
  inMud: boolean;
  quenLangTimer: number; // 7s "Quên Lãng" debuff from Mạnh Bà soup splash (locks Heavy U & Dash Shift)
  gourdCharges: number;
  maxGourdCharges: number;
  steepedHerbs: HerbId[];
  activeBuffs: ActiveBuff[];
  weaponLevel: number;
  equippedWeapon: WeaponId;
  armorLevel: number;
  equippedArmor: ArmorId;
  // Grapple state (Móc Câu Âm Hồn)
  grappleTargetX: number;
  grappleTargetY: number;
  grappleStartX: number;
  grappleStartY: number;
  grappleCooldown: number;
  // Action states
  action:
    | 'idle'
    | 'run'
    | 'jump'
    | 'fall'
    | 'dash'
    | 'grapple'
    | 'attack'
    | 'heavy_windup'
    | 'heavy_attack'
    | 'deflect'
    | 'guard_break'
    | 'drink'
    | 'pickup'
    | 'incense'
    | 'kneel'
    | 'draw_blade'
    | 'stand_up'
    | 'hurt'
    | 'dead';
  actionTimer: number;
  actionDuration: number;
  comboStep: 0 | 1 | 2 | 3;
  comboWindowTimer: number;
  attackHitIds: string[];
  dashCooldown: number;
  invulnTimer: number;
  perfectDodgeWindowTimer: number; // Counts down from 0.18s right after Dash press
  heavyAttackBufferTimer: number;
  heavyChargeHoldTimer: number; // Tracks holding J / LMB to trigger Heavy Attack
  heavySlamDustSpawned: boolean;
  deflectTimer: number; // Counts up while K / Right Click is held; <= 0.2s is Perfect Deflect
  deflectCooldown: number;
  gunCooldown: number;
  spellCooldown: number;
  lavaBurnCooldown: number;
  blackFireBurnTimer: number; // 5s "Bỏng Hắc Hỏa" debuff (-40% Stamina regen)
  muzzleFlashTimer: number;
  lightningChargeTimer: number; // Active 0.95s mid-air absorbed sky lightning grace state (touching ground before [J] = lethal!)
  hitFlashTimer: number;
  scaleX: number;
  scaleY: number;
  walkDist: number;
  hasDrawnBlade: boolean;
}

export interface InventoryState {
  hasLenhBai: boolean;
  hasChiaKhoaCauNaiHa: boolean;
  hasChiaKhoaNamThienMon: boolean;
  hasAnTinNamThienMon: boolean;
  hasVongCuongHuyetMa: boolean;
  hasSungHoaMai: boolean;
  equippedRanged: RangedWeaponId | null;
  hasBuaHoaNguc: boolean;
  ownedSpells?: SpellId[];
  equippedSpell: SpellId | null;
  herbs: Record<HerbId, number>;
  steepedHerbs: HerbId[];
  consumables: Record<ConsumableId, number>;
  unlockedRecipes: RecipeId[];
  bossAshes?: Record<BossAshId, number>;
  honPhach: number;
  thanThiet: number; // Mảnh Vỡ Thần Thiết (synced with upgradeMaterials.than_thiet)
  upgradeMaterials: Record<UpgradeMaterialId, number>;
  weaponLevel: number; // active equipped weapon level (0..10), synced from itemUpgrades[equippedWeapon]
  ownedWeapons?: WeaponId[];
  equippedWeapon?: WeaponId;
  armorLevel: number; // active equipped armor level (0..10), synced from itemUpgrades[equippedArmor]
  ownedArmors: ArmorId[];
  equippedArmor: ArmorId;
  itemUpgrades: Record<string, number>; // per-item reinforcement map { [itemId]: level }
  attributes: PlayerAttributes;
}

export interface ContextPrompt {
  key: string;
  text: string;
  kind: 'interact' | 'locked' | 'shrine' | 'portal' | 'grapple';
}

export interface ToastNotice {
  id: number;
  title: string;
  subtitle?: string;
  tone: 'crimson' | 'gold' | 'jade' | 'ash';
}

export interface DialogueState {
  speaker: string;
  lines: string[];
  index: number;
  active: boolean;
}

export interface HudSnapshot {
  phase: GamePhase;
  currentMap: MapId;
  zoneName: string;
  zoneSubtitle: string;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  mana: number;
  maxMana: number;
  posture: number;
  maxPosture: number;
  inCombat: boolean;
  tramLuan: number;
  maxTramLuan: number;
  inMud: boolean;
  quenLangTimer: number;
  blackFireBurnTimer: number;
  gourdCharges: number;
  maxGourdCharges: number;
  steepedHerbs: HerbId[];
  activeBuffs: ActiveBuff[];
  inventory: InventoryState;
  unlockedShrines: ShrineLocationId[];
  activeShrineId: ShrineLocationId;
  teleportFadeAlpha: number;
  gateUnlocked: boolean;
  upperBridgeGateUnlocked: boolean;
  watchtowerLeverPulled: boolean;
  bridgeGateUnlocked: boolean;
  namThienGateUnlocked: boolean;
  pit2LeverPulled: boolean;
  manhBaDefeated: boolean;
  duoBossDefeated: boolean;
  huyetMaDefeated: boolean;
  knightQuestState: KnightQuestState;
  oldManMet: boolean;
  gunCooldown: number;
  spellCooldown: number;
  chestOpened: boolean;
  shrineLit: boolean;
  shrine2Lit: boolean;
  shrine3Lit: boolean;
  shrineTanVienLit: boolean;
  act2Unlocked: boolean;
  daoSiMet: boolean;
  overencumbered: boolean;
  deathBannerAlpha: number;
  droppedSoulsAmount: number;
  prompt: ContextPrompt | null;
  pickupBanner: PickupBanner | null;
  areaBanner: AreaBannerState | null;
  cutscene: CutsceneState | null;
  activeElite: {
    name: string;
    subtitle?: string;
    isBoss?: boolean;
    phase2?: boolean;
    hp: number;
    maxHp: number;
    trailHp: number;
    recentDamage: number;
    recentDamageAlpha: number;
    posture: number;
    maxPosture: number;
    staggered: boolean;
  } | null;
  activeBosses: Array<{
    id: string;
    name: string;
    subtitle?: string;
    isBoss?: boolean;
    phase2?: boolean;
    hp: number;
    maxHp: number;
    trailHp: number;
    recentDamage: number;
    recentDamageAlpha: number;
    posture: number;
    maxPosture: number;
    staggered: boolean;
  }>;
  dialogue: DialogueState | null;
  toast: ToastNotice | null;
  muted: boolean;
  bgmMuted: boolean;
  bgmVolume: number;
  saveSummary: {
    exists: boolean;
    level: number;
    activeShrineId: ShrineLocationId;
  } | null;
  lightningCharged: boolean;
  activeTutorial: TutorialId | null;
  selectedConsumable: ConsumableId | null;
  quickSlotSwapSeq: number;
  stats: {
    kills: number;
    perfectDeflects: number;
    perfectDodges: number;
    elapsedSec: number;
    distancePercent: number;
  };
}

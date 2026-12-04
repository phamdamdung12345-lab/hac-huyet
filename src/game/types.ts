export type GamePhase =
  | 'title'
  | 'cutscene'
  | 'playing'
  | 'dying'
  | 'inventory'
  | 'shrine'
  | 'blacksmith'
  | 'ferryman'
  | 'musician'
  | 'bao_quyen'
  | 'summon_confirm'
  | 'tutorial'
  | 'statue'
  | 'guide'
  | 'paused'
  | 'gameover'
  | 'victory'
  | 'memory_victory'
  | 'memory_defeat';

export type MemoryBossId =
  | 'manh_ba'
  | 'huyet_ma'
  | 'nguu_dau_ma_dien'
  | 'tran_hac_thuy'
  | 'thuy_tinh'
  | 'mac_thanh_am'
  | 'chu_xich_viem'
  | 'ly_thiet_y'
  | 'moc_vuong'
  | 'hac_thach_dai_tuong'
  | 'son_tinh'
  | 'doi_truong_hoa_mai'
  | 'thiet_giap_thu_thanh';

export type TutorialId = 'movement' | 'combat' | 'grapple' | 'flintlock' | 'spell';

export type MapId =
  | 'main'
  | 'watchtower'
  | 'crypt'
  | 'act2_tan_vien'
  | 'act2_tram_thuy'
  | 'act2_bach_dang'
  | 'act2_thach_cam_dong'
  | 'act2_rung_thieng'
  | 'act2_mo_co'
  | 'act2_dinh_tan_vien'
  | 'act3_thon_nho'
  | 'act3_ngoai_vi';

export type HerbId =
  | 'bi_ngan'
  | 'bun_lanh'
  | 'tro_tan'
  | 'mat_dang'
  | 'hoa_u_lan'
  | 'thuy_lien_den'
  | 're_da_ngan_nam'
  | 'suong_mu_thao'
  | 'huyet_duong_xi'
  | 'thao_duoc_bach_cot';

export type ConsumableId =
  | 'dan_hoan_hoi_khi'
  | 'bot_tro_ho_than'
  | 'huyet_dan_cap_toc'
  | 'linh_tuc_dan'
  | 'dan_giai_doc_hac_thuy'
  | 'linh_dan_cuong_can'
  | 'tu_linh_dan'
  | 'huyet_khi_tan'
  | 'thanh_tam_dan'
  | 'ho_mach_dan'
  | 'thanh_hon_tan';

export type RecipeId =
  | 'bi_kip_ho_than'
  | 'bi_kip_huyet_dan'
  | 'bi_kip_ngam_ruou_am_ty'
  | 'bi_kip_giai_doc_hac_thuy';

export type UpgradeMaterialId =
  | 'than_thiet'
  | 'khoi_than_thiet_lon'
  | 'manh_than_thiet_co'
  | 'than_thiet_nguyen_khoi'
  | 'than_hong_ngan_nam';

export type ShrineLocationId =
  | 'bo_song_vong_xuyen'
  | 'dai_phan_xet'
  | 'cau_nai_ha'
  | 'chan_cong_troi'
  | 'dien_phan_xet'
  | 'vong_huong_dai'
  | 'suoi_reu'
  | 'den_tan_vien'
  | 'dau_de'
  | 'dinh_ngap_nuoc'
  | 'ben_coc_bach_dang'
  | 'rung_duoc'
  | 'thuy_cung'
  | 'thach_cam_dong'
  | 'bia_rung_chay'
  | 'thung_lung_tro'
  | 'rung_thieng'
  | 'mo_co_tuong_quan'
  | 'chan_doc_tan_vien'
  | 'them_co_dien'
  | 'dau_thon'
  | 'ngoai_vi_chien_hao'
  | 'phao_dai_da_ong';

export type InventoryTab =
  | 'binh_dao'
  | 'giap_tru'
  | 'nhan_bua'
  | 'phep_thuat'
  | 'vien_chien'
  | 'duoc_lieu'
  | 'vat_pham';

export type ArmorId =
  | 'chien_bao_lam_son'
  | 'giap_vai_day_hanh_gia'
  | 'giap_da_tho_san_nui_tan'
  | 'giap_sat_tuan_dinh_hau_le'
  | 'trong_giap_ho_ve_den_tan'
  | 'giap_sat_tran_nam'
  | 'giap_vay_giao_long'
  | 'y_phuc_manh_ba'
  | 'huyet_ma_chien_giap'
  | 'ho_phap_nam_thien_giap'
  | 'chien_giap_do_doc_hac_thuy'
  | 'long_vuong_thuy_cung_giap'
  | 'thach_cam_nhac_su_bao'
  | 'giap_xich_viem_tuong_quan'
  | 'giap_than_moc_co_thu'
  | 'giap_cam_ve_thiet_hoa';

export type WorldBossId =
  | 'manh_ba'
  | 'huyet_ma'
  | 'nguu_ma'
  | 'tran_hac_thuy'
  | 'thuy_tinh'
  | 'mac_thanh_am'
  | 'chu_xich_viem'
  | 'ly_thiet_y'
  | 'moc_vuong'
  | 'hac_thach_dai_tuong'
  | 'son_tinh'
  | 'doi_truong_hoa_mai'
  | 'thiet_giap_thu_thanh';

export type WorldNpcId =
  | 'lao_tuong_than'
  | 'mac_thanh_am'
  | 'lao_lai_do_mu'
  | 'dao_si_thu_den'
  | 'bao_quyen'
  | 'minh_duc'
  | 'duc_tri'
  | 'huy_hoang'
  | 'le_thanh_ha';

export type WorldPhaseId =
  | 'act1_am_ti'
  | 'act2_tan_vien_arrival'
  | 'act2_flood_breaker'
  | 'act2_water_lord_slain'
  | 'act2_harmony_restored'
  | 'act2_forest_purified'
  | 'act2_tan_vien_summit_cleared'
  | 'act3_thon_nho_arrival'
  | 'act3_ngoai_vi_cleared';

export interface WorldState {
  defeatedBosses: WorldBossId[];
  clearedActs: number[];
  deliveredEmbers: InfusionEmberId[];
  rescuedNpcs: WorldNpcId[];
  worldPhase: WorldPhaseId;
  minhDucCompanionAccepted?: boolean;
  storyFlags: Record<string, boolean>;
  storyRelics?: string[];
}

export type RingId =
  | 'nhan_ho_tam_dong_co'
  | 'nhan_hut_hon_bach_ngoc'
  | 'bua_tam_nhan_phan_don'
  | 'nhan_cuong_luc_son_than'
  | 'thuy_hanh_phu'
  | 'an_do_doc_tram_thuy'
  | 'ngoc_boi_long_vuong'
  | 'ngoc_boi_thanh_am'
  | 'nhan_hoa_am_ngoc_bich'
  | 'hoa_tinh_ngoc_boi'
  | 'ho_menh_tran_son'
  | 'nhan_chien_hon_tan_vien';

export type WeaponId =
  | 'huyet_linh_dao'
  | 'muoi_dong_vong_tinh'
  | 'huyet_nha_dao'
  | 'song_phu_loi_nguc'
  | 'truong_con_go_lim'
  | 'te_mi_con_boc_dong'
  | 'truong_kiem_thang_long'
  | 'sieu_truong_kiem_tran_quoc'
  | 'dao_cong_hau_le'
  | 'dai_dao_cong_lam_son'
  | 'truong_dao_can_dai'
  | 'dai_phu_son_cuoc'
  | 'truong_thuong_bach_dang'
  | 'song_chuy_dong_co'
  | 'trong_kiem_claymore'
  | 'doan_kiem_rapier'
  | 'thai_dao_uchigatana'
  | 'truong_thai_dao_washing_pole'
  | 'than_kich_tran_thuy'
  | 'truong_thuong_thiet_hoa'
  | 'thien_thanh_phap_kiem';

export type RangedWeaponId =
  | 'sung_hoa_mai'
  | 'cung_sung_trau'
  | 'truong_cung_san_yeu'
  | 'sung_hoa_mai_nong_dai'
  | 'sung_hai_nong_tay_duong';

export type WeaponInfusionId = 'none' | 'hoa' | 'loi' | 'han' | 'xuat_huyet' | 'tran_ma' | 'huyen_minh';

export type InfusionEmberId =
  | 'than_hoa_nguc'
  | 'than_loi_dinh'
  | 'than_han_suong'
  | 'than_huyet_sat'
  | 'than_tran_ma';

export interface WeaponInfusionDefinition {
  id: Exclude<WeaponInfusionId, 'none'>;
  name: string;
  titleLabel: string;
  requiredEmber?: InfusionEmberId;
  soulCost: number;
  color: string;
  accent: string;
  shortEffect: string;
  description: string;
  strongAgainstLabel: string;
}

export interface InfusionEmberDefinition {
  id: InfusionEmberId;
  name: string;
  unlocksInfusion: Exclude<WeaponInfusionId, 'none'>;
  sourceLabel: string;
  color: string;
  accent: string;
  description: string;
}

export type ScalingGrade = 'S' | 'A' | 'B' | 'C' | 'D' | 'E' | '-';

export type WeaponGripStyle =
  | 'one_hand'
  | 'two_hand_heavy'
  | 'two_hand_staff'
  | 'two_hand_polearm'
  | 'dual_wield'
  | 'rapier'
  | 'long_katana';

export type WeaponOrigin = 'boss' | 'dai_viet' | 'ngoai_bang';

export type WeaponArchetype =
  | 'balanced_blade'
  | 'katana'
  | 'greatsword'
  | 'polearm'
  | 'blunt_flurry'
  | 'rapier';

export type WeaponAttackMoveKind =
  | 'horizontal_slash'
  | 'horizontal_reverse'
  | 'diagonal_up'
  | 'vertical_down'
  | 'spin_horizontal'
  | 'spin_360_sweep'
  | 'double_cross'
  | 'iaijutsu_draw'
  | 'dash_horizontal'
  | 'overhead_slam'
  | 'earth_smash'
  | 'leap_blunt_slam'
  | 'thrust'
  | 'armor_piercing_thrust'
  | 'needle_thrust'
  | 'counter_piercing_lunge';

export type SlashRenderStyle =
  | 'horizontal_ellipse'
  | 'horizontal_double'
  | 'spin_360'
  | 'thrust_cone'
  | 'diagonal_up'
  | 'vertical_arc';

export interface WeaponAttackMoveSpec {
  archetype: WeaponArchetype;
  moveKind: WeaponAttackMoveKind;
  moveLabel: string;
  slashStyle: SlashRenderStyle;
  stepImpulseX: number;
  leapVy?: number;
  staminaCost: number;
  reachMult: number;
  damageMult: number;
  postureMult: number;
  is360?: boolean;
  doubleHit?: boolean;
  knockbackX?: number;
  stunSec?: number;
  guardPierceBonus?: number;
  counterDamageMult?: number;
  spawnAfterimage?: boolean;
  groundSlamDust?: boolean;
  windupDurationSec?: number;
  strikeDurationSec?: number;
}

export type SpellId =
  | 'bua_hoa_nguc'
  | 'bua_vong_tinh'
  | 'hoa_nguc_xung_kich'
  | 'thien_loi_giang_the'
  | 'thuy_long_cuong_no'
  | 'kim_cang_phu'
  | 'than_hanh_phu'
  | 'tran_ta_chu'
  | 'thach_cam_chan_hon'
  | 'thanh_tam_tinh_thuy'
  | 'thiet_bo_sam_phu'
  | 'hoa_vu_ho_than_chu'
  | 'liet_hoa_bao_phu'
  | 'thanh_tam_tinh_hoa_chu';

export type BossAshId =
  | 'tan_tro_manh_ba'
  | 'tan_tro_huyet_ma'
  | 'tan_tro_nguu_ma'
  | 'tan_tro_thuy_tinh'
  | 'tan_tro_moc_vuong'
  | 'tan_tro_son_tinh';

export type KnightQuestState = 'not_started' | 'active' | 'completed';
export type Act3QuestState = KnightQuestState;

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
  corrosionResistance?: number;
  staminaRegenBonus?: number;
  dodgeDurationMult?: number;
  postureResistance?: number;
  moveSpeedMult?: number;
  price?: number;
  requiredBoss?: WorldBossId;
  bossOriginLabel?: string;
  description: string;
  lore: string;
}

export interface RingDefinition {
  id: RingId;
  name: string;
  categoryLabel: string;
  sourceLabel: string;
  price?: number;
  shortEffect: string;
  description: string;
  lore: string;
  accent: string;
}

export interface CutsceneState {
  active: boolean;
  kind?: 'opening' | 'act2_sky_fall' | 'thuy_tinh_intro' | 'son_tinh_intro' | 'son_tinh_defeat';
  stage:
    | 'zoom_in'
    | 'dialogue_1'
    | 'dialogue_2'
    | 'draw_blade'
    | 'pan_out'
    | 'sky_rift'
    | 'falling'
    | 'impact'
    | 'thuy_tinh_pan'
    | 'thuy_tinh_leap'
    | 'st_kneel_agony'
    | 'st_roar_rise'
    | 'st_defeat_lucid'
    | 'st_dissolve';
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
  reqStr?: number;
  reqDex?: number;
  reqInt?: number;
  scaleStr?: ScalingGrade;
  scaleDex?: ScalingGrade;
  scaleInt?: ScalingGrade;
  maxScaleStr?: ScalingGrade;
  maxScaleDex?: ScalingGrade;
  maxScaleInt?: ScalingGrade;
  reachBonus?: number;
  speedMult?: number;
  gripStyle?: WeaponGripStyle;
  archetype?: WeaponArchetype;
  archetypeLabel?: string;
  origin?: WeaponOrigin;
  price?: number;
  lifestealPerHit?: number;
  slowOnHitSec?: number;
  lightningBonus?: number;
  heavyLightningBurst?: boolean;
  slashColor?: string;
  accent: string;
  description: string;
  lore: string;
}

export interface RangedWeaponDefinition {
  id: RangedWeaponId;
  name: string;
  weaponClass: string;
  rangedKind: 'flintlock' | 'bow' | 'arquebus';
  canGunParry: boolean;
  manaCost: number;
  cooldown: number;
  baseDamage: number;
  postureDamage: number;
  projectileKind: 'flintlock_bullet' | 'player_arrow' | 'player_heavy_arrow' | 'heavy_slug';
  projectileSpeed: number;
  projectileGravity?: number;
  projectileCount?: number;
  piercing?: boolean;
  knockback?: number;
  reqStr: number;
  reqDex: number;
  scaleStr: ScalingGrade;
  scaleDex: ScalingGrade;
  scaleInt?: ScalingGrade;
  price?: number;
  accent: string;
  description: string;
  lore: string;
}

export interface SpellDefinition {
  id: SpellId;
  name: string;
  school: string;
  reqInt: number;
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
  | WeaponId
  | RangedWeaponId
  | ArmorId
  | RingId
  | 'vong_cuong_huyet_ma'
  | 'bua_hoa_nguc'
  | 'bua_vong_tinh'
  | 'hoa_nguc_xung_kich'
  | 'thien_loi_giang_the'
  | 'thuy_long_cuong_no'
  | 'kim_cang_phu'
  | 'than_hanh_phu'
  | 'tran_ta_chu'
  | 'thach_cam_chan_hon'
  | 'thanh_tam_tinh_thuy'
  | 'thiet_bo_sam_phu'
  | 'hoa_vu_ho_than_chu'
  | 'liet_hoa_bao_phu'
  | 'thanh_tam_tinh_hoa_chu'
  | 'ngoc_boi_tran_son'
  | 'binh_dan_sa_tran_hoa'
  | 'thu_tuyet_menh_khac_minh'
  | 'tan_tro_manh_ba'
  | 'tan_tro_huyet_ma'
  | 'tan_tro_nguu_ma'
  | 'tan_tro_thuy_tinh'
  | 'tan_tro_moc_vuong'
  | 'tan_tro_son_tinh'
  | 'manh_ngu_linh_an_1'
  | 'binh_ho_lo'
  | 'bi_ngan'
  | 'bun_lanh'
  | 'tro_tan'
  | 'mat_dang'
  | 'hoa_u_lan'
  | 'thuy_lien_den'
  | 're_da_ngan_nam'
  | 'suong_mu_thao'
  | 'huyet_duong_xi'
  | 'thao_duoc_bach_cot'
  | 'dan_hoan_hoi_khi'
  | 'bot_tro_ho_than'
  | 'huyet_dan_cap_toc'
  | 'linh_tuc_dan'
  | 'dan_giai_doc_hac_thuy'
  | 'linh_dan_cuong_can'
  | 'tu_linh_dan'
  | 'huyet_khi_tan'
  | 'thanh_tam_dan'
  | 'ho_mach_dan'
  | 'thanh_hon_tan'
  | 'lenh_bai'
  | 'chia_khoa_cau'
  | 'chia_khoa_nam_thien'
  | 'chia_khoa_cong_thanh_co'
  | 'an_tin_nam_thien'
  | 'than_thiet'
  | 'khoi_than_thiet_lon'
  | 'manh_than_thiet_co'
  | 'than_thiet_nguyen_khoi'
  | 'than_hong_ngan_nam'
  | 'bi_kip_ho_than'
  | 'bi_kip_huyet_dan'
  | 'bi_kip_ngam_ruou_am_ty'
  | 'bi_kip_giai_doc_hac_thuy'
  | 'manh_bau_ruou'
  | 'hat_giong_co_thu'
  | 'linh_chau_hoan_cot'
  | 'manh_khac_phu'
  | InfusionEmberId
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
  extraHerbCosts?: Array<{ herbId: HerbId; qty: number }>;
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
  act: 1 | 2 | 3;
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
  effectId?: string;
  remaining: number;
  duration: number;
  label?: string;
  hpPerSec?: number;
  manaPerSec?: number;
  spellDamageMult?: number;
  physicalAttackMult?: number;
  physicalDefenseDelta?: number;
  staminaRegenMult?: number;
  postureRecoveryMult?: number;
  moveSpeedMult?: number;
  dodgeAgilityMult?: number;
  poiseProtection?: boolean;
  postureDamageMult?: number;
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
  acousticJade?: boolean;
  ownerEnemyId?: string;
  mapId: MapId;
}

export interface WeaponShockBurst {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  radius: number;
  primaryColor: string;
  secondaryColor: string;
  kind: 'lightning' | 'emerald' | 'crimson' | 'jade';
  mapId: MapId;
}

export interface WaterRipple {
  active: boolean;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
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
    | 'player_arrow'
    | 'player_heavy_arrow'
    | 'heavy_slug'
    | 'hellfire_talisman'
    | 'horse_fire_arc'
    | 'lightning_blade'
    | 'black_flame_arrow'
    | 'forget_mist_wave'
    | 'flame_dash_wave'
    | 'sky_thunder_bolt'
    | 'hac_thuy_orb'
    | 'hac_thuy_wave'
    | 'enemy_flintlock_bullet'
    | 'poison_stake_arrow'
    | 'water_jet_breath'
    | 'thuy_tinh_beam'
    | 'thuy_tinh_meteor'
    | 'thuy_tinh_tsunami'
    | 'thuy_tinh_crescent'
    | 'thuy_tinh_spear'
    | 'player_water_dragon'
    | 'player_cinnabar_seal'
    | 'acoustic_crescent'
    | 'acoustic_quake_wave'
    | 'acoustic_echo_orb'
    | 'acoustic_sonic_beam'
    | 'player_acoustic_burst'
    | 'ember_bomb'
    | 'thorn_spike'
    | 'flame_ground_wave'
    | 'ash_breath_plume'
    | 'falling_branch'
    | 'explosive_fire_talisman'
    | 'azure_sword_wave'
    | 'black_lightning_talisman'
    | 'falling_stalactite'
    | 'stone_shockwave'
    | 'stone_boulder'
    | 'stone_shrapnel'
    | 'phantom_elephant'
    | 'phantom_rooster'
    | 'phantom_horse'
    | 'vortex_rock'
    | 'cannonball_explosive'
    | 'clay_bomb'
    | 'flintlock_volley_shot'
    | 'halberd_shockwave'
    | 'samurai_petal_wave';
  mapId: MapId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity?: number;
  knockback?: number;
  canGunParry?: boolean;
  bouncesLeft?: number;
  acousticNote?: number;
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
  | 'cung_thu_lua_den'
  | 'linh_thuy_binh'
  | 'thuy_quy_phuc_kich'
  | 'phu_thuy_suong_mu'
  | 'tran_hac_thuy'
  | 'tuong_dam_tau'
  | 'xa_thu_ngon_coc'
  | 'giao_long_con'
  | 'thuy_tinh'
  | 'thach_linh_ho_ve'
  | 'mac_thanh_am'
  | 'moc_tinh_kho_heo'
  | 'tan_binh_hoa_nguc'
  | 'yeu_cay_gai_doc'
  | 'chu_xich_viem'
  | 'moc_vuong'
  | 'linh_gac_lang_mo'
  | 'ly_thiet_y'
  | 'oan_hon_kiem_si'
  | 'thach_binh'
  | 'son_yeu_gio_den'
  | 'dao_si_sa_doa'
  | 'hac_linh_lang'
  | 'hac_thach_dai_tuong'
  | 'son_tinh'
  | 'tan_quan_hoa_mai'
  | 'thiet_giap_cam_ve'
  | 'phao_thu_sa_doa'
  | 'doi_truong_hoa_mai'
  | 'thiet_giap_thu_thanh'
  | 'le_thanh_ha';

export type EnemyTaxonomy = 'thao_moc' | 'giap_kim' | 'am_linh' | 'huyet_nhuc';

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
  | 'blood_bite'
  | 'anchor_sweep'
  | 'anchor_chain_lunge'
  | 'hac_thuy_wave'
  | 'duelist_combo'
  | 'duelist_guard'
  | 'duelist_riposte'
  | 'duelist_backstep'
  | 'duelist_dash_slash'
  | 'duelist_flintlock'
  | 'thuy_tinh_combo'
  | 'thuy_tinh_beam'
  | 'thuy_tinh_meteor_rain'
  | 'thuy_tinh_tsunami'
  | 'thuy_tinh_crescents'
  | 'thuy_tinh_aerial_assault'
  | 'thuy_tinh_storm_lightning'
  | 'mac_ngu_cung'
  | 'mac_tram_am'
  | 'mac_hoi_am'
  | 'mac_cam_vay'
  | 'mac_doan_hon'
  | 'mac_thien_dia'
  | 'mac_phan_chan'
  | 'cxv_flame_arc'
  | 'cxv_ember_dash'
  | 'cxv_fire_slam'
  | 'mv_root_combo'
  | 'mv_erupt_roots'
  | 'mv_thorn_volley'
  | 'mv_canopy_vines'
  | 'mv_ash_breath'
  | 'mv_sword_frenzy'
  | 'mv_vine_frenzy'
  | 'lty_shield_bash'
  | 'lty_fire_slam'
  | 'lty_mace_combo'
  | 'lty_shield_guard'
  | 'lty_counter_bash'
  | 'manh_ba_mist_blink'
  | 'huyet_ma_phantom_charge'
  | 'duo_aerial_slam'
  | 'tran_tidal_surge'
  | 'thuy_tinh_wave_rocket'
  | 'thuy_tinh_sky_slam'
  | 'mac_sonic_dash'
  | 'mac_aerial_sonic_slam'
  | 'cxv_aerial_fire_slam'
  | 'lty_aerial_fire_slam'
  | 'mv_root_catapult'
  | 'mv_sky_root_slam'
  | 'htdt_stone_sweep'
  | 'htdt_earth_stomp'
  | 'htdt_mountain_charge'
  | 'st_tan_vien_combo'
  | 'st_stone_pillars'
  | 'st_meteor_boulder'
  | 'st_earth_rend'
  | 'st_black_thunder_wrath'
  | 'st_tam_linh_phantoms'
  | 'st_headwater_vortex'
  | 'st_heaven_sunder'
  | 'dthm_volley'
  | 'dthm_clay_bomb'
  | 'dthm_bayonet_slash'
  | 'tgtt_shield_charge'
  | 'tgtt_halberd_sweep'
  | 'tgtt_iron_slam'
  | 'lth_dual_flash'
  | 'lth_iaijutsu_dash'
  | 'lth_blossom_cross';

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
  burnTimer?: number;
  burnRate?: number;
  shockAccum?: number;
  shockVulnTimer?: number;
  frostAccum?: number;
  bleedAccum?: number;
  ambushHidden?: boolean;
  aerialPhase?: number;
  introPose?: 'throne_idle' | 'throne_laugh' | 'leap_down' | 'point_trident' | null;
  orbitSlabsTimer?: number;
  counterStanceTimer?: number;
  activeNoteBar?: number;
  beamTelegraphTimer?: number;
  beamTargetY?: number;
  burrowTimer?: number;
  eruptSpikeX?: number;
  eruptSpikeTimer?: number;
  eruptSpikeTelegraph?: number;
  eruptSpikeWaveIndex?: number;
  eruptSpikes?: Array<{ x: number; telegraph: number; activeTimer: number; hasHit: boolean }>;
  canopyVines?: Array<{ x: number; phase: number; timer: number; hasHit: boolean }>;
  branchTelegraphs?: Array<{ x: number; telegraph: number; spawned: boolean }>;
  thornVolleySecondPending?: number;
  inhaleTimer?: number;
  frontalHitStreak?: number;
  bellIndex?: number;
  baseMaxHp?: number;
  baseMaxPosture?: number;
  summonScaleCount?: number;
  gapCloserCooldown?: number;
  aerialLeap?: {
    startX: number;
    targetX: number;
    startY: number;
    peakHeight: number;
    elapsed: number;
    duration: number;
    slammed: boolean;
    color: string;
    radius: number;
  } | null;
  stuckInWallTimer?: number;
  stonePillars?: Array<{ x: number; y: number; telegraph: number; activeTimer: number; hasHit: boolean }>;
  stoneWallX?: number;
  stoneWallTimer?: number;
  vortexTimer?: number;
  sonTinhPose?: 'kneel_agony' | 'roar_rise' | 'hover_vortex' | 'kneel_lucid' | 'dissolve' | null;
  duelSparring?: boolean;
  duelYielded?: boolean;
  shieldBlockActive?: boolean;
  flintSparkTimer?: number;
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
    | 'chia_khoa_cong_thanh_co'
    | 'corpse_giai_doc'
    | 'ruong_thuy_hanh_phu'
    | 'ruong_manh_bau_ruou'
    | 'ruong_hat_giong_co_thu'
    | 'ruong_bach_dang_secret'
    | 'ruong_rung_thieng_secret'
    | 'ruong_than_huyet_sat'
    | 'ruong_than_loi_dinh'
    | 'ruong_thuy_mon_z4'
    | 'ruong_hang_te_co_thu'
    | 'ngoc_boi_tran_son'
    | 'manh_ngu_linh_an_1'
    | 'ruong_than_thiet_nguyen_khoi'
    | 'thao_duoc_bach_cot'
    | 'thanh_hon_tan'
    | 'spell_scroll'
    | 'altar_blade'
    | 'herb_drop';
  x: number;
  y: number;
  label: string;
  collected: boolean;
  herbId?: HerbId;
  spellId?: SpellId;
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
  inHacThuy?: boolean;
  hacThuyCorrosionTimer?: number;
  hacThuyResistTimer?: number;
  quenLangTimer: number; // 7s "Quên Lãng" debuff from Mạnh Bà soup splash (locks Heavy U & Dash Shift)
  gourdCharges: number;
  maxGourdCharges: number;
  steepedHerbs: HerbId[];
  activeBuffs: ActiveBuff[];
  weaponLevel: number;
  equippedWeapon: WeaponId;
  equippedRanged?: RangedWeaponId | null;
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
  doubleHitTriggered?: boolean;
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
  emberWardTimer?: number; // Active Hỏa Vũ Hộ Thân Chú orbiting flames
  emberWardTickCooldown?: number;
  fireWardTimer?: number; // Active Thanh Tâm Tĩnh Hỏa Chú heat/fire ward
  ashHeatAccum?: number; // Smoldering Ash Bed Thiêu Đốt buildup
  inAshBed?: boolean;
  ashBedBurnCooldown?: number;
  muzzleFlashTimer: number;
  rangedAimTimer?: number;
  lightningChargeTimer: number; // Active 0.95s mid-air absorbed sky lightning grace state (touching ground before [J] = lethal!)
  hitFlashTimer: number;
  gourdHealFlashTimer?: number;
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
  hasThuyHanhPhu?: boolean;
  hasSungHoaMai: boolean;
  ownedRangedWeapons?: RangedWeaponId[];
  equippedRanged: RangedWeaponId | null;
  hasBuaHoaNguc: boolean;
  ownedSpells?: SpellId[];
  equippedSpells?: SpellId[];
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
  ringSlotsUnlocked?: boolean;
  ownedRings?: RingId[];
  equippedRings?: Array<RingId | null>;
  itemUpgrades: Record<string, number>; // per-item reinforcement map { [itemId]: level }
  weaponInfusions?: Record<string, WeaponInfusionId>; // per-weapon elemental infusion { [weaponId]: infusion }
  ownedEmbers?: InfusionEmberId[]; // collected elemental embers waiting to be handed to Lão Tượng Thần
  unlockedEmbers?: InfusionEmberId[]; // embers already handed over to Lão Tượng Thần's furnace
  manhBauRuou?: number;
  hatGiongCoThu?: number;
  gourdChargeUpgrades?: number;
  gourdPotencyUpgrades?: number;
  linhChauHoanCot?: number;
  manhKhacPhu?: number;
  spellSlotUpgrades?: number;
  baoQuyenRespecPearlBought?: boolean;
  baoQuyenSpellSlotBought?: boolean;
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

export interface DialogueChoice {
  id: string;
  label: string;
  tone?: 'gold' | 'jade' | 'ash';
}

export interface DialogueState {
  speaker: string;
  lines: string[];
  index: number;
  active: boolean;
  choices?: DialogueChoice[];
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
  inHacThuy?: boolean;
  hacThuyCorrosionTimer?: number;
  hacThuyResistTimer?: number;
  quenLangTimer: number;
  blackFireBurnTimer: number;
  emberWardTimer?: number;
  fireWardTimer?: number;
  inAshBed?: boolean;
  ashHeatAccum?: number;
  gourdCharges: number;
  maxGourdCharges: number;
  gourdHealFlashTimer?: number;
  gourdHealSeq?: number;
  gradualHealActive?: boolean;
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
  tranHacThuyDefeated?: boolean;
  thuyTinhDefeated?: boolean;
  thuyTinhIntroSeen?: boolean;
  thachCamDongUnsealed?: boolean;
  macThanhAmDefeated?: boolean;
  chuXichViemDefeated?: boolean;
  lyThietYDefeated?: boolean;
  mocVuongDefeated?: boolean;
  blacksmithTalked?: boolean;
  knightQuestState: KnightQuestState;
  oldManMet: boolean;
  gunCooldown: number;
  spellCooldown: number;
  chestOpened: boolean;
  shrineLit: boolean;
  shrine2Lit: boolean;
  shrine3Lit: boolean;
  shrineDienPhanXetLit?: boolean;
  shrineSuoiReuLit?: boolean;
  shrineTanVienLit: boolean;
  shrineDauDeLit?: boolean;
  shrineDinhNgapNuocLit?: boolean;
  shrineBenCocLit?: boolean;
  shrineRungDuocLit?: boolean;
  shrineThuyCungLit?: boolean;
  shrineThachCamLit?: boolean;
  shrineBiaRungChayLit?: boolean;
  shrineThungLungTroLit?: boolean;
  shrineRungThiengLit?: boolean;
  shrineMoCoLit?: boolean;
  tramThuyDrawbridgeDropped?: boolean;
  tramThuySluiceOpen?: boolean;
  bachDangShortcutDropped?: boolean;
  rungThiengShortcutDropped?: boolean;
  z4ShrineKeeperState?: KnightQuestState;
  z4HasNgocBoiTranSon?: boolean;
  z4WaterChannelOpened?: boolean;
  z4BurnableWallBroken?: boolean;
  z4TombWallBroken?: boolean;
  z4BaoQuyenState?: KnightQuestState;
  z4HasKhacMinhRelics?: boolean;
  z4BellsCleared?: number[];
  z4BellRewardClaimed?: boolean;
  z4EmberGaleActive?: boolean;
  z4RootSnareTimer?: number;
  ferrymanMet?: boolean;
  act2Unlocked: boolean;
  daoSiMet: boolean;
  jukeboxTrack?: string | null;
  worldState?: WorldState;
  overencumbered: boolean;
  deathBannerAlpha: number;
  droppedSoulsAmount: number;
  prompt: ContextPrompt | null;
  grappleAvailable?: boolean;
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
  pendingSummon?: {
    companionId: string;
    name: string;
    title: string;
    lore: string;
  } | null;
  minhDucCompanionAccepted?: boolean;
  activeCompanion?: {
    id: string;
    name: string;
    title: string;
    hp: number;
    maxHp: number;
    rigStyle: 'ha_bac_officer' | 'taoist_maiden' | 'lithophone_sage';
  } | null;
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
  spellSwapSeq?: number;
  isMemoryRematch?: boolean;
  memoryBossId?: MemoryBossId | null;
  memoryBossName?: string | null;
  stats: {
    kills: number;
    perfectDeflects: number;
    perfectDodges: number;
    elapsedSec: number;
    distancePercent: number;
  };
}

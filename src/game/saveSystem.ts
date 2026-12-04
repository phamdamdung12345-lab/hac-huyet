import {
  ARMOR_ORDER,
  createInitialAttributes,
  HAT_GIONG_CO_THU_CHEST_IDS,
  INFUSION_EMBER_ORDER,
  MANH_BAU_RUOU_CHEST_IDS,
  MAX_SPELL_SLOTS,
  MAX_UPGRADE_LEVEL,
  RANGED_WEAPON_ORDER,
  RING_ORDER,
  WEAPON_INFUSION_ORDER,
  WEAPON_ORDER,
} from './constants';
import {
  ArmorId,
  BossAshId,
  ConsumableId,
  HerbId,
  InfusionEmberId,
  InventoryState,
  KnightQuestState,
  PlayerAttributes,
  RangedWeaponId,
  RecipeId,
  RingId,
  ShrineLocationId,
  SpellId,
  TutorialId,
  UpgradeMaterialId,
  WeaponId,
  WeaponInfusionId,
  WorldBossId,
  WorldNpcId,
  WorldPhaseId,
  WorldState,
} from './types';

export const SAVE_STORAGE_KEY = 'huyet_le_nam_thien_save_v1';
export const TUTORIAL_STORAGE_KEY = 'huyet_le_nam_thien_tutorials_v1';

export interface SaveSummary {
  exists: boolean;
  level: number;
  activeShrineId: ShrineLocationId;
  savedAt: number;
}

export interface SaveDataV1 {
  version: 1;
  savedAt: number;
  // Persistent Character Progression (KEPT during Act 1 Reset)
  attributes: PlayerAttributes;
  honPhach: number;
  thanThiet: number;
  upgradeMaterials?: Record<UpgradeMaterialId, number>;
  unlockedRecipes?: RecipeId[];
  weaponLevel: number;
  ownedWeapons?: WeaponId[];
  equippedWeapon?: WeaponId;
  armorLevel: number;
  ownedArmors: ArmorId[];
  equippedArmor: ArmorId;
  ringSlotsUnlocked?: boolean;
  ownedRings?: RingId[];
  equippedRings?: Array<RingId | null>;
  itemUpgrades?: Record<string, number>;
  weaponInfusions?: Record<string, WeaponInfusionId>;
  ownedEmbers?: InfusionEmberId[];
  unlockedEmbers?: InfusionEmberId[];
  emberResetMigrationV2?: boolean;
  hasSungHoaMai: boolean;
  ownedRangedWeapons?: RangedWeaponId[];
  equippedRanged: RangedWeaponId | null;
  hasBuaHoaNguc: boolean;
  ownedSpells?: SpellId[];
  equippedSpells?: SpellId[];
  equippedSpell: SpellId | null;
  bossAshes?: Record<BossAshId, number>;
  herbs: Record<HerbId, number>;
  steepedHerbs: HerbId[];
  consumables: Record<ConsumableId, number>;
  manhBauRuou?: number;
  hatGiongCoThu?: number;
  gourdChargeUpgrades?: number;
  gourdPotencyUpgrades?: number;
  linhChauHoanCot?: number;
  manhKhacPhu?: number;
  spellSlotUpgrades?: number;
  baoQuyenRespecPearlBought?: boolean;
  baoQuyenSpellSlotBought?: boolean;
  // Act 1 World & Quest Progress (RESET during Act 1 Reset)
  hasLenhBai: boolean;
  hasChiaKhoaCauNaiHa: boolean;
  hasChiaKhoaNamThienMon: boolean;
  hasAnTinNamThienMon: boolean;
  hasVongCuongHuyetMa: boolean;
  unlockedShrines: ShrineLocationId[];
  activeShrineId: ShrineLocationId;
  shrineLit: boolean;
  shrine2Lit: boolean;
  shrine3Lit: boolean;
  shrineDienPhanXetLit?: boolean;
  gateUnlocked: boolean;
  upperBridgeGateUnlocked: boolean;
  watchtowerLeverPulled: boolean;
  bridgeGateUnlocked: boolean;
  namThienGateUnlocked: boolean;
  pit2LeverPulled: boolean;
  chestOpened: boolean;
  collectedItemIds: string[];
  manhBaDefeated: boolean;
  huyetMaDefeated: boolean;
  duoBossDefeated: boolean;
  knightQuestState: KnightQuestState;
  oldManMet: boolean;
  firstQuySaiShardDropped?: boolean;
  // Act 2 Progress
  act2Unlocked?: boolean;
  shrineSuoiReuLit?: boolean;
  shrineTanVienLit?: boolean;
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
  shrineChanDocTanVienLit?: boolean;
  shrineThemCoDienLit?: boolean;
  thachCamDongUnsealed?: boolean;
  macThanhAmDefeated?: boolean;
  chuXichViemDefeated?: boolean;
  lyThietYDefeated?: boolean;
  mocVuongDefeated?: boolean;
  hacThachDefeated?: boolean;
  sonTinhDefeated?: boolean;
  sonTinhIntroSeen?: boolean;
  z5ShortcutUnlocked?: boolean;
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
  ferrymanMet?: boolean;
  hasThuyHanhPhu?: boolean;
  daoSiMet?: boolean;
  blacksmithTalked?: boolean;
  tranHacThuyDefeated?: boolean;
  thuyTinhDefeated?: boolean;
  thuyTinhIntroSeen?: boolean;
  minhDucCompanionAccepted?: boolean;
  visitedAreaBanners?: string[];
  // Act 3 Progress (Zones 1 & 2)
  shrineDauThonLit?: boolean;
  shrineNgoaiViLit?: boolean;
  shrinePhaoDaiLit?: boolean;
  doiTruongHoaMaiDefeated?: boolean;
  thietGiapThuThanhDefeated?: boolean;
  ducTriQuestState?: KnightQuestState;
  huyHoangQuestState?: KnightQuestState;
  leThanhHaDuelWon?: boolean;
  leThanhHaQuestStarted?: boolean;
  hasCongThanhCoKey?: boolean;
  worldState?: WorldState;
}

const VALID_WORLD_BOSSES: WorldBossId[] = [
  'manh_ba',
  'huyet_ma',
  'nguu_ma',
  'tran_hac_thuy',
  'thuy_tinh',
  'mac_thanh_am',
  'chu_xich_viem',
  'ly_thiet_y',
  'moc_vuong',
  'hac_thach_dai_tuong',
  'son_tinh',
  'doi_truong_hoa_mai',
  'thiet_giap_thu_thanh',
];

const VALID_WORLD_NPCS: WorldNpcId[] = [
  'lao_tuong_than',
  'mac_thanh_am',
  'lao_lai_do_mu',
  'dao_si_thu_den',
  'bao_quyen',
  'minh_duc',
  'duc_tri',
  'huy_hoang',
  'le_thanh_ha',
];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function deriveWorldState(params: {
  manhBaDefeated?: boolean;
  huyetMaDefeated?: boolean;
  duoBossDefeated?: boolean;
  tranHacThuyDefeated?: boolean;
  thuyTinhDefeated?: boolean;
  macThanhAmDefeated?: boolean;
  chuXichViemDefeated?: boolean;
  lyThietYDefeated?: boolean;
  mocVuongDefeated?: boolean;
  hacThachDefeated?: boolean;
  sonTinhDefeated?: boolean;
  z5ShortcutUnlocked?: boolean;
  z4TombWallBroken?: boolean;
  z4BaoQuyenCompleted?: boolean;
  minhDucCompanionAccepted?: boolean;
  act2Unlocked?: boolean;
  unlockedEmbers?: InfusionEmberId[];
  thachCamDongUnsealed?: boolean;
  tramThuySluiceOpen?: boolean;
  ferrymanMet?: boolean;
  daoSiMet?: boolean;
  blacksmithTalked?: boolean;
  doiTruongHoaMaiDefeated?: boolean;
  thietGiapThuThanhDefeated?: boolean;
  ducTriQuestState?: KnightQuestState;
  huyHoangQuestState?: KnightQuestState;
  leThanhHaDuelWon?: boolean;
  leThanhHaQuestStarted?: boolean;
  hasCongThanhCoKey?: boolean;
  act3Entered?: boolean;
  existing?: Partial<WorldState> | null;
}): WorldState {
  const safeExisting = isPlainObject(params.existing)
    ? (params.existing as Partial<WorldState>)
    : null;
  const existingBosses = Array.isArray(safeExisting?.defeatedBosses)
    ? safeExisting.defeatedBosses.filter((b): b is WorldBossId =>
        VALID_WORLD_BOSSES.includes(b as WorldBossId),
      )
    : [];
  const bossSet = new Set<WorldBossId>(existingBosses);
  if (params.manhBaDefeated) bossSet.add('manh_ba');
  if (params.huyetMaDefeated) bossSet.add('huyet_ma');
  if (params.duoBossDefeated) bossSet.add('nguu_ma');
  if (params.tranHacThuyDefeated) bossSet.add('tran_hac_thuy');
  if (params.thuyTinhDefeated) bossSet.add('thuy_tinh');
  if (params.macThanhAmDefeated) bossSet.add('mac_thanh_am');
  if (params.chuXichViemDefeated) bossSet.add('chu_xich_viem');
  if (params.lyThietYDefeated) bossSet.add('ly_thiet_y');
  if (params.mocVuongDefeated) bossSet.add('moc_vuong');
  if (params.hacThachDefeated) bossSet.add('hac_thach_dai_tuong');
  if (params.sonTinhDefeated) bossSet.add('son_tinh');
  if (params.doiTruongHoaMaiDefeated) bossSet.add('doi_truong_hoa_mai');
  if (params.thietGiapThuThanhDefeated) bossSet.add('thiet_giap_thu_thanh');
  const defeatedBosses = VALID_WORLD_BOSSES.filter((b) => bossSet.has(b));

  const actSet = new Set<number>(
    Array.isArray(safeExisting?.clearedActs)
      ? safeExisting.clearedActs.filter((a) => typeof a === 'number' && Number.isFinite(a) && a >= 1)
      : [],
  );
  if (params.duoBossDefeated || params.act2Unlocked) actSet.add(1);
  if (params.sonTinhDefeated) actSet.add(2);
  const clearedActs = Array.from(actSet).sort((a, b) => a - b);

  const deliveredEmbers = Array.from(
    new Set<InfusionEmberId>([
      ...(Array.isArray(safeExisting?.deliveredEmbers)
        ? safeExisting.deliveredEmbers.filter((e): e is InfusionEmberId =>
            INFUSION_EMBER_ORDER.includes(e as InfusionEmberId),
          )
        : []),
      ...(params.unlockedEmbers ?? []),
    ]),
  );

  const rescuedSet = new Set<WorldNpcId>(
    Array.isArray(safeExisting?.rescuedNpcs)
      ? safeExisting.rescuedNpcs.filter((n): n is WorldNpcId =>
          VALID_WORLD_NPCS.includes(n as WorldNpcId),
        )
      : [],
  );
  if (params.macThanhAmDefeated || bossSet.has('mac_thanh_am')) {
    rescuedSet.add('mac_thanh_am');
  }
  if (params.z4BaoQuyenCompleted) {
    rescuedSet.add('bao_quyen');
  }
  if (params.ducTriQuestState === 'completed') {
    rescuedSet.add('duc_tri');
  }
  if (params.huyHoangQuestState === 'completed') {
    rescuedSet.add('huy_hoang');
  }
  if (params.leThanhHaDuelWon || params.leThanhHaQuestStarted) {
    rescuedSet.add('le_thanh_ha');
  }
  const rescuedNpcs = VALID_WORLD_NPCS.filter((n) => rescuedSet.has(n));

  const safeStoryFlags = isPlainObject(safeExisting?.storyFlags)
    ? (safeExisting.storyFlags as Record<string, unknown>)
    : null;
  const act3Entered = Boolean(
    params.act3Entered ||
      safeStoryFlags?.act3_entered ||
      bossSet.has('doi_truong_hoa_mai') ||
      bossSet.has('thiet_giap_thu_thanh') ||
      params.ducTriQuestState === 'active' ||
      params.ducTriQuestState === 'completed' ||
      params.huyHoangQuestState === 'active' ||
      params.huyHoangQuestState === 'completed' ||
      params.leThanhHaDuelWon ||
      params.leThanhHaQuestStarted ||
      params.hasCongThanhCoKey,
  );

  let worldPhase: WorldPhaseId = 'act1_am_ti';
  if (bossSet.has('thiet_giap_thu_thanh')) {
    worldPhase = 'act3_ngoai_vi_cleared';
  } else if (act3Entered) {
    worldPhase = 'act3_thon_nho_arrival';
  } else if (bossSet.has('son_tinh')) {
    worldPhase = 'act2_tan_vien_summit_cleared';
  } else if (bossSet.has('moc_vuong')) {
    worldPhase = 'act2_forest_purified';
  } else if (bossSet.has('thuy_tinh') && bossSet.has('mac_thanh_am')) {
    worldPhase = 'act2_harmony_restored';
  } else if (bossSet.has('thuy_tinh')) {
    worldPhase = 'act2_water_lord_slain';
  } else if (bossSet.has('tran_hac_thuy') || params.tramThuySluiceOpen) {
    worldPhase = 'act2_flood_breaker';
  } else if (params.act2Unlocked || actSet.has(1)) {
    worldPhase = 'act2_tan_vien_arrival';
  }

  const minhDucAccepted = Boolean(
    params.minhDucCompanionAccepted ||
      safeExisting?.minhDucCompanionAccepted ||
      safeStoryFlags?.minh_duc_companion_accepted,
  );
  const storyFlags: Record<string, boolean> = {
    ...(safeStoryFlags
      ? Object.fromEntries(
          Object.entries(safeStoryFlags).filter(
            (entry): entry is [string, boolean] => typeof entry[1] === 'boolean',
          ),
        )
      : {}),
    act1_cleared: actSet.has(1),
    act2_entered: Boolean(params.act2Unlocked),
    sluice_opened: Boolean(params.tramThuySluiceOpen),
    thach_cam_unsealed: Boolean(params.thachCamDongUnsealed || params.macThanhAmDefeated),
    mac_thanh_am_at_tan_vien: Boolean(params.macThanhAmDefeated || rescuedSet.has('mac_thanh_am')),
    mo_co_unsealed: Boolean(params.z4TombWallBroken || params.lyThietYDefeated),
    bao_quyen_at_tan_vien: Boolean(params.z4BaoQuyenCompleted || rescuedSet.has('bao_quyen')),
    minh_duc_companion_accepted: minhDucAccepted,
    zone4_gate_unsealed: bossSet.has('thuy_tinh'),
    zone5_gate_unsealed: bossSet.has('moc_vuong'),
    z5_shortcut_unlocked: Boolean(
      params.z5ShortcutUnlocked ||
        bossSet.has('hac_thach_dai_tuong') ||
        safeStoryFlags?.z5_shortcut_unlocked,
    ),
    act2_son_tinh_cleared: bossSet.has('son_tinh'),
    ferryman_met: Boolean(params.ferrymanMet),
    dao_si_met: Boolean(params.daoSiMet),
    blacksmith_met: Boolean(params.blacksmithTalked),
    act3_entered: act3Entered,
    duc_tri_quest_completed: params.ducTriQuestState === 'completed',
    huy_hoang_quest_completed: params.huyHoangQuestState === 'completed',
    le_thanh_ha_duel_won: Boolean(params.leThanhHaDuelWon),
    le_thanh_ha_quest_started: Boolean(params.leThanhHaQuestStarted || params.leThanhHaDuelWon),
    has_cong_thanh_co_key: Boolean(params.hasCongThanhCoKey || params.ducTriQuestState === 'completed'),
    act3_ngoai_vi_cleared: bossSet.has('thiet_giap_thu_thanh'),
  };

  const storyRelics = Array.from(
    new Set([
      ...(Array.isArray(safeExisting?.storyRelics)
        ? safeExisting.storyRelics.filter((r): r is string => typeof r === 'string')
        : []),
      ...(bossSet.has('son_tinh') ? ['manh_ngu_linh_an_1'] : []),
    ]),
  );

  return {
    defeatedBosses,
    clearedActs,
    deliveredEmbers,
    rescuedNpcs,
    worldPhase,
    minhDucCompanionAccepted: minhDucAccepted,
    storyFlags,
    ...(storyRelics.length > 0 ? { storyRelics } : {}),
  };
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // Ignore restricted iframe/private storage exceptions
  }
  return null;
}

function sanitizeNumber(value: unknown, fallback: number, min = 0): number {
  const num = typeof value === 'number' && Number.isFinite(value) ? value : fallback;
  return Math.max(min, Math.floor(num));
}

export function serializeSaveData(data: SaveDataV1): string {
  return JSON.stringify(data);
}

export function parseSaveData(raw: string | null | undefined): SaveDataV1 | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const rawParsed: unknown = JSON.parse(raw);
    if (!isPlainObject(rawParsed)) return null;
    const parsed = rawParsed as Partial<SaveDataV1>;
    if (parsed.version !== 1 || !isPlainObject(parsed.attributes)) return null;

    const baseAttr = createInitialAttributes();
    const attrs: PlayerAttributes = {
      level: sanitizeNumber(parsed.attributes.level, baseAttr.level, 1),
      vigor: sanitizeNumber(parsed.attributes.vigor, baseAttr.vigor, 1),
      endurance: sanitizeNumber(parsed.attributes.endurance, baseAttr.endurance, 1),
      strength: sanitizeNumber(parsed.attributes.strength, baseAttr.strength, 1),
      dexterity: sanitizeNumber(parsed.attributes.dexterity, baseAttr.dexterity, 1),
      intelligence: sanitizeNumber(parsed.attributes.intelligence, baseAttr.intelligence, 1),
    };

    const validArmors: ArmorId[] = [...ARMOR_ORDER];
    const ownedArmors: ArmorId[] = Array.isArray(parsed.ownedArmors)
      ? Array.from(
          new Set(
            parsed.ownedArmors.filter((a): a is ArmorId => validArmors.includes(a as ArmorId)),
          ),
        )
      : ['chien_bao_lam_son'];
    if (!ownedArmors.includes('chien_bao_lam_son')) {
      ownedArmors.unshift('chien_bao_lam_son');
    }

    const equippedArmor: ArmorId =
      parsed.equippedArmor && ownedArmors.includes(parsed.equippedArmor)
        ? parsed.equippedArmor
        : 'chien_bao_lam_son';

    const validRings: RingId[] = [...RING_ORDER];
    const ownedRings: RingId[] = Array.isArray(parsed.ownedRings)
      ? Array.from(
          new Set(
            parsed.ownedRings.filter((r): r is RingId => validRings.includes(r as RingId)),
          ),
        )
      : [];
    if (Boolean(parsed.hasThuyHanhPhu) && !ownedRings.includes('thuy_hanh_phu')) {
      ownedRings.push('thuy_hanh_phu');
    }
    const rawEquippedRings = Array.isArray(parsed.equippedRings) ? parsed.equippedRings : [null, null];
    const slot0: RingId | null =
      rawEquippedRings[0] && ownedRings.includes(rawEquippedRings[0] as RingId)
        ? (rawEquippedRings[0] as RingId)
        : null;
    const rawSlot1: RingId | null =
      rawEquippedRings[1] && ownedRings.includes(rawEquippedRings[1] as RingId)
        ? (rawEquippedRings[1] as RingId)
        : null;
    const equippedRings: Array<RingId | null> = [slot0, rawSlot1 && rawSlot1 !== slot0 ? rawSlot1 : null];
    const ringSlotsUnlocked = Boolean(parsed.ringSlotsUnlocked) || Boolean(parsed.blacksmithTalked);

    const herbs: Record<HerbId, number> = {
      bi_ngan: sanitizeNumber(parsed.herbs?.bi_ngan, 0),
      bun_lanh: sanitizeNumber(parsed.herbs?.bun_lanh, 0),
      tro_tan: sanitizeNumber(parsed.herbs?.tro_tan, 1),
      mat_dang: sanitizeNumber(parsed.herbs?.mat_dang, 0),
      hoa_u_lan: sanitizeNumber(parsed.herbs?.hoa_u_lan, 0),
      thuy_lien_den: sanitizeNumber(parsed.herbs?.thuy_lien_den, 0),
      re_da_ngan_nam: sanitizeNumber(parsed.herbs?.re_da_ngan_nam, 0),
      suong_mu_thao: sanitizeNumber(parsed.herbs?.suong_mu_thao, 0),
      huyet_duong_xi: sanitizeNumber(parsed.herbs?.huyet_duong_xi, 0),
      thao_duoc_bach_cot: sanitizeNumber(parsed.herbs?.thao_duoc_bach_cot, 0),
    };

    const steepedHerbs: HerbId[] = Array.isArray(parsed.steepedHerbs)
      ? Array.from(
          new Set(
            parsed.steepedHerbs.filter(
              (h): h is HerbId =>
                h === 'bi_ngan' ||
                h === 'bun_lanh' ||
                h === 'tro_tan' ||
                h === 'mat_dang' ||
                h === 'hoa_u_lan' ||
                h === 'thuy_lien_den' ||
                h === 're_da_ngan_nam' ||
                h === 'suong_mu_thao' ||
                h === 'huyet_duong_xi' ||
                h === 'thao_duoc_bach_cot',
            ),
          ),
        ).slice(0, 2)
      : [];

    const consumables: Record<ConsumableId, number> = {
      dan_hoan_hoi_khi: sanitizeNumber(parsed.consumables?.dan_hoan_hoi_khi, 0),
      bot_tro_ho_than: sanitizeNumber(parsed.consumables?.bot_tro_ho_than, 0),
      huyet_dan_cap_toc: sanitizeNumber(parsed.consumables?.huyet_dan_cap_toc, 0),
      linh_tuc_dan: sanitizeNumber(parsed.consumables?.linh_tuc_dan, 0),
      dan_giai_doc_hac_thuy: sanitizeNumber(parsed.consumables?.dan_giai_doc_hac_thuy, 0),
      linh_dan_cuong_can: sanitizeNumber(parsed.consumables?.linh_dan_cuong_can, 0),
      tu_linh_dan: sanitizeNumber(parsed.consumables?.tu_linh_dan, 0),
      huyet_khi_tan: sanitizeNumber(parsed.consumables?.huyet_khi_tan, 0),
      thanh_tam_dan: sanitizeNumber(parsed.consumables?.thanh_tam_dan, 0),
      ho_mach_dan: sanitizeNumber(parsed.consumables?.ho_mach_dan, 0),
      thanh_hon_tan: sanitizeNumber(parsed.consumables?.thanh_hon_tan, 0),
    };

    const parsedThanThiet = sanitizeNumber(parsed.thanThiet, 0);
    const upgradeMaterials: Record<UpgradeMaterialId, number> = {
      than_thiet: sanitizeNumber(parsed.upgradeMaterials?.than_thiet, parsedThanThiet),
      khoi_than_thiet_lon: sanitizeNumber(parsed.upgradeMaterials?.khoi_than_thiet_lon, 0),
      manh_than_thiet_co: sanitizeNumber(parsed.upgradeMaterials?.manh_than_thiet_co, 0),
      than_thiet_nguyen_khoi: sanitizeNumber(parsed.upgradeMaterials?.than_thiet_nguyen_khoi, 0),
      than_hong_ngan_nam: sanitizeNumber(parsed.upgradeMaterials?.than_hong_ngan_nam, 0),
    };

    const validWeapons: WeaponId[] = [...WEAPON_ORDER];
    const ownedWeapons: WeaponId[] = Array.isArray(parsed.ownedWeapons)
      ? Array.from(
          new Set(
            parsed.ownedWeapons.filter((w): w is WeaponId =>
              validWeapons.includes(w as WeaponId),
            ),
          ),
        )
      : ['huyet_linh_dao'];
    if (!ownedWeapons.includes('huyet_linh_dao')) {
      ownedWeapons.unshift('huyet_linh_dao');
    }
    const equippedWeapon: WeaponId =
      parsed.equippedWeapon && ownedWeapons.includes(parsed.equippedWeapon)
        ? parsed.equippedWeapon
        : 'huyet_linh_dao';

    const validSpells: SpellId[] = [
      'bua_hoa_nguc',
      'kim_cang_phu',
      'than_hanh_phu',
      'tran_ta_chu',
      'bua_vong_tinh',
      'hoa_nguc_xung_kich',
      'thien_loi_giang_the',
      'thuy_long_cuong_no',
      'thach_cam_chan_hon',
      'thanh_tam_tinh_thuy',
      'thiet_bo_sam_phu',
      'hoa_vu_ho_than_chu',
      'liet_hoa_bao_phu',
      'thanh_tam_tinh_hoa_chu',
    ];
    const bossAshes: Record<BossAshId, number> = {
      tan_tro_manh_ba: sanitizeNumber(parsed.bossAshes?.tan_tro_manh_ba, 0),
      tan_tro_huyet_ma: sanitizeNumber(parsed.bossAshes?.tan_tro_huyet_ma, 0),
      tan_tro_nguu_ma: sanitizeNumber(parsed.bossAshes?.tan_tro_nguu_ma, 0),
      tan_tro_thuy_tinh: sanitizeNumber(parsed.bossAshes?.tan_tro_thuy_tinh, 0),
      tan_tro_moc_vuong: sanitizeNumber(parsed.bossAshes?.tan_tro_moc_vuong, 0),
      tan_tro_son_tinh: sanitizeNumber(parsed.bossAshes?.tan_tro_son_tinh, 0),
    };

    const validRecipes: RecipeId[] = [
      'bi_kip_ho_than',
      'bi_kip_huyet_dan',
      'bi_kip_ngam_ruou_am_ty',
      'bi_kip_giai_doc_hac_thuy',
    ];
    const unlockedRecipes: RecipeId[] = Array.isArray(parsed.unlockedRecipes)
      ? Array.from(
          new Set(
            parsed.unlockedRecipes.filter((r): r is RecipeId =>
              validRecipes.includes(r as RecipeId),
            ),
          ),
        )
      : [];

    const validShrines: ShrineLocationId[] = [
      'dai_phan_xet',
      'bo_song_vong_xuyen',
      'cau_nai_ha',
      'chan_cong_troi',
      'dien_phan_xet',
      'suoi_reu',
      'den_tan_vien',
      'dau_de',
      'dinh_ngap_nuoc',
      'ben_coc_bach_dang',
      'rung_duoc',
      'thuy_cung',
      'thach_cam_dong',
      'bia_rung_chay',
      'thung_lung_tro',
      'rung_thieng',
      'mo_co_tuong_quan',
      'chan_doc_tan_vien',
      'them_co_dien',
      'dau_thon',
      'ngoai_vi_chien_hao',
      'phao_dai_da_ong',
      'vong_huong_dai',
    ];
    const duoBossDefeated = Boolean(parsed.duoBossDefeated);
    const thuyTinhDefeated = Boolean(parsed.thuyTinhDefeated);
    const macThanhAmDefeated = Boolean(parsed.macThanhAmDefeated);
    const chuXichViemDefeated = Boolean(parsed.chuXichViemDefeated);
    const lyThietYDefeated = Boolean(parsed.lyThietYDefeated);
    const mocVuongDefeated = Boolean(parsed.mocVuongDefeated);
    const hacThachDefeated = Boolean(parsed.hacThachDefeated);
    const sonTinhDefeated = Boolean(parsed.sonTinhDefeated);
    const doiTruongHoaMaiDefeated = Boolean(parsed.doiTruongHoaMaiDefeated);
    const thietGiapThuThanhDefeated = Boolean(parsed.thietGiapThuThanhDefeated);
    const ducTriQuestState: KnightQuestState =
      parsed.ducTriQuestState === 'active' || parsed.ducTriQuestState === 'completed'
        ? parsed.ducTriQuestState
        : 'not_started';
    const huyHoangQuestState: KnightQuestState =
      parsed.huyHoangQuestState === 'active' || parsed.huyHoangQuestState === 'completed'
        ? parsed.huyHoangQuestState
        : 'not_started';
    const leThanhHaDuelWon = Boolean(parsed.leThanhHaDuelWon);
    const leThanhHaQuestStarted = Boolean(parsed.leThanhHaQuestStarted || leThanhHaDuelWon);
    const hasCongThanhCoKey = Boolean(parsed.hasCongThanhCoKey || ducTriQuestState === 'completed');
    const z5ShortcutUnlocked = Boolean(parsed.z5ShortcutUnlocked) || hacThachDefeated;
    const isBossShrineAllowed = (id: ShrineLocationId): boolean => {
      if (id === 'dien_phan_xet') return duoBossDefeated;
      if (id === 'thuy_cung') return thuyTinhDefeated;
      if (id === 'thach_cam_dong') return macThanhAmDefeated;
      if (id === 'rung_thieng') return mocVuongDefeated;
      if (id === 'mo_co_tuong_quan') return lyThietYDefeated;
      return true;
    };
    const unlockedShrines: ShrineLocationId[] = Array.isArray(parsed.unlockedShrines)
      ? Array.from(
          new Set(
            parsed.unlockedShrines.filter(
              (s): s is ShrineLocationId =>
                validShrines.includes(s as ShrineLocationId) &&
                isBossShrineAllowed(s as ShrineLocationId),
            ),
          ),
        )
      : ['dai_phan_xet'];
    if (!unlockedShrines.includes('dai_phan_xet')) {
      unlockedShrines.unshift('dai_phan_xet');
    }

    const rawActiveShrine = validShrines.includes(parsed.activeShrineId as ShrineLocationId)
      ? (parsed.activeShrineId as ShrineLocationId)
      : 'dai_phan_xet';
    const activeShrineId: ShrineLocationId = isBossShrineAllowed(rawActiveShrine)
      ? rawActiveShrine
      : rawActiveShrine === 'dien_phan_xet'
        ? 'chan_cong_troi'
        : rawActiveShrine === 'thuy_cung'
          ? 'rung_duoc'
          : rawActiveShrine === 'thach_cam_dong'
            ? 'dinh_ngap_nuoc'
            : rawActiveShrine === 'rung_thieng' || rawActiveShrine === 'mo_co_tuong_quan'
              ? 'thung_lung_tro'
              : 'dai_phan_xet';

    const knightQuestState: KnightQuestState =
      parsed.knightQuestState === 'active' || parsed.knightQuestState === 'completed'
        ? parsed.knightQuestState
        : 'not_started';

    const hasSungHoaMai = Boolean(parsed.hasSungHoaMai);
    const validRanged: RangedWeaponId[] = [...RANGED_WEAPON_ORDER];
    const ownedRangedWeapons: RangedWeaponId[] = Array.isArray(parsed.ownedRangedWeapons)
      ? Array.from(
          new Set(
            parsed.ownedRangedWeapons.filter((r): r is RangedWeaponId =>
              validRanged.includes(r as RangedWeaponId),
            ),
          ),
        )
      : [];
    if (hasSungHoaMai && !ownedRangedWeapons.includes('sung_hoa_mai')) {
      ownedRangedWeapons.unshift('sung_hoa_mai');
    }
    const equippedRanged: RangedWeaponId | null =
      parsed.equippedRanged && ownedRangedWeapons.includes(parsed.equippedRanged)
        ? parsed.equippedRanged
        : ownedRangedWeapons[0] ?? null;
    const hasBuaHoaNguc = Boolean(parsed.hasBuaHoaNguc);
    const ownedSpells: SpellId[] = Array.isArray(parsed.ownedSpells)
      ? Array.from(
          new Set(
            parsed.ownedSpells.filter((s): s is SpellId =>
              validSpells.includes(s as SpellId),
            ),
          ),
        )
      : [];
    if (hasBuaHoaNguc && !ownedSpells.includes('bua_hoa_nguc')) {
      ownedSpells.unshift('bua_hoa_nguc');
    }
    const equippedSpell: SpellId | null =
      parsed.equippedSpell && ownedSpells.includes(parsed.equippedSpell)
        ? parsed.equippedSpell
        : ownedSpells[0] ?? null;
    const rawEquippedSpells: SpellId[] = Array.isArray(parsed.equippedSpells)
      ? Array.from(
          new Set(
            parsed.equippedSpells.filter((s): s is SpellId => ownedSpells.includes(s as SpellId)),
          ),
        )
      : [];
    if (equippedSpell && !rawEquippedSpells.includes(equippedSpell)) {
      rawEquippedSpells.unshift(equippedSpell);
    }
    const equippedSpells = rawEquippedSpells.slice(0, MAX_SPELL_SLOTS);

    const legacyWeaponLevel = Math.min(MAX_UPGRADE_LEVEL, sanitizeNumber(parsed.weaponLevel, 0));
    const legacyArmorLevel = Math.min(MAX_UPGRADE_LEVEL, sanitizeNumber(parsed.armorLevel, 0));
    const itemUpgrades: Record<string, number> = {};
    if (isPlainObject(parsed.itemUpgrades)) {
      for (const [k, v] of Object.entries(parsed.itemUpgrades)) {
        if (typeof v === 'number' && Number.isFinite(v)) {
          itemUpgrades[k] = Math.min(MAX_UPGRADE_LEVEL, sanitizeNumber(v, 0));
        }
      }
    } else {
      itemUpgrades[equippedWeapon] = legacyWeaponLevel;
      itemUpgrades[equippedArmor] = legacyArmorLevel;
    }
    const weaponLevel = itemUpgrades[equippedWeapon] ?? 0;
    const armorLevel = itemUpgrades[equippedArmor] ?? 0;
    const collectedItemIds = Array.isArray(parsed.collectedItemIds)
      ? parsed.collectedItemIds.filter((id): id is string => typeof id === 'string')
      : [];
    const gourdChargeUpgrades = sanitizeNumber(parsed.gourdChargeUpgrades, 0);
    const gourdPotencyUpgrades = sanitizeNumber(parsed.gourdPotencyUpgrades, 0);
    const reconciledGourdRelics = reconcileGourdRelicsFromChests(
      collectedItemIds,
      sanitizeNumber(parsed.manhBauRuou, 0),
      sanitizeNumber(parsed.hatGiongCoThu, 0),
      gourdChargeUpgrades,
      gourdPotencyUpgrades,
    );

    const validEmbers: InfusionEmberId[] = [...INFUSION_EMBER_ORDER];
    const needsEmberWipe = !parsed.emberResetMigrationV2;
    const unlockedEmbers: InfusionEmberId[] = needsEmberWipe
      ? []
      : Array.isArray(parsed.unlockedEmbers)
        ? Array.from(
            new Set(
              parsed.unlockedEmbers.filter((e): e is InfusionEmberId =>
                validEmbers.includes(e as InfusionEmberId),
              ),
            ),
          )
        : [];
    const ownedEmbers: InfusionEmberId[] = needsEmberWipe
      ? []
      : Array.isArray(parsed.ownedEmbers)
        ? Array.from(
            new Set(
              parsed.ownedEmbers.filter(
                (e): e is InfusionEmberId =>
                  validEmbers.includes(e as InfusionEmberId) &&
                  !unlockedEmbers.includes(e as InfusionEmberId),
              ),
            ),
          )
        : [];
    const weaponInfusions: Record<string, WeaponInfusionId> = {};
    if (!needsEmberWipe && isPlainObject(parsed.weaponInfusions)) {
      for (const [k, v] of Object.entries(parsed.weaponInfusions)) {
        if (
          v === 'none' ||
          WEAPON_INFUSION_ORDER.includes(v as Exclude<WeaponInfusionId, 'none'>)
        ) {
          if (v !== 'none') weaponInfusions[k] = v;
        }
      }
    }

    return {
      version: 1,
      savedAt: sanitizeNumber(parsed.savedAt, Date.now(), 0),
      attributes: attrs,
      honPhach: sanitizeNumber(parsed.honPhach, 120),
      thanThiet: upgradeMaterials.than_thiet,
      upgradeMaterials,
      unlockedRecipes,
      weaponLevel,
      ownedWeapons,
      equippedWeapon,
      armorLevel,
      ownedArmors,
      equippedArmor,
      itemUpgrades,
      weaponInfusions,
      ownedEmbers,
      unlockedEmbers,
      emberResetMigrationV2: true,
      hasSungHoaMai: hasSungHoaMai || ownedRangedWeapons.includes('sung_hoa_mai'),
      ownedRangedWeapons,
      equippedRanged,
      hasBuaHoaNguc: ownedSpells.includes('bua_hoa_nguc') || hasBuaHoaNguc,
      ownedSpells,
      equippedSpells,
      equippedSpell,
      bossAshes,
      herbs,
      steepedHerbs,
      consumables,
      manhBauRuou: reconciledGourdRelics.manhBauRuou,
      hatGiongCoThu: reconciledGourdRelics.hatGiongCoThu,
      gourdChargeUpgrades,
      gourdPotencyUpgrades,
      linhChauHoanCot: sanitizeNumber(parsed.linhChauHoanCot, 0),
      manhKhacPhu: sanitizeNumber(parsed.manhKhacPhu, 0),
      spellSlotUpgrades: Math.min(MAX_SPELL_SLOTS - 1, sanitizeNumber(parsed.spellSlotUpgrades, 0)),
      baoQuyenRespecPearlBought: Boolean(parsed.baoQuyenRespecPearlBought),
      baoQuyenSpellSlotBought: Boolean(parsed.baoQuyenSpellSlotBought),
      hasLenhBai: Boolean(parsed.hasLenhBai),
      hasChiaKhoaCauNaiHa: Boolean(parsed.hasChiaKhoaCauNaiHa),
      hasChiaKhoaNamThienMon: Boolean(parsed.hasChiaKhoaNamThienMon),
      hasAnTinNamThienMon: Boolean(parsed.hasAnTinNamThienMon),
      hasVongCuongHuyetMa: Boolean(parsed.hasVongCuongHuyetMa),
      unlockedShrines,
      activeShrineId,
      shrineLit: Boolean(parsed.shrineLit),
      shrine2Lit: Boolean(parsed.shrine2Lit),
      shrine3Lit: Boolean(parsed.shrine3Lit),
      shrineDienPhanXetLit: Boolean(parsed.shrineDienPhanXetLit) && duoBossDefeated,
      gateUnlocked: Boolean(parsed.gateUnlocked),
      upperBridgeGateUnlocked: Boolean(parsed.upperBridgeGateUnlocked),
      watchtowerLeverPulled: Boolean(parsed.watchtowerLeverPulled),
      bridgeGateUnlocked: Boolean(parsed.bridgeGateUnlocked),
      namThienGateUnlocked: Boolean(parsed.namThienGateUnlocked),
      pit2LeverPulled: Boolean(parsed.pit2LeverPulled),
      chestOpened: Boolean(parsed.chestOpened),
      collectedItemIds,
      manhBaDefeated: Boolean(parsed.manhBaDefeated),
      huyetMaDefeated: Boolean(parsed.huyetMaDefeated),
      duoBossDefeated,
      knightQuestState,
      oldManMet: Boolean(parsed.oldManMet),
      firstQuySaiShardDropped: Boolean(parsed.firstQuySaiShardDropped),
      act2Unlocked:
        Boolean(parsed.act2Unlocked) ||
        unlockedShrines.includes('den_tan_vien') ||
        unlockedShrines.includes('suoi_reu') ||
        unlockedShrines.includes('dau_de') ||
        unlockedShrines.includes('dinh_ngap_nuoc') ||
        unlockedShrines.includes('ben_coc_bach_dang') ||
        unlockedShrines.includes('rung_duoc') ||
        unlockedShrines.includes('thuy_cung') ||
        unlockedShrines.includes('thach_cam_dong') ||
        unlockedShrines.includes('bia_rung_chay') ||
        unlockedShrines.includes('thung_lung_tro') ||
        unlockedShrines.includes('rung_thieng') ||
        unlockedShrines.includes('mo_co_tuong_quan') ||
        unlockedShrines.includes('chan_doc_tan_vien') ||
        unlockedShrines.includes('them_co_dien'),
      shrineSuoiReuLit: Boolean(parsed.shrineSuoiReuLit),
      shrineTanVienLit: Boolean(parsed.shrineTanVienLit),
      shrineDauDeLit: Boolean(parsed.shrineDauDeLit),
      shrineDinhNgapNuocLit: Boolean(parsed.shrineDinhNgapNuocLit),
      shrineBenCocLit: Boolean(parsed.shrineBenCocLit),
      shrineRungDuocLit: Boolean(parsed.shrineRungDuocLit),
      shrineThuyCungLit: Boolean(parsed.shrineThuyCungLit) && thuyTinhDefeated,
      shrineThachCamLit: Boolean(parsed.shrineThachCamLit) && macThanhAmDefeated,
      shrineBiaRungChayLit: Boolean(parsed.shrineBiaRungChayLit),
      shrineThungLungTroLit: Boolean(parsed.shrineThungLungTroLit),
      shrineRungThiengLit: Boolean(parsed.shrineRungThiengLit) && mocVuongDefeated,
      shrineMoCoLit: Boolean(parsed.shrineMoCoLit) && lyThietYDefeated,
      shrineChanDocTanVienLit: Boolean(parsed.shrineChanDocTanVienLit),
      shrineThemCoDienLit: Boolean(parsed.shrineThemCoDienLit),
      thachCamDongUnsealed: Boolean(parsed.thachCamDongUnsealed) || macThanhAmDefeated,
      macThanhAmDefeated,
      chuXichViemDefeated,
      lyThietYDefeated,
      mocVuongDefeated,
      hacThachDefeated,
      sonTinhDefeated,
      sonTinhIntroSeen: Boolean(parsed.sonTinhIntroSeen || sonTinhDefeated),
      z5ShortcutUnlocked,
      tramThuyDrawbridgeDropped: Boolean(parsed.tramThuyDrawbridgeDropped),
      tramThuySluiceOpen: Boolean(parsed.tramThuySluiceOpen),
      bachDangShortcutDropped: Boolean(parsed.bachDangShortcutDropped),
      rungThiengShortcutDropped: Boolean(parsed.rungThiengShortcutDropped),
      z4ShrineKeeperState:
        parsed.z4ShrineKeeperState === 'active' || parsed.z4ShrineKeeperState === 'completed'
          ? parsed.z4ShrineKeeperState
          : 'not_started',
      z4HasNgocBoiTranSon: Boolean(parsed.z4HasNgocBoiTranSon),
      z4WaterChannelOpened: Boolean(parsed.z4WaterChannelOpened),
      z4BurnableWallBroken: Boolean(parsed.z4BurnableWallBroken),
      z4TombWallBroken: Boolean(parsed.z4TombWallBroken) || lyThietYDefeated,
      z4BaoQuyenState:
        parsed.z4BaoQuyenState === 'active' || parsed.z4BaoQuyenState === 'completed'
          ? parsed.z4BaoQuyenState
          : 'not_started',
      z4HasKhacMinhRelics: Boolean(parsed.z4HasKhacMinhRelics),
      z4BellsCleared: Array.isArray(parsed.z4BellsCleared)
        ? Array.from(
            new Set(
              parsed.z4BellsCleared.filter(
                (n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 2,
              ),
            ),
          )
        : [],
      z4BellRewardClaimed: Boolean(parsed.z4BellRewardClaimed),
      ferrymanMet: Boolean(parsed.ferrymanMet),
      hasThuyHanhPhu: Boolean(parsed.hasThuyHanhPhu) || ownedRings.includes('thuy_hanh_phu'),
      daoSiMet: Boolean(parsed.daoSiMet),
      blacksmithTalked: Boolean(parsed.blacksmithTalked) || ringSlotsUnlocked,
      tranHacThuyDefeated: Boolean(parsed.tranHacThuyDefeated),
      thuyTinhDefeated,
      thuyTinhIntroSeen: Boolean(parsed.thuyTinhIntroSeen || thuyTinhDefeated),
      minhDucCompanionAccepted: Boolean(
        parsed.minhDucCompanionAccepted ||
          parsed.worldState?.minhDucCompanionAccepted ||
          parsed.worldState?.storyFlags?.minh_duc_companion_accepted,
      ),
      ringSlotsUnlocked,
      ownedRings,
      equippedRings,
      visitedAreaBanners: Array.isArray(parsed.visitedAreaBanners)
        ? parsed.visitedAreaBanners.filter((b): b is string => typeof b === 'string')
        : [],
      shrineDauThonLit: Boolean(parsed.shrineDauThonLit),
      shrineNgoaiViLit: Boolean(parsed.shrineNgoaiViLit),
      shrinePhaoDaiLit: Boolean(parsed.shrinePhaoDaiLit),
      doiTruongHoaMaiDefeated,
      thietGiapThuThanhDefeated,
      ducTriQuestState,
      huyHoangQuestState,
      leThanhHaDuelWon,
      leThanhHaQuestStarted,
      hasCongThanhCoKey,
      worldState: deriveWorldState({
        manhBaDefeated: Boolean(parsed.manhBaDefeated),
        huyetMaDefeated: Boolean(parsed.huyetMaDefeated),
        duoBossDefeated,
        tranHacThuyDefeated: Boolean(parsed.tranHacThuyDefeated),
        thuyTinhDefeated,
        macThanhAmDefeated,
        chuXichViemDefeated,
        lyThietYDefeated,
        mocVuongDefeated,
        hacThachDefeated,
        sonTinhDefeated,
        z5ShortcutUnlocked,
        z4TombWallBroken: Boolean(parsed.z4TombWallBroken) || lyThietYDefeated,
        z4BaoQuyenCompleted: parsed.z4BaoQuyenState === 'completed',
        minhDucCompanionAccepted: Boolean(
          parsed.minhDucCompanionAccepted ||
            parsed.worldState?.minhDucCompanionAccepted ||
            parsed.worldState?.storyFlags?.minh_duc_companion_accepted,
        ),
        act2Unlocked:
          Boolean(parsed.act2Unlocked) ||
          unlockedShrines.includes('den_tan_vien') ||
          unlockedShrines.includes('suoi_reu') ||
          unlockedShrines.includes('dau_de') ||
          unlockedShrines.includes('dinh_ngap_nuoc') ||
          unlockedShrines.includes('ben_coc_bach_dang') ||
          unlockedShrines.includes('rung_duoc') ||
          unlockedShrines.includes('thuy_cung') ||
          unlockedShrines.includes('thach_cam_dong') ||
          unlockedShrines.includes('bia_rung_chay') ||
          unlockedShrines.includes('thung_lung_tro') ||
          unlockedShrines.includes('rung_thieng') ||
          unlockedShrines.includes('mo_co_tuong_quan') ||
          unlockedShrines.includes('chan_doc_tan_vien') ||
          unlockedShrines.includes('them_co_dien'),
        unlockedEmbers,
        thachCamDongUnsealed: Boolean(parsed.thachCamDongUnsealed) || macThanhAmDefeated,
        tramThuySluiceOpen: Boolean(parsed.tramThuySluiceOpen),
        ferrymanMet: Boolean(parsed.ferrymanMet),
        daoSiMet: Boolean(parsed.daoSiMet),
        blacksmithTalked: Boolean(parsed.blacksmithTalked) || ringSlotsUnlocked,
        doiTruongHoaMaiDefeated,
        thietGiapThuThanhDefeated,
        ducTriQuestState,
        huyHoangQuestState,
        leThanhHaDuelWon,
        leThanhHaQuestStarted,
        hasCongThanhCoKey,
        act3Entered:
          unlockedShrines.includes('dau_thon') ||
          unlockedShrines.includes('ngoai_vi_chien_hao') ||
          unlockedShrines.includes('phao_dai_da_ong') ||
          Boolean(parsed.shrineDauThonLit) ||
          Boolean(parsed.shrineNgoaiViLit) ||
          Boolean(parsed.shrinePhaoDaiLit),
        existing: parsed.worldState ?? null,
      }),
    };
  } catch {
    return null;
  }
}

export function reconcileGourdRelicsFromChests(
  collectedItemIds: readonly string[],
  savedManhBauRuou: number,
  savedHatGiongCoThu: number,
  gourdChargeUpgrades: number,
  gourdPotencyUpgrades: number,
): { manhBauRuou: number; hatGiongCoThu: number; recovered: boolean } {
  const uniqueCollected = new Set(collectedItemIds);
  const openedManhChests = MANH_BAU_RUOU_CHEST_IDS.filter((id) => uniqueCollected.has(id)).length;
  const openedHatChests = HAT_GIONG_CO_THU_CHEST_IDS.filter((id) => uniqueCollected.has(id)).length;
  const safeChargeUpgrades = Math.max(0, Math.floor(gourdChargeUpgrades));
  const safePotencyUpgrades = Math.max(0, Math.floor(gourdPotencyUpgrades));
  const safeSavedManh = Math.max(0, Math.floor(savedManhBauRuou));
  const safeSavedHat = Math.max(0, Math.floor(savedHatGiongCoThu));
  const minManh = Math.max(0, openedManhChests - safeChargeUpgrades);
  const minHat = Math.max(0, openedHatChests - safePotencyUpgrades);
  const manhBauRuou = Math.max(safeSavedManh, minManh);
  const hatGiongCoThu = Math.max(safeSavedHat, minHat);
  return {
    manhBauRuou,
    hatGiongCoThu,
    recovered: manhBauRuou > safeSavedManh || hatGiongCoThu > safeSavedHat,
  };
}

export function loadSaveData(storage: StorageLike | null = getDefaultStorage()): SaveDataV1 | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = parseSaveData(raw);
    if (parsed && !raw.includes('"emberResetMigrationV2":true')) {
      writeSaveData(parsed, storage);
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeSaveData(
  data: SaveDataV1,
  storage: StorageLike | null = getDefaultStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(SAVE_STORAGE_KEY, serializeSaveData(data));
    return true;
  } catch {
    return false;
  }
}

export function clearSaveData(storage: StorageLike | null = getDefaultStorage()): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(SAVE_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

const VALID_TUTORIAL_IDS: TutorialId[] = ['movement', 'combat', 'grapple', 'flintlock', 'spell'];

export function loadSeenTutorials(
  storage: StorageLike | null = getDefaultStorage(),
): Set<TutorialId> {
  if (!storage) return new Set();
  try {
    const raw = storage.getItem(TUTORIAL_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((id): id is TutorialId => VALID_TUTORIAL_IDS.includes(id as TutorialId)),
    );
  } catch {
    return new Set();
  }
}

export function markTutorialSeen(
  id: TutorialId,
  storage: StorageLike | null = getDefaultStorage(),
): Set<TutorialId> {
  const seen = loadSeenTutorials(storage);
  seen.add(id);
  if (storage) {
    try {
      storage.setItem(TUTORIAL_STORAGE_KEY, JSON.stringify(Array.from(seen)));
    } catch {
      // Ignore storage quota errors
    }
  }
  return seen;
}

export function clearSeenTutorials(storage: StorageLike | null = getDefaultStorage()): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(TUTORIAL_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function getSaveSummary(data: SaveDataV1 | null): SaveSummary | null {
  if (!data || !isPlainObject(data.attributes)) return null;
  return {
    exists: true,
    level: sanitizeNumber(data.attributes.level, 1, 1),
    activeShrineId: data.activeShrineId ?? 'dai_phan_xet',
    savedAt: sanitizeNumber(data.savedAt, Date.now(), 0),
  };
}

/**
 * Builds a clean Act 1 Reset save snapshot (Đặt Lại Hồi 1):
 * - RESETS all Act 1 world states (bosses, mini-bosses, quests, gates, levers, chests, world items, key items, shrines -> Đài Phán Xét)
 * - KEEPS Character Level, 5 Stats, Hồn Phách, Mảnh Vỡ Thần Thiết, Weapon/Armor Upgrade Levels, Owned/Equipped Armor,
 *   Herbs/Consumables, and Unlocked Weapons/Spells (Súng Hỏa Mai, Bùa Hỏa Ngục).
 */
export function buildAct1ResetSaveData(current: SaveDataV1): SaveDataV1 {
  const mats: Record<UpgradeMaterialId, number> = {
    than_thiet: current.upgradeMaterials?.than_thiet ?? current.thanThiet,
    khoi_than_thiet_lon: current.upgradeMaterials?.khoi_than_thiet_lon ?? 0,
    manh_than_thiet_co: current.upgradeMaterials?.manh_than_thiet_co ?? 0,
    than_thiet_nguyen_khoi: current.upgradeMaterials?.than_thiet_nguyen_khoi ?? 0,
    than_hong_ngan_nam: current.upgradeMaterials?.than_hong_ngan_nam ?? 0,
  };
  const preservedUpgrades: Record<string, number> = {
    ...(current.itemUpgrades ?? {
      [current.equippedWeapon ?? 'huyet_linh_dao']: current.weaponLevel,
      [current.equippedArmor]: current.armorLevel,
    }),
  };
  const preservedOwnedWeapons: WeaponId[] = Array.from(
    new Set([...(current.ownedWeapons ?? ['huyet_linh_dao'])]),
  );
  const equippedWeapon: WeaponId =
    current.equippedWeapon && preservedOwnedWeapons.includes(current.equippedWeapon)
      ? current.equippedWeapon
      : 'huyet_linh_dao';
  const equippedArmor = current.equippedArmor;
  const preservedOwnedSpells: SpellId[] = Array.from(
    new Set([
      ...(current.ownedSpells ?? (current.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [])),
    ]),
  );
  const preservedEquippedSpell: SpellId | null =
    current.equippedSpell && preservedOwnedSpells.includes(current.equippedSpell)
      ? current.equippedSpell
      : preservedOwnedSpells[0] ?? null;
  const preservedEquippedSpells: SpellId[] = Array.from(
    new Set([
      ...(current.equippedSpells ?? []).filter((s) => preservedOwnedSpells.includes(s)),
      ...(preservedEquippedSpell ? [preservedEquippedSpell] : []),
    ]),
  ).slice(0, 4);
  return {
    version: 1,
    savedAt: Date.now(),
    // Preserved character build & arsenal
    attributes: { ...current.attributes },
    honPhach: current.honPhach,
    thanThiet: mats.than_thiet,
    upgradeMaterials: mats,
    unlockedRecipes: [...(current.unlockedRecipes ?? [])],
    weaponLevel: preservedUpgrades[equippedWeapon] ?? 0,
    ownedWeapons: preservedOwnedWeapons,
    equippedWeapon,
    armorLevel: preservedUpgrades[equippedArmor] ?? 0,
    ownedArmors: [...current.ownedArmors],
    equippedArmor,
    ringSlotsUnlocked: Boolean(current.ringSlotsUnlocked),
    ownedRings: [...(current.ownedRings ?? [])],
    equippedRings: [
      current.equippedRings?.[0] ?? null,
      current.equippedRings?.[1] ?? null,
    ],
    itemUpgrades: preservedUpgrades,
    weaponInfusions: { ...(current.weaponInfusions ?? {}) },
    ownedEmbers: [...(current.ownedEmbers ?? [])],
    unlockedEmbers: [...(current.unlockedEmbers ?? [])],
    emberResetMigrationV2: true,
    hasSungHoaMai:
      current.hasSungHoaMai || (current.ownedRangedWeapons ?? []).includes('sung_hoa_mai'),
    ownedRangedWeapons: Array.from(
      new Set([
        ...(current.ownedRangedWeapons ?? []),
        ...(current.hasSungHoaMai ? (['sung_hoa_mai'] as RangedWeaponId[]) : []),
      ]),
    ),
    equippedRanged:
      current.equippedRanged ?? (current.hasSungHoaMai ? 'sung_hoa_mai' : null),
    hasBuaHoaNguc: current.hasBuaHoaNguc || preservedOwnedSpells.includes('bua_hoa_nguc'),
    ownedSpells: preservedOwnedSpells,
    equippedSpells: preservedEquippedSpells,
    equippedSpell: preservedEquippedSpell,
    bossAshes: {
      tan_tro_manh_ba: current.bossAshes?.tan_tro_manh_ba ?? 0,
      tan_tro_huyet_ma: current.bossAshes?.tan_tro_huyet_ma ?? 0,
      tan_tro_nguu_ma: current.bossAshes?.tan_tro_nguu_ma ?? 0,
      tan_tro_thuy_tinh: current.bossAshes?.tan_tro_thuy_tinh ?? 0,
      tan_tro_moc_vuong: current.bossAshes?.tan_tro_moc_vuong ?? 0,
      tan_tro_son_tinh: current.bossAshes?.tan_tro_son_tinh ?? 0,
    },
    herbs: { ...current.herbs },
    steepedHerbs: [...current.steepedHerbs],
    consumables: { ...current.consumables },
    manhBauRuou: sanitizeNumber(current.manhBauRuou, 0),
    hatGiongCoThu: sanitizeNumber(current.hatGiongCoThu, 0),
    gourdChargeUpgrades: sanitizeNumber(current.gourdChargeUpgrades, 0),
    gourdPotencyUpgrades: sanitizeNumber(current.gourdPotencyUpgrades, 0),
    linhChauHoanCot: sanitizeNumber(current.linhChauHoanCot, 0),
    manhKhacPhu: sanitizeNumber(current.manhKhacPhu, 0),
    spellSlotUpgrades: Math.min(MAX_SPELL_SLOTS - 1, sanitizeNumber(current.spellSlotUpgrades, 0)),
    baoQuyenRespecPearlBought: Boolean(current.baoQuyenRespecPearlBought),
    baoQuyenSpellSlotBought: Boolean(current.baoQuyenSpellSlotBought),
    // Reset Act 1 story, bosses, gates, chests, key items, and shrines
    hasLenhBai: false,
    hasChiaKhoaCauNaiHa: false,
    hasChiaKhoaNamThienMon: false,
    hasAnTinNamThienMon: false,
    hasVongCuongHuyetMa: false,
    unlockedShrines: ['dai_phan_xet'],
    activeShrineId: 'dai_phan_xet',
    shrineLit: false,
    shrine2Lit: false,
    shrine3Lit: false,
    shrineDienPhanXetLit: false,
    gateUnlocked: false,
    upperBridgeGateUnlocked: false,
    watchtowerLeverPulled: false,
    bridgeGateUnlocked: false,
    namThienGateUnlocked: false,
    pit2LeverPulled: false,
    chestOpened: false,
    collectedItemIds: [],
    manhBaDefeated: false,
    huyetMaDefeated: false,
    duoBossDefeated: false,
    knightQuestState: 'not_started',
    oldManMet: false,
    firstQuySaiShardDropped: false,
    act2Unlocked: Boolean(current.act2Unlocked),
    shrineSuoiReuLit: Boolean(current.shrineSuoiReuLit),
    shrineTanVienLit: Boolean(current.shrineTanVienLit),
    shrineDauDeLit: Boolean(current.shrineDauDeLit),
    shrineDinhNgapNuocLit: Boolean(current.shrineDinhNgapNuocLit),
    shrineBenCocLit: Boolean(current.shrineBenCocLit),
    shrineRungDuocLit: Boolean(current.shrineRungDuocLit),
    shrineThuyCungLit: Boolean(current.shrineThuyCungLit),
    shrineThachCamLit: Boolean(current.shrineThachCamLit),
    shrineBiaRungChayLit: Boolean(current.shrineBiaRungChayLit),
    shrineThungLungTroLit: Boolean(current.shrineThungLungTroLit),
    shrineRungThiengLit: Boolean(current.shrineRungThiengLit),
    shrineMoCoLit: Boolean(current.shrineMoCoLit),
    shrineChanDocTanVienLit: Boolean(current.shrineChanDocTanVienLit),
    shrineThemCoDienLit: Boolean(current.shrineThemCoDienLit),
    thachCamDongUnsealed: Boolean(current.thachCamDongUnsealed),
    macThanhAmDefeated: Boolean(current.macThanhAmDefeated),
    chuXichViemDefeated: Boolean(current.chuXichViemDefeated),
    lyThietYDefeated: Boolean(current.lyThietYDefeated),
    mocVuongDefeated: Boolean(current.mocVuongDefeated),
    hacThachDefeated: Boolean(current.hacThachDefeated),
    sonTinhDefeated: Boolean(current.sonTinhDefeated),
    sonTinhIntroSeen: Boolean(current.sonTinhIntroSeen),
    z5ShortcutUnlocked: Boolean(current.z5ShortcutUnlocked),
    tramThuyDrawbridgeDropped: Boolean(current.tramThuyDrawbridgeDropped),
    tramThuySluiceOpen: Boolean(current.tramThuySluiceOpen),
    bachDangShortcutDropped: Boolean(current.bachDangShortcutDropped),
    rungThiengShortcutDropped: Boolean(current.rungThiengShortcutDropped),
    z4ShrineKeeperState: current.z4ShrineKeeperState ?? 'not_started',
    z4HasNgocBoiTranSon: Boolean(current.z4HasNgocBoiTranSon),
    z4WaterChannelOpened: Boolean(current.z4WaterChannelOpened),
    z4BurnableWallBroken: Boolean(current.z4BurnableWallBroken),
    z4TombWallBroken: Boolean(current.z4TombWallBroken),
    z4BaoQuyenState: current.z4BaoQuyenState ?? 'not_started',
    z4HasKhacMinhRelics: Boolean(current.z4HasKhacMinhRelics),
    z4BellsCleared: [...(current.z4BellsCleared ?? [])],
    z4BellRewardClaimed: Boolean(current.z4BellRewardClaimed),
    ferrymanMet: Boolean(current.ferrymanMet),
    hasThuyHanhPhu: Boolean(current.hasThuyHanhPhu),
    daoSiMet: Boolean(current.daoSiMet),
    blacksmithTalked: Boolean(current.blacksmithTalked),
    tranHacThuyDefeated: Boolean(current.tranHacThuyDefeated),
    thuyTinhDefeated: Boolean(current.thuyTinhDefeated),
    thuyTinhIntroSeen: Boolean(current.thuyTinhIntroSeen),
    minhDucCompanionAccepted: Boolean(current.minhDucCompanionAccepted),
    visitedAreaBanners: [...(current.visitedAreaBanners ?? [])],
    shrineDauThonLit: Boolean(current.shrineDauThonLit),
    shrineNgoaiViLit: Boolean(current.shrineNgoaiViLit),
    shrinePhaoDaiLit: Boolean(current.shrinePhaoDaiLit),
    doiTruongHoaMaiDefeated: Boolean(current.doiTruongHoaMaiDefeated),
    thietGiapThuThanhDefeated: Boolean(current.thietGiapThuThanhDefeated),
    ducTriQuestState: current.ducTriQuestState ?? 'not_started',
    huyHoangQuestState: current.huyHoangQuestState ?? 'not_started',
    leThanhHaDuelWon: Boolean(current.leThanhHaDuelWon),
    leThanhHaQuestStarted: Boolean(current.leThanhHaQuestStarted),
    hasCongThanhCoKey: Boolean(current.hasCongThanhCoKey),
    worldState: deriveWorldState({
      manhBaDefeated: false,
      huyetMaDefeated: false,
      duoBossDefeated: false,
      tranHacThuyDefeated: Boolean(current.tranHacThuyDefeated),
      thuyTinhDefeated: Boolean(current.thuyTinhDefeated),
      macThanhAmDefeated: Boolean(current.macThanhAmDefeated),
      chuXichViemDefeated: Boolean(current.chuXichViemDefeated),
      lyThietYDefeated: Boolean(current.lyThietYDefeated),
      mocVuongDefeated: Boolean(current.mocVuongDefeated),
      hacThachDefeated: Boolean(current.hacThachDefeated),
      sonTinhDefeated: Boolean(current.sonTinhDefeated),
      z5ShortcutUnlocked: Boolean(current.z5ShortcutUnlocked),
      z4TombWallBroken: Boolean(current.z4TombWallBroken),
      z4BaoQuyenCompleted: current.z4BaoQuyenState === 'completed',
      minhDucCompanionAccepted: Boolean(current.minhDucCompanionAccepted),
      act2Unlocked: Boolean(current.act2Unlocked),
      unlockedEmbers: [...(current.unlockedEmbers ?? [])],
      thachCamDongUnsealed: Boolean(current.thachCamDongUnsealed),
      tramThuySluiceOpen: Boolean(current.tramThuySluiceOpen),
      ferrymanMet: Boolean(current.ferrymanMet),
      daoSiMet: Boolean(current.daoSiMet),
      blacksmithTalked: Boolean(current.blacksmithTalked),
      doiTruongHoaMaiDefeated: Boolean(current.doiTruongHoaMaiDefeated),
      thietGiapThuThanhDefeated: Boolean(current.thietGiapThuThanhDefeated),
      ducTriQuestState: current.ducTriQuestState ?? 'not_started',
      huyHoangQuestState: current.huyHoangQuestState ?? 'not_started',
      leThanhHaDuelWon: Boolean(current.leThanhHaDuelWon),
      leThanhHaQuestStarted: Boolean(current.leThanhHaQuestStarted),
      hasCongThanhCoKey: Boolean(current.hasCongThanhCoKey),
      existing: current.worldState
        ? {
            ...current.worldState,
            defeatedBosses: current.worldState.defeatedBosses.filter(
              (b) => b !== 'manh_ba' && b !== 'huyet_ma' && b !== 'nguu_ma',
            ),
          }
        : null,
    }),
  };
}

export function buildSaveFromState(params: {
  inventory: InventoryState;
  unlockedShrines: ShrineLocationId[];
  activeShrineId: ShrineLocationId;
  shrineLit: boolean;
  shrine2Lit: boolean;
  shrine3Lit: boolean;
  shrineDienPhanXetLit?: boolean;
  gateUnlocked: boolean;
  upperBridgeGateUnlocked: boolean;
  watchtowerLeverPulled: boolean;
  bridgeGateUnlocked: boolean;
  namThienGateUnlocked: boolean;
  pit2LeverPulled: boolean;
  chestOpened: boolean;
  collectedItemIds: string[];
  manhBaDefeated: boolean;
  huyetMaDefeated: boolean;
  duoBossDefeated: boolean;
  knightQuestState: KnightQuestState;
  oldManMet: boolean;
  firstQuySaiShardDropped?: boolean;
  act2Unlocked?: boolean;
  shrineSuoiReuLit?: boolean;
  shrineTanVienLit?: boolean;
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
  shrineChanDocTanVienLit?: boolean;
  shrineThemCoDienLit?: boolean;
  thachCamDongUnsealed?: boolean;
  macThanhAmDefeated?: boolean;
  chuXichViemDefeated?: boolean;
  lyThietYDefeated?: boolean;
  mocVuongDefeated?: boolean;
  hacThachDefeated?: boolean;
  sonTinhDefeated?: boolean;
  sonTinhIntroSeen?: boolean;
  z5ShortcutUnlocked?: boolean;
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
  ferrymanMet?: boolean;
  daoSiMet?: boolean;
  blacksmithTalked?: boolean;
  tranHacThuyDefeated?: boolean;
  thuyTinhDefeated?: boolean;
  thuyTinhIntroSeen?: boolean;
  minhDucCompanionAccepted?: boolean;
  visitedAreaBanners?: string[];
  shrineDauThonLit?: boolean;
  shrineNgoaiViLit?: boolean;
  shrinePhaoDaiLit?: boolean;
  doiTruongHoaMaiDefeated?: boolean;
  thietGiapThuThanhDefeated?: boolean;
  ducTriQuestState?: KnightQuestState;
  huyHoangQuestState?: KnightQuestState;
  leThanhHaDuelWon?: boolean;
  leThanhHaQuestStarted?: boolean;
  hasCongThanhCoKey?: boolean;
  worldState?: WorldState;
}): SaveDataV1 {
  const { inventory } = params;
  const mats: Record<UpgradeMaterialId, number> = {
    than_thiet: inventory.upgradeMaterials?.than_thiet ?? inventory.thanThiet,
    khoi_than_thiet_lon: inventory.upgradeMaterials?.khoi_than_thiet_lon ?? 0,
    manh_than_thiet_co: inventory.upgradeMaterials?.manh_than_thiet_co ?? 0,
    than_thiet_nguyen_khoi: inventory.upgradeMaterials?.than_thiet_nguyen_khoi ?? 0,
    than_hong_ngan_nam: inventory.upgradeMaterials?.than_hong_ngan_nam ?? 0,
  };
  const itemUpgrades: Record<string, number> = {
    ...(inventory.itemUpgrades ?? {}),
  };
  const ownedWeapons: WeaponId[] = Array.from(
    new Set([...(inventory.ownedWeapons ?? ['huyet_linh_dao'])]),
  );
  const equippedWeapon: WeaponId =
    inventory.equippedWeapon && ownedWeapons.includes(inventory.equippedWeapon)
      ? inventory.equippedWeapon
      : 'huyet_linh_dao';
  const equippedArmor: ArmorId = inventory.equippedArmor;
  const ownedSpells: SpellId[] = Array.from(
    new Set([
      ...(inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [])),
    ]),
  );
  const equippedSpell: SpellId | null =
    inventory.equippedSpell && ownedSpells.includes(inventory.equippedSpell)
      ? inventory.equippedSpell
      : ownedSpells[0] ?? null;
  const equippedSpells: SpellId[] = Array.from(
    new Set([
      ...(inventory.equippedSpells ?? []).filter((s) => ownedSpells.includes(s)),
      ...(equippedSpell ? [equippedSpell] : []),
    ]),
  ).slice(0, MAX_SPELL_SLOTS);
  return {
    version: 1,
    savedAt: Date.now(),
    attributes: { ...inventory.attributes },
    honPhach: inventory.honPhach,
    thanThiet: mats.than_thiet,
    upgradeMaterials: mats,
    unlockedRecipes: [...(inventory.unlockedRecipes ?? [])],
    weaponLevel: itemUpgrades[equippedWeapon] ?? inventory.weaponLevel,
    ownedWeapons,
    equippedWeapon,
    armorLevel: itemUpgrades[equippedArmor] ?? inventory.armorLevel,
    ownedArmors: [...inventory.ownedArmors],
    equippedArmor,
    ringSlotsUnlocked: Boolean(inventory.ringSlotsUnlocked),
    ownedRings: [...(inventory.ownedRings ?? [])],
    equippedRings: [
      inventory.equippedRings?.[0] ?? null,
      inventory.equippedRings?.[1] ?? null,
    ],
    itemUpgrades,
    weaponInfusions: { ...(inventory.weaponInfusions ?? {}) },
    ownedEmbers: [...(inventory.ownedEmbers ?? [])],
    unlockedEmbers: [...(inventory.unlockedEmbers ?? [])],
    emberResetMigrationV2: true,
    hasSungHoaMai:
      inventory.hasSungHoaMai ||
      (inventory.ownedRangedWeapons ?? []).includes('sung_hoa_mai'),
    ownedRangedWeapons: Array.from(
      new Set([
        ...(inventory.ownedRangedWeapons ?? []),
        ...(inventory.hasSungHoaMai ? (['sung_hoa_mai'] as RangedWeaponId[]) : []),
      ]),
    ),
    equippedRanged: inventory.equippedRanged,
    hasBuaHoaNguc: inventory.hasBuaHoaNguc || ownedSpells.includes('bua_hoa_nguc'),
    ownedSpells,
    equippedSpells,
    equippedSpell,
    bossAshes: {
      tan_tro_manh_ba: inventory.bossAshes?.tan_tro_manh_ba ?? 0,
      tan_tro_huyet_ma: inventory.bossAshes?.tan_tro_huyet_ma ?? 0,
      tan_tro_nguu_ma: inventory.bossAshes?.tan_tro_nguu_ma ?? 0,
      tan_tro_thuy_tinh: inventory.bossAshes?.tan_tro_thuy_tinh ?? 0,
      tan_tro_moc_vuong: inventory.bossAshes?.tan_tro_moc_vuong ?? 0,
      tan_tro_son_tinh: inventory.bossAshes?.tan_tro_son_tinh ?? 0,
    },
    herbs: { ...inventory.herbs },
    steepedHerbs: [...inventory.steepedHerbs],
    consumables: { ...inventory.consumables },
    manhBauRuou: sanitizeNumber(inventory.manhBauRuou, 0),
    hatGiongCoThu: sanitizeNumber(inventory.hatGiongCoThu, 0),
    gourdChargeUpgrades: sanitizeNumber(inventory.gourdChargeUpgrades, 0),
    gourdPotencyUpgrades: sanitizeNumber(inventory.gourdPotencyUpgrades, 0),
    linhChauHoanCot: sanitizeNumber(inventory.linhChauHoanCot, 0),
    manhKhacPhu: sanitizeNumber(inventory.manhKhacPhu, 0),
    spellSlotUpgrades: Math.min(MAX_SPELL_SLOTS - 1, sanitizeNumber(inventory.spellSlotUpgrades, 0)),
    baoQuyenRespecPearlBought: Boolean(inventory.baoQuyenRespecPearlBought),
    baoQuyenSpellSlotBought: Boolean(inventory.baoQuyenSpellSlotBought),
    hasLenhBai: inventory.hasLenhBai,
    hasChiaKhoaCauNaiHa: inventory.hasChiaKhoaCauNaiHa,
    hasChiaKhoaNamThienMon: inventory.hasChiaKhoaNamThienMon,
    hasAnTinNamThienMon: inventory.hasAnTinNamThienMon,
    hasVongCuongHuyetMa: inventory.hasVongCuongHuyetMa,
    unlockedShrines: [...params.unlockedShrines],
    activeShrineId: params.activeShrineId,
    shrineLit: params.shrineLit,
    shrine2Lit: params.shrine2Lit,
    shrine3Lit: params.shrine3Lit,
    shrineDienPhanXetLit: Boolean(params.shrineDienPhanXetLit) && params.duoBossDefeated,
    gateUnlocked: params.gateUnlocked,
    upperBridgeGateUnlocked: params.upperBridgeGateUnlocked,
    watchtowerLeverPulled: params.watchtowerLeverPulled,
    bridgeGateUnlocked: params.bridgeGateUnlocked,
    namThienGateUnlocked: params.namThienGateUnlocked,
    pit2LeverPulled: params.pit2LeverPulled,
    chestOpened: params.chestOpened,
    collectedItemIds: [...params.collectedItemIds],
    manhBaDefeated: params.manhBaDefeated,
    huyetMaDefeated: params.huyetMaDefeated,
    duoBossDefeated: params.duoBossDefeated,
    knightQuestState: params.knightQuestState,
    oldManMet: params.oldManMet,
    firstQuySaiShardDropped: Boolean(params.firstQuySaiShardDropped),
    act2Unlocked: Boolean(params.act2Unlocked),
    shrineSuoiReuLit: Boolean(params.shrineSuoiReuLit),
    shrineTanVienLit: Boolean(params.shrineTanVienLit),
    shrineDauDeLit: Boolean(params.shrineDauDeLit),
    shrineDinhNgapNuocLit: Boolean(params.shrineDinhNgapNuocLit),
    tramThuyDrawbridgeDropped: Boolean(params.tramThuyDrawbridgeDropped),
    tramThuySluiceOpen: Boolean(params.tramThuySluiceOpen),
    ferrymanMet: Boolean(params.ferrymanMet),
    hasThuyHanhPhu:
      Boolean(inventory.hasThuyHanhPhu) || (inventory.ownedRings ?? []).includes('thuy_hanh_phu'),
    daoSiMet: Boolean(params.daoSiMet),
    blacksmithTalked: Boolean(params.blacksmithTalked) || Boolean(inventory.ringSlotsUnlocked),
    tranHacThuyDefeated: Boolean(params.tranHacThuyDefeated),
    shrineBenCocLit: Boolean(params.shrineBenCocLit),
    shrineRungDuocLit: Boolean(params.shrineRungDuocLit),
    shrineThuyCungLit: Boolean(params.shrineThuyCungLit) && Boolean(params.thuyTinhDefeated),
    shrineThachCamLit: Boolean(params.shrineThachCamLit) && Boolean(params.macThanhAmDefeated),
    shrineBiaRungChayLit: Boolean(params.shrineBiaRungChayLit),
    shrineThungLungTroLit: Boolean(params.shrineThungLungTroLit),
    shrineRungThiengLit: Boolean(params.shrineRungThiengLit) && Boolean(params.mocVuongDefeated),
    shrineMoCoLit: Boolean(params.shrineMoCoLit) && Boolean(params.lyThietYDefeated),
    shrineChanDocTanVienLit: Boolean(params.shrineChanDocTanVienLit),
    shrineThemCoDienLit: Boolean(params.shrineThemCoDienLit),
    thachCamDongUnsealed: Boolean(params.thachCamDongUnsealed) || Boolean(params.macThanhAmDefeated),
    macThanhAmDefeated: Boolean(params.macThanhAmDefeated),
    chuXichViemDefeated: Boolean(params.chuXichViemDefeated),
    lyThietYDefeated: Boolean(params.lyThietYDefeated),
    mocVuongDefeated: Boolean(params.mocVuongDefeated),
    hacThachDefeated: Boolean(params.hacThachDefeated),
    sonTinhDefeated: Boolean(params.sonTinhDefeated),
    sonTinhIntroSeen: Boolean(params.sonTinhIntroSeen),
    z5ShortcutUnlocked: Boolean(params.z5ShortcutUnlocked),
    bachDangShortcutDropped: Boolean(params.bachDangShortcutDropped),
    rungThiengShortcutDropped: Boolean(params.rungThiengShortcutDropped),
    z4ShrineKeeperState: params.z4ShrineKeeperState ?? 'not_started',
    z4HasNgocBoiTranSon: Boolean(params.z4HasNgocBoiTranSon),
    z4WaterChannelOpened: Boolean(params.z4WaterChannelOpened),
    z4BurnableWallBroken: Boolean(params.z4BurnableWallBroken),
    z4TombWallBroken: Boolean(params.z4TombWallBroken) || Boolean(params.lyThietYDefeated),
    z4BaoQuyenState: params.z4BaoQuyenState ?? 'not_started',
    z4HasKhacMinhRelics: Boolean(params.z4HasKhacMinhRelics),
    z4BellsCleared: [...(params.z4BellsCleared ?? [])],
    z4BellRewardClaimed: Boolean(params.z4BellRewardClaimed),
    thuyTinhDefeated: Boolean(params.thuyTinhDefeated),
    thuyTinhIntroSeen: Boolean(params.thuyTinhIntroSeen),
    minhDucCompanionAccepted: Boolean(params.minhDucCompanionAccepted),
    visitedAreaBanners: [...(params.visitedAreaBanners ?? [])],
    shrineDauThonLit: Boolean(params.shrineDauThonLit),
    shrineNgoaiViLit: Boolean(params.shrineNgoaiViLit),
    shrinePhaoDaiLit: Boolean(params.shrinePhaoDaiLit),
    doiTruongHoaMaiDefeated: Boolean(params.doiTruongHoaMaiDefeated),
    thietGiapThuThanhDefeated: Boolean(params.thietGiapThuThanhDefeated),
    ducTriQuestState: params.ducTriQuestState ?? 'not_started',
    huyHoangQuestState: params.huyHoangQuestState ?? 'not_started',
    leThanhHaDuelWon: Boolean(params.leThanhHaDuelWon),
    leThanhHaQuestStarted: Boolean(params.leThanhHaQuestStarted || params.leThanhHaDuelWon),
    hasCongThanhCoKey: Boolean(params.hasCongThanhCoKey || params.ducTriQuestState === 'completed'),
    worldState: deriveWorldState({
      manhBaDefeated: params.manhBaDefeated,
      huyetMaDefeated: params.huyetMaDefeated,
      duoBossDefeated: params.duoBossDefeated,
      tranHacThuyDefeated: Boolean(params.tranHacThuyDefeated),
      thuyTinhDefeated: Boolean(params.thuyTinhDefeated),
      macThanhAmDefeated: Boolean(params.macThanhAmDefeated),
      chuXichViemDefeated: Boolean(params.chuXichViemDefeated),
      lyThietYDefeated: Boolean(params.lyThietYDefeated),
      mocVuongDefeated: Boolean(params.mocVuongDefeated),
      hacThachDefeated: Boolean(params.hacThachDefeated),
      sonTinhDefeated: Boolean(params.sonTinhDefeated),
      z5ShortcutUnlocked: Boolean(params.z5ShortcutUnlocked),
      z4TombWallBroken: Boolean(params.z4TombWallBroken) || Boolean(params.lyThietYDefeated),
      z4BaoQuyenCompleted: params.z4BaoQuyenState === 'completed',
      minhDucCompanionAccepted: Boolean(params.minhDucCompanionAccepted),
      act2Unlocked: Boolean(params.act2Unlocked),
      unlockedEmbers: [...(inventory.unlockedEmbers ?? [])],
      thachCamDongUnsealed: Boolean(params.thachCamDongUnsealed) || Boolean(params.macThanhAmDefeated),
      tramThuySluiceOpen: Boolean(params.tramThuySluiceOpen),
      ferrymanMet: Boolean(params.ferrymanMet),
      daoSiMet: Boolean(params.daoSiMet),
      blacksmithTalked: Boolean(params.blacksmithTalked) || Boolean(inventory.ringSlotsUnlocked),
      doiTruongHoaMaiDefeated: Boolean(params.doiTruongHoaMaiDefeated),
      thietGiapThuThanhDefeated: Boolean(params.thietGiapThuThanhDefeated),
      ducTriQuestState: params.ducTriQuestState ?? 'not_started',
      huyHoangQuestState: params.huyHoangQuestState ?? 'not_started',
      leThanhHaDuelWon: Boolean(params.leThanhHaDuelWon),
      leThanhHaQuestStarted: Boolean(params.leThanhHaQuestStarted || params.leThanhHaDuelWon),
      hasCongThanhCoKey: Boolean(params.hasCongThanhCoKey || params.ducTriQuestState === 'completed'),
      act3Entered:
        params.unlockedShrines.includes('dau_thon') ||
        params.unlockedShrines.includes('ngoai_vi_chien_hao') ||
        params.unlockedShrines.includes('phao_dai_da_ong') ||
        Boolean(params.shrineDauThonLit) ||
        Boolean(params.shrineNgoaiViLit) ||
        Boolean(params.shrinePhaoDaiLit),
      existing: params.worldState ?? null,
    }),
  };
}

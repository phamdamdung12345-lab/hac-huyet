import {
  ARMOR_ORDER,
  createInitialAttributes,
  HAT_GIONG_CO_THU_CHEST_IDS,
  INFUSION_EMBER_ORDER,
  MANH_BAU_RUOU_CHEST_IDS,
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
  tramThuyDrawbridgeDropped?: boolean;
  tramThuySluiceOpen?: boolean;
  bachDangShortcutDropped?: boolean;
  ferrymanMet?: boolean;
  hasThuyHanhPhu?: boolean;
  daoSiMet?: boolean;
  blacksmithTalked?: boolean;
  tranHacThuyDefeated?: boolean;
  thuyTinhDefeated?: boolean;
  thuyTinhIntroSeen?: boolean;
  visitedAreaBanners?: string[];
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
    const parsed = JSON.parse(raw) as Partial<SaveDataV1>;
    if (!parsed || parsed.version !== 1 || !parsed.attributes) return null;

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
                h === 'huyet_duong_xi',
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
      'bua_vong_tinh',
      'hoa_nguc_xung_kich',
      'thien_loi_giang_the',
      'thuy_long_cuong_no',
      'loi_quang_chu',
      'han_suong_tran',
      'huyet_tien_thuat',
    ];
    const bossAshes: Record<BossAshId, number> = {
      tan_tro_manh_ba: sanitizeNumber(parsed.bossAshes?.tan_tro_manh_ba, 0),
      tan_tro_huyet_ma: sanitizeNumber(parsed.bossAshes?.tan_tro_huyet_ma, 0),
      tan_tro_nguu_ma: sanitizeNumber(parsed.bossAshes?.tan_tro_nguu_ma, 0),
      tan_tro_thuy_tinh: sanitizeNumber(parsed.bossAshes?.tan_tro_thuy_tinh, 0),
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
      'suoi_reu',
      'den_tan_vien',
      'dau_de',
      'dinh_ngap_nuoc',
      'ben_coc_bach_dang',
      'rung_duoc',
      'thuy_cung',
      'vong_huong_dai',
    ];
    const unlockedShrines: ShrineLocationId[] = Array.isArray(parsed.unlockedShrines)
      ? Array.from(
          new Set(
            parsed.unlockedShrines.filter((s): s is ShrineLocationId =>
              validShrines.includes(s as ShrineLocationId),
            ),
          ),
        )
      : ['dai_phan_xet'];
    if (!unlockedShrines.includes('dai_phan_xet')) {
      unlockedShrines.unshift('dai_phan_xet');
    }

    const activeShrineId: ShrineLocationId = validShrines.includes(
      parsed.activeShrineId as ShrineLocationId,
    )
      ? (parsed.activeShrineId as ShrineLocationId)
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
    const equippedSpells = rawEquippedSpells.slice(0, 4);

    const legacyWeaponLevel = Math.min(MAX_UPGRADE_LEVEL, sanitizeNumber(parsed.weaponLevel, 0));
    const legacyArmorLevel = Math.min(MAX_UPGRADE_LEVEL, sanitizeNumber(parsed.armorLevel, 0));
    const itemUpgrades: Record<string, number> = {};
    if (parsed.itemUpgrades && typeof parsed.itemUpgrades === 'object') {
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
    const unlockedEmbers: InfusionEmberId[] = Array.isArray(parsed.unlockedEmbers)
      ? Array.from(
          new Set(
            parsed.unlockedEmbers.filter((e): e is InfusionEmberId =>
              validEmbers.includes(e as InfusionEmberId),
            ),
          ),
        )
      : [];
    const ownedEmbers: InfusionEmberId[] = Array.isArray(parsed.ownedEmbers)
      ? Array.from(
          new Set(
            parsed.ownedEmbers.filter(
              (e): e is InfusionEmberId =>
                validEmbers.includes(e as InfusionEmberId) && !unlockedEmbers.includes(e as InfusionEmberId),
            ),
          ),
        )
      : [];
    // Retroactive ember recovery for existing saves who already earned milestone bosses/chests
    const ensureEmber = (emberId: InfusionEmberId) => {
      if (!unlockedEmbers.includes(emberId) && !ownedEmbers.includes(emberId)) {
        ownedEmbers.push(emberId);
      }
    };
    if (Boolean(parsed.act2Unlocked) || Boolean(parsed.duoBossDefeated)) {
      ensureEmber('than_hoa_nguc');
    }
    if (Boolean(parsed.blacksmithTalked) || ringSlotsUnlocked) {
      ensureEmber('than_tran_ma');
    }
    if (Boolean(parsed.manhBaDefeated) || Boolean(parsed.huyetMaDefeated)) {
      ensureEmber('than_huyet_sat');
    }
    if (Boolean(parsed.tranHacThuyDefeated)) {
      ensureEmber('than_han_suong');
    }
    if (collectedItemIds.includes('iron_chest_act2_hat_giong_co_thu')) {
      ensureEmber('than_loi_dinh');
    }
    const weaponInfusions: Record<string, WeaponInfusionId> = {};
    if (parsed.weaponInfusions && typeof parsed.weaponInfusions === 'object') {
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
      duoBossDefeated: Boolean(parsed.duoBossDefeated),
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
        unlockedShrines.includes('thuy_cung'),
      shrineSuoiReuLit: Boolean(parsed.shrineSuoiReuLit),
      shrineTanVienLit: Boolean(parsed.shrineTanVienLit),
      shrineDauDeLit: Boolean(parsed.shrineDauDeLit),
      shrineDinhNgapNuocLit: Boolean(parsed.shrineDinhNgapNuocLit),
      shrineBenCocLit: Boolean(parsed.shrineBenCocLit),
      shrineRungDuocLit: Boolean(parsed.shrineRungDuocLit),
      shrineThuyCungLit: Boolean(parsed.shrineThuyCungLit),
      tramThuyDrawbridgeDropped: Boolean(parsed.tramThuyDrawbridgeDropped),
      tramThuySluiceOpen: Boolean(parsed.tramThuySluiceOpen),
      bachDangShortcutDropped: Boolean(parsed.bachDangShortcutDropped),
      ferrymanMet: Boolean(parsed.ferrymanMet),
      hasThuyHanhPhu: Boolean(parsed.hasThuyHanhPhu) || ownedRings.includes('thuy_hanh_phu'),
      daoSiMet: Boolean(parsed.daoSiMet),
      blacksmithTalked: Boolean(parsed.blacksmithTalked) || ringSlotsUnlocked,
      tranHacThuyDefeated: Boolean(parsed.tranHacThuyDefeated),
      thuyTinhDefeated: Boolean(parsed.thuyTinhDefeated),
      thuyTinhIntroSeen: Boolean(parsed.thuyTinhIntroSeen || parsed.thuyTinhDefeated),
      ringSlotsUnlocked,
      ownedRings,
      equippedRings,
      visitedAreaBanners: Array.isArray(parsed.visitedAreaBanners)
        ? parsed.visitedAreaBanners.filter((b): b is string => typeof b === 'string')
        : [],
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
    return parseSaveData(storage.getItem(SAVE_STORAGE_KEY));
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
  if (!data) return null;
  return {
    exists: true,
    level: data.attributes.level,
    activeShrineId: data.activeShrineId,
    savedAt: data.savedAt,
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
    },
    herbs: { ...current.herbs },
    steepedHerbs: [...current.steepedHerbs],
    consumables: { ...current.consumables },
    manhBauRuou: sanitizeNumber(current.manhBauRuou, 0),
    hatGiongCoThu: sanitizeNumber(current.hatGiongCoThu, 0),
    gourdChargeUpgrades: sanitizeNumber(current.gourdChargeUpgrades, 0),
    gourdPotencyUpgrades: sanitizeNumber(current.gourdPotencyUpgrades, 0),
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
    tramThuyDrawbridgeDropped: Boolean(current.tramThuyDrawbridgeDropped),
    tramThuySluiceOpen: Boolean(current.tramThuySluiceOpen),
    bachDangShortcutDropped: Boolean(current.bachDangShortcutDropped),
    ferrymanMet: Boolean(current.ferrymanMet),
    hasThuyHanhPhu: Boolean(current.hasThuyHanhPhu),
    daoSiMet: Boolean(current.daoSiMet),
    blacksmithTalked: Boolean(current.blacksmithTalked),
    tranHacThuyDefeated: Boolean(current.tranHacThuyDefeated),
    thuyTinhDefeated: Boolean(current.thuyTinhDefeated),
    thuyTinhIntroSeen: Boolean(current.thuyTinhIntroSeen),
    visitedAreaBanners: [...(current.visitedAreaBanners ?? [])],
  };
}

export function buildSaveFromState(params: {
  inventory: InventoryState;
  unlockedShrines: ShrineLocationId[];
  activeShrineId: ShrineLocationId;
  shrineLit: boolean;
  shrine2Lit: boolean;
  shrine3Lit: boolean;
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
  tramThuyDrawbridgeDropped?: boolean;
  tramThuySluiceOpen?: boolean;
  bachDangShortcutDropped?: boolean;
  ferrymanMet?: boolean;
  daoSiMet?: boolean;
  blacksmithTalked?: boolean;
  tranHacThuyDefeated?: boolean;
  thuyTinhDefeated?: boolean;
  thuyTinhIntroSeen?: boolean;
  visitedAreaBanners?: string[];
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
  ).slice(0, 4);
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
    },
    herbs: { ...inventory.herbs },
    steepedHerbs: [...inventory.steepedHerbs],
    consumables: { ...inventory.consumables },
    manhBauRuou: sanitizeNumber(inventory.manhBauRuou, 0),
    hatGiongCoThu: sanitizeNumber(inventory.hatGiongCoThu, 0),
    gourdChargeUpgrades: sanitizeNumber(inventory.gourdChargeUpgrades, 0),
    gourdPotencyUpgrades: sanitizeNumber(inventory.gourdPotencyUpgrades, 0),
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
    shrineThuyCungLit: Boolean(params.shrineThuyCungLit),
    bachDangShortcutDropped: Boolean(params.bachDangShortcutDropped),
    thuyTinhDefeated: Boolean(params.thuyTinhDefeated),
    thuyTinhIntroSeen: Boolean(params.thuyTinhIntroSeen),
    visitedAreaBanners: [...(params.visitedAreaBanners ?? [])],
  };
}

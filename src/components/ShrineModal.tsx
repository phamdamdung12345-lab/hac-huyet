import React, { useCallback, useEffect, useState } from 'react';
import {
  ARMOR_DEFINITIONS,
  ARMOR_ORDER,
  ARMOR_UPGRADE_TIERS,
  CONSUMABLE_DEFINITIONS,
  CONSUMABLE_ORDER,
  GOURD_UPGRADE_ITEM_DEFINITIONS,
  HERB_DEFINITIONS,
  HERB_ORDER,
  MAX_SPELL_SLOTS,
  MAX_UPGRADE_LEVEL,
  SHRINE_LOCATIONS,
  SPELL_DEFINITIONS,
  SPELL_ORDER,
  STAT_DEFINITIONS,
  STAT_ORDER,
  UPGRADE_MATERIAL_DEFINITIONS,
  WEAPON_DEFINITIONS,
  WEAPON_UPGRADE_TIERS,
} from '../game/constants';
import {
  getCharacterStatSheet,
  getConsumableHerbCosts,
  getItemUpgradeLevel,
  getLevelUpCost,
  getMaxGourdCharges,
  getSpellSlotLimit,
  isConsumableRecipeUnlocked,
  isHerbInfusionUnlocked,
  meetsSpellRequirements,
  syncEquippedSpells,
} from '../game/rules';
import {
  ArmorId,
  ConsumableId,
  HerbId,
  InventoryState,
  MemoryBossId,
  ShrineLocationId,
  SpellId,
  StatKey,
  UpgradeMaterialId,
  WeaponId,
} from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

const MEMORY_BOSS_LIST: Array<{
  id: MemoryBossId;
  name: string;
  arenaLabel: string;
  actLabel: string;
}> = [
  {
    id: 'manh_ba',
    name: 'Mạnh Bà (Biến Dị)',
    arenaLabel: 'Cầu Nại Hà · Vạc Canh Vong Tình',
    actLabel: 'Hồi I',
  },
  {
    id: 'huyet_ma',
    name: 'Huyết Mã',
    arenaLabel: 'Huyết Hỏa Địa Ngục · Đáy Sông Lửa',
    actLabel: 'Hồi I',
  },
  {
    id: 'nguu_dau_ma_dien',
    name: 'Ngưu Đầu – Mã Diện (Hắc Hóa)',
    arenaLabel: 'Chân Nam Thiên Môn · Song Trùm Cuối',
    actLabel: 'Hồi I',
  },
  {
    id: 'tran_hac_thuy',
    name: 'Đô Đốc Trần Hắc Thủy',
    arenaLabel: 'Kênh Trầm Thủy · Đập Tràn Cổ',
    actLabel: 'Hồi II',
  },
  {
    id: 'thuy_tinh',
    name: 'Thủy Tinh – Long Vương Sa Đọa',
    arenaLabel: 'Đầm Lầy Bạch Đằng · Thủy Cung Sa Đọa',
    actLabel: 'Hồi II',
  },
  {
    id: 'mac_thanh_am',
    name: 'Thạch Cầm Sư – Mạc Thanh Âm',
    arenaLabel: 'Thạch Cầm Cổ Động · Điện Đàn Đá',
    actLabel: 'Hồi II',
  },
  {
    id: 'chu_xich_viem',
    name: 'Hỏa Quỷ Tướng Quân – Chu Xích Viêm',
    arenaLabel: 'Rừng Thiêng Cháy Rụi · Miếu Thần Bị Thiêu',
    actLabel: 'Hồi II',
  },
  {
    id: 'ly_thiet_y',
    name: 'Hắc Giáp Cấm Vệ – Lý Thiết Y',
    arenaLabel: 'Mộ Cổ Tướng Quân · Hầm Tro Ngàn Năm',
    actLabel: 'Hồi II',
  },
  {
    id: 'moc_vuong',
    name: 'Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc',
    arenaLabel: 'Rừng Thiêng Cháy Rụi · Cổ Mộc Tế Đàn',
    actLabel: 'Hồi II',
  },
  {
    id: 'hac_thach_dai_tuong',
    name: 'Hắc Thạch Đại Tướng',
    arenaLabel: 'Đỉnh Đền Tản Viên · Hang Linh Mạch & Hậu Điện',
    actLabel: 'Hồi II',
  },
  {
    id: 'son_tinh',
    name: 'Sơn Tinh – Tản Viên Sơn Thánh',
    arenaLabel: 'Đỉnh Đền Tản Viên · Thượng Điện Tế Trời',
    actLabel: 'Hồi II',
  },
  {
    id: 'doi_truong_hoa_mai',
    name: 'Đội Trưởng Hỏa Mai Sa Đọa',
    arenaLabel: 'Ngoại Vi Chiến Hào · Pháo Đài Đá Ong',
    actLabel: 'Hồi III',
  },
  {
    id: 'thiet_giap_thu_thanh',
    name: 'Thiết Giáp Thủ Thành',
    arenaLabel: 'Đường Tiến Cổ Loa · Cổng Thành Đồng',
    actLabel: 'Hồi III',
  },
];

type ShrineSection =
  | null
  | 'tu_luyen'
  | 'di_chuyen'
  | 'phep_thuat'
  | 'duc_binh_khi'
  | 'duc_giap_tru'
  | 'pha_che'
  | 'ngam_ruou'
  | 'cuong_hoa_ho_lo'
  | 'ky_uc_chien';

interface ShrineModalProps {
  inventory: InventoryState;
  activeShrineId: ShrineLocationId;
  unlockedShrines: ShrineLocationId[];
  onLevelUpStat: (stat: StatKey) => boolean;
  onTravel: (locationId: ShrineLocationId) => boolean;
  onEquipSpell?: (spellId: SpellId) => boolean;
  onUnequipSpell?: (spellId: SpellId) => boolean;
  onUpgradeSpellSlot?: () => boolean;
  onLockedMagic: () => void;
  onForgeWeapon: (weaponId?: WeaponId) => boolean;
  onForgeArmor: (armorId?: ArmorId) => boolean;
  onCraftConsumable: (id: ConsumableId) => boolean;
  onBrew: (selected: HerbId[]) => boolean;
  onUpgradeGourdCharges: () => boolean;
  onUpgradeGourdPotency: () => boolean;
  defeatedBosses: Record<MemoryBossId, boolean>;
  onStartMemoryRematch: (bossId: MemoryBossId) => boolean;
  onHardReset: () => boolean;
  onLeave: () => void;
}

export const ShrineModal: React.FC<ShrineModalProps> = ({
  inventory,
  activeShrineId,
  unlockedShrines,
  onLevelUpStat,
  onTravel,
  onEquipSpell,
  onUnequipSpell,
  onUpgradeSpellSlot,
  onLockedMagic,
  onForgeWeapon,
  onForgeArmor,
  onCraftConsumable,
  onBrew,
  onUpgradeGourdCharges,
  onUpgradeGourdPotency,
  defeatedBosses,
  onStartMemoryRematch,
  onHardReset,
  onLeave,
}) => {
  const [activeSection, setActiveSection] = useState<ShrineSection>(null);
  const [selectedHerbs, setSelectedHerbs] = useState<HerbId[]>(() => [...inventory.steepedHerbs]);
  const [isClosing, setIsClosing] = useState(false);
  const [lockRattleKey, setLockRattleKey] = useState(0);
  const [confirmHardReset, setConfirmHardReset] = useState(false);
  const [hoveredStat, setHoveredStat] = useState<StatKey | null>(null);
  const [selectedForgeArmor, setSelectedForgeArmor] = useState<ArmorId>(inventory.equippedArmor);
  const [selectedTravelAct, setSelectedTravelAct] = useState<1 | 2 | 3>(
    SHRINE_LOCATIONS.find((loc) => loc.id === activeShrineId)?.act ?? 1,
  );

  const getOwnedMat = (matId: UpgradeMaterialId | null): number => {
    if (!matId) return 0;
    if (inventory.upgradeMaterials) {
      return inventory.upgradeMaterials[matId] ?? 0;
    }
    return matId === 'than_thiet' ? inventory.thanThiet : 0;
  };

  const unlockedRecipes = inventory.unlockedRecipes ?? [];

  // Sync selectedHerbs if crafting consumed the last herb or recipe isn't unlocked
  useEffect(() => {
    setSelectedHerbs((prev) =>
      prev.filter(
        (h) => (inventory.herbs[h] ?? 0) > 0 && isHerbInfusionUnlocked(h, unlockedRecipes),
      ),
    );
  }, [inventory.herbs, inventory.unlockedRecipes]);

  const handleLeave = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      onLeave();
    }, 185);
  }, [isClosing, onLeave]);

  // Smooth collapse on Escape inside Shrine menu (stops engine instant cut so fold animation plays!)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        handleLeave();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [handleLeave]);

  const toggleHerb = (id: HerbId) => {
    const owned = inventory.herbs[id] ?? 0;
    if (owned <= 0 || !isHerbInfusionUnlocked(id, unlockedRecipes)) return;

    setSelectedHerbs((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 2) {
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const equippedWeaponId: WeaponId = inventory.equippedWeapon ?? 'huyet_linh_dao';
  const equippedWeaponDef = WEAPON_DEFINITIONS[equippedWeaponId];
  const equippedWeaponLevel = getItemUpgradeLevel(inventory, equippedWeaponId);
  const ownedArmorsList = ARMOR_ORDER.filter((id) => inventory.ownedArmors.includes(id));
  const activeForgeArmorId: ArmorId = ownedArmorsList.includes(selectedForgeArmor)
    ? selectedForgeArmor
    : inventory.equippedArmor;
  const activeForgeArmorDef = ARMOR_DEFINITIONS[activeForgeArmorId];
  const activeForgeArmorLevel = getItemUpgradeLevel(inventory, activeForgeArmorId);

  const nextWeaponCost =
    equippedWeaponLevel < MAX_UPGRADE_LEVEL
      ? WEAPON_UPGRADE_TIERS[equippedWeaponLevel + 1]
      : null;

  const nextArmorCost =
    activeForgeArmorLevel < MAX_UPGRADE_LEVEL
      ? ARMOR_UPGRADE_TIERS[activeForgeArmorLevel + 1]
      : null;

  const spellSlotUpgrades = inventory.spellSlotUpgrades ?? 0;
  const currentStatSheet = getCharacterStatSheet(
    inventory.attributes,
    equippedWeaponLevel,
    spellSlotUpgrades,
  );
  const previewAttributes = hoveredStat
    ? {
        ...inventory.attributes,
        level: inventory.attributes.level + 1,
        [hoveredStat]: inventory.attributes[hoveredStat] + 1,
      }
    : null;
  const previewStatSheet = previewAttributes
    ? getCharacterStatSheet(previewAttributes, equippedWeaponLevel, spellSlotUpgrades)
    : null;

  const levelUpCost = getLevelUpCost(inventory.attributes.level);
  const canLevelUp = inventory.honPhach >= levelUpCost;
  const ownedSpellsList = SPELL_ORDER.filter((id) =>
    (inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [])).includes(id),
  );
  const spellSlotLimit = getSpellSlotLimit(inventory.attributes.intelligence, spellSlotUpgrades);
  const syncedSpells = syncEquippedSpells({
    ownedSpells: ownedSpellsList,
    equippedSpells: inventory.equippedSpells,
    equippedSpell: inventory.equippedSpell,
    intelligence: inventory.attributes.intelligence,
    spellSlotUpgrades,
  });
  const equippedSpellsList = syncedSpells.equippedSpells;
  const equippedSpellId: SpellId | null = syncedSpells.equippedSpell;

  const weaponOwnedMat = nextWeaponCost ? getOwnedMat(nextWeaponCost.materialId) : 0;
  const canForgeWeapon =
    nextWeaponCost !== null &&
    inventory.honPhach >= nextWeaponCost.soulCost &&
    (nextWeaponCost.materialCost === 0 || weaponOwnedMat >= nextWeaponCost.materialCost);

  const armorOwnedMat = nextArmorCost ? getOwnedMat(nextArmorCost.materialId) : 0;
  const canForgeArmor =
    nextArmorCost !== null &&
    inventory.honPhach >= nextArmorCost.soulCost &&
    (nextArmorCost.materialCost === 0 || armorOwnedMat >= nextArmorCost.materialCost);

  const discoveredShrines = SHRINE_LOCATIONS.filter(
    (loc) => loc.actAvailable && unlockedShrines.includes(loc.id),
  );
  const unlockedConsumables = CONSUMABLE_ORDER.filter((id) =>
    isConsumableRecipeUnlocked(id, unlockedRecipes),
  );
  const availableGourdHerbs = HERB_ORDER.filter(
    (id) => (inventory.herbs[id] ?? 0) > 0 && isHerbInfusionUnlocked(id, unlockedRecipes),
  );
  const manhBauRuouOwned = inventory.manhBauRuou ?? 0;
  const hatGiongCoThuOwned = inventory.hatGiongCoThu ?? 0;
  const maxGourdCharges = getMaxGourdCharges(inventory);
  const gourdPotencyTier = inventory.gourdPotencyUpgrades ?? 0;
  const hasGourdUpgradeRelic = manhBauRuouOwned > 0 || hatGiongCoThuOwned > 0;

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-start px-2 sm:px-6 md:pl-12 md:pr-6 py-2 sm:py-4 pointer-events-auto overflow-x-auto"
      style={{
        background:
          'linear-gradient(90deg, rgba(6, 4, 6, 0.58) 0%, rgba(8, 5, 7, 0.28) 42%, rgba(8, 5, 7, 0.04) 70%, rgba(8, 5, 7, 0) 100%)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Bảng Điều Khiển Lư Hương Chấp Niệm"
    >
      <div
        className={`flex flex-row items-stretch gap-2.5 sm:gap-3 max-h-[92dvh] max-w-full ${
          isClosing ? 'animate-shrine-out' : 'animate-shrine-in'
        }`}
      >
        {/* PRIMARY VERTICAL EAST-ASIAN BONFIRE SCROLL MENU (6 ITEMS + EXIT) */}
        <div className="w-[248px] sm:w-[310px] md:w-[336px] shrink-0 flex flex-col min-h-0">
          {/* Top Carved Wood/Gold Scroll Roller */}
          <div className="bamboo-roller h-3.5 w-[103%] -ml-[1.5%] border border-[#24160b] flex items-center justify-between px-2.5 shrink-0 opacity-90">
            <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
            <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
          </div>

          <div className="px-3.5 sm:px-5 py-3 sm:py-4 flex-1 min-h-0 flex flex-col justify-between bg-[#100b09]/58 backdrop-blur-md border border-[#a87c42]/65 shadow-[0_8px_32px_rgba(0,0,0,0.45)] overflow-y-auto bronze-scroll mobile-modal-scroll">
            {/* Shrine Title & Tabular Resources (Zero pills) */}
            <div className="border-b border-[#59432d] pb-3.5 mb-3 pt-1">
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 20 20" className="w-4 h-4 text-[#ff9447] shrink-0" aria-hidden="true">
                  <path
                    d="M10 2c2 3 4.5 5.2 4.5 8.5a4.5 4.5 0 11-9 0C5.5 7.2 8 5 10 2z"
                    fill="currentColor"
                  />
                  <path d="M10 7.5c1 1.5 2 2.7 2 4.2a2 2 0 11-4 0c0-1.5 1-2.7 2-4.2z" fill="#ffe6a3" />
                </svg>
                <h2 className="font-display font-bold text-[15px] tracking-[0.07em] text-[#f5c762] leading-tight">
                  {activeShrineId === 'dau_thon'
                    ? 'LƯ HƯƠNG ĐẦU THÔN'
                    : activeShrineId === 'ngoai_vi_chien_hao'
                      ? 'LƯ HƯƠNG CHIẾN HÀO NGOẠI VI'
                      : activeShrineId === 'phao_dai_da_ong'
                        ? 'LƯ HƯƠNG PHÁO ĐÀI ĐÁ ONG'
                        : activeShrineId === 'dinh_ngap_nuoc'
                          ? 'LƯ HƯƠNG ĐÌNH NGẬP NƯỚC'
                          : activeShrineId === 'dau_de'
                            ? 'LƯ HƯƠNG ĐẦU ĐÊ'
                            : activeShrineId === 'den_tan_vien'
                              ? 'LƯ HƯƠNG ĐỀN TẢN VIÊN'
                              : activeShrineId === 'suoi_reu'
                                ? 'LƯ HƯƠNG SUỐI RÊU'
                                : activeShrineId === 'chan_cong_troi'
                                  ? 'LƯ HƯƠNG CHÂN CỔNG TRỜI'
                                  : activeShrineId === 'cau_nai_ha'
                                    ? 'LƯ HƯƠNG ĐẦU CẦU'
                                    : 'LƯ HƯƠNG CHẤP NIỆM'}
                </h2>
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-xs text-[#cbb89d]">
                <span className="font-mono-num text-[#f7dca8]">
                  Hồn Phách: {inventory.honPhach}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num text-[#e6c48a]">
                  Thần Thiết: {inventory.thanThiet}
                </span>
              </div>
            </div>

            {/* 7 Vertical Menu Items — Tu Luyện (Nâng Cấp) at the very top */}
            <nav aria-label="Danh mục Lư Hương" className="flex flex-col gap-1.5">
              {/* 0. Tu Luyện (Nâng Cấp) — Top Primary Option */}
              <button
                type="button"
                onClick={() =>
                  setActiveSection((s) => (s === 'tu_luyen' ? null : 'tu_luyen'))
                }
                aria-expanded={activeSection === 'tu_luyen'}
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'tu_luyen'
                    ? 'bg-[#3d2113]/80 border-[#f5c762] text-[#fff4d6]'
                    : 'bg-[#1c120d]/55 border-[#8f6832]/75 text-[#fae0a2] hover:border-[#d9a74a] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Tu Luyện (Nâng Cấp)
                </span>
                <span className="font-mono-num text-[11px] text-[#ffd27d] whitespace-nowrap">
                  Cấp {inventory.attributes.level} · {levelUpCost} Hồn
                </span>
              </button>

              {/* 1. Di Chuyển */}
              <button
                type="button"
                onClick={() =>
                  setActiveSection((s) => (s === 'di_chuyen' ? null : 'di_chuyen'))
                }
                aria-expanded={activeSection === 'di_chuyen'}
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'di_chuyen'
                    ? 'bg-[#361c14]/80 border-[#d9a74a] text-[#fff0cf]'
                    : 'bg-[#1c120d]/55 border-[#6b4d32]/65 text-[#f0d8a8] hover:border-[#9e733b] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Di Chuyển
                </span>
                <span className="text-[11px] text-[#cbb495] whitespace-nowrap">
                  Dịch chuyển · {unlockedShrines.length} điểm
                </span>
              </button>

              {/* 2. Thay Đổi Phép Thuật (Khai mở khi sở hữu ít nhất 1 phép thuật) */}
              {ownedSpellsList.length > 0 ? (
                <button
                  type="button"
                  onClick={() =>
                    setActiveSection((s) => (s === 'phep_thuat' ? null : 'phep_thuat'))
                  }
                  aria-expanded={activeSection === 'phep_thuat'}
                  className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    activeSection === 'phep_thuat'
                      ? 'bg-[#3b1c12]/80 border-[#ff9447] text-[#fff0cf]'
                      : 'bg-[#1c120d]/55 border-[#8c4c28]/75 text-[#ffcf94] hover:border-[#ff9447] hover:bg-[#2e1d13]/75'
                  }`}
                >
                  <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                    Thay Đổi Phép Thuật
                  </span>
                  <span className="font-mono-num text-[11px] text-[#ffaa5c] whitespace-nowrap">
                    {equippedSpellsList.length}/{spellSlotLimit} Ô
                  </span>
                </button>
              ) : (
                <button
                  key={lockRattleKey}
                  type="button"
                  onClick={() => {
                    setLockRattleKey((k) => k + 1);
                    onLockedMagic();
                  }}
                  aria-label="Thay Đổi Phép Thuật — Bị Khóa"
                  className={`w-full text-left px-3.5 py-2.5 border border-[#4a3c36]/65 bg-[#16100e]/50 text-[#a89b94] hover:border-[#6e574e] transition-colors cursor-pointer ${
                    lockRattleKey > 0 ? 'animate-lock-rattle' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm tracking-wide text-[#b0a29b] whitespace-nowrap">
                      Thay Đổi Phép Thuật
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#9e908a] whitespace-nowrap shrink-0">
                      <svg viewBox="0 0 20 20" className="w-4 h-4 text-[#a88e68]" aria-hidden="true">
                        <line x1="1" y1="4" x2="19" y2="16" stroke="#5e585f" strokeWidth="1.6" strokeDasharray="3 2" />
                        <line x1="19" y1="4" x2="1" y2="16" stroke="#5e585f" strokeWidth="1.6" strokeDasharray="3 2" />
                        <path d="M7 9V7a3 3 0 016 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        <rect x="5.5" y="9" width="9" height="7" fill="#3a2f2a" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                      Bị Khóa
                    </span>
                  </div>
                  <p className="text-[11px] text-[#968983] mt-1 leading-snug">
                    Chưa khai mở phép thuật nào trong hành trình.
                  </p>
                </button>
              )}

              {/* 3. Đúc Binh Khí */}
              <button
                type="button"
                onClick={() =>
                  setActiveSection((s) => (s === 'duc_binh_khi' ? null : 'duc_binh_khi'))
                }
                aria-expanded={activeSection === 'duc_binh_khi'}
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'duc_binh_khi'
                    ? 'bg-[#3b1718]/80 border-[#d9a74a] text-[#fff0cf]'
                    : 'bg-[#1c120d]/55 border-[#6b4d32]/65 text-[#f0d8a8] hover:border-[#9e733b] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Đúc Binh Khí
                </span>
              </button>

              {/* 4. Đúc Giáp Trụ */}
              <button
                type="button"
                onClick={() =>
                  setActiveSection((s) => (s === 'duc_giap_tru' ? null : 'duc_giap_tru'))
                }
                aria-expanded={activeSection === 'duc_giap_tru'}
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'duc_giap_tru'
                    ? 'bg-[#361c14]/80 border-[#d9a74a] text-[#fff0cf]'
                    : 'bg-[#1c120d]/55 border-[#6b4d32]/65 text-[#f0d8a8] hover:border-[#9e733b] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Đúc Giáp Trụ
                </span>
              </button>

              {/* 5. Pha Chế */}
              <button
                type="button"
                onClick={() =>
                  setActiveSection((s) => (s === 'pha_che' ? null : 'pha_che'))
                }
                aria-expanded={activeSection === 'pha_che'}
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'pha_che'
                    ? 'bg-[#2a2115]/80 border-[#d9a74a] text-[#fff0cf]'
                    : 'bg-[#1c120d]/55 border-[#6b4d32]/65 text-[#f0d8a8] hover:border-[#9e733b] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Pha Chế
                </span>
                <span className="text-[11px] text-[#9ed9af] whitespace-nowrap">
                  Vật phẩm tiêu hao
                </span>
              </button>

              {/* 6. Ngâm Rượu */}
              <button
                type="button"
                onClick={() =>
                  setActiveSection((s) => (s === 'ngam_ruou' ? null : 'ngam_ruou'))
                }
                aria-expanded={activeSection === 'ngam_ruou'}
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'ngam_ruou'
                    ? 'bg-[#2d1c15]/80 border-[#d9a74a] text-[#fff0cf]'
                    : 'bg-[#1c120d]/55 border-[#6b4d32]/65 text-[#f0d8a8] hover:border-[#9e733b] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Ngâm Rượu
                </span>
                <span className="font-mono-num text-[11px] text-[#f5c762] whitespace-nowrap">
                  Hồ Lô {inventory.steepedHerbs.length}/2
                </span>
              </button>

              {/* 6a. Cường Hóa Hồ Lô (Mảnh Bầu Rượu & Hạt Giống Cổ Thụ) */}
              <button
                type="button"
                onClick={() =>
                  setActiveSection((s) => (s === 'cuong_hoa_ho_lo' ? null : 'cuong_hoa_ho_lo'))
                }
                aria-expanded={activeSection === 'cuong_hoa_ho_lo'}
                data-testid="shrine-gourd-upgrade-tab"
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'cuong_hoa_ho_lo'
                    ? 'bg-[#362212]/80 border-[#f5c762] text-[#fff4d6]'
                    : hasGourdUpgradeRelic
                      ? 'bg-[#261a10]/65 border-[#c9973e]/80 text-[#ffe8ad] hover:border-[#f5c762] hover:bg-[#332214]/80'
                      : 'bg-[#1c120d]/55 border-[#6b4d32]/65 text-[#f0d8a8] hover:border-[#9e733b] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Cường Hóa Hồ Lô
                </span>
                <span className="font-mono-num text-[11px] text-[#9ce0ad] whitespace-nowrap">
                  {maxGourdCharges} Ngụm{gourdPotencyTier > 0 ? ` · +${gourdPotencyTier}` : ''}
                </span>
              </button>

              {/* 6b. Ký Ức Chiến (Tái Đấu Trùm) */}
              <button
                type="button"
                onClick={() => {
                  setConfirmHardReset(false);
                  setActiveSection((prev) => (prev === 'ky_uc_chien' ? null : 'ky_uc_chien'));
                }}
                aria-expanded={activeSection === 'ky_uc_chien'}
                data-testid="shrine-memory-boss-tab"
                className={`w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  activeSection === 'ky_uc_chien'
                    ? 'bg-[#36181a]/80 border-[#e6b355] text-[#fff2d6]'
                    : 'bg-[#1c120d]/55 border-[#7a423e]/70 text-[#f2d6be] hover:border-[#d9a74a] hover:bg-[#2e1d13]/75'
                }`}
              >
                <span className="font-display font-bold text-sm tracking-wide whitespace-nowrap">
                  Ký Ức Chiến
                </span>
                <span className="text-[11px] text-[#f0b478] whitespace-nowrap">
                  Tái Đấu Trùm
                </span>
              </button>
            </nav>

            {/* 7. Rời Khỏi Lư Hương + Safe Secondary Hard Reset Footer */}
            <div className="mt-4 pt-3 border-t border-[#59432d]/70 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleLeave}
                className="w-full py-2.5 px-4 bg-[#241614]/65 hover:bg-[#3a1f1c]/85 border border-[#8c6438]/80 text-sm font-display font-bold tracking-wider text-[#f5e7d0] cursor-pointer transition-colors whitespace-nowrap"
              >
                Rời Khỏi Lư Hương [Esc]
              </button>

              <div className="pt-2 border-t border-[#3b2b20]/65">
                {confirmHardReset ? (
                  <div className="p-2.5 bg-[#1b0f10]/75 border border-[#8c3238] flex flex-col gap-2">
                    <p className="text-[11px] text-[#e8baba] leading-snug">
                      Xóa vĩnh viễn toàn bộ dữ liệu lưu và quay về màn hình chính?
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmHardReset(false);
                          onHardReset();
                        }}
                        className="flex-1 py-1.5 px-2 bg-[#751319]/85 hover:bg-[#961920] border border-[#e35959] text-[11px] font-display font-bold tracking-wide text-[#ffecec] cursor-pointer"
                      >
                        Xác Nhận Xóa
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmHardReset(false)}
                        className="py-1.5 px-3 bg-[#1a1310]/75 hover:bg-[#29201a]/90 border border-[#574231] text-[11px] font-semibold text-[#d6c6b2] cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmHardReset(true)}
                    className="w-full py-1.5 px-3 bg-[#140d0e]/50 hover:bg-[#261416]/75 border border-[#4a2629]/75 text-[11px] font-semibold text-[#b88989] hover:text-[#ffc2c2] cursor-pointer transition-colors"
                  >
                    Xóa Toàn Bộ Dữ Liệu (Hard Reset)
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Carved Wood/Gold Scroll Roller */}
          <div className="bamboo-roller h-3.5 w-[103%] -ml-[1.5%] border border-[#24160b] flex items-center justify-between px-2.5 opacity-90">
            <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
            <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
          </div>
        </div>

        {/* ADJACENT DETAIL SUB-PANEL */}
        {activeSection && (
          <div
            key={activeSection}
            className={`${
              activeSection === 'tu_luyen'
                ? 'w-[500px] sm:w-[580px] md:w-[640px]'
                : activeSection === 'ky_uc_chien'
                  ? 'w-[340px] sm:w-[440px] md:w-[490px]'
                  : 'w-[300px] sm:w-[380px] md:w-[416px]'
            } max-w-[calc(100vw-270px)] sm:max-w-none shrink-0 flex flex-col min-h-0 animate-shrine-sub`}
          >
            <div className="bamboo-roller h-3.5 w-[102%] -ml-[1%] border border-[#24160b] flex items-center justify-between px-2.5 shrink-0 opacity-90">
              <span className="w-2.5 h-4 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
              <span className="w-2.5 h-4 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
            </div>

            <div className="pt-[14px] pb-4 pl-3.5 sm:pl-5 pr-[12px] flex-1 min-h-0 bg-[#100b09]/62 backdrop-blur-md border border-[#8f6832]/60 shadow-[0_8px_32px_rgba(0,0,0,0.45)] overflow-y-auto bronze-scroll mobile-modal-scroll">
              {/* SUB-VIEW 0: TU LUYỆN (2-COLUMN: 5 ATTRIBUTES | CHỈ SỐ NHÂN VẬT) */}
              {activeSection === 'tu_luyen' && (
                <div className="flex flex-col gap-3.5 pt-[4px] pr-[8px]">
                  <div className="border-b border-[#59432d] pb-2.5 flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base tracking-[0.12em] text-[#f5c762]">
                      TU LUYỆN — CĂN CƠ VÕ GIẢ
                    </h3>
                    <span className="font-mono-num font-bold text-sm text-[#ffe19c] whitespace-nowrap shrink-0">
                      Cấp {inventory.attributes.level}
                    </span>
                  </div>

                  {/* Level & Soul Cost Banner */}
                  <div className="bg-[#1c120d]/55 border border-[#8f6832]/65 px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#c2ae94]">Hồn Phách yêu cầu:</span>
                      <span className="font-mono-num font-bold text-sm text-[#f5c762]">
                        {levelUpCost}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#c2ae94]">Hiện có:</span>
                      <span
                        className={`font-mono-num font-bold text-sm ${
                          canLevelUp ? 'text-[#9ce0ad]' : 'text-[#ff8787]'
                        }`}
                      >
                        {inventory.honPhach}
                      </span>
                    </div>
                  </div>

                  {/* Two-Column Soulslike Stat Sheet */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
                    {/* LEFT COLUMN: 5 Clean Attributes with [+] buttons (NO verbose stat explanations) */}
                    <div className="sm:col-span-6 flex flex-col gap-2">
                      <div className="text-[11px] font-display font-bold tracking-[0.14em] uppercase text-[#c7a879] pb-1 border-b border-[#3d2d20]">
                        NGŨ ĐẠI CĂN CƠ
                      </div>
                      {STAT_ORDER.map((statKey) => {
                        const def = STAT_DEFINITIONS[statKey];
                        const currentVal = inventory.attributes[statKey];
                        const isHovered = hoveredStat === statKey;
                        return (
                          <div
                            key={statKey}
                            onMouseEnter={() => setHoveredStat(statKey)}
                            onMouseLeave={() => setHoveredStat((curr) => (curr === statKey ? null : curr))}
                            className={`px-3 py-2.5 border transition-colors flex items-center justify-between gap-2 ${
                              isHovered
                                ? 'bg-[#2e1d13]/75 border-[#e0b254]'
                                : 'bg-[#1c120d]/55 border-[#6b4d32]/65'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className="w-2 h-2 shrink-0"
                                style={{ backgroundColor: def.accent }}
                                aria-hidden="true"
                              />
                              <span className="font-display font-bold text-xs sm:text-sm text-[#f5e7d0] truncate">
                                {def.code} - {def.name}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                className={`font-mono-num font-bold text-sm w-7 text-right ${
                                  isHovered ? 'text-[#ffd875]' : 'text-[#ffe4a8]'
                                }`}
                              >
                                {currentVal}
                              </span>
                              <button
                                type="button"
                                disabled={!canLevelUp}
                                onFocus={() => setHoveredStat(statKey)}
                                onBlur={() => setHoveredStat((curr) => (curr === statKey ? null : curr))}
                                onClick={() => onLevelUpStat(statKey)}
                                aria-label={`Tăng 1 điểm ${def.code} - ${def.name}`}
                                className={`w-7 h-7 flex items-center justify-center border text-xs font-mono-num font-bold transition-colors ${
                                  canLevelUp
                                    ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#d9a74a] text-[#fff2dc] cursor-pointer'
                                    : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                                }`}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* RIGHT COLUMN: CHỈ SỐ NHÂN VẬT */}
                    <div
                      className="sm:col-span-6 bg-[#140e0b]/55 border border-[#8f6832]/55 p-3 flex flex-col justify-between"
                      data-testid="character-stat-sheet"
                    >
                      <div className="text-[11px] font-display font-bold tracking-[0.14em] uppercase text-[#f5c762] pb-1.5 mb-2 border-b border-[#3d2d20]">
                        CHỈ SỐ NHÂN VẬT
                      </div>
                      <div className="flex flex-col gap-2 text-xs">
                        {(
                          [
                            {
                              label: 'Sinh Lực Tối Đa',
                              curr: `${currentStatSheet.maxHp}`,
                              next: previewStatSheet ? `${previewStatSheet.maxHp}` : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.maxHp !== currentStatSheet.maxHp,
                            },
                            {
                              label: 'Thể Lực Tối Đa',
                              curr: `${currentStatSheet.maxStamina}`,
                              next: previewStatSheet ? `${previewStatSheet.maxStamina}` : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.maxStamina !== currentStatSheet.maxStamina,
                            },
                            {
                              label: 'Linh Lực Tối Đa',
                              curr: `${currentStatSheet.maxMana}`,
                              next: previewStatSheet ? `${previewStatSheet.maxMana}` : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.maxMana !== currentStatSheet.maxMana,
                            },
                            {
                              label: 'Hồi Linh Lực',
                              curr: `${currentStatSheet.linhLucRegenPerSec.toFixed(1)}/s`,
                              next: previewStatSheet
                                ? `${previewStatSheet.linhLucRegenPerSec.toFixed(1)}/s`
                                : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.linhLucRegenPerSec !==
                                  currentStatSheet.linhLucRegenPerSec,
                            },
                            {
                              label: 'Công Lực Vật Lý',
                              curr: `${currentStatSheet.physicalAttack}`,
                              next: previewStatSheet ? `${previewStatSheet.physicalAttack}` : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.physicalAttack !== currentStatSheet.physicalAttack,
                            },
                            {
                              label: 'Sức Phá Thế',
                              curr: `${currentStatSheet.postureBreak}`,
                              next: previewStatSheet ? `${previewStatSheet.postureBreak}` : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.postureBreak !== currentStatSheet.postureBreak,
                            },
                            {
                              label: 'Tốc Độ Xuất Chiêu',
                              curr: `${currentStatSheet.attackSpeedPct}%`,
                              next: previewStatSheet ? `${previewStatSheet.attackSpeedPct}%` : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.attackSpeedPct !== currentStatSheet.attackSpeedPct,
                            },
                            {
                              label: 'Công Lực Phép Thuật',
                              curr: `${currentStatSheet.spellAttack}`,
                              next: previewStatSheet ? `${previewStatSheet.spellAttack}` : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.spellAttack !== currentStatSheet.spellAttack,
                            },
                            {
                              label: 'Ô Phép Thuật (Linh Căn)',
                              curr: `${currentStatSheet.spellSlots}/${MAX_SPELL_SLOTS} Ô`,
                              next: previewStatSheet
                                ? `${previewStatSheet.spellSlots}/${MAX_SPELL_SLOTS} Ô`
                                : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.spellSlots !== currentStatSheet.spellSlots,
                            },
                            {
                              label: 'Ngưỡng Giáp Nặng',
                              curr: `${currentStatSheet.heavyArmorProgress}/${currentStatSheet.heavyArmorThreshold}`,
                              next: previewStatSheet
                                ? `${previewStatSheet.heavyArmorProgress}/${previewStatSheet.heavyArmorThreshold}`
                                : null,
                              changed:
                                previewStatSheet !== null &&
                                previewStatSheet.heavyArmorProgress !==
                                  currentStatSheet.heavyArmorProgress,
                            },
                          ] as const
                        ).map((row) => (
                          <div
                            key={row.label}
                            className={`flex items-center justify-between gap-2 px-1.5 py-0.5 transition-colors ${
                              row.changed ? 'bg-[#2b1f10]/85 border-l-2 border-[#f5c762]' : ''
                            }`}
                          >
                            <span
                              className={
                                row.changed ? 'text-[#ffe6a3] font-semibold' : 'text-[#bda98e]'
                              }
                            >
                              {row.label}
                            </span>
                            <span className="font-mono-num font-bold whitespace-nowrap">
                              <span className={row.changed ? 'text-[#c9b496]' : 'text-[#f2e2c9]'}>
                                {row.curr}
                              </span>
                              {row.changed && row.next && (
                                <span className="text-[#ffd466]"> → {row.next}</span>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-VIEW 1: DI CHUYỂN (Multi-Act Tabs: Hồi 1: Âm Ty | Hồi 2: Tản Viên) */}
              {activeSection === 'di_chuyen' && (
                <div className="flex flex-col gap-3 pt-[4px] pr-[8px]">
                  <div className="border-b border-[#59432d] pb-2.5">
                    <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#f5c762]">
                      DI CHUYỂN — LƯ HƯƠNG ĐÃ THẮP
                    </h3>
                    <p className="text-xs text-[#bfa98c] mt-1">
                      Chọn hồi và Lư Hương đã thắp sáng để dịch chuyển tức thì giữa hai cõi.
                    </p>
                  </div>

                  {/* Multi-Act Tabs */}
                  <div className="grid grid-cols-3 gap-1.5" role="tablist" aria-label="Chọn Hồi dịch chuyển">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedTravelAct === 1}
                      onClick={() => setSelectedTravelAct(1)}
                      className={`py-1.5 px-2 text-xs font-display font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        selectedTravelAct === 1
                          ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                          : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9]'
                      }`}
                    >
                      Hồi I: Âm Ty
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedTravelAct === 2}
                      onClick={() => setSelectedTravelAct(2)}
                      className={`py-1.5 px-2 text-xs font-display font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        selectedTravelAct === 2
                          ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                          : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9]'
                      }`}
                    >
                      Hồi II: Tản Viên
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedTravelAct === 3}
                      onClick={() => setSelectedTravelAct(3)}
                      className={`py-1.5 px-2 text-xs font-display font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        selectedTravelAct === 3
                          ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                          : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9]'
                      }`}
                    >
                      Hồi III: Cổ Loa
                    </button>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {discoveredShrines.filter((loc) => loc.act === selectedTravelAct).length === 0 ? (
                      <div className="p-4 bg-[#1c120d]/55 border border-[#6b4d32]/65 text-center text-xs text-[#b5a088] italic">
                        {selectedTravelAct === 3
                          ? 'Chưa thắp sáng Lư Hương nào tại Hồi III. Hãy vượt qua đỉnh Tản Viên để tiến về Thôn Nhỏ.'
                          : selectedTravelAct === 2
                            ? 'Chưa thắp sáng Lư Hương nào tại Rừng Tản Viên. Hãy bước qua Nam Thiên Môn để khai mở Hồi II.'
                            : 'Chưa có Lư Hương nào được thắp sáng trong cõi này.'}
                      </div>
                    ) : (
                      discoveredShrines
                        .filter((loc) => loc.act === selectedTravelAct)
                        .map((loc) => {
                          const isCurrent = loc.id === activeShrineId;
                          return (
                            <div
                              key={loc.id}
                              className={`p-3 border ${
                                isCurrent
                                  ? 'bg-[#2e1d13]/75 border-[#d9a74a]'
                                  : 'bg-[#1c120d]/55 border-[#785a38]/70'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="font-display font-bold text-sm text-[#f5e7d0]">
                                    {loc.name}
                                  </div>
                                  <div className="text-[11px] text-[#c7a879] mt-0.5">
                                    {loc.zoneLabel}
                                  </div>
                                </div>
                                {isCurrent ? (
                                  <span className="text-[11px] font-semibold text-[#9ce0ad] whitespace-nowrap shrink-0 pt-0.5">
                                    Đang tại đây
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => onTravel(loc.id)}
                                    className="px-3 py-1.5 bg-[#7a161e] hover:bg-[#961c26] border border-[#d4a64a] text-xs font-semibold text-[#fff2dc] cursor-pointer whitespace-nowrap shrink-0"
                                  >
                                    Dịch Chuyển
                                  </button>
                                )}
                              </div>
                              <p className="text-xs text-[#b5a289] mt-1.5 leading-relaxed">
                                {loc.description}
                              </p>
                            </div>
                          );
                        })
                    )}
                  </div>
                </div>
              )}

              {/* SUB-VIEW 2: THAY ĐỔI PHÉP THUẬT (Ô Phép Thuật mở khóa theo Trí Tuệ INT) */}
              {activeSection === 'phep_thuat' && ownedSpellsList.length > 0 && (
                <div className="flex flex-col gap-3.5 pt-[4px] pr-[8px]">
                  <div className="border-b border-[#59432d] pb-2.5 flex flex-col gap-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#ff9c54]">
                        PHÉP THUẬT — Ô KÝ ỨC BÙA CHÚ
                      </h3>
                      <span className="font-mono-num text-xs font-bold text-[#ffd27d]">
                        {equippedSpellsList.length}/{spellSlotLimit} Ô
                      </span>
                    </div>
                    <p className="text-xs text-[#bfa98c]">
                      <span className="font-mono-num text-[#ffe08a]">[3]</span> Thi Triển Phép ·{' '}
                      <span className="font-mono-num text-[#ffe08a]">[4]</span> Đổi Phép · Mốc Linh Căn: 14→2 · 18→3 · 22→4 · 26→5 · 30→6 · 35→7 · 40→8 Ô.
                    </p>
                  </div>

                  {(inventory.manhKhacPhu ?? 0) > 0 && spellSlotLimit < MAX_SPELL_SLOTS && onUpgradeSpellSlot && (
                    <div className="p-2.5 bg-[#241b0f] border border-[#e6be5c] flex items-center justify-between gap-2">
                      <span className="text-xs text-[#fde68a]">
                        Đang giữ <strong className="font-mono-num">{inventory.manhKhacPhu}x Mảnh Khắc Phù</strong>
                      </span>
                      <button
                        type="button"
                        onClick={onUpgradeSpellSlot}
                        className="px-3 py-1 bg-[#14532d] hover:bg-[#166534] border border-[#86efac] text-xs font-display font-bold text-[#ecfdf5] cursor-pointer whitespace-nowrap"
                      >
                        Khai Ấn Mở +1 Ô Phép
                      </button>
                    </div>
                  )}

                  <div className="flex flex-col gap-2.5">
                    {ownedSpellsList.map((sid) => {
                      const sdef = SPELL_DEFINITIONS[sid];
                      const isActive = equippedSpellId === sid;
                      const inSlot = equippedSpellsList.includes(sid);
                      const slotNum = equippedSpellsList.indexOf(sid) + 1;
                      const spellReq = meetsSpellRequirements(sid, inventory.attributes);
                      return (
                        <div
                          key={sid}
                          className={`p-3.5 border flex flex-col gap-2 ${
                            !spellReq.ok
                              ? 'bg-[#211011]/65 border-[#b91c1c]'
                              : isActive
                                ? 'bg-[#2e1810]/75 border-2 border-[#d96932]'
                                : inSlot
                                  ? 'bg-[#1c120d]/65 border-[#a3592f]'
                                  : 'bg-[#1c120d]/55 border-[#6b4d32]/65'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <div
                                  className="font-display font-bold text-sm"
                                  style={{ color: sdef.accent }}
                                >
                                  {sdef.name}
                                </div>
                                {sdef.reqInt > 0 && (
                                  <span
                                    className={`font-mono-num text-[10px] font-bold ${
                                      spellReq.ok ? 'text-[#9ce0ad]' : 'text-[#ff6b6b]'
                                    }`}
                                  >
                                    {spellReq.ok
                                      ? `YC LC ${sdef.reqInt}`
                                      : `Chưa Đủ LC (${inventory.attributes.intelligence}/${sdef.reqInt})`}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#d6b898] mt-0.5">
                                {sdef.school} · {sdef.description}
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {isActive ? (
                                <span className="font-mono-num text-[11px] font-bold text-[#9ce0ad]">
                                  Đang Chọn (Ô {slotNum})
                                </span>
                              ) : inSlot ? (
                                <button
                                  type="button"
                                  onClick={() => onEquipSpell?.(sid)}
                                  className="px-2.5 py-1 bg-[#4f2f18] hover:bg-[#6e4120] border border-[#d4a248] text-[11px] font-display font-bold text-[#ffe9b5] cursor-pointer"
                                >
                                  Chọn Dùng (Ô {slotNum})
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onEquipSpell?.(sid)}
                                  className="px-2.5 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-[11px] font-display font-bold text-[#fff6e3] cursor-pointer"
                                >
                                  {equippedSpellsList.length < spellSlotLimit ? 'Gắn Ô' : 'Thay Phép'}
                                </button>
                              )}
                              {inSlot && equippedSpellsList.length > 1 && onUnequipSpell && (
                                <button
                                  type="button"
                                  onClick={() => onUnequipSpell(sid)}
                                  className="px-2 py-1 bg-[#291514] hover:bg-[#42201e] border border-[#804840] text-[10px] font-semibold text-[#e6b3ad] cursor-pointer"
                                >
                                  Tháo
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-[#d6c2ab] italic leading-relaxed border-t border-[#4a2b1d] pt-2">
                            {sdef.lore}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SUB-VIEW 2b: KÝ ỨC CHIẾN — TÁI ĐẤU TRÙM (Chỉ hiển thị đại địch đã bị đánh bại) */}
              {activeSection === 'ky_uc_chien' && (() => {
                const defeatedMemoryBosses = MEMORY_BOSS_LIST.filter((boss) =>
                  Boolean(defeatedBosses[boss.id]),
                );
                return (
                  <div className="flex flex-col gap-3 pt-[4px] pr-[8px]" data-testid="shrine-memory-boss-panel">
                    <div className="border-b border-[#59432d] pb-2.5">
                      <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#f5c762]">
                        KÝ ỨC CHIẾN — TÁI ĐẤU TRÙM
                      </h3>
                      <p className="text-xs text-[#bfa98c] mt-1 leading-relaxed">
                        Hồi tưởng lại những trận huyết chiến đã qua ngay trong tâm thức. Không mất Hồn Phách, không ảnh hưởng tiến độ hành trình chính.
                      </p>
                    </div>

                    {defeatedMemoryBosses.length === 0 ? (
                      <div
                        data-testid="shrine-memory-boss-empty"
                        className="p-5 bg-[#1c120d]/55 border border-[#6b4d32]/65 text-center text-xs sm:text-sm text-[#c7b398] italic leading-relaxed"
                      >
                        “Chưa có tàn hồn đại địch nào lưu dấu trong ký ức.”
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {defeatedMemoryBosses.map((boss) => (
                          <button
                            key={boss.id}
                            type="button"
                            onClick={() => onStartMemoryRematch(boss.id)}
                            className="w-full text-left p-3 border transition-colors flex items-center justify-between gap-3 bg-[#1c120d]/55 hover:bg-[#2e1d13]/75 border-[#8c5a36]/75 hover:border-[#f5c762] cursor-pointer"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start gap-2">
                                <span className="text-[10px] font-mono-num font-bold px-1.5 py-0.5 bg-[#291b14] border border-[#5c422a] text-[#e0b86c] shrink-0 mt-0.5">
                                  {boss.actLabel}
                                </span>
                                <span className="font-display font-bold text-xs sm:text-sm text-[#f7e7cc] leading-snug break-words">
                                  {boss.name}
                                </span>
                              </div>
                              <div className="text-[11px] mt-1 text-[#baa387] leading-snug break-words">
                                {boss.arenaLabel}
                              </div>
                            </div>
                            <span className="px-2.5 py-1.5 bg-[#7a161e] border border-[#d9a74a] text-[11px] font-display font-bold tracking-wider text-[#fff2dc] whitespace-nowrap shrink-0">
                              Khiêu Chiến
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* SUB-VIEW 3: ĐÚC BINH KHÍ (+1 -> +10 TIERED) */}
              {activeSection === 'duc_binh_khi' && (
                <div className="flex flex-col gap-4 pt-[4px] pr-[8px]">
                  <div className="border-b border-[#59432d] pb-2.5 flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#ff8f8f]">
                        ĐÚC BINH KHÍ — {equippedWeaponDef.name.toUpperCase()}
                      </h3>
                      <p className="text-xs text-[#bfa98c] mt-0.5">
                        {WEAPON_UPGRADE_TIERS[equippedWeaponLevel]?.bladeNote ?? 'Tôi luyện binh khí trong tro lửa Lư Hương'}
                      </p>
                    </div>
                    <span className="font-mono-num font-bold text-base text-[#f5c762] shrink-0">
                      +{equippedWeaponLevel}/{MAX_UPGRADE_LEVEL}
                    </span>
                  </div>

                  <div className="bg-[#1c120d]/55 border border-[#6b4d32]/65 p-3.5 text-xs text-[#e0cbb3] italic leading-relaxed">
                    {equippedWeaponDef.lore}
                  </div>

                  {nextWeaponCost ? (
                    <div className="flex flex-col gap-3">
                      <div className="bg-[#1c120d]/55 border border-[#6b4d32]/65 p-3 flex flex-col gap-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#c7b397]">Hồn Phách yêu cầu:</span>
                          <span
                            className={`font-mono-num font-bold ${
                              inventory.honPhach >= nextWeaponCost.soulCost
                                ? 'text-[#f5c762]'
                                : 'text-[#ff8787]'
                            }`}
                          >
                            {nextWeaponCost.soulCost} (Có {inventory.honPhach})
                          </span>
                        </div>
                        {nextWeaponCost.materialId && nextWeaponCost.materialCost > 0 && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#c7b397]">
                              {UPGRADE_MATERIAL_DEFINITIONS[nextWeaponCost.materialId].name}:
                            </span>
                            <span
                              className={`font-mono-num font-bold ${
                                weaponOwnedMat >= nextWeaponCost.materialCost
                                  ? 'text-[#9ce0ad]'
                                  : 'text-[#ff8787]'
                              }`}
                            >
                              {nextWeaponCost.materialCost} (Có {weaponOwnedMat})
                            </span>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={!canForgeWeapon}
                        onClick={() => onForgeWeapon(equippedWeaponId)}
                        className={`w-full py-2.5 px-4 border text-sm font-display font-bold tracking-wider transition-colors whitespace-nowrap ${
                          canForgeWeapon
                            ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#d4a64a] text-[#fff2dc] cursor-pointer'
                            : 'bg-[#1a1412] border-[#45352c] text-[#7d6c5d] cursor-not-allowed'
                        }`}
                      >
                        Rèn Lên {equippedWeaponDef.name} +{nextWeaponCost.level}
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 bg-[#241614] border border-[#8f5b30] text-xs text-[#f5c762]">
                      {equippedWeaponDef.name} đã đạt cực cảnh rèn đúc (+{MAX_UPGRADE_LEVEL}).
                    </div>
                  )}
                </div>
              )}

              {/* SUB-VIEW 4: ĐÚC GIÁP TRỤ (+1 -> +10 TIERED, PER-ARMOR INDIVIDUAL UPGRADES) */}
              {activeSection === 'duc_giap_tru' && (
                <div className="flex flex-col gap-3.5 pt-[4px] pr-[8px]">
                  <div className="border-b border-[#59432d] pb-2.5 flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#f0d8a8]">
                        ĐÚC GIÁP TRỤ — {activeForgeArmorDef.name.toUpperCase()}
                      </h3>
                      <p className="text-xs text-[#bfa98c] mt-0.5">
                        {ARMOR_UPGRADE_TIERS[activeForgeArmorLevel]?.armorNote ?? 'Gia cố chiến bào bằng tro linh và thần thiết'}
                      </p>
                    </div>
                    <span className="font-mono-num font-bold text-base text-[#f5c762] shrink-0">
                      +{activeForgeArmorLevel}/{MAX_UPGRADE_LEVEL}
                    </span>
                  </div>

                  {ownedArmorsList.length > 1 && (
                    <div className="grid grid-cols-2 gap-2">
                      {ownedArmorsList.map((aid) => {
                        const adef = ARMOR_DEFINITIONS[aid];
                        const alv = getItemUpgradeLevel(inventory, aid);
                        const selected = activeForgeArmorId === aid;
                        return (
                          <button
                            key={aid}
                            type="button"
                            onClick={() => setSelectedForgeArmor(aid)}
                            className={`text-left px-3 py-2 border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#362417]/80 border-[#f0c259] text-[#fff3d6]'
                                : 'bg-[#1c120d]/55 border-[#6b4d32]/65 text-[#d4bfa3] hover:border-[#8f6a3c] hover:bg-[#2e1d13]/75'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-display font-bold truncate">
                                {adef.name}
                              </span>
                              <span className="font-mono-num text-xs font-bold text-[#f5c762] shrink-0">
                                +{alv}
                              </span>
                            </div>
                            <div className="text-[10px] text-[#9e8a70] mt-0.5">
                              {inventory.equippedArmor === aid ? 'Đang mặc' : 'Trong hành trang'}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="bg-[#1c120d]/55 border border-[#6b4d32]/65 p-3.5 text-xs text-[#e0cbb3] italic leading-relaxed">
                    {activeForgeArmorDef.lore}
                  </div>

                  {nextArmorCost ? (
                    <div className="flex flex-col gap-3">
                      <div className="bg-[#1c120d]/55 border border-[#6b4d32]/65 p-3 flex flex-col gap-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#c7b397]">Hồn Phách yêu cầu:</span>
                          <span
                            className={`font-mono-num font-bold ${
                              inventory.honPhach >= nextArmorCost.soulCost
                                ? 'text-[#f5c762]'
                                : 'text-[#ff8787]'
                            }`}
                          >
                            {nextArmorCost.soulCost} (Có {inventory.honPhach})
                          </span>
                        </div>
                        {nextArmorCost.materialId && nextArmorCost.materialCost > 0 && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#c7b397]">
                              {UPGRADE_MATERIAL_DEFINITIONS[nextArmorCost.materialId].name}:
                            </span>
                            <span
                              className={`font-mono-num font-bold ${
                                armorOwnedMat >= nextArmorCost.materialCost
                                  ? 'text-[#9ce0ad]'
                                  : 'text-[#ff8787]'
                              }`}
                            >
                              {nextArmorCost.materialCost} (Có {armorOwnedMat})
                            </span>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={!canForgeArmor}
                        onClick={() => onForgeArmor(activeForgeArmorId)}
                        className={`w-full py-2.5 px-4 border text-sm font-display font-bold tracking-wider transition-colors whitespace-nowrap ${
                          canForgeArmor
                            ? 'bg-[#6e4a20] hover:bg-[#8a5d29] border-[#e0b865] text-[#fff6e3] cursor-pointer'
                            : 'bg-[#1a1412] border-[#45352c] text-[#7d6c5d] cursor-not-allowed'
                        }`}
                      >
                        Gia Cố {activeForgeArmorDef.name} +{nextArmorCost.level}
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 bg-[#1c1a14] border border-[#8f7438] text-xs text-[#f5c762]">
                      {activeForgeArmorDef.name} đã đạt cực cảnh gia cố (+{MAX_UPGRADE_LEVEL}).
                    </div>
                  )}
                </div>
              )}

              {/* SUB-VIEW 5: LUYỆN ĐAN / PHA CHẾ (Multi-Herb Recipes) */}
              {activeSection === 'pha_che' && (
                <div className="flex flex-col gap-3 pt-[4px] pr-[8px]">
                  <div className="border-b border-[#59432d] pb-2.5">
                    <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#9ce0ad]">
                      LUYỆN ĐAN / PHA CHẾ — VẬT PHẨM BỎ TÚI
                    </h3>
                    <p className="text-xs text-[#bfa98c] mt-1">
                      Luyện thảo dược theo các đan phương đã lĩnh hội. Dùng phím{' '}
                      <span className="font-mono-num text-[#f5c762]">[2]</span> đổi vật phẩm và{' '}
                      <span className="font-mono-num text-[#f5c762]">[1]</span> sử dụng nhanh.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {unlockedConsumables.map((id) => {
                      const def = CONSUMABLE_DEFINITIONS[id];
                      const herbCosts = getConsumableHerbCosts(def);
                      const ownedCount = inventory.consumables[id] ?? 0;
                      const hasAllHerbs = herbCosts.every(
                        (c) => (inventory.herbs[c.herbId] ?? 0) >= c.qty,
                      );
                      const canCraft = hasAllHerbs && inventory.honPhach >= def.soulCost;

                      return (
                        <div
                          key={id}
                          className="p-3 bg-[#1c120d]/55 border border-[#6b4d32]/65 flex flex-col gap-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-2.5 h-2.5 shrink-0"
                                  style={{ backgroundColor: def.accent }}
                                  aria-hidden="true"
                                />
                                <span className="font-display font-bold text-sm text-[#f5e7d0]">
                                  {def.name}
                                </span>
                              </div>
                              <div className="text-xs text-[#d1bda3] mt-0.5">
                                {def.shortEffect}
                              </div>
                            </div>
                            <span className="font-mono-num text-xs text-[#e0cfb8] whitespace-nowrap">
                              Túi: {ownedCount}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#36291e] text-[11px]">
                            <span className="text-[#b5a289] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                              <span>Cần:</span>
                              {herbCosts.map((cost, idx) => {
                                const hDef = HERB_DEFINITIONS[cost.herbId];
                                const ownedH = inventory.herbs[cost.herbId] ?? 0;
                                const enough = ownedH >= cost.qty;
                                return (
                                  <span
                                    key={cost.herbId}
                                    className={enough ? 'text-[#9ce0ad]' : 'text-[#ff9c9c]'}
                                  >
                                    {idx > 0 ? '+ ' : ''}
                                    {cost.qty}x {hDef.name} (Có {ownedH})
                                  </span>
                                );
                              })}
                              <span>
                                · <span className="font-mono-num">{def.soulCost}</span> Hồn Phách
                              </span>
                            </span>
                            <button
                              type="button"
                              disabled={!canCraft}
                              onClick={() => onCraftConsumable(id)}
                              className={`px-3 py-1 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                                canCraft
                                  ? 'bg-[#2a4a33] hover:bg-[#376143] border-[#8fd1a2] text-[#effff3] cursor-pointer'
                                  : 'bg-[#14110f] border-[#3b3027] text-[#75675a] cursor-not-allowed'
                              }`}
                            >
                              Luyện Đan
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SUB-VIEW 6: NGÂM RƯỢU (Strict Discovery & Recipe-Locked — Hide locked/unowned herbs) */}
              {activeSection === 'ngam_ruou' && (
                <div className="flex flex-col gap-3.5 pt-[4px] pr-[8px]">
                  <div className="border-b border-[#59432d] pb-2.5 flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#f5c762]">
                        NGÂM RƯỢU — BÌNH HỒ LÔ KHẮC CHÚ
                      </h3>
                      <p className="text-xs text-[#bfa98c] mt-0.5">
                        Chọn tối đa hai vị dược liệu đã lĩnh hội để ngâm vào Bình Hồ Lô.
                      </p>
                    </div>
                    <span className="font-mono-num text-xs text-[#ffd27d] whitespace-nowrap">
                      {selectedHerbs.length}/2 ô
                    </span>
                  </div>

                  {/* 2 Dedicated Gourd Infusion Slots */}
                  <div className="grid grid-cols-2 gap-2">
                    {[0, 1].map((slotIdx) => {
                      const hId = selectedHerbs[slotIdx];
                      const hDef = hId ? HERB_DEFINITIONS[hId] : null;
                      return (
                        <div
                          key={slotIdx}
                          className={`p-2.5 border ${
                            hDef
                              ? 'bg-[#2e1d13]/75 border-[#d9a74a]'
                              : 'bg-[#1c120d]/50 border-dashed border-[#6b4d32]/65'
                          }`}
                        >
                          <div className="text-[10px] text-[#a8957e]">Ô Ngâm {slotIdx + 1}</div>
                          <div className="text-xs font-bold text-[#f5e7d0] mt-0.5 truncate">
                            {hDef ? hDef.name : 'Trống'}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Selectable Owned & Unlocked Herb List */}
                  <div className="flex flex-col gap-2">
                    {availableGourdHerbs.length === 0 ? (
                      <div className="p-4 bg-[#1c120d]/55 border border-[#6b4d32]/65 text-center text-xs text-[#b5a088] italic">
                        Chưa có vị dược liệu nào sẵn sàng ngâm vào Bình Hồ Lô.
                      </div>
                    ) : (
                      availableGourdHerbs.map((id) => {
                        const def = HERB_DEFINITIONS[id];
                        const count = inventory.herbs[id] ?? 0;
                        const isSelected = selectedHerbs.includes(id);

                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => toggleHerb(id)}
                            className={`w-full text-left p-3 border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                              isSelected
                                ? 'bg-[#2e1d13]/75 border-2 border-[#e0a243]'
                                : 'bg-[#1c120d]/55 border-[#6b4d32]/65 hover:border-[#9e733b] hover:bg-[#2e1d13]/75'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <span
                                className="w-2.5 h-2.5 mt-1 shrink-0"
                                style={{ backgroundColor: def.accent }}
                                aria-hidden="true"
                              />
                              <div>
                                <div className="font-display font-bold text-xs text-[#f5e7d0]">
                                  {def.name}
                                </div>
                                <div className="text-[11px] text-[#d1bda3] mt-0.5">
                                  {def.shortEffect}
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col items-end shrink-0">
                              <span className="font-mono-num text-[11px] text-[#e0cfb8]">
                                Có: {count}
                              </span>
                              <span
                                className={`text-[11px] font-semibold mt-0.5 ${
                                  isSelected ? 'text-[#ffd27d]' : 'text-[#a8957e]'
                                }`}
                              >
                                {isSelected ? 'Đang chọn' : 'Chọn ngâm'}
                              </span>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onBrew(selectedHerbs)}
                    className="w-full py-2.5 px-4 bg-[#7a161e] hover:bg-[#961c26] border border-[#d4a64a] text-sm font-display font-bold tracking-wider text-[#fff2dc] cursor-pointer whitespace-nowrap"
                  >
                    Xác Nhận Ngâm Vào Bình Hồ Lô
                  </button>
                </div>
              )}

              {/* SUB-VIEW 7: CƯỜNG HÓA HỒ LÔ (Mảnh Bầu Rượu & Hạt Giống Cổ Thụ) */}
              {activeSection === 'cuong_hoa_ho_lo' && (
                <div
                  className="flex flex-col gap-3.5 pt-[4px] pr-[8px]"
                  data-testid="shrine-gourd-upgrade-panel"
                >
                  <div className="border-b border-[#59432d] pb-2.5">
                    <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#f5c762]">
                      CƯỜNG HÓA BÌNH HỒ LÔ
                    </h3>
                    <p className="text-xs text-[#bfa98c] mt-1 leading-relaxed">
                      Hiến tế pháp bảo tìm thấy trong các Rương Sắt Cổ tại ngọn lửa Lư Hương để vĩnh viễn mở rộng dung lượng hoặc tăng đậm linh dược của Bình Hồ Lô.
                    </p>
                  </div>

                  {/* Current Gourd Status Summary */}
                  <div className="grid grid-cols-2 gap-2 p-2.5 bg-[#1c120d]/55 border border-[#6b4d32]/65 text-xs">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-[#b5a085]">
                        Số Ngụm Tối Đa
                      </span>
                      <span className="font-mono-num font-bold text-sm text-[#f5c762] mt-0.5">
                        {maxGourdCharges} Ngụm
                      </span>
                    </div>
                    <div className="flex flex-col border-l border-[#3d2e21] pl-2.5">
                      <span className="text-[10px] uppercase tracking-wider text-[#b5a085]">
                        Dược Tính Linh Tửu
                      </span>
                      <span className="font-mono-num font-bold text-sm text-[#6ee7b7] mt-0.5">
                        Bậc +{gourdPotencyTier}
                      </span>
                    </div>
                  </div>

                  {/* Card 1: Mảnh Bầu Rượu — Tăng Số Lần Uống */}
                  <div className="p-3.5 bg-[#1c120d]/55 border border-[#785a36]/75 flex flex-col gap-2.5">
                    <div className="flex items-start gap-3">
                      <div className="p-0.5 bg-[#120d0b] border border-[#c9973e] shrink-0">
                        <ItemPreviewCanvas itemId="manh_bau_ruou" size={50} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-[#f5c762]">
                            {GOURD_UPGRADE_ITEM_DEFINITIONS.manh_bau_ruou.name}
                          </span>
                          <span
                            className={`font-mono-num text-xs font-bold shrink-0 ${
                              manhBauRuouOwned > 0 ? 'text-[#ffe39c]' : 'text-[#8c7a69]'
                            }`}
                          >
                            Sở hữu: x{manhBauRuouOwned}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#d6c2a8] mt-1 leading-snug">
                          {GOURD_UPGRADE_ITEM_DEFINITIONS.manh_bau_ruou.description}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={manhBauRuouOwned <= 0}
                      onClick={() => onUpgradeGourdCharges()}
                      className={`w-full py-2 px-3 border text-xs font-display font-bold tracking-wider transition-colors ${
                        manhBauRuouOwned > 0
                          ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                          : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                      }`}
                    >
                      Hiến Tế Mảnh Bầu Rượu · Tăng Dung Lượng Hồ Lô
                    </button>
                  </div>

                  {/* Card 2: Hạt Giống Cổ Thụ — Tăng Lượng Máu Hồi */}
                  <div className="p-3.5 bg-[#121c17]/60 border border-[#4f7a66]/75 flex flex-col gap-2.5">
                    <div className="flex items-start gap-3">
                      <div className="p-0.5 bg-[#0f1713] border border-[#6ee7b7] shrink-0">
                        <ItemPreviewCanvas itemId="hat_giong_co_thu" size={50} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-[#6ee7b7]">
                            {GOURD_UPGRADE_ITEM_DEFINITIONS.hat_giong_co_thu.name}
                          </span>
                          <span
                            className={`font-mono-num text-xs font-bold shrink-0 ${
                              hatGiongCoThuOwned > 0 ? 'text-[#bbf7d0]' : 'text-[#8c7a69]'
                            }`}
                          >
                            Sở hữu: x{hatGiongCoThuOwned}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#c7ddd2] mt-1 leading-snug">
                          {GOURD_UPGRADE_ITEM_DEFINITIONS.hat_giong_co_thu.description}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={hatGiongCoThuOwned <= 0}
                      onClick={() => onUpgradeGourdPotency()}
                      className={`w-full py-2 px-3 border text-xs font-display font-bold tracking-wider transition-colors ${
                        hatGiongCoThuOwned > 0
                          ? 'bg-[#1f5940] hover:bg-[#2a7555] border-[#6ee7b7] text-[#ecfdf5] cursor-pointer'
                          : 'bg-[#121614] border-[#33423b] text-[#6d7a73] cursor-not-allowed'
                      }`}
                    >
                      Hiến Tế Hạt Giống Cổ Thụ · Tăng Dược Tính Hồ Lô
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="bamboo-roller h-3.5 w-[102%] -ml-[1%] border border-[#24160b] flex items-center justify-between px-2.5 shrink-0 opacity-90">
              <span className="w-2 h-4 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
              <span className="w-2 h-4 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

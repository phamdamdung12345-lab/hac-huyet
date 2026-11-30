import React, { useEffect, useState } from 'react';
import {
  ARMOR_DEFINITIONS,
  ARMOR_ORDER,
  ARMOR_UPGRADE_TIERS,
  BLACKSMITH_EMBER_UNKNOWN_REPLY,
  BLACKSMITH_MAX_UPGRADE_LEVEL,
  BOSS_ARMOR_ORDER,
  BOSS_ASH_DEFINITIONS,
  BOSS_ASH_ORDER,
  BOSS_ASH_TRANSMUTATIONS,
  getDynamicBlacksmithDialogues,
  getDynamicBlacksmithGreeting,
  INFUSION_EMBER_DEFINITIONS,
  INFUSION_EMBER_ORDER,
  RANGED_WEAPON_DEFINITIONS,
  RING_DEFINITIONS,
  SHOP_ARMOR_ORDER,
  SHOP_RANGED_ORDER,
  SHOP_RING_ORDER,
  SHOP_WEAPON_ORDER,
  SPELL_DEFINITIONS,
  UPGRADE_MATERIAL_DEFINITIONS,
  WEAPON_DEFINITIONS,
  WEAPON_INFUSION_DEFINITIONS,
  WEAPON_INFUSION_ORDER,
  WEAPON_ORDER,
  WEAPON_UPGRADE_TIERS,
} from '../game/constants';
import {
  canEquipArmor,
  getEffectiveWeaponScaling,
  getItemUpgradeLevel,
  getWeaponBaseAttack,
  getWeaponInfusion,
  meetsRangedRequirements,
  meetsWeaponRequirements,
} from '../game/rules';
import {
  ArmorId,
  BossAshId,
  InfusionEmberId,
  InventoryState,
  RangedWeaponId,
  RingId,
  SpellId,
  UpgradeMaterialId,
  WeaponId,
  WeaponInfusionId,
  WorldState,
} from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

interface BlacksmithModalProps {
  inventory: InventoryState;
  blacksmithTalked: boolean;
  worldState?: WorldState;
  onTalkBlacksmith: () => { unlockedJustNow: boolean };
  onForgeWeapon: (weaponId: WeaponId) => boolean;
  onForgeArmor: (armorId: ArmorId) => boolean;
  onBuyWeapon: (weaponId: WeaponId) => boolean;
  onBuyRangedWeapon: (rangedId: RangedWeaponId) => boolean;
  onBuyArmor: (armorId: ArmorId) => boolean;
  onBuyRing: (ringId: RingId) => boolean;
  onTransmuteBossAsh: (ashId: BossAshId, targetKind: 'weapon' | 'spell') => boolean;
  onHandInEmber: (emberId: InfusionEmberId) => boolean;
  onInfuseWeapon: (weaponId: WeaponId, infusionId: WeaponInfusionId) => boolean;
  onEquipWeapon: (weaponId: WeaponId) => boolean;
  onEquipRanged: (rangedId: RangedWeaponId) => boolean;
  onEquipArmor: (armorId: ArmorId) => boolean;
  onEquipSpell: (spellId: SpellId) => boolean;
  onClose: () => void;
}

type BlacksmithTab =
  | 'tro_chuyen'
  | 'ren_trang_bi'
  | 'kham_nguyen_to'
  | 'mua_binh_khi'
  | 'mua_giap'
  | 'mua_nhan_bua'
  | 'duc_tan_tro';
type ShopFilter = 'all' | 'dai_viet' | 'ngoai_bang' | 'vien_chien';

export const BlacksmithModal: React.FC<BlacksmithModalProps> = ({
  inventory,
  blacksmithTalked,
  worldState,
  onTalkBlacksmith,
  onForgeWeapon,
  onForgeArmor,
  onBuyWeapon,
  onBuyRangedWeapon,
  onBuyArmor,
  onBuyRing,
  onTransmuteBossAsh,
  onHandInEmber,
  onInfuseWeapon,
  onEquipWeapon,
  onEquipRanged,
  onEquipArmor,
  onEquipSpell,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<BlacksmithTab>('ren_trang_bi');
  const [shopFilter, setShopFilter] = useState<ShopFilter>('all');
  const [dialogueIdx, setDialogueIdx] = useState<number>(0);
  const [justUnlockedRings, setJustUnlockedRings] = useState<boolean>(false);
  const [askedEmberLocation, setAskedEmberLocation] = useState<boolean>(false);
  const [selectedInfuseWeapon, setSelectedInfuseWeapon] = useState<WeaponId>(
    inventory.equippedWeapon ?? 'huyet_linh_dao',
  );

  const handleOpenTalkTab = () => {
    setActiveTab('tro_chuyen');
    if (!blacksmithTalked || !inventory.ringSlotsUnlocked) {
      const res = onTalkBlacksmith();
      if (res.unlockedJustNow) {
        setJustUnlockedRings(true);
        setDialogueIdx(0);
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const getOwnedMat = (matId: UpgradeMaterialId | null): number => {
    if (!matId) return 0;
    if (inventory.upgradeMaterials) {
      return inventory.upgradeMaterials[matId] ?? 0;
    }
    return matId === 'than_thiet' ? inventory.thanThiet : 0;
  };

  const ownedWeaponsList = WEAPON_ORDER.filter((id) =>
    (inventory.ownedWeapons ?? ['huyet_linh_dao']).includes(id),
  );
  const ownedRangedList: RangedWeaponId[] =
    inventory.ownedRangedWeapons ?? (inventory.hasSungHoaMai ? ['sung_hoa_mai'] : []);
  const ownedArmorsList = ARMOR_ORDER.filter((id) => inventory.ownedArmors.includes(id));
  const ownedSpellsList =
    inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : []);
  const equippedWeaponId: WeaponId = inventory.equippedWeapon ?? 'huyet_linh_dao';
  const equippedRangedId: RangedWeaponId | null =
    inventory.equippedRanged ?? (ownedRangedList[0] ?? null);
  const equippedSpellId: SpellId | null = inventory.equippedSpell ?? null;

  const shardCount = getOwnedMat('than_thiet');
  const largeIronCount = getOwnedMat('khoi_than_thiet_lon');
  const emberCount = getOwnedMat('than_hong_ngan_nam');
  const ownedEmbers = inventory.ownedEmbers ?? [];
  const unlockedEmbers = inventory.unlockedEmbers ?? [];
  const pendingEmberCount = ownedEmbers.filter((id) => !unlockedEmbers.includes(id)).length;
  const activeInfuseWeapon: WeaponId = ownedWeaponsList.includes(selectedInfuseWeapon)
    ? selectedInfuseWeapon
    : equippedWeaponId;

  const filteredMeleeShop = SHOP_WEAPON_ORDER.filter((wid) => {
    if (shopFilter === 'vien_chien') return false;
    if (shopFilter === 'all') return true;
    return WEAPON_DEFINITIONS[wid].origin === shopFilter;
  });
  const filteredRangedShop =
    shopFilter === 'all' || shopFilter === 'vien_chien' ? SHOP_RANGED_ORDER : [];
  const dynamicDialogues = getDynamicBlacksmithDialogues(worldState);
  const safeDialogueIdx = dialogueIdx % Math.max(1, dynamicDialogues.length);
  const activeDialogueEntry = dynamicDialogues[safeDialogueIdx] ?? dynamicDialogues[0];
  const dynamicGreeting = getDynamicBlacksmithGreeting(worldState);
  const defeatedBosses = worldState?.defeatedBosses ?? [];
  const unlockedBossArmors = BOSS_ARMOR_ORDER.filter((aid) => {
    const reqBoss = ARMOR_DEFINITIONS[aid].requiredBoss;
    return !reqBoss || defeatedBosses.includes(reqBoss) || inventory.ownedArmors.includes(aid);
  });

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#080607]/84"
      role="dialog"
      aria-modal="true"
      aria-label="Lò Rèn Lão Tượng Thần — Đền Tản Viên"
      data-testid="blacksmith-modal"
    >
      <div className="w-full max-w-5xl max-h-[96dvh] flex flex-col">
        {/* Top Bamboo Scroll Roller */}
        <div className="bamboo-roller h-3 sm:h-4 w-[102%] -ml-[1%] border border-[#24160b] relative flex items-center justify-between px-3 shrink-0">
          <span className="w-3 h-4 sm:h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-4 sm:h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
        </div>

        {/* Main Forge Scroll Body */}
        <div className="bamboo-scroll-bg pixel-frame px-3.5 py-3 sm:px-5 sm:py-4 md:px-7 md:py-5 max-h-[86dvh] overflow-y-auto bronze-scroll mobile-modal-scroll">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-[#59432d] pb-2.5 sm:pb-3 mb-3 sm:mb-4">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#e6b355]">
                THÁNH ĐỊA ĐỀN TẢN VIÊN · BẾP LỬA TỨ BẤT TỬ
              </div>
              <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-[0.1em] text-[#f7e5c6] mt-0.5">
                LÒ RÈN LÃO TƯỢNG THẦN
              </h2>
              <p className="text-xs text-[#bfa98c] mt-0.5 italic">
                &ldquo;{dynamicGreeting}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 bg-[#3d171a] hover:bg-[#572024] border border-[#9e733b] text-xs font-semibold text-[#f5e7d0] cursor-pointer whitespace-nowrap shrink-0"
            >
              Rời Lò Rèn [Esc]
            </button>
          </div>

          {/* Resource Ledger Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 p-2.5 bg-[#16100d] border border-[#59432d] text-xs">
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3d2e21]">
              <span className="text-[#bfa98c]">Hồn Phách</span>
              <span className="font-mono-num font-bold text-[#f5c762]">{inventory.honPhach}</span>
            </div>
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3d2e21]">
              <span className="text-[#bfa98c]">Mảnh Thần Thiết</span>
              <span className="font-mono-num font-bold text-[#f0be7a]">{shardCount}</span>
            </div>
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3d2e21]">
              <span className="text-[#bfa98c]">Khối Thần Thiết</span>
              <span className="font-mono-num font-bold text-[#ffaa6b]">{largeIronCount}</span>
            </div>
            <div className="flex items-center justify-between px-2">
              <span className="text-[#bfa98c]">Than Hồng Ngàn Năm</span>
              <span
                className={`font-mono-num font-bold ${
                  emberCount > 0 ? 'text-[#ff7842]' : 'text-[#8c7a69]'
                }`}
              >
                {emberCount}
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div
            className="flex flex-wrap gap-1.5 border-b border-[#473628] pb-3 mb-4"
            role="tablist"
            aria-label="Chức năng Lò Rèn"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tro_chuyen'}
              onClick={handleOpenTalkTab}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'tro_chuyen'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : !blacksmithTalked || !inventory.ringSlotsUnlocked
                    ? 'bg-[#2a1d11] border-[#d9a441] text-[#ffe19c] hover:bg-[#3b2816]'
                    : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              <span>Trò Chuyện</span>
              {(!blacksmithTalked || !inventory.ringSlotsUnlocked) && (
                <span className="px-1 py-0.5 bg-[#9e262e] border border-[#f5c762] text-[9px] text-[#fff6e0] leading-none">
                  Mới
                </span>
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ren_trang_bi'}
              onClick={() => setActiveTab('ren_trang_bi')}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'ren_trang_bi'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              Rèn Binh Khí &amp; Giáp (+{BLACKSMITH_MAX_UPGRADE_LEVEL})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'kham_nguyen_to'}
              onClick={() => setActiveTab('kham_nguyen_to')}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'kham_nguyen_to'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : pendingEmberCount > 0
                    ? 'bg-[#2a1d11] border-[#e6a23c] text-[#ffe19c] hover:bg-[#3b2816]'
                    : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              <span>Trao Than &amp; Khảm Nguyên Tố</span>
              {pendingEmberCount > 0 && (
                <span className="px-1.5 py-0.5 bg-[#9e262e] border border-[#f5c762] text-[9px] text-[#fff6e0] leading-none">
                  +{pendingEmberCount}
                </span>
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mua_binh_khi'}
              onClick={() => setActiveTab('mua_binh_khi')}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'mua_binh_khi'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              Mua Binh Khí (18)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mua_giap'}
              onClick={() => setActiveTab('mua_giap')}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'mua_giap'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              Mua Giáp Trụ ({SHOP_ARMOR_ORDER.length + unlockedBossArmors.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mua_nhan_bua'}
              onClick={() => setActiveTab('mua_nhan_bua')}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'mua_nhan_bua'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              Mua Nhẫn &amp; Bùa (3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'duc_tan_tro'}
              onClick={() => setActiveTab('duc_tan_tro')}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'duc_tan_tro'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              Đúc Tàn Tro Linh Hồn
            </button>
          </div>

          {/* TAB 0: TRÒ CHUYỆN VỚI LÃO TƯỢNG THẦN (MỞ KHÓA 2 Ô NHẪN & BÙA HỘ MỆNH) */}
          {activeTab === 'tro_chuyen' && (
            <div className="flex flex-col gap-4" data-testid="blacksmith-talk-tab">
              {/* Reliquary Gift & Ring Slots Unlock Notice */}
              <div className="p-3.5 bg-[#221810] border-2 border-[#d9a441] flex flex-wrap items-center justify-between gap-3 shadow-[inset_0_0_20px_rgba(217,164,65,0.14)]">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="p-0.5 bg-[#120d0b] border border-[#e6be6c] shrink-0">
                    <ItemPreviewCanvas itemId="nhan_ho_tam_dong_co" size={52} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#f5c762]">
                      {justUnlockedRings
                        ? 'VỪA KHAI MỞ TRÁP ĐỒNG CỔ TẢN VIÊN'
                        : 'TRÁP ĐỒNG CỔ ĐÃ KHAI MỞ VĨNH VIỄN'}
                    </div>
                    <div className="font-display font-bold text-sm text-[#fff0cc] mt-0.5">
                      Đã Mở Khóa 2 Ô Nhẫn &amp; Bùa Hộ Mệnh · Quà Tặng: Nhẫn Hộ Tâm Đồng Cổ
                    </div>
                    <p className="text-[11px] text-[#d6c2a8] mt-0.5">
                      {RING_DEFINITIONS.nhan_ho_tam_dong_co.shortEffect}. Mở{' '}
                      <strong className="text-[#ffe08a]">Cuộn Hành Trang [I] → Nhẫn &amp; Bùa</strong> để trang bị tối đa 2 Nhẫn hoặc Bùa Hộ Mệnh cùng lúc.
                    </p>
                  </div>
                </div>
                <span className="font-mono-num text-xs font-bold px-2.5 py-1 bg-[#1b2e22] border border-[#4ade80] text-[#9ce0ad] shrink-0">
                  2 Ô Nhẫn &amp; Bùa: Đã Mở
                </span>
              </div>

              {/* Dialogue Card */}
              <div className="p-5 bg-[#16100d] border border-[#7a5b38] flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 border-b border-[#3d2d21] pb-2">
                  <div>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-[#c7a46b]">
                      LÃO TƯỢNG THẦN · TRUYỀN THUYẾT &amp; LỜI DẶN
                    </div>
                    <h3 className="font-display font-bold text-base md:text-lg text-[#f7e3bd] mt-0.5">
                      {activeDialogueEntry.title}
                    </h3>
                  </div>
                  <span className="font-mono-num text-xs text-[#cbb89e] shrink-0">
                    Lời kể {safeDialogueIdx + 1}/{dynamicDialogues.length}
                  </span>
                </div>

                <p className="text-sm text-[#efe2cc] leading-relaxed italic min-h-[4.5rem]">
                  &ldquo;{activeDialogueEntry.text}&rdquo;
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#3b2c20]">
                  <div className="flex items-center gap-1.5">
                    {dynamicDialogues.map((entry, idx) => (
                      <button
                        key={entry.title}
                        type="button"
                        onClick={() => setDialogueIdx(idx)}
                        className={`px-2 py-0.5 font-mono-num text-[11px] border cursor-pointer transition-colors ${
                          safeDialogueIdx === idx
                            ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                            : 'bg-[#1a1410] border-[#4d3a2a] text-[#a8947d] hover:text-[#f2e2c9]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDialogueIdx((prev) => (prev + 1) % Math.max(1, dynamicDialogues.length))
                    }
                    className="px-4 py-1.5 bg-[#7a161e] hover:bg-[#991c26] border border-[#e0b865] text-xs font-display font-bold tracking-wider text-[#fff4db] cursor-pointer"
                  >
                    Nghe Tiếp →
                  </button>
                </div>
              </div>

              {/* Follow-up Inquiry about Than Nguyên Tố & Than Hồng Ngàn Năm */}
              <div className="p-4 bg-[#19120e] border border-[#6e5030] flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-display font-bold tracking-[0.14em] uppercase text-[#e6bc70]">
                    THỈNH GIÁO CHUYỆN THAN LỬA CỔ XƯA
                  </span>
                  <button
                    type="button"
                    onClick={() => setAskedEmberLocation((prev) => !prev)}
                    className="px-3.5 py-1.5 bg-[#2a1b12] hover:bg-[#3d2718] border border-[#d9a441] text-xs font-display font-bold tracking-wide text-[#ffe6a3] cursor-pointer transition-colors"
                    data-testid="blacksmith-ask-ember-btn"
                  >
                    Hỏi về nơi tìm Than Nguyên Tố và Than Hồng Ngàn Năm
                  </button>
                </div>
                {askedEmberLocation && (
                  <div
                    className="p-3.5 bg-[#120d0a] border-l-2 border-[#d98c38] text-xs sm:text-sm text-[#f0e0c6] italic leading-relaxed"
                    data-testid="blacksmith-ember-reply"
                  >
                    <div className="text-[10px] not-italic font-display font-bold tracking-[0.16em] uppercase text-[#e6b355] mb-1">
                      LÃO TƯỢNG THẦN LẮC ĐẦU ĐÁP:
                    </div>
                    &ldquo;{BLACKSMITH_EMBER_UNKNOWN_REPLY}&rdquo;
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 1: RÈN BINH KHÍ & GIÁP (UP TO +6) */}
          {activeTab === 'ren_trang_bi' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Weapons Column */}
              <section className="flex flex-col gap-2.5">
                <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#e6bc70] pb-1 border-b border-[#473628]">
                  Cường Hóa Binh Khí (Tối Đa +{BLACKSMITH_MAX_UPGRADE_LEVEL})
                </h3>
                {ownedWeaponsList.map((wid) => {
                  const wdef = WEAPON_DEFINITIONS[wid];
                  const lv = getItemUpgradeLevel(inventory, wid);
                  const isMax = lv >= BLACKSMITH_MAX_UPGRADE_LEVEL;
                  const nextTier = !isMax ? WEAPON_UPGRADE_TIERS[lv + 1] : null;
                  const matOwned = nextTier ? getOwnedMat(nextTier.materialId) : 0;
                  const matDef =
                    nextTier && nextTier.materialId
                      ? UPGRADE_MATERIAL_DEFINITIONS[nextTier.materialId]
                      : null;
                  const canForge =
                    nextTier !== null &&
                    inventory.honPhach >= nextTier.soulCost &&
                    (nextTier.materialCost === 0 || matOwned >= nextTier.materialCost);

                  return (
                    <div
                      key={wid}
                      className="p-3 bg-[#18120f] border border-[#634832] flex items-center gap-3"
                    >
                      <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                        <ItemPreviewCanvas itemId={wid} size={52} itemLevel={lv} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display font-bold text-sm truncate"
                            style={{ color: wdef.accent }}
                          >
                            {wdef.name}
                            {lv > 0 ? ` +${lv}` : ''}
                          </span>
                          {equippedWeaponId === wid && (
                            <span className="font-mono-num text-[10px] font-bold text-[#9ce0ad] shrink-0">
                              Đang Cầm
                            </span>
                          )}
                        </div>
                        {nextTier ? (
                          <div className="text-[11px] text-[#cbb89e] mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                            <span className="font-mono-num text-[#f5c762]">
                              {nextTier.soulCost} Hồn
                            </span>
                            {matDef && nextTier.materialCost > 0 && (
                              <span
                                className={`font-mono-num ${
                                  matOwned >= nextTier.materialCost
                                    ? 'text-[#f0be7a]'
                                    : 'text-[#ff8a8a]'
                                }`}
                              >
                                {matDef.name}: {matOwned}/{nextTier.materialCost}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="text-[11px] text-[#9ce0ad] mt-1">
                            Đã đạt đỉnh phong lò rèn Hồi II (+{BLACKSMITH_MAX_UPGRADE_LEVEL})
                          </div>
                        )}
                      </div>
                      <div className="shrink-0">
                        {nextTier ? (
                          <button
                            type="button"
                            disabled={!canForge}
                            onClick={() => onForgeWeapon(wid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                              canForge
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Cường Hóa +{lv + 1}
                          </button>
                        ) : (
                          <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                            Tối Đa
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* Armors Column */}
              <section className="flex flex-col gap-2.5">
                <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#e6bc70] pb-1 border-b border-[#473628]">
                  Cường Hóa Giáp Trụ (Tối Đa +{BLACKSMITH_MAX_UPGRADE_LEVEL})
                </h3>
                {ownedArmorsList.map((aid) => {
                  const adef = ARMOR_DEFINITIONS[aid];
                  const lv = getItemUpgradeLevel(inventory, aid);
                  const isMax = lv >= BLACKSMITH_MAX_UPGRADE_LEVEL;
                  const nextTier = !isMax ? ARMOR_UPGRADE_TIERS[lv + 1] : null;
                  const matOwned = nextTier ? getOwnedMat(nextTier.materialId) : 0;
                  const matDef =
                    nextTier && nextTier.materialId
                      ? UPGRADE_MATERIAL_DEFINITIONS[nextTier.materialId]
                      : null;
                  const canForge =
                    nextTier !== null &&
                    inventory.honPhach >= nextTier.soulCost &&
                    (nextTier.materialCost === 0 || matOwned >= nextTier.materialCost);

                  return (
                    <div
                      key={aid}
                      className="p-3 bg-[#18120f] border border-[#634832] flex items-center gap-3"
                    >
                      <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                        <ItemPreviewCanvas itemId={aid} size={52} itemLevel={lv} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-[#f2e2c9] truncate">
                            {adef.name}
                            {lv > 0 ? ` +${lv}` : ''}
                          </span>
                          {inventory.equippedArmor === aid && (
                            <span className="font-mono-num text-[10px] font-bold text-[#9ce0ad] shrink-0">
                              Đang Mặc
                            </span>
                          )}
                        </div>
                        {nextTier ? (
                          <div className="text-[11px] text-[#cbb89e] mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                            <span className="font-mono-num text-[#f5c762]">
                              {nextTier.soulCost} Hồn
                            </span>
                            {matDef && nextTier.materialCost > 0 && (
                              <span
                                className={`font-mono-num ${
                                  matOwned >= nextTier.materialCost
                                    ? 'text-[#f0be7a]'
                                    : 'text-[#ff8a8a]'
                                }`}
                              >
                                {matDef.name}: {matOwned}/{nextTier.materialCost}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="text-[11px] text-[#9ce0ad] mt-1">
                            Đã đạt đỉnh phong lò rèn Hồi II (+{BLACKSMITH_MAX_UPGRADE_LEVEL})
                          </div>
                        )}
                      </div>
                      <div className="shrink-0">
                        {nextTier ? (
                          <button
                            type="button"
                            disabled={!canForge}
                            onClick={() => onForgeArmor(aid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                              canForge
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Cường Hóa +{lv + 1}
                          </button>
                        ) : (
                          <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                            Tối Đa
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>
            </div>
          )}

          {/* TAB 1B: TRAO THAN CỔ & KHẢM NGUYÊN TỐ BINH KHÍ */}
          {activeTab === 'kham_nguyen_to' && (
            <div className="flex flex-col gap-5" data-testid="blacksmith-infusion-tab">
              {/* Section 1: Hand in Embers */}
              <section className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#473628]">
                  <div>
                    <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#e6bc70]">
                      Trao Than Nguyên Tố Vào Lò Rèn ({unlockedEmbers.length}/{INFUSION_EMBER_ORDER.length})
                    </h3>
                    <p className="text-[11px] text-[#bfa98c] mt-0.5">
                      Giao các khối Than cổ thu thập trên hành trình cho Lão Tượng Thần để khai mở vĩnh viễn cổ pháp khảm nguyên tố.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {INFUSION_EMBER_ORDER.map((emberId) => {
                    const edef = INFUSION_EMBER_DEFINITIONS[emberId];
                    const isUnlocked = unlockedEmbers.includes(emberId);
                    const isOwned = ownedEmbers.includes(emberId) && !isUnlocked;
                    return (
                      <div
                        key={emberId}
                        className={`p-3 border flex flex-col justify-between gap-2 ${
                          isUnlocked
                            ? 'bg-[#161a16] border-[#4b7352]'
                            : isOwned
                              ? 'bg-[#241810] border-[#e6b355]'
                              : 'bg-[#14100d] border-[#3d2e21]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="p-0.5 bg-[#0f0b09] border border-[#6e5030] shrink-0">
                            <ItemPreviewCanvas itemId={emberId} size={44} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div
                              className="font-display font-bold text-xs truncate"
                              style={{ color: edef.accent }}
                            >
                              {edef.name}
                            </div>
                            <div className="text-[10px] text-[#cbb89e] mt-0.5 leading-snug">
                              {edef.description}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#33261b]">
                          <span className="text-[10px] text-[#a38f78] leading-tight flex-1">
                            {edef.sourceLabel}
                          </span>
                          {isUnlocked ? (
                            <span className="font-mono-num text-[10px] font-bold text-[#9ce0ad] shrink-0">
                              Đã Dung Nạp
                            </span>
                          ) : isOwned ? (
                            <button
                              type="button"
                              onClick={() => onHandInEmber(emberId)}
                              className="px-2.5 py-1 bg-[#7a161e] hover:bg-[#991c26] border border-[#f5c762] text-[11px] font-display font-bold text-[#fff4db] cursor-pointer shrink-0"
                            >
                              Trao Vào Lò
                            </button>
                          ) : (
                            <span className="font-mono-num text-[10px] text-[#7a6b5c] shrink-0">
                              Chưa Có
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Section 2: Infuse Weapon */}
              <section className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#473628]">
                  <div>
                    <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#e6bc70]">
                      Khảm Nguyên Tố Lên Binh Khí
                    </h3>
                    <p className="text-[11px] text-[#bfa98c] mt-0.5">
                      Chọn binh khí cần tôi luyện rồi dẫn khí ngũ hành nhập vào sống thép. Có thể đổi nguyên tố hoặc gỡ khảm bất cứ lúc nào.
                    </p>
                  </div>
                </div>

                {/* Owned weapon selector strip */}
                <div className="flex flex-wrap gap-2">
                  {ownedWeaponsList.map((wid) => {
                    const wdef = WEAPON_DEFINITIONS[wid];
                    const wLv = getItemUpgradeLevel(inventory, wid);
                    const inf = getWeaponInfusion(inventory, wid);
                    const infDef = inf !== 'none' ? WEAPON_INFUSION_DEFINITIONS[inf] : null;
                    const isSelected = activeInfuseWeapon === wid;
                    return (
                      <button
                        key={wid}
                        type="button"
                        onClick={() => setSelectedInfuseWeapon(wid)}
                        className={`px-2.5 py-1.5 border flex items-center gap-2 cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#361b17] border-[#e6be6c] text-[#fff4db]'
                            : 'bg-[#17110e] border-[#4d3a2a] text-[#cbb89e] hover:border-[#8c6943]'
                        }`}
                      >
                        <ItemPreviewCanvas itemId={wid} size={28} itemLevel={wLv} />
                        <div className="text-left">
                          <div className="font-display font-bold text-xs leading-tight">
                            {wdef.name}
                            {wLv > 0 ? ` +${wLv}` : ''}
                          </div>
                          <div className="text-[10px] leading-tight mt-0.5">
                            {infDef ? (
                              <span style={{ color: infDef.accent }}>
                                Khảm {infDef.titleLabel}
                              </span>
                            ) : (
                              <span className="text-[#8f7e6b]">Thuần Thiết</span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Infusion options grid for the selected weapon */}
                {(() => {
                  const currentInf = getWeaponInfusion(inventory, activeInfuseWeapon);
                  const selectedWDef = WEAPON_DEFINITIONS[activeInfuseWeapon];
                  return (
                    <div className="flex flex-col gap-2.5 p-3.5 bg-[#15100d] border border-[#634832]">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#3b2c20]">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs text-[#bfa98c]">Đang chọn:</span>
                          <span
                            className="font-display font-bold text-sm"
                            style={{ color: selectedWDef.accent }}
                          >
                            {selectedWDef.name}
                          </span>
                          <span className="text-xs text-[#cbb89e]">
                            · Trạng thái:{' '}
                            <strong
                              style={{
                                color:
                                  currentInf !== 'none'
                                    ? WEAPON_INFUSION_DEFINITIONS[currentInf].accent
                                    : '#d6c2a8',
                              }}
                            >
                              {currentInf !== 'none'
                                ? WEAPON_INFUSION_DEFINITIONS[currentInf].titleLabel
                                : 'Thuần Thiết (Chưa Khảm)'}
                            </strong>
                          </span>
                        </div>
                        {currentInf !== 'none' && (
                          <button
                            type="button"
                            onClick={() => onInfuseWeapon(activeInfuseWeapon, 'none')}
                            className="px-2.5 py-1 bg-[#261a14] hover:bg-[#38261d] border border-[#8c6943] text-[11px] font-display font-bold text-[#e8d5b8] cursor-pointer"
                          >
                            Gỡ Khảm (Miễn Phí)
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {WEAPON_INFUSION_ORDER.map((infId) => {
                          const def = WEAPON_INFUSION_DEFINITIONS[infId];
                          const emberUnlocked = unlockedEmbers.includes(def.requiredEmber);
                          const isActive = currentInf === infId;
                          const canAfford = inventory.honPhach >= def.soulCost;
                          const canApply = emberUnlocked && !isActive && canAfford;
                          return (
                            <div
                              key={infId}
                              className={`p-3 border flex flex-col justify-between gap-2 ${
                                isActive
                                  ? 'bg-[#241914] border-[#e6be6c]'
                                  : emberUnlocked
                                    ? 'bg-[#1a130f] border-[#59402e]'
                                    : 'bg-[#120e0c] border-[#33271e] opacity-75'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className="font-display font-bold text-sm"
                                    style={{ color: def.accent }}
                                  >
                                    {def.name}
                                  </span>
                                  <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                                    {isActive ? 'Đang Khảm' : `${def.soulCost} Hồn`}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#e0cdb3] mt-1 leading-snug">
                                  {def.shortEffect}.
                                </p>
                                <p className="text-[10px] text-[#b39f86] italic mt-1">
                                  {def.strongAgainstLabel}
                                </p>
                              </div>
                              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#33261b]">
                                <span className="text-[10px] text-[#9e8b76] italic truncate">
                                  {emberUnlocked
                                    ? def.description
                                    : `Cần trao ${INFUSION_EMBER_DEFINITIONS[def.requiredEmber].name} vào lò trước`}
                                </span>
                                {isActive ? (
                                  <span className="font-mono-num text-[11px] font-bold text-[#9ce0ad] shrink-0">
                                    Hiệu Lực
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={!canApply}
                                    onClick={() => onInfuseWeapon(activeInfuseWeapon, infId)}
                                    className={`px-3 py-1 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                                      canApply
                                        ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                        : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                                    }`}
                                  >
                                    {emberUnlocked ? 'Khảm Ngay' : 'Chưa Mở'}
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </section>
            </div>
          )}

          {/* TAB 2: MUA BINH KHÍ (18 VŨ KHÍ ĐẠI VIỆT · NGOẠI BANG · VIỄN CHIẾN) */}
          {activeTab === 'mua_binh_khi' && (
            <div className="flex flex-col gap-3.5" data-testid="blacksmith-shop-tab">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#473628]">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'Tất Cả (18)' },
                      { id: 'dai_viet', label: 'Đại Việt (10)' },
                      { id: 'ngoai_bang', label: 'Ngoại Bang (4)' },
                      { id: 'vien_chien', label: 'Viễn Chiến (4)' },
                    ] as { id: ShopFilter; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setShopFilter(f.id)}
                      className={`px-3 py-1 text-[11px] font-display font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        shopFilter === f.id
                          ? 'bg-[#593b1a] border-[#e6be6c] text-[#fff4db]'
                          : 'bg-[#17110e] border-[#4a3728] text-[#bba78d] hover:text-[#f2e2c9]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div className="font-mono-num text-[11px] text-[#cbb89e]">
                  Căn cơ hiện tại: <strong className="text-[#ff9c78]">SM {inventory.attributes.strength}</strong> ·{' '}
                  <strong className="text-[#9ce0ad]">KL {inventory.attributes.dexterity}</strong>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredMeleeShop.map((wid) => {
                  const wdef = WEAPON_DEFINITIONS[wid];
                  const price = wdef.price ?? 1200;
                  const owned = ownedWeaponsList.includes(wid);
                  const equipped = equippedWeaponId === wid;
                  const canAfford = inventory.honPhach >= price;
                  const meetsReq = meetsWeaponRequirements(wid, inventory.attributes);
                  const wLv = getItemUpgradeLevel(inventory, wid);
                  return (
                    <div
                      key={wid}
                      className="p-3 bg-[#18120f] border border-[#634832] flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                          <ItemPreviewCanvas itemId={wid} size={56} itemLevel={wLv} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.14em] text-[#c7a46b] truncate">
                              {wdef.weaponClass}
                            </span>
                            <span className="font-mono-num text-xs font-bold text-[#f5c762] shrink-0">
                              {owned ? 'Đã Sở Hữu' : `${price} Hồn`}
                            </span>
                          </div>
                          <div
                            className="font-display font-bold text-sm mt-0.5 truncate"
                            style={{ color: wdef.accent }}
                          >
                            {wdef.name}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] font-mono-num mt-1">
                            <span className="text-[#f5d590] font-semibold">
                              Công: {getWeaponBaseAttack(wid, wLv)}
                            </span>
                            <span className={meetsReq ? 'text-[#c9b79c]' : 'text-[#ff8a7a] font-bold'}>
                              YC: SM {wdef.reqStr ?? 10} · KL {wdef.reqDex ?? 10}
                            </span>
                            <span className="text-[#e6bc70]">
                              Cộng hưởng: SM {getEffectiveWeaponScaling(wid, wLv).scaleStr} / KL {getEffectiveWeaponScaling(wid, wLv).scaleDex}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#d4c0a8] mt-1 leading-snug">
                            {wdef.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                        <span className="text-[10px] text-[#b09d86] italic truncate flex-1">
                          {!meetsReq
                            ? 'Thiếu căn cơ · Khó phát huy toàn lực binh khí'
                            : wdef.lore}
                        </span>
                        {owned ? (
                          equipped ? (
                            <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                              Đang Trang Bị
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onEquipWeapon(wid)}
                              className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                            >
                              Trang Bị
                            </button>
                          )
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onBuyWeapon(wid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                              canAfford
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Mua ({price})
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {filteredRangedShop.map((rid) => {
                  const rdef = RANGED_WEAPON_DEFINITIONS[rid];
                  const price = rdef.price ?? 1500;
                  const owned = ownedRangedList.includes(rid);
                  const equipped = equippedRangedId === rid;
                  const canAfford = inventory.honPhach >= price;
                  const meetsReq = meetsRangedRequirements(rid, inventory.attributes);
                  return (
                    <div
                      key={rid}
                      className="p-3 bg-[#1a130e] border border-[#785936] flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-0.5 bg-[#120d0b] border border-[#b58742] shrink-0">
                          <ItemPreviewCanvas itemId={rid} size={56} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.14em] text-[#e0b865] truncate">
                              {rdef.weaponClass}
                            </span>
                            <span className="font-mono-num text-xs font-bold text-[#f5c762] shrink-0">
                              {owned ? 'Đã Sở Hữu' : `${price} Hồn`}
                            </span>
                          </div>
                          <div
                            className="font-display font-bold text-sm mt-0.5 truncate"
                            style={{ color: rdef.accent }}
                          >
                            {rdef.name}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] font-mono-num mt-1">
                            <span className={meetsReq ? 'text-[#c9b79c]' : 'text-[#ff8a7a] font-bold'}>
                              YC: SM {rdef.reqStr} · KL {rdef.reqDex}
                            </span>
                            <span className="text-[#9ac8f0]">{rdef.manaCost} Linh Lực</span>
                            <span className="text-[#ff9c78] font-bold">
                              Không Thể Phản Đòn · Sát Thương Cao
                            </span>
                          </div>
                          <p className="text-[11px] text-[#d4c0a8] mt-1 leading-snug">
                            {rdef.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                        <span className="text-[10px] text-[#b09d86] italic truncate flex-1">
                          {!meetsReq
                            ? 'Thiếu căn cơ · Khó phát huy toàn lực binh khí'
                            : rdef.lore}
                        </span>
                        {owned ? (
                          equipped ? (
                            <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                              Đang Trang Bị
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onEquipRanged(rid)}
                              className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                            >
                              Trang Bị
                            </button>
                          )
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onBuyRangedWeapon(rid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                              canAfford
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Mua ({price})
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: MUA GIÁP TRỤ (4 BỘ GIÁP CƠ BẢN ĐẠI VIỆT — ĐỒNG BỘ 1:1 VỚI NHÂN VẬT) */}
          {activeTab === 'mua_giap' && (
            <div className="flex flex-col gap-3.5" data-testid="blacksmith-armor-shop-tab">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#473628]">
                <span className="text-xs text-[#d6c2a8]">
                  Bốn bộ giáp rèn tay tại Đền Tản Viên — hiển thị đồng bộ 1:1 giữa hành trang và nhân vật chiến đấu.
                </span>
                <span className="font-mono-num text-[11px] text-[#9ce0ad]">
                  Bền Bỉ hiện tại: <strong>{inventory.attributes.endurance}</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SHOP_ARMOR_ORDER.map((aid) => {
                  const adef = ARMOR_DEFINITIONS[aid];
                  const price = adef.price ?? 1000;
                  const owned = inventory.ownedArmors.includes(aid);
                  const equipped = inventory.equippedArmor === aid;
                  const canAfford = inventory.honPhach >= price;
                  const meetsEnd = canEquipArmor(aid, inventory.attributes.endurance).ok;
                  const aLv = owned ? getItemUpgradeLevel(inventory, aid) : 0;

                  return (
                    <div
                      key={aid}
                      className="p-3 bg-[#18120f] border border-[#634832] flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                          <ItemPreviewCanvas itemId={aid} size={60} itemLevel={aLv} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.14em] text-[#c7a46b] truncate">
                              {adef.weightClass}
                            </span>
                            <span className="font-mono-num text-xs font-bold text-[#f5c762] shrink-0">
                              {owned ? 'Đã Sở Hữu' : `${price} Hồn`}
                            </span>
                          </div>
                          <div className="font-display font-bold text-sm text-[#f7e5c6] mt-0.5 truncate">
                            {adef.name}
                            {aLv > 0 ? ` +${aLv}` : ''}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono-num mt-1">
                            <span className={meetsEnd ? 'text-[#9ce0ad]' : 'text-[#ff9c66] font-bold'}>
                              YC Bền Bỉ: {adef.enduranceRequired}
                              {!meetsEnd ? ' (Quá Tải)' : ''}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#e0caa6] mt-1 leading-snug">
                            {adef.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                        <span className="text-[10px] text-[#b09d86] italic truncate flex-1">
                          {adef.lore}
                        </span>
                        {owned ? (
                          equipped ? (
                            <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                              Đang Mặc
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onEquipArmor(aid)}
                              className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                            >
                              {meetsEnd ? 'Trang Bị' : 'Mặc (Quá Tải)'}
                            </button>
                          )
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onBuyArmor(aid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                              canAfford
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Mua ({price})
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Boss & Mini-Boss Signature Armor Collection */}
              <div className="mt-3 pt-3 border-t border-[#59432d] flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#e6b355]">
                      CHIẾN GIÁP TRÙM ĐÃ HẠ · MỞ KHÓA THEO CHIẾN CÔNG
                    </div>
                    <p className="text-[11px] text-[#bfa98c] mt-0.5">
                      Mỗi khi một cường địch nơi Âm Ti hay Trầm Thủy bị khuất phục, Lão Tượng Thần dựa theo dấu tích giáp trụ xưa mà rèn lại y phục mang khí chất kẻ bại trận.
                    </p>
                  </div>
                  <span className="font-mono-num text-[11px] text-[#f5c762] shrink-0">
                    Đã mở khóa: {unlockedBossArmors.length}/{BOSS_ARMOR_ORDER.length}
                  </span>
                </div>

                {unlockedBossArmors.length === 0 ? (
                  <div className="p-4 bg-[#140f0c] border border-dashed border-[#5c432c] text-xs text-[#a8947d] italic text-center">
                    Chưa có chiến tích thủ lĩnh nào được ghi vào sổ lò rèn. Hãy hạ gục các Trùm và Tướng Lĩnh trên hành trình để mở khóa giáp trụ độc bản của chúng.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {unlockedBossArmors.map((aid) => {
                      const adef = ARMOR_DEFINITIONS[aid];
                      const price = adef.price ?? 2000;
                      const owned = inventory.ownedArmors.includes(aid);
                      const equipped = inventory.equippedArmor === aid;
                      const canAfford = inventory.honPhach >= price;
                      const meetsEnd = canEquipArmor(aid, inventory.attributes.endurance).ok;
                      const aLv = owned ? getItemUpgradeLevel(inventory, aid) : 0;

                      return (
                        <div
                          key={aid}
                          className="p-3 bg-[#1d1410] border-2 border-[#8c6438] flex flex-col justify-between gap-2.5 shadow-[inset_0_0_16px_rgba(217,164,65,0.08)]"
                        >
                          <div className="flex items-start gap-3">
                            <div className="p-0.5 bg-[#120d0b] border border-[#e0b865] shrink-0">
                              <ItemPreviewCanvas itemId={aid} size={60} itemLevel={aLv} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] uppercase tracking-[0.12em] text-[#e6bc70] truncate">
                                  {adef.bossOriginLabel ?? adef.weightClass}
                                </span>
                                <span className="font-mono-num text-xs font-bold text-[#f5c762] shrink-0">
                                  {owned ? 'Đã Sở Hữu' : `${price} Hồn`}
                                </span>
                              </div>
                              <div className="font-display font-bold text-sm text-[#fff0cc] mt-0.5 truncate">
                                {adef.name}
                                {aLv > 0 ? ` +${aLv}` : ''}
                              </div>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono-num mt-1">
                                <span className="text-[#c7b397]">{adef.weightClass}</span>
                                <span className={meetsEnd ? 'text-[#9ce0ad]' : 'text-[#ff9c66] font-bold'}>
                                  · YC Bền Bỉ: {adef.enduranceRequired}
                                  {!meetsEnd ? ' (Quá Tải)' : ''}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#e8d5b8] mt-1 leading-snug">
                                {adef.description}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#473322]">
                            <span className="text-[10px] text-[#bfa98c] italic truncate flex-1">
                              {adef.lore}
                            </span>
                            {owned ? (
                              equipped ? (
                                <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                                  Đang Mặc
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onEquipArmor(aid)}
                                  className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                                >
                                  {meetsEnd ? 'Trang Bị' : 'Mặc (Quá Tải)'}
                                </button>
                              )
                            ) : (
                              <button
                                type="button"
                                disabled={!canAfford}
                                onClick={() => onBuyArmor(aid)}
                                className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                                  canAfford
                                    ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                    : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                                }`}
                              >
                                Mua ({price})
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: MUA NHẪN & BÙA HỘ MỆNH (3 BẢO VẬT TỪ LÒ RÈN) */}
          {activeTab === 'mua_nhan_bua' && (
            <div className="flex flex-col gap-3.5" data-testid="blacksmith-ring-shop-tab">
              {!inventory.ringSlotsUnlocked ? (
                <div className="p-3 bg-[#291710] border border-[#d99b38] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#ffe0a3]">
                    Ô Nhẫn &amp; Bùa Hộ Mệnh vẫn đang khóa — hãy bấm{' '}
                    <strong className="text-[#fff2cc]">Trò Chuyện</strong> với Lão Tượng Thần để nhận tráp đồng cổ mở khóa 2 ô đeo!
                  </span>
                  <button
                    type="button"
                    onClick={handleOpenTalkTab}
                    className="px-3 py-1 bg-[#7a161e] hover:bg-[#991c26] border border-[#e0b865] text-xs font-display font-bold text-[#fff4db] cursor-pointer shrink-0"
                  >
                    Trò Chuyện Ngay
                  </button>
                </div>
              ) : (
                <div className="text-xs text-[#cbb89e] pb-2 border-b border-[#473628]">
                  Sau khi mua, hãy mở <strong className="text-[#ffe08a]">Cuộn Hành Trang [I] → Nhẫn &amp; Bùa</strong> để gắn vào 2 Ô Nhẫn &amp; Bùa Hộ Mệnh.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SHOP_RING_ORDER.map((rid) => {
                  const rdef = RING_DEFINITIONS[rid];
                  const price = rdef.price ?? 1200;
                  const owned = (inventory.ownedRings ?? []).includes(rid);
                  const canAfford = inventory.honPhach >= price;
                  const equippedSlot = (inventory.equippedRings ?? [null, null]).indexOf(rid);

                  return (
                    <div
                      key={rid}
                      className="p-3 bg-[#18120f] border border-[#785936] flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-0.5 bg-[#120d0b] border border-[#c9973e] shrink-0">
                          <ItemPreviewCanvas itemId={rid} size={56} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.14em] text-[#e0b865] truncate">
                              Nhẫn &amp; Bùa Hộ Mệnh
                            </span>
                            <span className="font-mono-num text-xs font-bold text-[#f5c762] shrink-0">
                              {owned ? 'Đã Sở Hữu' : `${price} Hồn`}
                            </span>
                          </div>
                          <div
                            className="font-display font-bold text-sm mt-0.5 truncate"
                            style={{ color: rdef.accent }}
                          >
                            {rdef.name}
                          </div>
                          <p className="text-xs font-semibold text-[#ffe8b3] mt-1">
                            {rdef.shortEffect}
                          </p>
                          <p className="text-[11px] text-[#cbb89e] mt-1 leading-snug italic">
                            {rdef.lore}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                        <span className="text-[10px] text-[#a8947d] truncate flex-1">
                          {equippedSlot >= 0
                            ? `Đang đeo ở Ô Nhẫn ${equippedSlot + 1}`
                            : owned
                              ? 'Có thể trang bị trong Cuộn Hành Trang [I]'
                              : rdef.sourceLabel}
                        </span>
                        {owned ? (
                          <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                            {equippedSlot >= 0 ? `Đang Đeo (Ô ${equippedSlot + 1})` : 'Đã Sở Hữu'}
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onBuyRing(rid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                              canAfford
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Mua ({price})
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: ĐÚC TÀN TRO LINH HỒN TRÙM */}
          {activeTab === 'duc_tan_tro' && (
            <div className="flex flex-col gap-3.5">
              <div className="p-3 bg-[#24130f] border border-[#9e472a] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="p-0.5 bg-[#120a09] border border-[#d96932] shrink-0">
                    <ItemPreviewCanvas itemId="than_hong_ngan_nam" size={44} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-display font-bold text-[#ff9c66]">
                      Yêu Cầu Lửa Trời: 1x Than Hồng Ngàn Năm
                    </div>
                    <p className="text-[11px] text-[#d6bfa8] mt-0.5 leading-snug">
                      Lửa lò thường tại Đền Tản Viên chưa đủ sức nung chảy chấp niệm của Trùm Hồi I. Phải có{' '}
                      <strong className="text-[#ffd27d]">Tàn Tro Linh Hồn</strong> cùng{' '}
                      <strong className="text-[#ff8a54]">1x Than Hồng Ngàn Năm</strong> mới đúc được Thần Binh hoặc Bí Thuật Trấn Áp.
                    </p>
                  </div>
                </div>
                <span
                  className={`font-mono-num text-xs font-bold px-2.5 py-1 border shrink-0 ${
                    emberCount > 0
                      ? 'bg-[#1b2e22] border-[#4ade80] text-[#9ce0ad]'
                      : 'bg-[#2b1212] border-[#a83838] text-[#ff9494]'
                  }`}
                >
                  Than Hồng: {emberCount}/1
                </span>
              </div>

              {BOSS_ASH_ORDER.map((ashKey) => {
                const recipe = BOSS_ASH_TRANSMUTATIONS[ashKey];
                if (!recipe) return null;
                const ashDef = BOSS_ASH_DEFINITIONS[recipe.ashId];
                const ashOwned = inventory.bossAshes?.[recipe.ashId] ?? 0;
                const wdef = WEAPON_DEFINITIONS[recipe.weaponId];
                const sdef = SPELL_DEFINITIONS[recipe.spellId];
                const ownsWeapon = ownedWeaponsList.includes(recipe.weaponId);
                const ownsSpell = ownedSpellsList.includes(recipe.spellId);
                const canAffordAshAndSouls =
                  ashOwned > 0 && emberCount >= 1 && inventory.honPhach >= recipe.soulCost;

                return (
                  <div
                    key={recipe.ashId}
                    className="p-3.5 bg-[#16100e] border border-[#6e5234] flex flex-col gap-3"
                  >
                    {/* Ash Header */}
                    <div className="flex items-center justify-between gap-3 border-b border-[#3d2d20] pb-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-0.5 bg-[#100b0a] border border-[#9e733b] shrink-0">
                          <ItemPreviewCanvas itemId={recipe.ashId} size={48} />
                        </div>
                        <div className="min-w-0">
                          <div
                            className="font-display font-bold text-sm truncate"
                            style={{ color: ashDef.flameColor }}
                          >
                            {ashDef.name}
                          </div>
                          <div className="text-[11px] text-[#bfa98c] truncate">
                            Di vật của {ashDef.bossName} · {ashDef.flameLabel}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          className={`font-mono-num text-xs font-bold ${
                            ashOwned > 0 ? 'text-[#9ce0ad]' : 'text-[#8c7a69]'
                          }`}
                        >
                          Tàn Tro: x{ashOwned} ·{' '}
                          <span className={emberCount >= 1 ? 'text-[#ff9c66]' : 'text-[#ff8a8a]'}>
                            Than Hồng: {emberCount}/1
                          </span>
                        </div>
                        <div className="font-mono-num text-[11px] text-[#f5c762]">
                          Lệ phí: {recipe.soulCost} Hồn Phách
                        </div>
                      </div>
                    </div>

                    {/* Side-by-side Weapon vs Spell Choices */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Weapon Option */}
                      <div className="p-3 bg-[#1d1411] border border-[#59402e] flex flex-col justify-between gap-2.5">
                        <div className="flex items-start gap-3">
                          <div className="p-0.5 bg-[#120c0b] border border-[#8f6835] shrink-0">
                            <ItemPreviewCanvas
                              itemId={recipe.weaponId}
                              size={52}
                              itemLevel={getItemUpgradeLevel(inventory, recipe.weaponId)}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[10px] uppercase tracking-[0.14em] text-[#c7a46b]">
                              Binh Khí · {wdef.weaponClass}
                            </div>
                            <div
                              className="font-display font-bold text-sm mt-0.5"
                              style={{ color: wdef.accent }}
                            >
                              {wdef.name}
                            </div>
                            <p className="text-[11px] text-[#d6c2ab] mt-1 leading-snug">
                              {wdef.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                          <p className="text-[11px] text-[#b09d86] italic truncate flex-1">
                            {wdef.lore}
                          </p>
                          {ownsWeapon ? (
                            equippedWeaponId === recipe.weaponId ? (
                              <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                                Đang Trang Bị
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onEquipWeapon(recipe.weaponId)}
                                className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                              >
                                Trang Bị
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              disabled={!canAffordAshAndSouls}
                              onClick={() => onTransmuteBossAsh(recipe.ashId, 'weapon')}
                              className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                                canAffordAshAndSouls
                                  ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                  : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                              }`}
                            >
                              Đúc Binh Khí
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Spell Option */}
                      <div className="p-3 bg-[#1d1411] border border-[#59402e] flex flex-col justify-between gap-2.5">
                        <div className="flex items-start gap-3">
                          <div className="p-0.5 bg-[#120c0b] border border-[#8f6835] shrink-0">
                            <ItemPreviewCanvas itemId={recipe.spellId} size={52} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[10px] uppercase tracking-[0.14em] text-[#c7a46b]">
                              Phép Thuật · {sdef.school}
                            </div>
                            <div
                              className="font-display font-bold text-sm mt-0.5"
                              style={{ color: sdef.accent }}
                            >
                              {sdef.name}
                            </div>
                            <p className="text-[11px] text-[#d6c2ab] mt-1 leading-snug">
                              {sdef.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                          <p className="text-[11px] text-[#b09d86] italic truncate flex-1">
                            {sdef.lore}
                          </p>
                          {ownsSpell ? (
                            equippedSpellId === recipe.spellId ? (
                              <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                                Đang Trang Bị
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onEquipSpell(recipe.spellId)}
                                className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                              >
                                Trang Bị
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              disabled={!canAffordAshAndSouls}
                              onClick={() => onTransmuteBossAsh(recipe.ashId, 'spell')}
                              className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                                canAffordAshAndSouls
                                  ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                  : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                              }`}
                            >
                              Luyện Phép Thuật
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Bamboo Scroll Roller */}
        <div className="bamboo-roller h-4 w-[102%] -ml-[1%] border border-[#24160b] relative flex items-center justify-between px-3">
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

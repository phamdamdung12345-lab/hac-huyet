import React, { useEffect, useState } from 'react';
import {
  BAO_QUYEN_ALCHEMY_ORDER,
  BAO_QUYEN_RESPEC_PEARL_COST,
  BAO_QUYEN_SPELL_SLOT_COST,
  BASE_ATTRIBUTES,
  CONSUMABLE_DEFINITIONS,
  getDynamicBaoQuyenGreeting,
  HERB_DEFINITIONS,
  LINH_CHAU_HOAN_COT_DEFINITION,
  MANH_KHAC_PHU_DEFINITION,
  MAX_SPELL_SLOTS,
  SPELL_DEFINITIONS,
  STAT_DEFINITIONS,
  STAT_ORDER,
} from '../game/constants';
import {
  getCharacterStatSheet,
  getItemUpgradeLevel,
  getRespecTotalPoints,
  getSpellSlotLimit,
  meetsSpellRequirements,
} from '../game/rules';
import {
  ConsumableId,
  InventoryState,
  PlayerAttributes,
  SpellId,
  StatKey,
  WorldState,
} from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

interface BaoQuyenModalProps {
  inventory: InventoryState;
  worldState?: WorldState;
  onStartDialogue: () => void;
  onCraftConsumable: (id: ConsumableId) => boolean;
  onReceiveBlessing: () => void;
  onEquipSpell: (spellId: SpellId) => boolean;
  onRespecAttributes: (nextStats: Omit<PlayerAttributes, 'level'>) => boolean;
  onBuyRespecPearl: () => boolean;
  onBuySpellSlotUpgrade: () => boolean;
  onUpgradeSpellSlot: () => boolean;
  onClose: () => void;
}

export const BaoQuyenModal: React.FC<BaoQuyenModalProps> = ({
  inventory,
  worldState,
  onStartDialogue,
  onCraftConsumable,
  onReceiveBlessing,
  onEquipSpell,
  onRespecAttributes,
  onBuyRespecPearl,
  onBuySpellSlotUpgrade,
  onUpgradeSpellSlot,
  onClose,
}) => {
  const [showRespec, setShowRespec] = useState(false);
  const [draftStats, setDraftStats] = useState<Omit<PlayerAttributes, 'level'>>(() => ({
    vigor: inventory.attributes.vigor,
    endurance: inventory.attributes.endurance,
    strength: inventory.attributes.strength,
    dexterity: inventory.attributes.dexterity,
    intelligence: inventory.attributes.intelligence,
  }));

  useEffect(() => {
    setDraftStats({
      vigor: inventory.attributes.vigor,
      endurance: inventory.attributes.endurance,
      strength: inventory.attributes.strength,
      dexterity: inventory.attributes.dexterity,
      intelligence: inventory.attributes.intelligence,
    });
  }, [
    inventory.attributes.vigor,
    inventory.attributes.endurance,
    inventory.attributes.strength,
    inventory.attributes.dexterity,
    inventory.attributes.intelligence,
  ]);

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

  const greeting = getDynamicBaoQuyenGreeting(worldState);
  const ownedSpells = inventory.ownedSpells ?? [];
  const equippedSpells = inventory.equippedSpells ?? [];
  const hasTinhHoaSpell = ownedSpells.includes('thanh_tam_tinh_hoa_chu');
  const isTinhHoaEquipped =
    equippedSpells.includes('thanh_tam_tinh_hoa_chu') ||
    inventory.equippedSpell === 'thanh_tam_tinh_hoa_chu';
  const tinhHoaDef = SPELL_DEFINITIONS.thanh_tam_tinh_hoa_chu;
  const tinhHoaReq = meetsSpellRequirements('thanh_tam_tinh_hoa_chu', inventory.attributes);

  const pearlCount = inventory.linhChauHoanCot ?? 0;
  const relicCount = inventory.manhKhacPhu ?? 0;
  const spellSlotUpgrades = inventory.spellSlotUpgrades ?? 0;
  const currentSpellSlots = getSpellSlotLimit(inventory.attributes.intelligence, spellSlotUpgrades);
  const pearlBought = Boolean(inventory.baoQuyenRespecPearlBought);
  const relicBought = Boolean(inventory.baoQuyenSpellSlotBought);

  const totalBudget = getRespecTotalPoints(inventory.attributes);
  const draftSpentAboveBase =
    draftStats.vigor -
    BASE_ATTRIBUTES.vigor +
    (draftStats.endurance - BASE_ATTRIBUTES.endurance) +
    (draftStats.strength - BASE_ATTRIBUTES.strength) +
    (draftStats.dexterity - BASE_ATTRIBUTES.dexterity) +
    (draftStats.intelligence - BASE_ATTRIBUTES.intelligence);
  const remainingPoints = totalBudget - draftSpentAboveBase;
  const hasDraftChanges = STAT_ORDER.some((k) => draftStats[k] !== inventory.attributes[k]);
  const equippedWeaponId = inventory.equippedWeapon ?? 'huyet_linh_dao';
  const equippedWeaponLv = getItemUpgradeLevel(inventory, equippedWeaponId);
  const currentSheet = getCharacterStatSheet(
    inventory.attributes,
    equippedWeaponLv,
    spellSlotUpgrades,
  );
  const draftSheet = getCharacterStatSheet(
    { level: inventory.attributes.level, ...draftStats },
    equippedWeaponLv,
    spellSlotUpgrades,
  );
  const canConfirmRespec = pearlCount > 0 && remainingPoints === 0 && hasDraftChanges;

  const adjustDraftStat = (key: StatKey, delta: -1 | 1) => {
    setDraftStats((prev) => {
      const nextVal = prev[key] + delta;
      if (nextVal < BASE_ATTRIBUTES[key]) return prev;
      if (delta > 0 && remainingPoints <= 0) return prev;
      return { ...prev, [key]: nextVal };
    });
  };

  const resetDraftToBase = () => {
    setDraftStats({
      vigor: BASE_ATTRIBUTES.vigor,
      endurance: BASE_ATTRIBUTES.endurance,
      strength: BASE_ATTRIBUTES.strength,
      dexterity: BASE_ATTRIBUTES.dexterity,
      intelligence: BASE_ATTRIBUTES.intelligence,
    });
  };

  const restoreDraftToCurrent = () => {
    setDraftStats({
      vigor: inventory.attributes.vigor,
      endurance: inventory.attributes.endurance,
      strength: inventory.attributes.strength,
      dexterity: inventory.attributes.dexterity,
      intelligence: inventory.attributes.intelligence,
    });
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#08090c]/88"
      role="dialog"
      aria-modal="true"
      aria-label="Nữ Đạo Sĩ Bảo Quyên — Lò Đan Sa, Đạo Phù & Tẩy Tủy Hoán Cốt"
      data-testid="bao-quyen-modal"
    >
      <div className="w-full max-w-4xl max-h-[96dvh] flex flex-col">
        {/* Top Bamboo Scroll Roller */}
        <div className="bamboo-roller h-3 sm:h-4 w-[102%] -ml-[1%] border border-[#1d2b2b] relative flex items-center justify-between px-3 shrink-0">
          <span className="w-3 h-4 sm:h-5 bg-[#c96f44] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-4 sm:h-5 bg-[#c96f44] border border-[#24160b]" aria-hidden="true" />
        </div>

        {/* Main Scroll Body */}
        <div className="bamboo-scroll-bg pixel-frame px-3.5 py-3 sm:px-5 sm:py-4 md:px-7 md:py-5 max-h-[86dvh] overflow-y-auto bronze-scroll mobile-modal-scroll">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-[#59432d] pb-2.5 sm:pb-3 mb-3 sm:mb-4">
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#67e8f9]">
                THANH TÂM ĐẠO MÔN · LÒ ĐAN SA ĐỀN TẢN VIÊN
              </div>
              <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-[0.1em] text-[#f5efe2] mt-0.5">
                NỮ ĐẠO SĨ BẢO QUYÊN
              </h2>
              <p className="text-xs text-[#cbbba2] mt-0.5 italic">{greeting}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onStartDialogue}
                data-testid="bao-quyen-talk-btn"
                className="min-h-[40px] px-3.5 py-2 bg-[#163b3b] hover:bg-[#1f5454] border border-[#67e8f9] text-xs font-display font-bold tracking-wider text-[#e8fdff] cursor-pointer whitespace-nowrap transition-colors"
              >
                Trò Chuyện
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-3.5 py-2 bg-[#3d171a] hover:bg-[#572024] border border-[#9e733b] text-xs font-semibold text-[#f5e7d0] cursor-pointer whitespace-nowrap"
              >
                Cáo Biệt [Esc]
              </button>
            </div>
          </div>

          {/* Alchemy Ingredients & Relics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 mb-4 p-2.5 bg-[#121210] border border-[#59432d] text-xs">
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3a2d21]">
              <span className="text-[#bfa98c]">Hồn Phách</span>
              <span className="font-mono-num font-bold text-[#f5c762]">{inventory.honPhach}</span>
            </div>
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3a2d21]">
              <span className="text-[#a8c6cc] truncate">Hoa U Lan</span>
              <span className="font-mono-num font-bold text-[#7cd4ff]">
                {inventory.herbs.hoa_u_lan ?? 0}
              </span>
            </div>
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3a2d21]">
              <span className="text-[#9ed4cb] truncate">Thủy Liên Đen</span>
              <span className="font-mono-num font-bold text-[#5eead4]">
                {inventory.herbs.thuy_lien_den ?? 0}
              </span>
            </div>
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3a2d21]">
              <span className="text-[#d6be96] truncate">Rễ Đa</span>
              <span className="font-mono-num font-bold text-[#f5c762]">
                {inventory.herbs.re_da_ngan_nam ?? 0}
              </span>
            </div>
            <div className="flex items-center justify-between px-2 sm:border-r border-[#3a2d21]">
              <span className="text-[#d4b0a0] truncate">Tro Tàn</span>
              <span className="font-mono-num font-bold text-[#fbbf24]">
                {inventory.herbs.tro_tan ?? 0}
              </span>
            </div>
            <div className="flex items-center justify-between px-2">
              <span className="text-[#72f2e0] truncate">Linh Châu</span>
              <span className="font-mono-num font-bold text-[#99f6e4]">{pearlCount}</span>
            </div>
          </div>

          {/* Section 1: Tẩy Tủy Hoán Cốt (Respec) & Pháp Bảo Khắc Phù */}
          <section className="flex flex-col gap-3 mb-5">
            <div className="pb-1.5 border-b border-[#4d3c2b] flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[#5eead4]">
                  TẨY TỦY HOÁN CỐT · PHÁP BẢO SƠN MÔN
                </h3>
                <p className="text-[11px] text-[#bda98e] mt-0.5">
                  Dùng Linh Châu Hoán Cốt để tái phân bổ toàn bộ điểm Căn Cơ, hoặc thỉnh Mảnh Khắc Phù mở rộng Ô Phép Thuật.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRespec((v) => !v)}
                className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider cursor-pointer transition-colors ${
                  showRespec
                    ? 'bg-[#164e63] border-[#67e8f9] text-[#ecfeff]'
                    : 'bg-[#132929] hover:bg-[#1a3b3b] border-[#5eead4] text-[#ccfbf1]'
                }`}
              >
                {showRespec ? 'Ẩn Bảng Tẩy Tủy' : `Tẩy Tủy Hoán Cốt (${pearlCount} Châu)`}
              </button>
            </div>

            {showRespec && (
              <div className="p-3.5 bg-[#10181a] border-2 border-[#3b8a8c] flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#254d52] pb-2">
                  <div>
                    <div className="font-display font-bold text-sm text-[#99f6e4]">
                      TÁI PHÂN BỔ NGŨ ĐẠI CĂN CƠ · CẤP {inventory.attributes.level}
                    </div>
                    <div className="text-[11px] text-[#a5cfd4] mt-0.5">
                      Phân bổ hết điểm còn lại rồi nhấn Xác Nhận (tiêu hao 1x Linh Châu Hoán Cốt).
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="font-mono-num text-[#cbd5e1]">
                      Điểm còn lại:{' '}
                      <strong
                        className={
                          remainingPoints === 0 ? 'text-[#86efac]' : 'text-[#fde047]'
                        }
                      >
                        {remainingPoints}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={resetDraftToBase}
                      className="px-2.5 py-1 bg-[#1e293b] hover:bg-[#334155] border border-[#64748b] text-[11px] text-[#e2e8f0] cursor-pointer"
                    >
                      Thu Hồi Về Gốc
                    </button>
                    <button
                      type="button"
                      onClick={restoreDraftToCurrent}
                      className="px-2.5 py-1 bg-[#1e1b18] hover:bg-[#2c2520] border border-[#6e5640] text-[11px] text-[#e6d5bc] cursor-pointer"
                    >
                      Khôi Phục
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-7 flex flex-col gap-1.5">
                    {STAT_ORDER.map((statKey) => {
                      const def = STAT_DEFINITIONS[statKey];
                      const curVal = inventory.attributes[statKey];
                      const val = draftStats[statKey];
                      const diff = val - curVal;
                      return (
                        <div
                          key={statKey}
                          className="px-3 py-2 bg-[#141c1f] border border-[#2c4a50] flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-2 h-2 shrink-0"
                              style={{ backgroundColor: def.accent }}
                              aria-hidden="true"
                            />
                            <span className="font-display font-bold text-xs text-[#f1f5f9]">
                              {def.code} - {def.name}
                            </span>
                            <span className="font-mono-num text-[11px] text-[#94a3b8]">
                              (Hiện tại: {curVal})
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={val <= BASE_ATTRIBUTES[statKey]}
                              onClick={() => adjustDraftStat(statKey, -1)}
                              className={`w-7 h-7 border font-mono-num font-bold text-xs ${
                                val > BASE_ATTRIBUTES[statKey]
                                  ? 'bg-[#2a181a] hover:bg-[#422226] border-[#c25959] text-[#ffe4e6] cursor-pointer'
                                  : 'bg-[#121618] border-[#263238] text-[#475569] cursor-not-allowed'
                              }`}
                            >
                              -
                            </button>
                            <span
                              className={`font-mono-num font-bold text-sm w-8 text-center ${
                                diff > 0
                                  ? 'text-[#86efac]'
                                  : diff < 0
                                    ? 'text-[#fca5a5]'
                                    : 'text-[#f8fafc]'
                              }`}
                            >
                              {val}
                            </span>
                            <button
                              type="button"
                              disabled={remainingPoints <= 0}
                              onClick={() => adjustDraftStat(statKey, 1)}
                              className={`w-7 h-7 border font-mono-num font-bold text-xs ${
                                remainingPoints > 0
                                  ? 'bg-[#14453d] hover:bg-[#1b5e53] border-[#5eead4] text-[#ecfdf5] cursor-pointer'
                                  : 'bg-[#121618] border-[#263238] text-[#475569] cursor-not-allowed'
                              }`}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="md:col-span-5 bg-[#121719] border border-[#2a4347] p-3 flex flex-col justify-between gap-2 text-xs">
                    <div className="flex flex-col gap-1.5">
                      <div className="text-[10px] font-display font-bold tracking-[0.16em] uppercase text-[#67e8f9] border-b border-[#243d42] pb-1">
                        DỰ KIẾN SAU TẨY TỦY
                      </div>
                      {[
                        {
                          label: 'Sinh Lực',
                          a: `${currentSheet.maxHp}`,
                          b: `${draftSheet.maxHp}`,
                        },
                        {
                          label: 'Thể Lực',
                          a: `${currentSheet.maxStamina}`,
                          b: `${draftSheet.maxStamina}`,
                        },
                        {
                          label: 'Linh Lực',
                          a: `${currentSheet.maxMana}`,
                          b: `${draftSheet.maxMana}`,
                        },
                        {
                          label: 'Hồi Linh Lực',
                          a: `${currentSheet.linhLucRegenPerSec.toFixed(1)}/s`,
                          b: `${draftSheet.linhLucRegenPerSec.toFixed(1)}/s`,
                        },
                        {
                          label: 'Công Vật Lý',
                          a: `${currentSheet.physicalAttack}`,
                          b: `${draftSheet.physicalAttack}`,
                        },
                        {
                          label: 'Công Phép Thuật',
                          a: `${currentSheet.spellAttack}`,
                          b: `${draftSheet.spellAttack}`,
                        },
                        {
                          label: 'Ô Phép Thuật',
                          a: `${currentSheet.spellSlots}/${MAX_SPELL_SLOTS}`,
                          b: `${draftSheet.spellSlots}/${MAX_SPELL_SLOTS}`,
                        },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center justify-between">
                          <span className="text-[#94b8bd]">{row.label}</span>
                          <span className="font-mono-num font-bold text-[#e2f5f7]">
                            {row.a === row.b ? (
                              row.a
                            ) : (
                              <>
                                <span className="text-[#94a3b8]">{row.a}</span>
                                <span className="text-[#fde047]"> → {row.b}</span>
                              </>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={!canConfirmRespec}
                      onClick={() => {
                        if (onRespecAttributes(draftStats)) {
                          setShowRespec(false);
                        }
                      }}
                      className={`w-full py-2 px-3 border text-xs font-display font-bold tracking-wider transition-colors ${
                        canConfirmRespec
                          ? 'bg-[#0f5c52] hover:bg-[#14786b] border-[#5eead4] text-[#f0fdfa] cursor-pointer'
                          : 'bg-[#14191b] border-[#2d3b3e] text-[#64748b] cursor-not-allowed'
                      }`}
                    >
                      {pearlCount <= 0
                        ? 'Cần 1x Linh Châu Hoán Cốt'
                        : remainingPoints > 0
                          ? `Còn ${remainingPoints} Điểm Chưa Cộng`
                          : !hasDraftChanges
                            ? 'Chưa Thay Đổi Chỉ Số'
                            : 'Xác Nhận Tẩy Tủy Hoán Cốt'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Two One-Time Relics Offered by Bảo Quyên */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Linh Châu Hoán Cốt */}
              <div className="p-3 bg-[#121a1c] border border-[#3a6c73] flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-0.5 bg-[#0c1214] border border-[#5eead4] shrink-0">
                    <ItemPreviewCanvas itemId="linh_chau_hoan_cot" size={50} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[#99f6e4] truncate">
                      {LINH_CHAU_HOAN_COT_DEFINITION.name}
                    </div>
                    <p className="text-[11px] text-[#b4d3d9] italic mt-0.5 leading-snug">
                      {LINH_CHAU_HOAN_COT_DEFINITION.description}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-1">
                  {pearlBought ? (
                    <span className="font-mono-num text-[11px] font-bold text-[#86efac]">
                      Đã Thỉnh
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={inventory.honPhach < BAO_QUYEN_RESPEC_PEARL_COST}
                      onClick={onBuyRespecPearl}
                      className={`px-3 py-1.5 border text-xs font-display font-bold whitespace-nowrap transition-colors ${
                        inventory.honPhach >= BAO_QUYEN_RESPEC_PEARL_COST
                          ? 'bg-[#134e5e] hover:bg-[#1a687d] border-[#67e8f9] text-[#ecfeff] cursor-pointer'
                          : 'bg-[#121618] border-[#334155] text-[#64748b] cursor-not-allowed'
                      }`}
                    >
                      Thỉnh · {BAO_QUYEN_RESPEC_PEARL_COST} Hồn
                    </button>
                  )}
                </div>
              </div>

              {/* Mảnh Khắc Phù */}
              <div className="p-3 bg-[#191510] border border-[#8a6836] flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-0.5 bg-[#100d0a] border border-[#e6be5c] shrink-0">
                    <ItemPreviewCanvas itemId="manh_khac_phu" size={50} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-[#fde68a] truncate">
                        {MANH_KHAC_PHU_DEFINITION.name}
                      </span>
                      <span className="font-mono-num text-[10px] text-[#cbd5e1] shrink-0">
                        ({currentSpellSlots}/{MAX_SPELL_SLOTS} Ô)
                      </span>
                    </div>
                    <p className="text-[11px] text-[#cbbba2] italic mt-0.5 leading-snug">
                      {MANH_KHAC_PHU_DEFINITION.description}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-1.5">
                  {!relicBought ? (
                    <button
                      type="button"
                      disabled={inventory.honPhach < BAO_QUYEN_SPELL_SLOT_COST}
                      onClick={onBuySpellSlotUpgrade}
                      className={`px-3 py-1.5 border text-xs font-display font-bold whitespace-nowrap transition-colors ${
                        inventory.honPhach >= BAO_QUYEN_SPELL_SLOT_COST
                          ? 'bg-[#5c3e18] hover:bg-[#785120] border-[#e6be5c] text-[#fef3c7] cursor-pointer'
                          : 'bg-[#16120e] border-[#3a2e24] text-[#6d6054] cursor-not-allowed'
                      }`}
                    >
                      Thỉnh · {BAO_QUYEN_SPELL_SLOT_COST} Hồn
                    </button>
                  ) : (
                    <span className="font-mono-num text-[11px] font-bold text-[#9ce0ad]">
                      Đã Thỉnh
                    </span>
                  )}
                  {relicCount > 0 && currentSpellSlots < MAX_SPELL_SLOTS && (
                    <button
                      type="button"
                      onClick={onUpgradeSpellSlot}
                      className="px-2.5 py-1 bg-[#14532d] hover:bg-[#166534] border border-[#86efac] text-[11px] font-display font-bold text-[#ecfdf5] cursor-pointer whitespace-nowrap"
                    >
                      Khai Ấn Mở Ô (+1)
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Lò Đan Sa — Tinh Luyện Đan Dược Đạo Gia */}
          <section className="flex flex-col gap-3 mb-5">
            <div className="pb-1.5 border-b border-[#4d3c2b]">
              <h3 className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[#f5c762]">
                LÒ ĐAN SA · TINH LUYỆN LINH ĐAN TỪ THẢO DƯỢC
              </h3>
              <p className="text-[11px] text-[#bda98e] mt-0.5">
                Mật phương từ Bình Đan Sa của đạo sĩ Khắc Minh, luyện thảo dược thành linh đan dưỡng mạch và tẩy trừ chướng khí.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BAO_QUYEN_ALCHEMY_ORDER.map((id) => {
                const def = CONSUMABLE_DEFINITIONS[id];
                const owned = inventory.consumables[id] ?? 0;
                const mainHerb = HERB_DEFINITIONS[def.herbCost.herbId];
                const mainOwned = inventory.herbs[def.herbCost.herbId] ?? 0;
                const extraCosts = def.extraHerbCosts ?? [];
                const hasAllHerbs =
                  mainOwned >= def.herbCost.qty &&
                  extraCosts.every((c) => (inventory.herbs[c.herbId] ?? 0) >= c.qty);
                const canCraft = hasAllHerbs && inventory.honPhach >= def.soulCost;

                return (
                  <div
                    key={id}
                    className="p-3.5 bg-[#151210] border border-[#6e5236] flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-0.5 bg-[#0e0c0a] border border-[#9e733b] shrink-0">
                        <ItemPreviewCanvas itemId={id} size={56} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display font-bold text-sm"
                            style={{ color: def.accent }}
                          >
                            {def.name}
                          </span>
                          <span className="font-mono-num text-[11px] text-[#cbb89e] shrink-0">
                            Đang có: <strong className="text-[#f5e7d0]">{owned}</strong>
                          </span>
                        </div>
                        <p className="text-[11px] text-[#e2d4be] mt-1 leading-snug">
                          {def.shortEffect}.
                        </p>
                        <p className="text-[11px] text-[#a99882] italic mt-1 leading-relaxed">
                          {def.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#36291e]">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                        <span
                          className={`font-mono-num ${
                            mainOwned >= def.herbCost.qty ? 'text-[#9ce0ad]' : 'text-[#ff8a8a]'
                          }`}
                        >
                          {mainHerb.name}: {mainOwned}/{def.herbCost.qty}
                        </span>
                        {extraCosts.map((ec) => {
                          const eDef = HERB_DEFINITIONS[ec.herbId];
                          const eOwned = inventory.herbs[ec.herbId] ?? 0;
                          return (
                            <span
                              key={ec.herbId}
                              className={`font-mono-num ${
                                eOwned >= ec.qty ? 'text-[#9ce0ad]' : 'text-[#ff8a8a]'
                              }`}
                            >
                              {eDef.name}: {eOwned}/{ec.qty}
                            </span>
                          );
                        })}
                        <span
                          className={`font-mono-num ${
                            inventory.honPhach >= def.soulCost ? 'text-[#f5c762]' : 'text-[#ff8a8a]'
                          }`}
                        >
                          {def.soulCost} Hồn
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={!canCraft}
                        onClick={() => onCraftConsumable(id)}
                        className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                          canCraft
                            ? 'bg-[#19544d] hover:bg-[#227067] border-[#78f2df] text-[#f0fffd] cursor-pointer'
                            : 'bg-[#13100e] border-[#3a2e25] text-[#6d6054] cursor-not-allowed'
                        }`}
                      >
                        Luyện Đan
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: Ban Phúc Tĩnh Hỏa & Đạo Phù Thanh Tâm */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 bg-[#101c1f] border border-[#3d7b85] flex flex-col justify-between gap-3">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#67e8f9]">
                  ĐẠO PHÁP HỘ THÂN · MIỄN PHÍ
                </div>
                <h4 className="font-display font-bold text-sm text-[#e8fdff] mt-0.5">
                  Ban Phúc Thanh Tâm Tĩnh Hỏa
                </h4>
                <p className="text-[11px] text-[#b4d3d9] italic mt-1 leading-relaxed">
                  Bảo Quyên niệm chú thanh tâm tẩy sạch hơi nóng thiêu đốt, chướng độc Hắc Thủy và kết màn chân khí Tĩnh Hỏa che chở thân thể trước khi xuất hành.
                </p>
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={onReceiveBlessing}
                  className="px-3.5 py-1.5 bg-[#134e5e] hover:bg-[#1a687d] border border-[#67e8f9] text-xs font-display font-bold tracking-wider text-[#ecfeff] cursor-pointer transition-colors"
                >
                  Thọ Phúc Tĩnh Hỏa
                </button>
              </div>
            </div>

            <div className="p-3.5 bg-[#151412] border border-[#6b5036] flex items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-0.5 bg-[#0d0c0b] border border-[#67e8f9] shrink-0">
                  <ItemPreviewCanvas itemId="thanh_tam_tinh_hoa_chu" size={50} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5c762]">
                      ĐẠO PHÙ SƠN MÔN
                    </span>
                    <span
                      className={`font-mono-num text-[10px] font-bold ${
                        tinhHoaReq.ok ? 'text-[#9ce0ad]' : 'text-[#ff6b6b]'
                      }`}
                    >
                      YC Linh Căn {tinhHoaDef.reqInt}
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm text-[#a5f3fc] truncate">
                    {tinhHoaDef.name}
                  </div>
                  <p className="text-[11px] text-[#c4b49c] italic mt-0.5 leading-snug">
                    {tinhHoaDef.description}
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                {!hasTinhHoaSpell ? (
                  <button
                    type="button"
                    onClick={onReceiveBlessing}
                    className="px-3 py-1.5 bg-[#6e1a21] hover:bg-[#8c232b] border border-[#e0b865] text-xs font-display font-bold text-[#fff4db] cursor-pointer whitespace-nowrap"
                  >
                    Lĩnh Hội
                  </button>
                ) : isTinhHoaEquipped ? (
                  <span className="font-mono-num text-xs font-bold text-[#9ce0ad]">Đang Trang Bị</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onEquipSpell('thanh_tam_tinh_hoa_chu')}
                    className="px-3 py-1.5 bg-[#19544d] hover:bg-[#227067] border border-[#78f2df] text-xs font-display font-bold text-[#f0fffd] cursor-pointer whitespace-nowrap"
                  >
                    Trang Bị
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Bamboo Scroll Roller */}
        <div className="bamboo-roller h-4 w-[102%] -ml-[1%] border border-[#1d2b2b] relative flex items-center justify-between px-3">
          <span className="w-3 h-5 bg-[#c96f44] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-5 bg-[#c96f44] border border-[#24160b]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

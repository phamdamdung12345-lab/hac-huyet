import React, { useEffect } from 'react';
import {
  ARMOR_DEFINITIONS,
  CONSUMABLE_DEFINITIONS,
  FERRYMAN_PRICES,
  getDynamicFerrymanGreeting,
  HERB_DEFINITIONS,
} from '../game/constants';
import { FerrymanGoodId } from '../game/rules';
import { ArmorId, InventoryState, WorldState } from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

interface FerrymanModalProps {
  inventory: InventoryState;
  worldState?: WorldState;
  onBuyGood: (goodId: FerrymanGoodId) => boolean;
  onEquipArmor: (armorId: ArmorId) => boolean;
  onClose: () => void;
}

export const FerrymanModal: React.FC<FerrymanModalProps> = ({
  inventory,
  worldState,
  onBuyGood,
  onEquipArmor,
  onClose,
}) => {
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

  const antidoteDef = CONSUMABLE_DEFINITIONS.dan_giai_doc_hac_thuy;
  const orchidDef = HERB_DEFINITIONS.hoa_u_lan;
  const armorDef = ARMOR_DEFINITIONS.giap_vay_giao_long;

  const antidoteOwned = inventory.consumables.dan_giai_doc_hac_thuy ?? 0;
  const orchidOwned = inventory.herbs.hoa_u_lan ?? 0;
  const armorOwned = inventory.ownedArmors.includes('giap_vay_giao_long');
  const armorEquipped = inventory.equippedArmor === 'giap_vay_giao_long';

  const canBuyAntidote = inventory.honPhach >= FERRYMAN_PRICES.dan_giai_doc_hac_thuy;
  const canBuyOrchid = inventory.honPhach >= FERRYMAN_PRICES.hoa_u_lan;
  const canBuyArmor = !armorOwned && inventory.honPhach >= FERRYMAN_PRICES.giap_vay_giao_long;

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#060c0e]/86"
      role="dialog"
      aria-modal="true"
      aria-label="Mạn Thuyền Lão Lái Đò Mù — Bến Đò Sương Mù"
      data-testid="ferryman-modal"
    >
      <div className="w-full max-w-3xl max-h-[96dvh] flex flex-col">
        {/* Top Bamboo Scroll Roller */}
        <div className="bamboo-roller h-3 sm:h-4 w-[102%] -ml-[1%] border border-[#1a2422] relative flex items-center justify-between px-3 shrink-0">
          <span className="w-3 h-4 sm:h-5 bg-[#4ba89b] border border-[#162624]" aria-hidden="true" />
          <span className="w-3 h-4 sm:h-5 bg-[#4ba89b] border border-[#162624]" aria-hidden="true" />
        </div>

        {/* Main Merchant Scroll Body */}
        <div className="bamboo-scroll-bg pixel-frame px-3.5 py-3 sm:px-5 sm:py-4 md:px-7 md:py-5 max-h-[86dvh] overflow-y-auto bronze-scroll mobile-modal-scroll">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-[#3a5c57] pb-2.5 sm:pb-3 mb-3 sm:mb-4">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#7ae6d5]">
                BẾN ĐÒ SƯƠNG MÙ · CÁNH ĐỒNG TRẦM THỦY
              </div>
              <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-[0.1em] text-[#e8f5f1] mt-0.5">
                LÃO LÁI ĐÒ MÙ — BUÔN BÁN HẮC THỦY
              </h2>
              <p className="text-xs text-[#a9c7c2] mt-0.5 italic">
                &ldquo;{getDynamicFerrymanGreeting(worldState)}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 bg-[#1a2e2d] hover:bg-[#254240] border border-[#65b5a8] text-xs font-semibold text-[#e8f7f4] cursor-pointer whitespace-nowrap shrink-0"
            >
              Rời Mạn Thuyền [Esc]
            </button>
          </div>

          {/* Soul Balance Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 p-2.5 bg-[#0f1a1a] border border-[#3a5c57] text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#a5c2bd]">Hồn Phách mang theo:</span>
              <span className="font-mono-num font-bold text-sm text-[#f5c762]">
                {inventory.honPhach}
              </span>
            </div>
            <span className="text-[11px] text-[#8eb5ae]">
              Trao đổi vật phẩm kháng độc &amp; giáp thủy chiến của thủy quân xưa
            </span>
          </div>

          {/* 3 Goods List */}
          <div className="flex flex-col gap-3">
            {/* Good 1: Đan Giải Độc Hắc Thủy */}
            <div className="p-3.5 bg-[#121c1c] border border-[#3f6963] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="p-0.5 bg-[#0c1414] border border-[#5bb8aa] shrink-0">
                  <ItemPreviewCanvas itemId="dan_giai_doc_hac_thuy" size={56} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-[#7ef2e2]">
                      {antidoteDef.name}
                    </span>
                    <span className="font-mono-num text-[11px] text-[#b4d6d0]">
                      (Đang có: x{antidoteOwned})
                    </span>
                  </div>
                  <div className="text-[11px] text-[#d6ebe7] mt-0.5">
                    {antidoteDef.shortEffect}
                  </div>
                  <p className="text-[11px] text-[#9ab8b3] italic mt-1 leading-snug">
                    {antidoteDef.description}
                  </p>
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                  {FERRYMAN_PRICES.dan_giai_doc_hac_thuy} Hồn Phách
                </span>
                <button
                  type="button"
                  disabled={!canBuyAntidote}
                  onClick={() => onBuyGood('dan_giai_doc_hac_thuy')}
                  className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                    canBuyAntidote
                      ? 'bg-[#1f5951] hover:bg-[#2a756b] border-[#82f0df] text-[#f0fffd] cursor-pointer'
                      : 'bg-[#121717] border-[#2e3d3b] text-[#667875] cursor-not-allowed'
                  }`}
                >
                  Mua x1
                </button>
              </div>
            </div>

            {/* Good 2: Hoa U Lan */}
            <div className="p-3.5 bg-[#121c1c] border border-[#3f6963] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="p-0.5 bg-[#0c1414] border border-[#5ba3cc] shrink-0">
                  <ItemPreviewCanvas itemId="hoa_u_lan" size={56} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-[#9ce0ff]">
                      {orchidDef.name}
                    </span>
                    <span className="font-mono-num text-[11px] text-[#b4d6d0]">
                      (Đang có: x{orchidOwned})
                    </span>
                  </div>
                  <div className="text-[11px] text-[#d6ebe7] mt-0.5">
                    Dược liệu quý · {orchidDef.shortEffect}
                  </div>
                  <p className="text-[11px] text-[#9ab8b3] italic mt-1 leading-snug">
                    {orchidDef.description}
                  </p>
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                  {FERRYMAN_PRICES.hoa_u_lan} Hồn Phách
                </span>
                <button
                  type="button"
                  disabled={!canBuyOrchid}
                  onClick={() => onBuyGood('hoa_u_lan')}
                  className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                    canBuyOrchid
                      ? 'bg-[#1f4d66] hover:bg-[#2a6787] border-[#94dbff] text-[#f0faff] cursor-pointer'
                      : 'bg-[#121717] border-[#2e3d3b] text-[#667875] cursor-not-allowed'
                  }`}
                >
                  Mua x1
                </button>
              </div>
            </div>

            {/* Good 3: Giáp Vảy Giao Long (Unique Light Armor) */}
            <div className="p-3.5 bg-[#142221] border-2 border-[#59a69a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="p-0.5 bg-[#0c1414] border border-[#e0b865] shrink-0">
                  <ItemPreviewCanvas itemId="giap_vay_giao_long" size={62} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold text-base text-[#8ef7e6]">
                      {armorDef.name}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-[#193b37] border border-[#5fc9b8] text-[#b8fff4]">
                      Giáp Nhẹ · Hộ Thể Kháng Hắc Thủy
                    </span>
                  </div>
                  <div className="text-[11px] text-[#d6ebe7] mt-1 leading-snug">
                    <span className="font-mono-num text-[#9ce0ad]">
                      YC Bền Bỉ {armorDef.enduranceRequired}
                    </span>{' '}
                    · {armorDef.description}
                  </div>
                  <p className="text-[11px] text-[#b0ccc7] italic mt-1 leading-snug">
                    {armorDef.lore}
                  </p>
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                  {armorOwned ? 'Đã Sở Hữu' : `${FERRYMAN_PRICES.giap_vay_giao_long} Hồn Phách`}
                </span>
                {armorOwned ? (
                  armorEquipped ? (
                    <span className="font-mono-num text-xs font-bold text-[#9ce0ad]">
                      Đang Mặc
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onEquipArmor('giap_vay_giao_long')}
                      className="px-3.5 py-1.5 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer whitespace-nowrap"
                    >
                      Trang Bị Ngay
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    disabled={!canBuyArmor}
                    onClick={() => onBuyGood('giap_vay_giao_long')}
                    className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                      canBuyArmor
                        ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                        : 'bg-[#121717] border-[#2e3d3b] text-[#667875] cursor-not-allowed'
                    }`}
                  >
                    Mua Giáp ({FERRYMAN_PRICES.giap_vay_giao_long})
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bamboo Scroll Roller */}
        <div className="bamboo-roller h-4 w-[102%] -ml-[1%] border border-[#1a2422] relative flex items-center justify-between px-3">
          <span className="w-3 h-5 bg-[#4ba89b] border border-[#162624]" aria-hidden="true" />
          <span className="w-3 h-5 bg-[#4ba89b] border border-[#162624]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

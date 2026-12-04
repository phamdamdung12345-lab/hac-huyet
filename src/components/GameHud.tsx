import React from 'react';
import {
  ARMOR_DEFINITIONS,
  BASE_MAX_HP,
  BASE_MAX_MANA,
  BASE_MAX_STAMINA,
  CONSUMABLE_DEFINITIONS,
  HAC_THUY_DAMAGE_PER_SEC,
  HERB_DEFINITIONS,
  RANGED_WEAPON_DEFINITIONS,
  SPELL_DEFINITIONS,
  WEAPON_DEFINITIONS,
} from '../game/constants';
import {
  computeHacThuyEffects,
  getItemUpgradeLevel,
  getOwnedConsumables,
  getScaledHudBarWidth,
  getSpellSlotLimit,
  hasEquippedRing,
  meetsSpellRequirements,
  meetsWeaponRequirements,
  syncEquippedSpells,
} from '../game/rules';
import { getDetailedItemIconDataUrl } from '../game/assets/itemIcons';
import { HudSnapshot } from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

interface GameHudProps {
  hud: HudSnapshot;
  isMobileDevice?: boolean;
  showTouchControls?: boolean;
  onToggleTouchControls?: () => void;
  onToggleInventory: () => void;
  onToggleMute: () => void;
  onCycleBgmVolume: () => void;
  onTogglePause: () => void;
  onAdvanceDialogue: () => void;
  onDismissDialogue: () => void;
  onSelectDialogueChoice?: (choiceId: string) => void;
  onDrinkGourd?: () => void;
  onUseActiveQuickItem: () => void;
  onCycleQuickItem: () => void;
  onFireFlintlock?: () => void;
  onCastSpell?: () => void;
  onCycleSpell?: () => void;
  onExitMemoryRematch?: () => void;
  onDismissPickupBanner?: () => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  hud,
  isMobileDevice = false,
  showTouchControls = false,
  onToggleTouchControls,
  onToggleInventory,
  onToggleMute,
  onCycleBgmVolume,
  onTogglePause,
  onAdvanceDialogue,
  onDismissDialogue,
  onSelectDialogueChoice,
  onDrinkGourd,
  onUseActiveQuickItem,
  onCycleQuickItem,
  onFireFlintlock,
  onCastSpell,
  onCycleSpell,
  onExitMemoryRematch,
  onDismissPickupBanner,
}) => {
  const hpPct = Math.max(0, Math.min(100, (hud.hp / Math.max(1, hud.maxHp)) * 100));
  const stamPct = Math.max(0, Math.min(100, (hud.stamina / Math.max(1, hud.maxStamina)) * 100));
  const manaPct = Math.max(0, Math.min(100, (hud.mana / Math.max(1, hud.maxMana)) * 100));
  const posturePct = Math.max(0, Math.min(100, (hud.posture / Math.max(1, hud.maxPosture)) * 100));
  const tramLuanPct = Math.max(
    0,
    Math.min(100, (hud.tramLuan / Math.max(1, hud.maxTramLuan)) * 100),
  );
  const bgmPct = hud.bgmMuted || hud.muted ? 0 : Math.round(hud.bgmVolume * 100);

  const hpBarWidth = getScaledHudBarWidth(hud.maxHp, BASE_MAX_HP, 210, 440);
  const stamBarWidth = getScaledHudBarWidth(hud.maxStamina, BASE_MAX_STAMINA, 185, 380);
  const manaBarWidth = getScaledHudBarWidth(hud.maxMana, BASE_MAX_MANA, 165, 340);

  const ownedConsumables = getOwnedConsumables(hud.inventory.consumables);
  const activeConsumableId =
    hud.selectedConsumable && (hud.inventory.consumables[hud.selectedConsumable] ?? 0) > 0
      ? hud.selectedConsumable
      : ownedConsumables[0] ?? null;
  const activeConsumableDef = activeConsumableId
    ? CONSUMABLE_DEFINITIONS[activeConsumableId]
    : null;
  const activeConsumableQty = activeConsumableId
    ? hud.inventory.consumables[activeConsumableId] ?? 0
    : 0;
  const equippedWeaponId = hud.inventory.equippedWeapon ?? 'huyet_linh_dao';
  const equippedWeaponDef = WEAPON_DEFINITIONS[equippedWeaponId];
  const equippedWeaponLevel = getItemUpgradeLevel(hud.inventory, equippedWeaponId);
  const weaponReqMet = meetsWeaponRequirements(equippedWeaponId, hud.inventory.attributes).ok;
  const ownedRangedWeapons =
    hud.inventory.ownedRangedWeapons ?? (hud.inventory.hasSungHoaMai ? ['sung_hoa_mai'] : []);
  const equippedRangedId = hud.inventory.equippedRanged ?? (ownedRangedWeapons[0] ?? null);
  const equippedRangedDef = equippedRangedId ? RANGED_WEAPON_DEFINITIONS[equippedRangedId] : null;
  const ownedSpells =
    hud.inventory.ownedSpells ?? (hud.inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : []);
  const spellSlotUpgrades = hud.inventory.spellSlotUpgrades ?? 0;
  const spellSlotLimit = getSpellSlotLimit(
    hud.inventory.attributes.intelligence,
    spellSlotUpgrades,
  );
  const syncedSpells = syncEquippedSpells({
    ownedSpells,
    equippedSpells: hud.inventory.equippedSpells,
    equippedSpell: hud.inventory.equippedSpell,
    intelligence: hud.inventory.attributes.intelligence,
    spellSlotUpgrades,
  });
  const equippedSpellId = syncedSpells.equippedSpell;
  const equippedSpellsList = syncedSpells.equippedSpells;
  const equippedSpellDef = equippedSpellId ? SPELL_DEFINITIONS[equippedSpellId] : null;
  const spellReqMet = equippedSpellId
    ? meetsSpellRequirements(equippedSpellId, hud.inventory.attributes).ok
    : true;
  const activeSpellSlotIdx = equippedSpellId ? equippedSpellsList.indexOf(equippedSpellId) : -1;

  const isTouchUi = showTouchControls || isMobileDevice;
  const compactHud = isMobileDevice || showTouchControls;
  const mobileHpBarWidth = compactHud ? Math.round(hpBarWidth * 0.58) : hpBarWidth;
  const mobileStamBarWidth = compactHud ? Math.round(stamBarWidth * 0.58) : stamBarWidth;
  const mobileManaBarWidth = compactHud ? Math.round(manaBarWidth * 0.58) : manaBarWidth;

  return (
    <div
      className={`fixed inset-0 z-10 pointer-events-none flex flex-col justify-between ${
        compactHud ? 'p-1' : 'p-4 md:p-5'
      }`}
      style={
        isTouchUi
          ? {
              paddingLeft: 'max(6px, env(safe-area-inset-left))',
              paddingRight: 'max(6px, env(safe-area-inset-right))',
              paddingTop: 'max(4px, env(safe-area-inset-top))',
            }
          : undefined
      }
    >
      {/* Quên Lãng (Memory Loss) Blurred Jade Screen-Edge Overlay */}
      {hud.quenLangTimer > 0 && (
        <div
          className="fixed inset-0 pointer-events-none z-0"
          aria-hidden="true"
          style={{
            boxShadow: 'inset 0 0 92px 26px rgba(32, 168, 122, 0.42)',
            backdropFilter: 'blur(2.5px)',
            WebkitBackdropFilter: 'blur(2.5px)',
            maskImage:
              'radial-gradient(ellipse 68% 64% at 50% 50%, transparent 45%, rgba(0,0,0,0.88) 88%, #000 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 64% at 50% 50%, transparent 45%, rgba(0,0,0,0.88) 88%, #000 100%)',
          }}
        />
      )}

      {/* Ăn Mòn Hắc Thủy Corrosive Black-Teal Screen-Edge Vignette */}
      {hud.inHacThuy && (hud.hacThuyResistTimer ?? 0) <= 0 && (
        <div
          className="fixed inset-0 pointer-events-none z-0"
          aria-hidden="true"
          style={{
            boxShadow: 'inset 0 0 88px 24px rgba(24, 96, 92, 0.52)',
          }}
        />
      )}

      {/* Bãi Than Hồng Smoldering Scorch Screen-Edge Vignette */}
      {hud.inAshBed && (
        <div
          className="fixed inset-0 pointer-events-none z-0"
          aria-hidden="true"
          style={{
            boxShadow: 'inset 0 0 76px 20px rgba(194, 65, 12, 0.42)',
          }}
        />
      )}

      {/* TOP ROW: Left Vitals | Center Elite/Boss Bar | Right Zone & Utility Controls */}
      <div className={`relative z-10 flex items-start justify-between ${compactHud ? 'gap-2' : 'gap-4'}`}>
        {/* Top-Left Vitals, Gourd & Alchemy Quick-Slot Cluster */}
        <div className={`flex items-start ${compactHud ? 'gap-2' : 'gap-3'}`}>
          {/* Bình Hồ Lô SVG Socket + Tappable Quick-Item & Spell Slots */}
          <div className={`flex items-start ${compactHud ? 'gap-1' : 'gap-1.5'} pointer-events-auto mobile-touch-surface`}>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onDrinkGourd?.();
              }}
              title="Uống Bình Hồ Lô [R]"
              className={`relative flex flex-col items-center justify-center ${
                compactHud
                  ? 'w-9 h-10 min-w-[36px] min-h-[40px]'
                  : 'w-14 h-16 min-w-[52px] min-h-[60px]'
              } bg-[#181210]/92 border-2 shadow-[0_4px_12px_rgba(0,0,0,0.85)] shrink-0 transition-transform active:scale-95 cursor-pointer ${
                isTouchUi
                  ? hud.gourdCharges > 0
                    ? 'border-[#d4a248] ring-1 ring-[#f5c762]/35 hover:bg-[#291e17]'
                    : 'border-[#594433] opacity-80'
                  : 'border-[#6e5236] hover:border-[#a87e44]'
              }`}
              aria-label={`Uống Bình Hồ Lô, còn ${hud.gourdCharges} trên ${hud.maxGourdCharges} ngụm`}
            >
              <svg
                viewBox="0 0 32 36"
                className={compactHud ? 'w-5 h-6' : 'w-8 h-9'}
                aria-hidden="true"
              >
                {/* Cork & top bulb */}
                <rect x="13" y="2" width="6" height="4" fill="#c9973e" />
                <circle cx="16" cy="11" r="5" fill="#7a4e26" stroke="#1a110b" strokeWidth="1.5" />
                {/* Lower bulb */}
                <circle cx="16" cy="24" r="9" fill="#8f5c2d" stroke="#1a110b" strokeWidth="1.5" />
                {/* Crimson tie ribbon */}
                <rect x="11" y="15" width="10" height="2.5" fill="#b8202a" />
                {/* Liquid sheen if charges > 0 */}
                {hud.gourdCharges > 0 && (
                  <path d="M10 24 A6 6 0 0 0 22 24 Z" fill="#c92a2a" opacity="0.85" />
                )}
              </svg>
              <div className="flex items-baseline gap-1 -mt-0.5">
                <span className={`font-mono-num font-bold text-[#f5e6cf] ${compactHud ? 'text-[10px]' : 'text-xs'}`}>
                  {hud.gourdCharges}/{hud.maxGourdCharges}
                </span>
                {!isTouchUi && <span className="font-mono-num text-[10px] text-[#c9973e]">[R]</span>}
              </div>
            </button>

            {/* Single Dark Souls-Style Active Quick-Item Belt Slot ([1] Use / [2] Cycle) */}
            <div className="flex flex-col gap-0.5 shrink-0" data-testid="alchemy-quick-slots">
              <button
                key={`${activeConsumableId ?? 'empty'}-${hud.quickSlotSwapSeq}`}
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onUseActiveQuickItem();
                }}
                title={
                  activeConsumableDef
                    ? `${activeConsumableDef.name} — [1] Dùng · [2] Đổi vật phẩm`
                    : 'Ngăn Vật Phẩm Bỏ Túi (Trống)'
                }
                aria-label={
                  activeConsumableDef
                    ? `${activeConsumableDef.name} còn ${activeConsumableQty}, phím 1 để dùng`
                    : 'Ngăn vật phẩm bỏ túi trống'
                }
                className={`relative ${
                  compactHud
                    ? 'w-9 h-10 min-w-[36px] min-h-[40px] py-0.5 px-0.5'
                    : 'w-14 h-16 min-w-[52px] min-h-[60px] py-1 px-1'
                } flex flex-col items-center justify-between border-2 shadow-[0_4px_12px_rgba(0,0,0,0.85)] transition-all duration-150 active:scale-95 ${
                  activeConsumableId
                    ? isTouchUi
                      ? 'bg-[#1a1310]/94 hover:bg-[#2a1f18] border-[#d4a248] ring-1 ring-[#f5c762]/30 text-[#f5e6cf] cursor-pointer'
                      : 'bg-[#1a1310]/94 hover:bg-[#2a1f18] border-[#a87e44] text-[#f5e6cf] cursor-pointer'
                    : 'bg-[#120e0c]/82 border-[#47382b] text-[#7a6d60] cursor-default'
                }`}
              >
                <div className="w-full flex items-center justify-between leading-none px-0.5">
                  <span className={`font-mono-num font-bold text-[#f5c762] ${compactHud ? 'text-[7.5px]' : 'text-[9px]'}`}>
                    [1]
                  </span>
                  {activeConsumableId && (
                    <span className={`font-mono-num font-bold text-[#fff2d6] ${compactHud ? 'text-[8px]' : 'text-[10px]'}`}>
                      x{activeConsumableQty}
                    </span>
                  )}
                </div>
                {activeConsumableId ? (
                  <img
                    src={getDetailedItemIconDataUrl(activeConsumableId)}
                    alt={activeConsumableDef?.name ?? ''}
                    width={compactHud ? 22 : 32}
                    height={compactHud ? 22 : 32}
                    className={compactHud ? 'w-[22px] h-[22px] block shrink-0' : 'w-8 h-8 block shrink-0'}
                    style={{ imageRendering: 'pixelated' }}
                  />
                ) : (
                  <span className={`${compactHud ? 'text-[8px]' : 'text-[10px]'} text-[#75675a] my-auto`}>
                    Trống
                  </span>
                )}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onCycleQuickItem();
                }}
                title="Đổi vật phẩm nhanh [2]"
                aria-label="Đổi vật phẩm bỏ túi bằng phím 2"
                className={`${
                  compactHud
                    ? 'w-9 min-h-[22px] text-[7.5px] gap-0.5'
                    : 'w-14 h-5 text-[9px] gap-1'
                } flex items-center justify-center border font-mono-num font-bold leading-none transition-colors active:scale-95 shadow-[0_2px_6px_rgba(0,0,0,0.85)] ${
                  ownedConsumables.length > 1
                    ? 'bg-[#1b1410]/94 hover:bg-[#2d2118] border-[#a87e44] text-[#f5c762] cursor-pointer'
                    : 'bg-[#120e0c]/75 border-[#382b22] text-[#7a6d60] cursor-default'
                }`}
              >
                <span>[2]</span>
                <span>Đổi</span>
              </button>
            </div>

            {/* Active Spell Memory Slot Box ([3] Thi Triển Phép · [4] Đổi Phép) */}
            {equippedSpellId && equippedSpellDef && (
              <div className="flex flex-col gap-0.5 shrink-0" data-testid="spell-quick-slot">
                <button
                  key={`${equippedSpellId}-${hud.spellSwapSeq ?? 0}`}
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onCastSpell?.();
                  }}
                  title={`${equippedSpellDef.name} (${equippedSpellDef.manaCost} Linh Lực) — [3] Thi Triển Phép · [4] Đổi Phép`}
                  aria-label={`${equippedSpellDef.name}, phím 3 thi triển phép`}
                  className={`relative ${
                    compactHud
                      ? 'w-9 h-10 min-w-[36px] min-h-[40px] py-0.5 px-0.5'
                      : 'w-14 h-16 min-w-[52px] min-h-[60px] py-1 px-1'
                  } flex flex-col items-center justify-between border-2 shadow-[0_4px_12px_rgba(0,0,0,0.85)] transition-all duration-150 active:scale-95 ${
                    !spellReqMet
                      ? 'bg-[#260e10]/92 border-[#dc2626] text-[#fca5a5] cursor-pointer'
                      : hud.spellCooldown > 0 || hud.mana < equippedSpellDef.manaCost
                        ? 'bg-[#17100e]/88 border-[#5c392d] text-[#9e8a80] cursor-pointer'
                        : isTouchUi
                          ? 'bg-[#25120e]/95 hover:bg-[#381b14] border-[#f0803c] ring-1 ring-[#ffaa5c]/35 text-[#fff2d6] cursor-pointer'
                          : 'bg-[#25120e]/95 hover:bg-[#381b14] border-[#d96b32] text-[#fff2d6] cursor-pointer'
                  }`}
                >
                  <div className="w-full flex items-center justify-between leading-none px-0.5">
                    <span className={`font-mono-num font-bold ${!spellReqMet ? 'text-[#ff6b6b]' : 'text-[#ffaa5c]'} ${compactHud ? 'text-[7.5px]' : 'text-[9px]'}`}>
                      [3]
                    </span>
                    <span className={`font-mono-num font-bold ${!spellReqMet ? 'text-[#ff6b6b]' : 'text-[#9ac8f0]'} ${compactHud ? 'text-[7.5px]' : 'text-[9px]'}`}>
                      {!spellReqMet
                        ? `LC${equippedSpellDef.reqInt}`
                        : hud.spellCooldown > 0
                          ? `${hud.spellCooldown.toFixed(1)}s`
                          : `${equippedSpellDef.manaCost}`}
                    </span>
                  </div>
                  <ItemPreviewCanvas itemId={equippedSpellId} size={compactHud ? 21 : 30} />
                  {/* INT Memory Slot Pips */}
                  <div className="flex items-center justify-center gap-0.5 w-full pb-0.5">
                    {Array.from({ length: spellSlotLimit }).map((_, idx) => {
                      const hasSpell = idx < equippedSpellsList.length;
                      const isActive = idx === activeSpellSlotIdx;
                      return (
                        <span
                          key={idx}
                          className={`h-1 transition-all ${
                            isActive
                              ? 'w-2.5 bg-[#ffd27d]'
                              : hasSpell
                                ? 'w-1 bg-[#c96f3b]'
                                : 'w-1 bg-[#3d2d26]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onCycleSpell?.();
                  }}
                  title={`Đổi Phép Thuật [4] (${equippedSpellsList.length}/${spellSlotLimit} Ô Phép)`}
                  aria-label="Đổi phép thuật bằng phím 4"
                  className={`${
                    compactHud
                      ? 'w-9 min-h-[22px] text-[7.5px] gap-0.5'
                      : 'w-14 h-5 text-[9px] gap-1'
                  } flex items-center justify-center border font-mono-num font-bold leading-none transition-colors active:scale-95 shadow-[0_2px_6px_rgba(0,0,0,0.85)] ${
                    equippedSpellsList.length > 1
                      ? 'bg-[#21130e]/95 hover:bg-[#361d14] border-[#d97736] text-[#ffbc80] cursor-pointer'
                      : 'bg-[#140e0c]/78 border-[#3d2b22] text-[#7d6c60] cursor-default'
                  }`}
                >
                  <span>[4]</span>
                  <span>Phép</span>
                </button>
              </div>
            )}
          </div>

          {/* HP, Stamina, Mana (Dynamically Scaling Widths), Buffs, Trầm Luân */}
          <div className={`flex flex-col ${compactHud ? 'gap-1' : 'gap-2'} items-start`}>
            {/* Sinh Lực (HP) */}
            <div
              className="transition-[width] duration-300 ease-out"
              style={{
                width: `${mobileHpBarWidth}px`,
                maxWidth: compactHud ? '28vw' : '52vw',
              }}
            >
              <div className={`flex items-baseline justify-between mb-0.5 ${compactHud ? 'text-[9px]' : 'text-[11px]'}`}>
                <div className={`flex items-baseline ${compactHud ? 'gap-1.5' : 'gap-2'}`}>
                  <span className="font-semibold tracking-wider text-[#e8c6c6] hud-text-shadow">
                    SINH LỰC
                  </span>
                  <span className={`font-mono-num font-bold text-[#f5c762] hud-text-shadow ${compactHud ? 'text-[8.5px]' : 'text-[10px]'}`}>
                    Cấp {hud.inventory.attributes.level}
                  </span>
                  {hud.gradualHealActive && (
                    <span className="text-[8.5px] font-semibold tracking-wider uppercase text-[#7ae08e] animate-pulse hud-text-shadow">
                      Hồi Dần
                    </span>
                  )}
                </div>
                <span
                  className={`font-mono-num font-bold hud-text-shadow ${
                    (hud.gourdHealFlashTimer ?? 0) > 0
                      ? 'text-[#fef08a]'
                      : 'text-[#f7e9e9]'
                  }`}
                >
                  {hud.hp}/{hud.maxHp}
                </span>
              </div>
              {(() => {
                const gourdFlash = Math.min(1, Math.max(0, (hud.gourdHealFlashTimer ?? 0) / 0.42));
                const snapInstant = gourdFlash > 0;
                return (
                  <div
                    className={`relative ${compactHud ? 'h-2.5' : 'h-3.5'} bg-[#1a0d0f] border overflow-hidden ${
                      snapInstant
                        ? 'border-[#f5c762] shadow-[0_0_12px_rgba(245,199,98,0.85)]'
                        : 'border-[#5e3438] shadow-[0_2px_6px_rgba(0,0,0,0.85)]'
                    }`}
                  >
                    {/* Delayed trailing damage ghost bar — snaps immediately on Bình Hồ Lô heal */}
                    <div
                      className={`absolute inset-y-0 left-0 bg-[#d48b3b] ${
                        snapInstant ? 'transition-none' : 'transition-[width] duration-500 ease-out'
                      }`}
                      style={{ width: `${hpPct}%` }}
                    />
                    {/* Main crimson HP fill — instant single-frame snap on Bình Hồ Lô heal */}
                    <div
                      className={`absolute inset-y-0 left-0 bg-[#b81d26] ${
                        snapInstant ? 'transition-none' : 'transition-[width] duration-75'
                      }`}
                      style={{ width: `${hpPct}%` }}
                    />
                    {/* Gradual herb/elixir HoT soft emerald-gold shimmer */}
                    {hud.gradualHealActive && !snapInstant && (
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-[#7ae08e]/35 to-[#fde68a]/40 animate-pulse pointer-events-none"
                        style={{ width: `${hpPct}%` }}
                      />
                    )}
                    {/* Crisp golden-amber instant flash on Bình Hồ Lô drink */}
                    {snapInstant && (
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#f59e0b] via-[#fde047] to-[#fffbeb] pointer-events-none"
                        style={{ width: `${hpPct}%`, opacity: gourdFlash * 0.92 }}
                      />
                    )}
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-[#ff757d]/35" />
                  </div>
                );
              })()}
            </div>

            {/* Thể Lực (Stamina) */}
            <div
              className="transition-[width] duration-300 ease-out"
              style={{
                width: `${mobileStamBarWidth}px`,
                maxWidth: compactHud ? '25vw' : '48vw',
              }}
            >
              <div className={`flex items-baseline justify-between mb-0.5 ${compactHud ? 'text-[8.5px]' : 'text-[10px]'}`}>
                <span className="font-medium tracking-wider text-[#bfd4be] hud-text-shadow">
                  THỂ LỰC
                </span>
                <span className="font-mono-num text-[#d8ead6] hud-text-shadow">
                  {hud.stamina}/{hud.maxStamina}
                </span>
              </div>
              <div className={`relative ${compactHud ? 'h-1.5' : 'h-2.5'} bg-[#0e1710] border border-[#324f36] shadow-[0_2px_6px_rgba(0,0,0,0.85)] overflow-hidden`}>
                <div
                  className="absolute inset-0 origin-left bg-[#73a86b]"
                  style={{ transform: `scaleX(${stamPct / 100})` }}
                />
                <div
                  className="absolute inset-0 origin-left bg-[#2f7d40]"
                  style={{ transform: `scaleX(${stamPct / 100})` }}
                />
              </div>
            </div>

            {/* Linh Lực (Mana — scales with Trí Tuệ / INT) */}
            <div
              className="transition-[width] duration-300 ease-out"
              style={{
                width: `${mobileManaBarWidth}px`,
                maxWidth: compactHud ? '23vw' : '44vw',
              }}
            >
              <div className={`flex items-baseline justify-between mb-0.5 ${compactHud ? 'text-[8.5px]' : 'text-[10px]'}`}>
                <span className="font-medium tracking-wider text-[#a6c9eb] hud-text-shadow">
                  LINH LỰC
                </span>
                <span className="font-mono-num text-[#cce3fa] hud-text-shadow">
                  {hud.mana}/{hud.maxMana}
                </span>
              </div>
              <div className={`relative ${compactHud ? 'h-1' : 'h-1.5'} bg-[#0c131c] border border-[#2a4566] shadow-[0_2px_5px_rgba(0,0,0,0.85)] overflow-hidden`}>
                <div
                  className="absolute inset-0 origin-left bg-[#3878c4]"
                  style={{ transform: `scaleX(${manaPct / 100})` }}
                />
              </div>
            </div>

            {/* Unlocked Ranged Weapon, Equipped Spell & Mobile Túi Đồ Quick Action Chips */}
            {(equippedRangedDef || equippedSpellDef || isTouchUi) && (
              <div className="flex flex-wrap items-center gap-1 pt-0.5 pointer-events-auto mobile-touch-surface">
                {isTouchUi && (
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onToggleInventory();
                    }}
                    aria-label="Mở Túi Đồ và Trang Bị"
                    className={`${
                      compactHud
                        ? 'min-h-[32px] px-2 py-0.5 text-[10px] border'
                        : 'min-h-[44px] px-3 py-1.5 text-xs border-2'
                    } bg-[#1d1510]/94 hover:bg-[#2e2119] active:scale-95 border-[#b58742] font-bold text-[#f7ead4] tracking-wide cursor-pointer shadow-[0_3px_10px_rgba(0,0,0,0.85)] whitespace-nowrap shrink-0`}
                  >
                    [I] Túi Đồ
                  </button>
                )}
                {equippedRangedDef && (
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onFireFlintlock?.();
                    }}
                    title={`${equippedRangedDef.name} (${equippedRangedDef.manaCost} Linh Lực · ${equippedRangedDef.canGunParry ? 'Phản Đòn 100ms' : 'Không Phản Đòn · Sát Thương Cao'}) — [Ctrl + Chuột Phải] hoặc [Q]`}
                    className={`flex items-center gap-1 border cursor-pointer whitespace-nowrap transition-all active:scale-95 ${
                      compactHud
                        ? 'min-h-[32px] px-2 py-0.5 text-[10px] border'
                        : isTouchUi
                          ? 'min-h-[44px] px-3 py-1.5 text-[11px] border-2'
                          : 'px-2 py-1 text-[11px]'
                    } ${
                      hud.gunCooldown > 0 || hud.mana < equippedRangedDef.manaCost
                        ? 'bg-[#17120e]/85 border-[#4d3c2d] text-[#9e8e7c]'
                        : 'bg-[#241910]/94 hover:bg-[#362516] border-[#d49a42] text-[#ffe29e]'
                    }`}
                  >
                    <span className="font-mono-num font-bold text-[#ffd27d]">[Q]</span>
                    <span>{equippedRangedDef.name}</span>
                    <span className={`font-mono-num text-[#9ac8f0] ${compactHud ? 'text-[9px]' : 'text-[10px]'}`}>
                      {hud.gunCooldown > 0
                        ? `${hud.gunCooldown.toFixed(1)}s`
                        : `${equippedRangedDef.manaCost} LL`}
                    </span>
                  </button>
                )}
                {equippedSpellDef && !isTouchUi && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={(e) => {
                        e.currentTarget.blur();
                        onCastSpell?.();
                      }}
                      title={`${equippedSpellDef.name} — [3] Thi Triển Phép · [4] Đổi Phép`}
                      className={`flex items-center gap-1.5 px-2 py-1 border text-[11px] cursor-pointer whitespace-nowrap transition-colors ${
                        !spellReqMet
                          ? 'bg-[#260e10]/94 hover:bg-[#381518] border-[#dc2626] text-[#fca5a5]'
                          : hud.spellCooldown > 0 || hud.mana < equippedSpellDef.manaCost
                            ? 'bg-[#17100e]/85 border-[#4f3229] text-[#a38b80]'
                            : 'bg-[#2b140e]/94 hover:bg-[#3f1c12] border-[#d9612b] text-[#ffbc80]'
                      }`}
                    >
                      <span className={`font-mono-num font-bold ${!spellReqMet ? 'text-[#ff6b6b]' : 'text-[#ff9947]'}`}>
                        [3]
                      </span>
                      <span>{equippedSpellDef.name}</span>
                      {!spellReqMet ? (
                        <span className="font-mono-num text-[10px] font-bold text-[#ff6b6b]">
                          (Thiếu LC {equippedSpellDef.reqInt})
                        </span>
                      ) : (
                        <span className="font-mono-num text-[10px] text-[#e6bc70]">
                          ({equippedSpellsList.length}/{spellSlotLimit} Ô)
                        </span>
                      )}
                      {spellReqMet && hud.spellCooldown > 0 && (
                        <span className="font-mono-num text-[10px] text-[#9ac8f0]">
                          {hud.spellCooldown.toFixed(1)}s
                        </span>
                      )}
                    </button>
                    {equippedSpellsList.length > 1 && (
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={(e) => {
                          e.currentTarget.blur();
                          onCycleSpell?.();
                        }}
                        title="Đổi phép thuật kế tiếp [4]"
                        className="px-2 py-1 border border-[#9e532a] bg-[#21120d]/94 hover:bg-[#361c12] text-[10px] font-mono-num font-bold text-[#ffd27d] cursor-pointer whitespace-nowrap"
                      >
                        [4] Đổi Phép
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Active Steeped Herb & Consumable Buff Timers */}
            {hud.activeBuffs.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {hud.activeBuffs.map((buff, idx) => {
                  const def = HERB_DEFINITIONS[buff.herbId];
                  return (
                    <div
                      key={buff.effectId ?? `${buff.herbId}_${idx}`}
                      className="flex items-center gap-1.5 px-2 py-0.5 bg-[#171210]/92 border border-[#6e5236] text-[11px]"
                    >
                      <span
                        className="inline-block w-2 h-2 shrink-0"
                        style={{ backgroundColor: def.accent }}
                        aria-hidden="true"
                      />
                      <span className="text-[#ebe0cf] whitespace-nowrap">
                        {buff.label ?? def.name}
                      </span>
                      <span className="font-mono-num text-[#f5c259]">
                        {buff.remaining.toFixed(1)}s
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bỏng Hắc Hỏa Lava Burn Debuff Badge */}
            {hud.blackFireBurnTimer > 0 && (
              <div
                data-testid="black-fire-burn-badge"
                className="mt-0.5 px-2 py-1 bg-[#290e0a]/94 border border-[#ff5a24] shadow-[0_2px_10px_rgba(0,0,0,0.85)] flex items-center justify-between gap-2"
              >
                <span className="text-[10px] font-bold tracking-wider text-[#ff8754]">
                  BỎNG HẮC HỎA (HỒI THỂ LỰC CHẬM)
                </span>
                <span className="font-mono-num text-[10px] font-bold text-[#ffd2a6]">
                  {hud.blackFireBurnTimer.toFixed(1)}s
                </span>
              </div>
            )}

            {/* Ăn Mòn Hắc Thủy Debuff Badge */}
            {((hud.hacThuyCorrosionTimer ?? 0) > 0 ||
              (hud.inHacThuy && (hud.hacThuyResistTimer ?? 0) <= 0)) && (() => {
              const eff = computeHacThuyEffects({
                inHacThuy: true,
                resistTimer: 0,
                equippedArmor: hud.inventory.equippedArmor,
                hasThuyHanhPhu: Boolean(hud.inventory.hasThuyHanhPhu),
                equippedRings: hud.inventory.equippedRings,
              });
              const totalResist = Math.max(0, Math.round((1 - eff.damagePerSec / HAC_THUY_DAMAGE_PER_SEC) * 100));
              const hasWaterCharm = hasEquippedRing(hud.inventory.equippedRings, 'thuy_hanh_phu');
              const slowPct = Math.round((1 - eff.moveSpeedMult) * 1000) / 10;
              return (
                <div
                  data-testid="hac-thuy-corrosion-badge"
                  className="mt-0.5 px-2.5 py-1 bg-[#0b1f20]/94 border border-[#3bc7b4] shadow-[0_2px_10px_rgba(0,0,0,0.85)] flex flex-col gap-0.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold tracking-wider text-[#78f5e5]">
                      ĂN MÒN HẮC THỦY
                    </span>
                    <span className="font-mono-num text-[10px] font-bold text-[#c7fff7]">
                      -{eff.damagePerSec.toFixed(1)} HP/s
                    </span>
                  </div>
                  <div className="text-[9px] text-[#9edbd3]">
                    -{slowPct}% Tốc Độ{hasWaterCharm ? ' (Thủy Hành Phù)' : ''}
                    {totalResist > 0 ? ` · Kháng ${totalResist}% ST` : ''}
                  </div>
                </div>
              );
            })()}

            {/* Bãi Than Hồng / Thiêu Đốt Live Burn Gauge */}
            {(hud.inAshBed || (hud.ashHeatAccum ?? 0) > 0) && (
              <div className="mt-0.5 p-1.5 bg-[#261108]/94 border border-[#ea580c] shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                <div className="flex items-center justify-between gap-2.5 text-[10px] mb-1">
                  <span className="font-bold tracking-wider text-[#fb923c]">
                    THIÊU ĐỐT {hud.inAshBed ? '(LỬA CHÁY · -20% TỐC)' : ''}
                  </span>
                  <span className="font-mono-num font-bold text-[#fef08a]">
                    {Math.min(100, Math.round(hud.ashHeatAccum ?? 0))}%
                  </span>
                </div>
                <div className="h-1.5 bg-[#120704] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#fef08a] transition-all duration-75"
                    style={{ width: `${Math.min(100, Math.round(hud.ashHeatAccum ?? 0))}%` }}
                  />
                </div>
              </div>
            )}

            {/* Hỏa Vũ Hộ Thân Active Orbiting Fire Aura Badge */}
            {(hud.emberWardTimer ?? 0) > 0 && (
              <div className="mt-0.5 px-2.5 py-1 bg-[#2b1208]/94 border border-[#fb923c] shadow-[0_2px_10px_rgba(0,0,0,0.85)] flex items-center justify-between gap-2.5">
                <span className="text-[10px] font-bold tracking-wider text-[#fed7aa]">
                  HỎA VŨ HỘ THÂN
                </span>
                <span className="font-mono-num text-[10px] font-bold text-[#fef08a]">
                  {(hud.emberWardTimer ?? 0).toFixed(1)}s
                </span>
              </div>
            )}

            {/* Kháng Hắc Thủy Antidote Immunity Buff Badge */}
            {(hud.hacThuyResistTimer ?? 0) > 0 && (
              <div
                data-testid="hac-thuy-resist-badge"
                className="mt-0.5 px-2.5 py-1 bg-[#0c2624]/94 border border-[#62f0dc] shadow-[0_2px_10px_rgba(0,0,0,0.85)] flex items-center justify-between gap-2.5"
              >
                <span className="text-[10px] font-bold tracking-wider text-[#9cfcf0]">
                  KHÁNG HẮC THỦY (+80%)
                </span>
                <span className="font-mono-num text-[10px] font-bold text-[#e6fffb]">
                  {(hud.hacThuyResistTimer ?? 0).toFixed(1)}s
                </span>
              </div>
            )}

            {/* Trầm Luân Mud Curse Meter (visible when > 0 or standing in black mud) */}
            {(hud.tramLuan > 0 || hud.inMud) && (
              <div className="mt-1 p-1.5 bg-[#11131a]/92 border border-[#45566b]">
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="font-bold tracking-wider text-[#9bc0de]">
                    TRẦM LUÂN {hud.inMud ? '(BÙN VONG XUYÊN)' : ''}
                  </span>
                  <span className="font-mono-num text-[#d4e6f5]">{hud.tramLuan}%</span>
                </div>
                <div className="h-2 bg-[#0a0c12] overflow-hidden">
                  <div
                    className="h-full bg-[#4f7ca3] transition-[width] duration-100"
                    style={{ width: `${tramLuanPct}%` }}
                  />
                </div>
              </div>
            )}
            {/* Quên Lãng Debuff Banner (locks Heavy Attack [U] and Dash [Shift] for 7s) */}
            {hud.quenLangTimer > 0 && (
              <div className="mt-1 p-1.5 bg-[#0c1c18]/94 border border-[#32b88b] shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                <div className="flex items-center justify-between text-[10px] mb-0.5">
                  <span className="font-bold tracking-wider text-[#72f2c8]">
                    QUÊN LÃNG (CANH MẠNH BÀ)
                  </span>
                  <span className="font-mono-num font-bold text-[#c7fff0]">
                    {hud.quenLangTimer.toFixed(1)}s
                  </span>
                </div>
                <div className="text-[10px] text-[#a2e8d2]">
                  Khóa Đánh Mạnh [U] &amp; Lướt [Shift]
                </div>
              </div>
            )}
            {/* Over-Encumbrance / Fat-Roll Warning Badge */}
            {hud.overencumbered && (
              <div
                data-testid="overencumbered-badge"
                className="mt-1 px-2 py-1 bg-[#29160a]/94 border border-[#e8983c] shadow-[0_2px_8px_rgba(0,0,0,0.85)] flex items-center justify-between gap-2"
              >
                <span className="text-[10px] font-bold tracking-wider text-[#ffbe6b]">
                  QUÁ TẢI · LĂN NẶNG
                </span>
                <span className="font-mono-num text-[10px] text-[#ffdcb0]">
                  Bền Bỉ {hud.inventory.attributes.endurance}/
                  {ARMOR_DEFINITIONS[hud.inventory.equippedArmor].enduranceRequired}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Top-Right Zone Title & Utility Controls (Top-center remains unobstructed; Boss bar sits at bottom-center) */}
        <div className={`flex items-start ${compactHud ? 'gap-1.5' : 'gap-3'}`}>
          <div className="hidden sm:flex flex-col items-end text-right mr-0.5">
            <span
              className={`font-display font-bold tracking-wide text-[#f0e3cf] hud-text-shadow ${
                compactHud ? 'text-[11px] leading-tight' : 'text-sm md:text-base'
              }`}
            >
              {hud.isMemoryRematch ? 'Ký Ức Chiến' : hud.zoneName}
            </span>
            <span
              className={`text-[#b8a790] hud-text-shadow ${
                compactHud ? 'text-[9px] leading-tight' : 'text-[11px]'
              }`}
            >
              {hud.isMemoryRematch ? (hud.memoryBossName ?? 'Tái Đấu Trùm') : hud.zoneSubtitle}
            </span>
          </div>

          <div className={`flex items-center ${compactHud ? 'gap-1' : 'gap-1.5'} pointer-events-auto mobile-touch-surface`}>
            {hud.isMemoryRematch && onExitMemoryRematch && (
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onExitMemoryRematch();
                }}
                title="Thoát Ký Ức Chiến và trở về Lư Hương"
                data-testid="exit-memory-rematch-btn"
                className={`${
                  compactHud
                    ? 'h-8 px-2 text-[10px]'
                    : isTouchUi
                      ? 'min-h-[44px] px-3 text-[11px]'
                      : 'h-9 px-2.5 text-[11px]'
                } flex items-center bg-[#3b1518]/95 hover:bg-[#591d22] border border-[#d9a74a] font-display font-bold tracking-wide text-[#fff0cf] cursor-pointer transition-colors whitespace-nowrap`}
              >
                Thoát Ký Ức
              </button>
            )}
            {/* Discreet Tay Cầm Ảo Toggle (Desktop only — auto-hidden on Mobile phones) */}
            {onToggleTouchControls && !isMobileDevice && (
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onToggleTouchControls();
                }}
                aria-label={showTouchControls ? 'Ẩn Tay Cầm Ảo' : 'Bật Tay Cầm Ảo'}
                title={showTouchControls ? 'Tay Cầm Ảo: Đang Bật (Nhấn để tắt)' : 'Tay Cầm Ảo: Đang Tắt (Nhấn để bật)'}
                data-testid="toggle-virtual-gamepad"
                className={`h-9 px-2 flex items-center gap-1.5 bg-[#181310]/92 hover:bg-[#29201a] border text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  showTouchControls
                    ? 'border-[#d4a44a] text-[#ffe29e]'
                    : 'border-[#4a3b30] text-[#9e8d7a]'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="7" width="19" height="10" rx="4" />
                  <path d="M7.5 10v4M5.5 12h4" />
                  <circle cx="15.5" cy="11" r="0.9" fill="currentColor" />
                  <circle cx="17.8" cy="13" r="0.9" fill="currentColor" />
                </svg>
                <span className="hidden md:inline">Tay Cầm Ảo</span>
              </button>
            )}
            {/* BGM Volume / Mute Toggle */}
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onCycleBgmVolume();
              }}
              aria-label={bgmPct === 0 ? 'Bật nhạc nền' : `Chỉnh âm lượng nhạc nền (${bgmPct}%)`}
              title={`Nhạc nền: ${bgmPct === 0 ? 'Tắt' : `${bgmPct}%`} (Nhấn để đổi 70% / 35% / Tắt)`}
              className={`${
                compactHud
                  ? 'h-8 px-2 text-[10px] gap-1'
                  : isTouchUi
                    ? 'min-h-[44px] px-3 text-[11px] gap-1.5'
                    : 'h-9 px-2.5 text-[11px] gap-1.5'
              } flex items-center bg-[#181310]/92 hover:bg-[#29201a] border font-mono-num cursor-pointer transition-colors whitespace-nowrap ${
                bgmPct === 0
                  ? 'border-[#4a3b30] text-[#9e8d7a]'
                  : 'border-[#7a5b32] text-[#f5d592]'
              }`}
            >
              <svg viewBox="0 0 24 24" className={compactHud ? 'w-3 h-3 shrink-0' : 'w-3.5 h-3.5 shrink-0'} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
                {bgmPct === 0 && <line x1="3" y1="3" x2="21" y2="21" stroke="#e05252" strokeWidth="2.2" />}
              </svg>
              <span>{bgmPct === 0 ? 'Tắt' : `${bgmPct}%`}</span>
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleMute();
              }}
              aria-label={hud.muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              title="Hiệu ứng âm thanh [M]"
              className={`${
                compactHud ? 'w-8 h-8' : isTouchUi ? 'w-11 h-11' : 'w-9 h-9'
              } flex items-center justify-center bg-[#181310]/92 hover:bg-[#29201a] border border-[#5c4632] text-[#e0cfb8] cursor-pointer transition-colors`}
            >
              {hud.muted ? (
                <svg viewBox="0 0 24 24" className={compactHud ? 'w-3.5 h-3.5' : 'w-4 h-4'} fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M23 9l-6 6M17 9l6 6" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className={compactHud ? 'w-3.5 h-3.5' : 'w-4 h-4'} fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M15.5 8.5a5 5 0 010 7M19 5a9.5 9.5 0 010 14" />
                </svg>
              )}
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onTogglePause();
              }}
              aria-label="Tạm dừng trò chơi"
              title="Tạm dừng [P / Esc]"
              className={`${
                compactHud ? 'w-8 h-8' : isTouchUi ? 'w-11 h-11' : 'w-9 h-9'
              } flex items-center justify-center bg-[#181310]/92 hover:bg-[#29201a] border border-[#5c4632] text-[#e0cfb8] cursor-pointer transition-colors`}
            >
              <svg viewBox="0 0 24 24" className={compactHud ? 'w-3.5 h-3.5' : 'w-4 h-4'} fill="currentColor">
                <rect x="6" y="5" width="4" height="14" />
                <rect x="14" y="5" width="4" height="14" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* MID-AIR LIGHTNING REVERSAL CHARGE ALERT */}
      {hud.lightningCharged && (
        <div
          className={`fixed left-1/2 -translate-x-1/2 z-30 pointer-events-none bg-[#1a1207]/95 border-2 border-[#ffe066] shadow-[0_0_24px_rgba(255,212,71,0.75)] animate-pulse text-center ${
            compactHud ? 'top-14 px-3 py-1' : 'top-24 px-5 py-2'
          }`}
          role="status"
        >
          <div className={`font-display font-extrabold tracking-[0.14em] text-[#ffe97a] ${compactHud ? 'text-[10px]' : 'text-xs md:text-sm'}`}>
            {compactHud
              ? 'ĐÃ BẮT LÔI PHẠT — BẤM PHẢN LÔI NGAY!'
              : 'ĐÃ BẮT LÔI PHẠT — BẤM [J] NGAY TRÊN KHÔNG! (CHẠM ĐẤT SẼ TỬ VONG)'}
          </div>
        </div>
      )}

      {/* DARK SOULS-STYLE AREA TITLE BANNER */}
      {hud.areaBanner && (() => {
        const { elapsed, duration, title, subtitle, id } = hud.areaBanner;
        const fadeIn = Math.min(1, elapsed / 0.55);
        const fadeOut = Math.min(1, Math.max(0, (duration - elapsed) / 0.75));
        const opacity = Math.max(0, Math.min(1, Math.min(fadeIn, fadeOut)));
        return (
          <div
            key={id}
            data-testid="area-title-banner"
            className={`fixed inset-x-0 z-20 pointer-events-none flex flex-col items-center justify-center px-6 text-center ${
              compactHud ? 'top-[22%]' : 'top-[26%]'
            }`}
            style={{ opacity }}
          >
            <div
              className={`h-[1px] ${compactHud ? 'w-48 mb-1.5' : 'w-72 sm:w-[440px] mb-2.5'}`}
              style={{
                background:
                  'linear-gradient(90deg, rgba(232,193,107,0) 0%, rgba(232,193,107,0.85) 50%, rgba(232,193,107,0) 100%)',
              }}
              aria-hidden="true"
            />
            <div
              className={`font-display font-bold text-[#f7e7c4] uppercase ${
                compactHud
                  ? 'text-2xl tracking-[0.18em]'
                  : 'text-2xl sm:text-4xl md:text-5xl tracking-[0.26em]'
              }`}
              style={{
                textShadow:
                  '0 4px 20px rgba(0, 0, 0, 0.95), 0 0 18px rgba(212, 163, 72, 0.35)',
              }}
            >
              {title}
            </div>
            {subtitle && (
              <div
                className={`font-display uppercase text-[#dec493] ${
                  compactHud
                    ? 'text-[10px] tracking-[0.16em] mt-1'
                    : 'text-xs sm:text-sm tracking-[0.22em] mt-1.5'
                }`}
                style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.95)' }}
              >
                {subtitle}
              </div>
            )}
            <div
              className={`h-[1px] ${compactHud ? 'w-48 mt-1.5' : 'w-72 sm:w-[440px] mt-2.5'}`}
              style={{
                background:
                  'linear-gradient(90deg, rgba(232,193,107,0) 0%, rgba(232,193,107,0.85) 50%, rgba(232,193,107,0) 100%)',
              }}
              aria-hidden="true"
            />
          </div>
        );
      })()}

      {/* CENTER-TOP TOAST NOTIFICATION (Top-center is open since Boss bars sit at bottom-center) */}
      {hud.toast && (
        <div
          key={hud.toast.id}
          className={`fixed left-1/2 -translate-x-1/2 z-20 bg-[#140f0e]/95 border-y-2 border-[#9e733b] text-center shadow-[0_8px_24px_rgba(0,0,0,0.85)] ${
            compactHud ? 'top-12 px-3 py-1 max-w-[60vw]' : 'top-20 px-5 py-2.5 max-w-lg'
          }`}
        >
          <div
            className={`font-display font-bold tracking-[0.14em] ${
              compactHud ? 'text-xs' : 'text-sm md:text-base'
            } ${
              hud.toast.tone === 'crimson'
                ? 'text-[#ff7878]'
                : hud.toast.tone === 'jade'
                  ? 'text-[#9ce0ad]'
                  : hud.toast.tone === 'gold'
                    ? 'text-[#f5c762]'
                    : 'text-[#e8dfd1]'
            }`}
          >
            {hud.toast.title}
          </div>
          {hud.toast.subtitle && (
            <div className={`${compactHud ? 'text-[10px]' : 'text-xs'} text-[#cfc2b0] mt-0.5`}>
              {hud.toast.subtitle}
            </div>
          )}
        </div>
      )}

      {/* BOTTOM CLUSTER: Dialogue + Posture Meter + Contextual Hint & Quick Buttons */}
      <div className={`flex flex-col items-center gap-2.5 w-full ${showTouchControls ? 'pb-1' : ''}`}>
        {/* Diêm La Vương / NPC Dialogue Subtitle Plaque */}
        {hud.dialogue?.active && (
          <div
            className={`pointer-events-auto max-w-2xl w-full bg-[#140e0d]/95 border border-[#755331] px-4 sm:px-5 py-2.5 sm:py-3 shadow-[0_10px_28px_rgba(0,0,0,0.88)] max-h-[40dvh] overflow-y-auto mobile-modal-scroll ${
              showTouchControls ? 'mb-14 sm:mb-16 max-w-lg' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-display font-bold text-xs tracking-[0.18em] text-[#e6b355]">
                {hud.dialogue.speaker}
              </span>
              <span className="font-mono-num text-[11px] text-[#9e8d78]">
                {hud.dialogue.index + 1}/{hud.dialogue.lines.length}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#f0e6d8] leading-relaxed">
              {hud.dialogue.lines[hud.dialogue.index]}
            </p>
            {hud.dialogue.index + 1 === hud.dialogue.lines.length &&
            hud.dialogue.choices &&
            hud.dialogue.choices.length > 0 ? (
              <div className="flex flex-wrap items-center justify-end gap-2 mt-2.5">
                {hud.dialogue.choices.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onSelectDialogueChoice?.(ch.id);
                    }}
                    className={`text-xs font-display font-bold tracking-wider border px-3.5 cursor-pointer transition-colors ${
                      isTouchUi ? 'min-h-[40px]' : 'py-1.5'
                    } ${
                      ch.tone === 'gold'
                        ? 'bg-[#6e1a21] hover:bg-[#8c232b] border-[#e6be5c] text-[#fff4db] shadow-[0_0_12px_rgba(230,190,92,0.28)]'
                        : ch.tone === 'jade'
                          ? 'bg-[#144740] hover:bg-[#1c6158] border-[#6ee7b7] text-[#ecfdf5]'
                          : 'bg-[#1d1715] hover:bg-[#2b221e] border-[#6b5847] text-[#d6c7b4]'
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-end gap-3 mt-2">
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onDismissDialogue();
                  }}
                  className={`text-xs text-[#a89882] hover:text-[#e8dfd1] cursor-pointer px-3 ${
                    isTouchUi ? 'min-h-[40px]' : 'py-1'
                  }`}
                >
                  Bỏ qua
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onAdvanceDialogue();
                  }}
                  className={`text-xs font-semibold text-[#f5c762] hover:text-[#ffe29e] border border-[#755331] bg-[#261a14] px-3.5 cursor-pointer ${
                    isTouchUi ? 'min-h-[40px]' : 'py-1'
                  }`}
                >
                  {hud.dialogue.index + 1 < hud.dialogue.lines.length
                    ? isTouchUi
                      ? 'Tiếp tục'
                      : 'Tiếp tục [E]'
                    : isTouchUi
                      ? 'Đóng'
                      : 'Đóng [E]'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Center-Bottom Player Posture Bar (Nội Lực — visible when in combat or Posture > 0) */}
        {(hud.inCombat || hud.posture > 0) && (
          <div className="flex flex-col items-center w-64 sm:w-80">
            <div className="flex items-center justify-between w-full text-[10px] mb-0.5">
              <span className="tracking-[0.16em] font-bold text-[#f0b95b] hud-text-shadow">
                NỘI LỰC (POSTURE)
              </span>
              <span className="font-mono-num text-[#f7dca8] hud-text-shadow">
                {hud.posture}/{hud.maxPosture}
              </span>
            </div>
            <div className="relative w-full h-2.5 bg-[#1a130c]/95 border border-[#7a5b32] shadow-[0_3px_10px_rgba(0,0,0,0.9)] overflow-hidden">
              <div
                className={`absolute inset-y-0 left-1/2 -translate-x-1/2 transition-[width] duration-75 ${
                  posturePct >= 75 ? 'bg-[#e83f33]' : 'bg-[#f09b2e]'
                }`}
                style={{ width: `${posturePct}%` }}
              />
              <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#fff2cc]/70" />
            </div>
          </div>
        )}

        {/* Compact, Immediately Dismissible Dark Souls-Style Item Pickup Banner */}
        {hud.pickupBanner && (
          <div
            key={hud.pickupBanner.id}
            data-testid="pickup-banner"
            role="status"
            onClick={() => onDismissPickupBanner?.()}
            className={`pointer-events-auto cursor-pointer flex items-center gap-2.5 px-3 py-1.5 bg-[#130e0c]/96 hover:bg-[#1c1411]/98 border-y-2 border-x shadow-[0_8px_22px_rgba(0,0,0,0.92)] max-w-sm w-full transition-colors ${
              hud.pickupBanner.tone === 'gold'
                ? 'border-[#d4a248]'
                : hud.pickupBanner.tone === 'jade'
                  ? 'border-[#54c49b]'
                  : hud.pickupBanner.tone === 'crimson'
                    ? 'border-[#cf3a44]'
                    : 'border-[#a8b6c4]'
            }`}
          >
            <div className="p-0.5 bg-[#1c1410] border border-[#8f6c3a] shrink-0">
              <ItemPreviewCanvas
                itemId={hud.pickupBanner.itemId}
                size={36}
                itemLevel={getItemUpgradeLevel(hud.inventory, hud.pickupBanner.itemId)}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#c7a978] truncate">
                  NHẶT ĐƯỢC · {hud.pickupBanner.category}
                </span>
                <span className="font-mono-num text-[11px] font-bold text-[#ffd27d] shrink-0">
                  {hud.pickupBanner.quantityText}
                </span>
              </div>
              <div className="font-display font-bold text-xs sm:text-sm text-[#f7ead4] truncate leading-tight">
                {hud.pickupBanner.name}
              </div>
              <div className="text-[10.5px] text-[#bfb09b] truncate">
                {hud.pickupBanner.description}
              </div>
            </div>
            <button
              type="button"
              tabIndex={-1}
              data-testid="dismiss-pickup-banner-btn"
              aria-label="Bỏ qua thông báo nhặt vật phẩm"
              title="Bỏ Qua"
              onClick={(e) => {
                e.stopPropagation();
                e.currentTarget.blur();
                onDismissPickupBanner?.();
              }}
              className="shrink-0 px-2 py-1 min-h-[28px] bg-[#241812] hover:bg-[#38251a] border border-[#8f6c3a] text-[10px] font-semibold text-[#f5d892] hover:text-[#fff4db] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Bỏ Qua</span>
              <span className="font-mono-num font-bold text-[#ffd27d]" aria-hidden="true">[×]</span>
            </button>
          </div>
        )}

        {/* ELDEN RING / SOULS-STYLE COMPACT BOTTOM-CENTER BOSS & MINI-BOSS HP + POSTURE BAR */}
        {hud.activeBosses.length > 1 ? (
          <div
            data-testid="duo-boss-hud"
            className={`${
              compactHud ? 'w-[34vw] min-w-[190px] max-w-[340px]' : 'w-[38vw] min-w-[240px] max-w-[440px]'
            } mx-auto flex flex-col items-center gap-[4px]`}
          >
            {hud.activeBosses.map((boss) => {
              const bossHpPct = Math.max(0, Math.min(100, (boss.hp / Math.max(1, boss.maxHp)) * 100));
              const bossTrailPct = Math.max(
                bossHpPct,
                Math.min(100, ((boss.trailHp ?? boss.hp) / Math.max(1, boss.maxHp)) * 100),
              );
              return (
                <div key={boss.id} className="w-full flex flex-col items-center">
                  <div className="flex items-baseline justify-between w-full mb-[2px] gap-2 leading-none">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`font-display font-bold text-[11px] tracking-[0.1em] hud-text-shadow truncate ${
                          boss.phase2 ? 'text-[#e3a8ff]' : 'text-[#f7e3c3]'
                        }`}
                      >
                        {boss.name.toUpperCase()}
                      </span>
                      {boss.phase2 && (
                        <span className="px-1 py-0 bg-[#2e0e3d]/95 border border-[#c77dff] text-[8px] font-bold tracking-wider text-[#f3d4ff] shrink-0">
                          HẮC LINH HỢP THỂ
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2 shrink-0">
                      {boss.recentDamage > 0 && boss.recentDamageAlpha > 0.02 && (
                        <span
                          className="font-mono-num text-[10px] font-bold text-[#fde047] hud-text-shadow transition-opacity duration-75"
                          style={{ opacity: boss.recentDamageAlpha }}
                        >
                          {boss.recentDamage}
                        </span>
                      )}
                      <span className="font-mono-num text-[10px] text-[#f0cfa0] hud-text-shadow">
                        {boss.staggered ? 'LOẠNG CHOẠNG' : `${boss.hp}/${boss.maxHp}`}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`relative w-full h-[7px] bg-[#140b12]/95 overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.92)] ${
                      boss.phase2 ? 'border border-[#c77dff]' : 'border border-[#b88642]'
                    }`}
                  >
                    {/* Golden-Yellow Elden Ring Delayed Damage Trail */}
                    <div
                      className="absolute inset-y-0 left-0 h-[7px] bg-[#facc15]"
                      style={{ width: `${bossTrailPct}%` }}
                    />
                    {/* Active Crimson / Violet Boss HP */}
                    <div
                      className={`absolute inset-y-0 left-0 h-[7px] ${
                        boss.phase2 ? 'bg-[#9b2ce6]' : 'bg-[#b8202a]'
                      }`}
                      style={{ width: `${bossHpPct}%` }}
                    />
                  </div>
                  <div className="w-4/5 mt-[2px] h-[4px] bg-[#17110d]/95 border border-[#6b4f34]/80 relative overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-1/2 -translate-x-1/2 transition-[width] duration-75 ${
                        boss.staggered ? 'bg-[#c57bff]' : 'bg-[#f0a63a]'
                      }`}
                      style={{
                        width: `${Math.min(100, (boss.posture / Math.max(1, boss.maxPosture)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          hud.activeElite && (
            <div
              data-testid="bottom-boss-hud"
              className={`${
                compactHud ? 'w-[34vw] min-w-[190px] max-w-[340px]' : 'w-[38vw] min-w-[240px] max-w-[440px]'
              } mx-auto flex flex-col items-center`}
            >
              <div className="flex items-baseline justify-between w-full mb-[2px] gap-2 leading-none">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`font-display font-bold text-[11px] tracking-[0.11em] hud-text-shadow truncate ${
                      hud.activeElite.phase2
                        ? 'text-[#ff9478]'
                        : hud.activeElite.isBoss
                          ? 'text-[#f7e5c6]'
                          : 'text-[#f2dec2]'
                    }`}
                  >
                    {hud.activeElite.name.toUpperCase()}
                  </span>
                  {hud.activeElite.phase2 && (
                    <span className="px-1 py-0 bg-[#4a1014]/95 border border-[#ff6b4a] text-[8px] font-bold tracking-wider text-[#ffd18c] shrink-0">
                      {hud.activeBosses.length === 1 &&
                      (hud.activeBosses[0].id.includes('nguu') ||
                        hud.activeBosses[0].id.includes('ma_dien'))
                        ? 'HẮC LINH HỢP THỂ'
                        : 'CUỒNG NỘ II'}
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2 shrink-0">
                  {hud.activeElite.recentDamage > 0 && hud.activeElite.recentDamageAlpha > 0.02 && (
                    <span
                      data-testid="boss-recent-damage"
                      className="font-mono-num text-[10px] font-bold text-[#fde047] hud-text-shadow transition-opacity duration-75"
                      style={{ opacity: hud.activeElite.recentDamageAlpha }}
                    >
                      {hud.activeElite.recentDamage}
                    </span>
                  )}
                  <span className="font-mono-num text-[10px] text-[#e8c68e] hud-text-shadow">
                    {hud.activeElite.staggered
                      ? 'LOẠNG CHOẠNG'
                      : `${hud.activeElite.hp}/${hud.activeElite.maxHp}`}
                  </span>
                </div>
              </div>
              <div
                className={`relative w-full h-[7px] bg-[#170c0e]/95 overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.92)] ${
                  hud.activeElite.phase2
                    ? 'border border-[#ff5d3d]'
                    : hud.activeElite.isBoss
                      ? 'border border-[#c9973e]'
                      : 'border border-[#785334]'
                }`}
              >
                {/* Golden-Yellow Elden Ring Delayed Damage Trail */}
                <div
                  className="absolute inset-y-0 left-0 h-[7px] bg-[#facc15]"
                  style={{
                    width: `${Math.max(
                      (hud.activeElite.hp / Math.max(1, hud.activeElite.maxHp)) * 100,
                      Math.min(
                        100,
                        ((hud.activeElite.trailHp ?? hud.activeElite.hp) /
                          Math.max(1, hud.activeElite.maxHp)) *
                          100,
                      ),
                    )}%`,
                  }}
                />
                {/* Current Crimson HP Fill */}
                <div
                  className={`absolute inset-y-0 left-0 h-[7px] ${
                    hud.activeElite.phase2 ? 'bg-[#d92626]' : 'bg-[#a81c24]'
                  }`}
                  style={{
                    width: `${Math.max(0, (hud.activeElite.hp / Math.max(1, hud.activeElite.maxHp)) * 100)}%`,
                  }}
                />
              </div>
              {/* Ultra-thin Boss / Elite Posture Bar */}
              <div className="w-4/5 mt-[2px] flex flex-col items-center">
                <div className="w-full h-[4px] bg-[#1a130d]/95 border border-[#6e5236]/80 relative overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-1/2 -translate-x-1/2 transition-[width] duration-75 ${
                      hud.activeElite.staggered ? 'bg-[#c57bff]' : 'bg-[#f0a63a]'
                    }`}
                    style={{
                      width: `${Math.min(100, (hud.activeElite.posture / Math.max(1, hud.activeElite.maxPosture)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )
        )}

        {/* Bottom Contextual Prompt + Quick UI Controls (Desktop shows full bottom strip; Mobile keeps corners clear for virtual controls) */}
        {!showTouchControls ? (
          <div className="w-full flex items-center justify-between gap-4">
            {/* Left Quick Buttons ([I] Túi Đồ only — contextual tutorial cards replace static guide) */}
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onToggleInventory();
                }}
                className="px-3.5 py-2 bg-[#1c1511]/94 hover:bg-[#2c211a] border border-[#705438] text-xs font-semibold text-[#efe2cf] tracking-wide cursor-pointer shadow-[0_3px_10px_rgba(0,0,0,0.8)] whitespace-nowrap shrink-0"
              >
                [I] Túi Đồ
              </button>
            </div>

            {/* Center Contextual Action Prompt */}
            <div className="flex-1 flex justify-center min-w-0">
              {hud.prompt && hud.prompt.kind !== 'grapple' ? (
                <div
                  className={`inline-flex items-center gap-2.5 px-4 py-1.5 border text-xs md:text-sm font-medium shadow-[0_4px_16px_rgba(0,0,0,0.9)] ${
                    hud.prompt.kind === 'locked'
                      ? 'bg-[#211314]/95 border-[#8a2e34] text-[#f0b4b4]'
                      : 'bg-[#17120e]/95 border-[#b08344] text-[#f5e7d0]'
                  }`}
                >
                  <span className="font-mono-num font-bold text-[#ffd27d] whitespace-nowrap">
                    [{hud.prompt.key}]
                  </span>
                  <span className="truncate">{hud.prompt.text}</span>
                </div>
              ) : (
                <div className="hidden lg:block text-[11px] text-[#b3a492] hud-text-shadow truncate">
                  A/D Di chuyển · Space x2 Nhảy Đôi · F Móc Câu · Shift Né · J Chém · U Đánh Mạnh · [K / Chuột Phải] Đỡ Đòn · [3] Thi Triển Phép · [4] Đổi Phép · R Hồ Lô · E Tương tác
                </div>
              )}
            </div>

            {/* Right compact weapon/soul status summary */}
            <div className="hidden md:flex items-center gap-2.5 text-xs text-[#cfc0ab] hud-text-shadow whitespace-nowrap shrink-0">
              {!weaponReqMet && (
                <span
                  data-testid="weapon-underleveled-warning"
                  className="px-1.5 py-0.5 bg-[#361014]/95 border border-[#cf3a44] text-[10px] font-bold text-[#ff7a82]"
                >
                  Chưa Đủ Tư Chất — Uy Lực Suy Giảm Nghiêm Trọng
                </span>
              )}
              <span className={!weaponReqMet ? 'text-[#ff7a82] font-semibold' : ''}>
                {equippedWeaponDef.name}
                {equippedWeaponLevel > 0 ? ` +${equippedWeaponLevel}` : ''}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num text-[#f5c762]">
                Hồn Phách: {hud.inventory.honPhach}
              </span>
              {hud.droppedSoulsAmount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    data-testid="dropped-souls-hud"
                    className="font-mono-num text-[#72ffd0] font-semibold"
                  >
                    Hồn rơi: {hud.droppedSoulsAmount}
                  </span>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center justify-center gap-1 pb-1">
            {hud.prompt && hud.prompt.kind !== 'grapple' && (
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1 border text-[11px] font-medium shadow-[0_4px_14px_rgba(0,0,0,0.9)] max-w-[54vw] ${
                  hud.prompt.kind === 'locked'
                    ? 'bg-[#211314]/95 border-[#8a2e34] text-[#f0b4b4]'
                    : 'bg-[#17120e]/95 border-[#b08344] text-[#f5e7d0]'
                }`}
              >
                <span className="truncate">{hud.prompt.text}</span>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-[#e0d2be] hud-text-shadow">
              {!weaponReqMet && (
                <span
                  data-testid="weapon-underleveled-warning"
                  className="px-1.5 py-0.5 bg-[#361014]/95 border border-[#cf3a44] text-[9.5px] font-bold text-[#ff7a82]"
                >
                  {equippedWeaponDef.name}: Chưa Đủ Tư Chất
                </span>
              )}
              <span className="font-mono-num text-[#f5c762]">
                Hồn Phách: {hud.inventory.honPhach}
              </span>
              {hud.droppedSoulsAmount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num text-[#72ffd0] font-semibold">
                    Hồn rơi: {hud.droppedSoulsAmount}
                  </span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

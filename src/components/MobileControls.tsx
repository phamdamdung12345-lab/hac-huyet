import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RANGED_WEAPON_DEFINITIONS, SPELL_DEFINITIONS } from '../game/constants';
import { meetsSpellRequirements, syncEquippedSpells } from '../game/rules';
import { HudSnapshot } from '../game/types';

export interface MobileControlsProps {
  visible: boolean;
  hud: HudSnapshot;
  onMoveAxis: (dir: -1 | 0 | 1) => void;
  onJump: (pressed: boolean) => void;
  onAttack: (pressed: boolean) => void;
  onHeavyAttack: () => void;
  onDeflect: (pressed: boolean) => void;
  onDash: () => void;
  onGrapple: () => void;
  onInteract: () => void;
  onFireFlintlock: () => void;
  onDrinkGourd: () => void;
  onCastSpell: () => void;
}

const JOYSTICK_MAX_RADIUS = 28;
const JOYSTICK_HORIZ_DEADZONE = 9;

export const MobileControls: React.FC<MobileControlsProps> = (props) => {
  if (!props.visible) {
    return null;
  }
  return <MobileControlsOverlay {...props} />;
};

const MobileControlsOverlay: React.FC<MobileControlsProps> = ({
  hud,
  onMoveAxis,
  onJump,
  onAttack,
  onHeavyAttack,
  onDeflect,
  onDash,
  onGrapple,
  onInteract,
  onFireFlintlock,
  onDrinkGourd,
  onCastSpell,
}) => {
  const joyBaseRef = useRef<HTMLDivElement | null>(null);
  const joyPointerIdRef = useRef<number | null>(null);
  const lastAxisRef = useRef<-1 | 0 | 1>(0);

  const [knobOffsetX, setKnobOffsetX] = useState(0);
  const [joyActive, setJoyActive] = useState(false);
  const [joyDir, setJoyDir] = useState<-1 | 0 | 1>(0);

  const [pressedMap, setPressedMap] = useState<Record<string, boolean>>({});
  const buttonPointersRef = useRef<Record<string, number | null>>({});

  const setBtnPressed = useCallback((id: string, active: boolean) => {
    setPressedMap((prev) => (prev[id] === active ? prev : { ...prev, [id]: active }));
  }, []);

  // Ensure all virtual touches reset cleanly on unmount or phase changes
  useEffect(() => {
    return () => {
      onMoveAxis(0);
      onDeflect(false);
      onAttack(false);
      onJump(false);
    };
  }, [onMoveAxis, onDeflect, onAttack, onJump]);

  // Horizontal-only Left/Right movement joystick (NO vertical drop-through)
  const updateJoystickFromPoint = useCallback(
    (clientX: number) => {
      const base = joyBaseRef.current;
      if (!base) return;
      const rect = base.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const rawDx = clientX - cx;
      const clampedX = Math.max(-JOYSTICK_MAX_RADIUS, Math.min(JOYSTICK_MAX_RADIUS, rawDx));

      setKnobOffsetX(clampedX);

      const dir: -1 | 0 | 1 =
        rawDx <= -JOYSTICK_HORIZ_DEADZONE
          ? -1
          : rawDx >= JOYSTICK_HORIZ_DEADZONE
            ? 1
            : 0;

      setJoyDir(dir);

      if (lastAxisRef.current !== dir) {
        lastAxisRef.current = dir;
        onMoveAxis(dir);
      }
    },
    [onMoveAxis],
  );

  const resetJoystick = useCallback(() => {
    joyPointerIdRef.current = null;
    setJoyActive(false);
    setKnobOffsetX(0);
    setJoyDir(0);
    if (lastAxisRef.current !== 0) {
      lastAxisRef.current = 0;
      onMoveAxis(0);
    }
  }, [onMoveAxis]);

  const handleJoyPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (joyPointerIdRef.current !== null) return;
    joyPointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture rejection
    }
    setJoyActive(true);
    updateJoystickFromPoint(e.clientX);
  };

  const handleJoyPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joyPointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    updateJoystickFromPoint(e.clientX);
  };

  const handleJoyPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joyPointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    resetJoystick();
  };

  // Multi-touch pointer binder for independent action buttons
  const makeActionHandlers = (
    id: string,
    onDown: () => void,
    onUp?: () => void,
  ) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      buttonPointersRef.current[id] = e.pointerId;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      setBtnPressed(id, true);
      onDown();
    },
    onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (buttonPointersRef.current[id] !== e.pointerId) return;
      e.preventDefault();
      e.stopPropagation();
      buttonPointersRef.current[id] = null;
      setBtnPressed(id, false);
      onUp?.();
    },
    onPointerCancel: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (buttonPointersRef.current[id] !== e.pointerId) return;
      e.preventDefault();
      e.stopPropagation();
      buttonPointersRef.current[id] = null;
      setBtnPressed(id, false);
      onUp?.();
    },
    onLostPointerCapture: () => {
      if (buttonPointersRef.current[id] !== null) {
        buttonPointersRef.current[id] = null;
        setBtnPressed(id, false);
        onUp?.();
      }
    },
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });

  const showInteract =
    Boolean(hud.dialogue?.active) ||
    Boolean(hud.prompt && hud.prompt.kind !== 'grapple' && hud.prompt.kind !== 'locked');
  const showGrapple = Boolean(hud.grappleAvailable);
  const quenLangLocked = hud.quenLangTimer > 0;

  // Ranged weapon (Hỏa Mai [Q]) state
  const ownedRangedWeapons =
    hud.inventory.ownedRangedWeapons ?? (hud.inventory.hasSungHoaMai ? ['sung_hoa_mai'] : []);
  const equippedRangedId = hud.inventory.equippedRanged ?? (ownedRangedWeapons[0] ?? null);
  const equippedRangedDef = equippedRangedId ? RANGED_WEAPON_DEFINITIONS[equippedRangedId] : null;
  const flintlockReady =
    Boolean(equippedRangedDef) &&
    hud.gunCooldown <= 0 &&
    hud.mana >= (equippedRangedDef?.manaCost ?? 0);

  // Equipped Spell (Phép [3]) state
  const ownedSpells =
    hud.inventory.ownedSpells ?? (hud.inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : []);
  const spellSlotUpgrades = hud.inventory.spellSlotUpgrades ?? 0;
  const syncedSpells = syncEquippedSpells({
    ownedSpells,
    equippedSpells: hud.inventory.equippedSpells,
    equippedSpell: hud.inventory.equippedSpell,
    intelligence: hud.inventory.attributes.intelligence,
    spellSlotUpgrades,
  });
  const equippedSpellId = syncedSpells.equippedSpell;
  const equippedSpellDef = equippedSpellId ? SPELL_DEFINITIONS[equippedSpellId] : null;
  const spellReqMet = equippedSpellId
    ? meetsSpellRequirements(equippedSpellId, hud.inventory.attributes).ok
    : false;
  const spellReady =
    Boolean(equippedSpellDef) &&
    spellReqMet &&
    hud.spellCooldown <= 0 &&
    hud.mana >= (equippedSpellDef?.manaCost ?? 0);

  const gourdHasCharges = hud.gourdCharges > 0;

  return (
    <>
      {/* SIBLING 1 — BOTTOM-LEFT ONLY: Móc Câu / Tương Tác + Left/Right Movement Joystick */}
      <div
        data-testid="mobile-touch-controls"
        className="fixed bottom-3 left-3 z-30 flex flex-col items-start gap-2 pointer-events-auto select-none mobile-touch-surface"
        style={{
          left: 'max(12px, env(safe-area-inset-left))',
          bottom: 'max(12px, env(safe-area-inset-bottom))',
        }}
      >
        {/* Row above joystick: Móc Câu (F) + Tương Tác (E, only when interactable) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-grapple"
            aria-label="Móc Câu Đèn Hồn"
            {...makeActionHandlers('grapple', onGrapple)}
            className={`w-[42px] h-[42px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              showGrapple
                ? pressedMap.grapple
                  ? 'scale-95 bg-[#5c2b0e] border-[#fff0a6] text-white shadow-[0_0_18px_rgba(255,214,94,0.95)]'
                  : 'bg-[#29130b]/94 border-[#ffbc42] text-[#fff0c2] shadow-[0_0_14px_rgba(255,176,58,0.8),0_3px_10px_rgba(0,0,0,0.88)] animate-pulse'
                : 'bg-[#17110e]/65 border-[#594635]/60 text-[#8f7e6c] opacity-45'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 text-[#ffd978]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M18 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM16.5 7.5L7 17" />
              <path d="M7 12v5h5" />
            </svg>
            <span className="text-[7px] font-extrabold tracking-tight leading-none">MÓC CÂU</span>
          </button>

          {showInteract && (
            <button
              type="button"
              tabIndex={-1}
              data-testid="mobile-btn-interact"
              aria-label="Tương tác"
              {...makeActionHandlers('interact', onInteract)}
              className={`h-[42px] px-3.5 rounded-full border-2 flex items-center gap-1.5 font-display font-bold tracking-[0.06em] text-[10.5px] transition-transform duration-75 ${
                pressedMap.interact
                  ? 'scale-95 bg-[#4d2f12] border-[#fff0b3] text-white shadow-[0_0_18px_rgba(255,216,115,0.95)]'
                  : 'bg-[#1a110b]/94 border-[#f5c762] text-[#fff2d1] shadow-[0_0_12px_rgba(245,199,98,0.55),0_3px_12px_rgba(0,0,0,0.9)]'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 text-[#ffd97d] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M12 3v4M5.6 5.6l2.8 2.8M18.4 5.6l-2.8 2.8" />
                <circle cx="12" cy="14" r="5" />
              </svg>
              <span className="whitespace-nowrap">
                {hud.dialogue?.active ? 'TIẾP TỤC' : 'TƯƠNG TÁC'}
              </span>
            </button>
          )}
        </div>

        {/* Left/Right Movement Joystick (96px clean circle) */}
        <div
          ref={joyBaseRef}
          role="slider"
          aria-label="Cần điều khiển di chuyển trái phải"
          aria-valuemin={-1}
          aria-valuemax={1}
          aria-valuenow={joyDir}
          onPointerDown={handleJoyPointerDown}
          onPointerMove={handleJoyPointerMove}
          onPointerUp={handleJoyPointerUp}
          onPointerCancel={handleJoyPointerUp}
          onLostPointerCapture={resetJoystick}
          onContextMenu={(e) => e.preventDefault()}
          className={`relative w-24 h-24 rounded-full flex items-center justify-center border-2 transition-shadow duration-100 ${
            joyActive
              ? 'bg-[#120d0b]/86 border-[#f5c762] shadow-[0_0_16px_rgba(245,199,98,0.45),inset_0_0_12px_rgba(0,0,0,0.85)]'
              : 'bg-[#120d0b]/74 border-[#c49648]/85 shadow-[0_4px_14px_rgba(0,0,0,0.85),inset_0_0_10px_rgba(0,0,0,0.8)]'
          }`}
        >
          <div className="absolute inset-2 rounded-full border border-[#8c693a]/45 pointer-events-none" />

          <span
            className={`absolute left-1.5 text-[11px] font-bold pointer-events-none transition-colors ${
              joyDir === -1 ? 'text-[#ffe49e] scale-110' : 'text-[#c9a97c]/75'
            }`}
            aria-hidden="true"
          >
            ◄
          </span>
          <span
            className={`absolute right-1.5 text-[11px] font-bold pointer-events-none transition-colors ${
              joyDir === 1 ? 'text-[#ffe49e] scale-110' : 'text-[#c9a97c]/75'
            }`}
            aria-hidden="true"
          >
            ►
          </span>

          <div
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center pointer-events-none transition-colors duration-75 ${
              joyActive
                ? 'bg-[#3d1c16] border-[#ffe08a] shadow-[0_0_12px_rgba(245,199,98,0.75)]'
                : 'bg-[#211712] border-[#d4a44a] shadow-[0_2px_8px_rgba(0,0,0,0.9)]'
            }`}
            style={{
              transform: `translate3d(${knobOffsetX}px, 0px, 0)`,
            }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#f5c762]/90 shadow-[0_0_6px_rgba(245,199,98,0.8)]" />
          </div>
        </div>
      </div>

      {/* SIBLING 2 — BOTTOM-RIGHT ONLY: Utility Row (Hỏa Mai, Phép, Hồ Lô) + Combat Grid */}
      <div
        data-testid="mobile-right-controls"
        className="fixed bottom-3 right-3 z-30 flex flex-col items-end gap-2 pointer-events-auto select-none mobile-touch-surface"
        style={{
          right: 'max(12px, env(safe-area-inset-right))',
          bottom: 'max(12px, env(safe-area-inset-bottom))',
        }}
      >
        {/* Top Utility Row: Hỏa Mai (Q), Phép (3), Hồ Lô (R) — 42px circular buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-flintlock"
            aria-label={equippedRangedDef ? `Bắn ${equippedRangedDef.name}` : 'Bắn Hỏa Mai'}
            {...makeActionHandlers('flintlock', onFireFlintlock)}
            className={`w-[42px] h-[42px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              !equippedRangedDef
                ? 'bg-[#14100d]/65 border-[#4a3b2c]/60 text-[#7d7063] opacity-40'
                : !flintlockReady
                  ? 'bg-[#1a140f]/82 border-[#6e5333] text-[#b09d82] opacity-75'
                  : pressedMap.flintlock
                    ? 'scale-95 bg-[#664112] border-[#fff0a6] text-white shadow-[0_0_16px_rgba(245,199,98,0.95)]'
                    : 'bg-[#22170e]/92 border-[#d49a42] text-[#ffe5a3] shadow-[0_3px_10px_rgba(0,0,0,0.88)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 text-[#ffd27d]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="6" />
              <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
            </svg>
            <span className="text-[7px] font-extrabold tracking-tight leading-none">
              {hud.gunCooldown > 0 ? `${hud.gunCooldown.toFixed(0)}s` : 'HỎA MAI'}
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-spell"
            aria-label={equippedSpellDef ? `Thi triển ${equippedSpellDef.name}` : 'Phép Thuật'}
            {...makeActionHandlers('spell', onCastSpell)}
            className={`w-[42px] h-[42px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              !equippedSpellDef
                ? 'bg-[#140e0c]/65 border-[#47332a]/60 text-[#7a6960] opacity-40'
                : !spellReady
                  ? 'bg-[#1a110e]/82 border-[#75432c] text-[#b09382] opacity-75'
                  : pressedMap.spell
                    ? 'scale-95 bg-[#7a2a12] border-[#ffe399] text-white shadow-[0_0_16px_rgba(255,148,71,0.95)]'
                    : 'bg-[#26120c]/92 border-[#f0803c] text-[#ffe1bd] shadow-[0_3px_10px_rgba(0,0,0,0.88)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 text-[#ffaa5c]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <path d="M12 3c2.5 3 5 5.6 5 9a5 5 0 1 1-10 0c0-3.4 2.5-6 5-9z" />
              <path d="M12 10c1 1.4 2 2.5 2 3.8a2 2 0 1 1-4 0c0-1.3 1-2.4 2-3.8z" />
            </svg>
            <span className="text-[7.5px] font-extrabold tracking-tight leading-none">
              {hud.spellCooldown > 0 ? `${hud.spellCooldown.toFixed(0)}s` : 'PHÉP'}
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-gourd"
            aria-label={`Uống Hồ Lô, còn ${hud.gourdCharges} ngụm`}
            {...makeActionHandlers('gourd', onDrinkGourd)}
            className={`w-[42px] h-[42px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              !gourdHasCharges
                ? 'bg-[#17110e]/70 border-[#574232]/75 text-[#8a796b] opacity-55'
                : pressedMap.gourd
                  ? 'scale-95 bg-[#7a1d1f] border-[#ffe399] text-white shadow-[0_0_16px_rgba(245,199,98,0.95)]'
                  : 'bg-[#241310]/92 border-[#d4a248] text-[#fff0d4] shadow-[0_3px_10px_rgba(0,0,0,0.9)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 text-[#f5c762]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M10 3h4v2.5c1.5.7 2.2 2 1.8 3.5a5.5 5.5 0 1 1-7.6 0C7.8 7.5 8.5 6.2 10 5.5V3z" />
              {gourdHasCharges && <circle cx="12" cy="14.5" r="2.2" fill="#e03131" stroke="none" />}
            </svg>
            <span className="text-[7px] font-mono-num font-extrabold leading-none text-[#ffe29e]">
              HỒ LÔ {hud.gourdCharges}
            </span>
          </button>
        </div>

        {/* Bottom Combat Grid: 3 columns, gap-2 (46px–50px circular buttons) */}
        <div className="grid grid-cols-3 gap-2 items-end justify-items-center">
          {/* Row 1, Col 1: Empty spacer */}
          <div className="w-[46px] h-[46px] pointer-events-none" aria-hidden="true" />

          {/* Row 1, Col 2: Đánh Mạnh (U) */}
          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-heavy"
            aria-label="Đánh Mạnh"
            {...makeActionHandlers('heavy', onHeavyAttack)}
            className={`w-[46px] h-[46px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              quenLangLocked
                ? 'bg-[#121615]/75 border-[#4d635d] text-[#809992] opacity-60'
                : pressedMap.heavy
                  ? 'scale-95 bg-[#6e161d] border-[#ffe08a] text-white shadow-[0_0_16px_rgba(255,90,72,0.9)]'
                  : 'bg-[#1d0e10]/90 border-[#e05d44] text-[#ffd9cc] shadow-[0_3px_12px_rgba(0,0,0,0.88)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#ff876b]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              aria-hidden="true"
            >
              <path d="M5 19L19 5M14 5h5v5M7 13l4 4" />
            </svg>
            <span className="text-[7.5px] font-extrabold tracking-tight leading-none">MẠNH</span>
          </button>

          {/* Row 1, Col 3: Nhảy (Space) */}
          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-jump"
            aria-label="Nhảy và Nhảy Đôi"
            {...makeActionHandlers(
              'jump',
              () => onJump(true),
              () => onJump(false),
            )}
            className={`w-[46px] h-[46px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              pressedMap.jump
                ? 'scale-95 bg-[#213847] border-[#bae6fd] text-white shadow-[0_0_16px_rgba(125,211,252,0.85)]'
                : 'bg-[#12171d]/90 border-[#72b8d4] text-[#e0f4ff] shadow-[0_3px_12px_rgba(0,0,0,0.88)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#9ee0ff]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path d="M12 19V6M6 11l6-6 6 6" />
            </svg>
            <span className="text-[8px] font-extrabold tracking-tight leading-none">NHẢY</span>
          </button>

          {/* Row 2, Col 1: Lướt (Shift) */}
          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-dash"
            aria-label="Lướt Né Tránh"
            {...makeActionHandlers('dash', onDash)}
            className={`w-[46px] h-[46px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              quenLangLocked
                ? 'bg-[#121615]/75 border-[#4d635d] text-[#809992] opacity-60'
                : pressedMap.dash
                  ? 'scale-95 bg-[#4a3514] border-[#fff0b3] text-white shadow-[0_0_16px_rgba(245,199,98,0.85)]'
                  : 'bg-[#181410]/90 border-[#b89458] text-[#f2e2c4] shadow-[0_3px_12px_rgba(0,0,0,0.88)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#f5d084]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M4 9h10a3 3 0 1 0-3-3M2 14h15a2.5 2.5 0 1 1-2.5 2.5M6 18h6" />
            </svg>
            <span className="text-[8px] font-extrabold tracking-tight leading-none">LƯỚT</span>
          </button>

          {/* Row 2, Col 2: Đỡ (K) */}
          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-deflect"
            aria-label="Đỡ Đòn và Phản Đòn"
            {...makeActionHandlers(
              'deflect',
              () => onDeflect(true),
              () => onDeflect(false),
            )}
            className={`w-[48px] h-[48px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              pressedMap.deflect
                ? 'scale-95 bg-[#16594f] border-[#a7fff0] text-white shadow-[0_0_18px_rgba(94,234,212,0.95)]'
                : 'bg-[#101c1a]/92 border-[#4fd1b5] text-[#d6fff7] shadow-[0_0_8px_rgba(79,209,181,0.3),0_3px_12px_rgba(0,0,0,0.88)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#7ef7df]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
              <path d="M12 7v10" />
            </svg>
            <span className="text-[8px] font-extrabold tracking-tight leading-none">ĐỠ</span>
          </button>

          {/* Row 2, Col 3: Đánh (J) */}
          <button
            type="button"
            tabIndex={-1}
            data-testid="mobile-btn-attack"
            aria-label="Đánh Thường"
            {...makeActionHandlers(
              'attack',
              () => onAttack(true),
              () => onAttack(false),
            )}
            className={`w-[50px] h-[50px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              hud.lightningCharged
                ? 'bg-[#5c3d0c]/95 border-[#fff08a] text-[#fffbeb] shadow-[0_0_22px_rgba(255,224,102,0.95)] animate-pulse'
                : pressedMap.attack
                  ? 'scale-95 bg-[#7a1920] border-[#ffe399] text-white shadow-[0_0_20px_rgba(245,199,98,0.95)]'
                  : 'bg-[#261210]/94 border-[#e0ae52] text-[#fff0d4] shadow-[0_0_12px_rgba(224,174,82,0.4),0_4px_14px_rgba(0,0,0,0.92)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#ffd875]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M4 20l5-5m0 0L19 5l1-1-1 5-8 8-2-2z" />
              <path d="M7 13l4 4" />
            </svg>
            <span className="text-[8.5px] font-display font-extrabold tracking-[0.06em] leading-none">
              {hud.lightningCharged ? 'PHẢN LÔI' : 'ĐÁNH'}
            </span>
          </button>
        </div>
      </div>
    </>
  );
};

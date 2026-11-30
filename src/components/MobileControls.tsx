import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HudSnapshot } from '../game/types';

interface MobileControlsProps {
  hud: HudSnapshot;
  onMoveAxis: (dir: -1 | 0 | 1, dropDown: boolean) => void;
  onJump: (pressed: boolean) => void;
  onAttack: (pressed: boolean) => void;
  onHeavyAttack: () => void;
  onDeflect: (pressed: boolean) => void;
  onDash: () => void;
  onGrapple: () => void;
  onInteract: () => void;
}

const JOYSTICK_MAX_RADIUS = 40;
const JOYSTICK_HORIZ_DEADZONE = 13;
const JOYSTICK_DROP_THRESHOLD = 25;

export const MobileControls: React.FC<MobileControlsProps> = ({
  hud,
  onMoveAxis,
  onJump,
  onAttack,
  onHeavyAttack,
  onDeflect,
  onDash,
  onGrapple,
  onInteract,
}) => {
  const joyBaseRef = useRef<HTMLDivElement | null>(null);
  const joyPointerIdRef = useRef<number | null>(null);
  const lastAxisRef = useRef<{ dir: -1 | 0 | 1; dropDown: boolean }>({
    dir: 0,
    dropDown: false,
  });

  const [knobOffset, setKnobOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [joyActive, setJoyActive] = useState(false);
  const [joyDir, setJoyDir] = useState<-1 | 0 | 1>(0);
  const [joyDrop, setJoyDrop] = useState(false);

  const [pressedMap, setPressedMap] = useState<Record<string, boolean>>({});
  const buttonPointersRef = useRef<Record<string, number | null>>({});

  const setBtnPressed = useCallback((id: string, active: boolean) => {
    setPressedMap((prev) => (prev[id] === active ? prev : { ...prev, [id]: active }));
  }, []);

  // Ensure all virtual touches reset cleanly on unmount or phase changes
  useEffect(() => {
    return () => {
      onMoveAxis(0, false);
      onDeflect(false);
      onAttack(false);
      onJump(false);
    };
  }, [onMoveAxis, onDeflect, onAttack, onJump]);

  const updateJoystickFromPoint = useCallback(
    (clientX: number, clientY: number) => {
      const base = joyBaseRef.current;
      if (!base) return;
      const rect = base.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rawDx = clientX - cx;
      const rawDy = clientY - cy;
      const dist = Math.hypot(rawDx, rawDy);
      const clampedDist = Math.min(JOYSTICK_MAX_RADIUS, dist);
      const angle = dist > 0.001 ? Math.atan2(rawDy, rawDx) : 0;
      const kx = Math.cos(angle) * clampedDist;
      const ky = Math.sin(angle) * clampedDist;

      setKnobOffset({ x: kx, y: ky });

      const dir: -1 | 0 | 1 =
        rawDx <= -JOYSTICK_HORIZ_DEADZONE
          ? -1
          : rawDx >= JOYSTICK_HORIZ_DEADZONE
            ? 1
            : 0;
      const dropDown =
        rawDy >= JOYSTICK_DROP_THRESHOLD && rawDy >= Math.abs(rawDx) * 0.85;

      setJoyDir(dir);
      setJoyDrop(dropDown);

      if (
        lastAxisRef.current.dir !== dir ||
        lastAxisRef.current.dropDown !== dropDown
      ) {
        lastAxisRef.current = { dir, dropDown };
        onMoveAxis(dir, dropDown);
      }
    },
    [onMoveAxis],
  );

  const resetJoystick = useCallback(() => {
    joyPointerIdRef.current = null;
    setJoyActive(false);
    setKnobOffset({ x: 0, y: 0 });
    setJoyDir(0);
    setJoyDrop(false);
    if (lastAxisRef.current.dir !== 0 || lastAxisRef.current.dropDown) {
      lastAxisRef.current = { dir: 0, dropDown: false };
      onMoveAxis(0, false);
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
    updateJoystickFromPoint(e.clientX, e.clientY);
  };

  const handleJoyPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joyPointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    updateJoystickFromPoint(e.clientX, e.clientY);
  };

  const handleJoyPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joyPointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    resetJoystick();
  };

  // Multi-touch pointer binder for independent right-hand action buttons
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

  return (
    <div
      data-testid="mobile-touch-controls"
      className="fixed inset-0 z-20 pointer-events-none mobile-touch-surface"
      style={{
        paddingLeft: 'max(14px, env(safe-area-inset-left))',
        paddingRight: 'max(14px, env(safe-area-inset-right))',
        paddingBottom: 'max(14px, env(safe-area-inset-bottom))',
      }}
    >
      {/* LEFT THUMB — RESPONSIVE VIRTUAL JOYSTICK (A / D + DROP-THROUGH) */}
      <div
        className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 pointer-events-auto mobile-touch-surface"
        style={{
          marginLeft: 'env(safe-area-inset-left)',
          marginBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        <div
          ref={joyBaseRef}
          role="slider"
          aria-label="Cần điều khiển di chuyển trái phải và thả xuống bệ"
          aria-valuemin={-1}
          aria-valuemax={1}
          aria-valuenow={joyDir}
          onPointerDown={handleJoyPointerDown}
          onPointerMove={handleJoyPointerMove}
          onPointerUp={handleJoyPointerUp}
          onPointerCancel={handleJoyPointerUp}
          onLostPointerCapture={resetJoystick}
          onContextMenu={(e) => e.preventDefault()}
          className={`relative w-[124px] h-[124px] sm:w-[136px] sm:h-[136px] rounded-full flex items-center justify-center border-2 transition-shadow duration-100 ${
            joyActive
              ? 'bg-[#120d0b]/86 border-[#f5c762] shadow-[0_0_24px_rgba(245,199,98,0.42),inset_0_0_18px_rgba(0,0,0,0.85)]'
              : 'bg-[#120d0b]/76 border-[#c49648]/85 shadow-[0_6px_22px_rgba(0,0,0,0.85),inset_0_0_16px_rgba(0,0,0,0.8)]'
          }`}
        >
          {/* Inner engraved bronze compass ring */}
          <div className="absolute inset-2.5 rounded-full border border-[#8c693a]/55 pointer-events-none" />

          {/* Directional Indicators: Left, Right, Drop-Down */}
          <span
            className={`absolute left-2.5 text-sm font-bold pointer-events-none transition-colors ${
              joyDir === -1 ? 'text-[#ffe49e] scale-110' : 'text-[#c9a97c]/75'
            }`}
            aria-hidden="true"
          >
            ◄
          </span>
          <span
            className={`absolute right-2.5 text-sm font-bold pointer-events-none transition-colors ${
              joyDir === 1 ? 'text-[#ffe49e] scale-110' : 'text-[#c9a97c]/75'
            }`}
            aria-hidden="true"
          >
            ►
          </span>
          <span
            className={`absolute bottom-2 text-[11px] font-bold pointer-events-none transition-colors ${
              joyDrop ? 'text-[#78f5e5] scale-110' : 'text-[#9e876a]/70'
            }`}
            aria-hidden="true"
          >
            ▼
          </span>

          {/* Tactile Glowing Thumbstick Knob */}
          <div
            className={`w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full border-2 flex items-center justify-center pointer-events-none transition-colors duration-75 ${
              joyDrop
                ? 'bg-[#163834] border-[#78f5e5] shadow-[0_0_18px_rgba(120,245,229,0.7)]'
                : joyActive
                  ? 'bg-[#3d1c16] border-[#ffe08a] shadow-[0_0_18px_rgba(245,199,98,0.75)]'
                  : 'bg-[#211712] border-[#d4a44a] shadow-[0_4px_12px_rgba(0,0,0,0.9)]'
            }`}
            style={{
              transform: `translate3d(${knobOffset.x}px, ${knobOffset.y}px, 0)`,
            }}
          >
            <div className="w-3.5 h-3.5 rounded-full bg-[#f5c762]/90 shadow-[0_0_8px_rgba(245,199,98,0.8)]" />
          </div>
        </div>
        <div className="mt-1 text-center text-[10px] font-bold tracking-[0.14em] text-[#ecd7b2]/90 hud-text-shadow pointer-events-none">
          {joyDrop ? 'XUỐNG BỆ' : 'DI CHUYỂN'}
        </div>
      </div>

      {/* CONTEXTUAL INTERACT ([E]) BUTTON — Pops up & glows whenever NPC/Shrine/Chest/Gate/Dialogue is active */}
      {showInteract && (
        <div
          className="absolute bottom-[164px] left-1/2 -translate-x-1/2 sm:bottom-[172px] pointer-events-auto mobile-touch-surface"
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Tương tác"
            {...makeActionHandlers('interact', onInteract)}
            className={`min-h-[48px] px-5 py-2.5 rounded-full border-2 flex items-center gap-2.5 font-display font-bold tracking-[0.08em] text-xs sm:text-sm transition-transform duration-75 ${
              pressedMap.interact
                ? 'scale-95 bg-[#4d2f12] border-[#fff0b3] text-[#ffffff] shadow-[0_0_26px_rgba(255,216,115,0.95)]'
                : 'bg-[#1a110b]/94 border-[#f5c762] text-[#fff2d1] shadow-[0_0_20px_rgba(245,199,98,0.65),0_6px_18px_rgba(0,0,0,0.9)]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#ffd97d] shrink-0"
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
        </div>
      )}

      {/* RIGHT THUMB — HIGH-CONTRAST SOULSLIKE ACTION ARC */}
      <div
        className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-[216px] h-[212px] sm:w-[234px] sm:h-[228px] pointer-events-none mobile-touch-surface"
        style={{
          marginRight: 'env(safe-area-inset-right)',
          marginBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {/* Contextual Móc Câu (F) — Pops up & glows when Đèn Hồn is in range */}
        {showGrapple && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="Móc Câu Đèn Hồn"
            {...makeActionHandlers('grapple', onGrapple)}
            className={`pointer-events-auto absolute -top-3 right-[66px] w-[60px] h-[60px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
              pressedMap.grapple
                ? 'scale-92 bg-[#5c2b0e] border-[#fff0a6] text-white shadow-[0_0_28px_rgba(255,214,94,0.95)]'
                : 'bg-[#29130b]/94 border-[#ffbc42] text-[#fff0c2] shadow-[0_0_22px_rgba(255,176,58,0.85),0_6px_16px_rgba(0,0,0,0.9)] animate-pulse'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#ffd978]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M18 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM16.5 7.5L7 17" />
              <path d="M7 12v5h5" />
            </svg>
            <span className="text-[9px] font-extrabold tracking-wider leading-none">MÓC CÂU</span>
          </button>
        )}

        {/* Đánh Mạnh (U) — Upper-left of Attack arc */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Đánh Mạnh"
          {...makeActionHandlers('heavy', onHeavyAttack)}
          className={`pointer-events-auto absolute top-[34px] left-[28px] w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
            quenLangLocked
              ? 'bg-[#121615]/75 border-[#4d635d] text-[#809992] opacity-60'
              : pressedMap.heavy
                ? 'scale-92 bg-[#6e161d] border-[#ffe08a] text-white shadow-[0_0_22px_rgba(255,90,72,0.9)]'
                : 'bg-[#1d0e10]/90 border-[#e05d44] text-[#ffd9cc] shadow-[0_4px_16px_rgba(0,0,0,0.9)]'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-[#ff876b]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            aria-hidden="true"
          >
            <path d="M5 19L19 5M14 5h5v5M7 13l4 4" />
          </svg>
          <span className="text-[10px] font-extrabold tracking-wider leading-none">MẠNH</span>
        </button>

        {/* Nhảy (Space / Double Jump) — Upper-right of Attack arc */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Nhảy và Nhảy Đôi"
          {...makeActionHandlers(
            'jump',
            () => onJump(true),
            () => onJump(false),
          )}
          className={`pointer-events-auto absolute top-[26px] right-[6px] w-[60px] h-[60px] sm:w-[64px] sm:h-[64px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
            pressedMap.jump
              ? 'scale-92 bg-[#213847] border-[#bae6fd] text-white shadow-[0_0_22px_rgba(125,211,252,0.85)]'
              : 'bg-[#12171d]/90 border-[#72b8d4] text-[#e0f4ff] shadow-[0_4px_16px_rgba(0,0,0,0.9)]'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-[#9ee0ff]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            aria-hidden="true"
          >
            <path d="M12 19V6M6 11l6-6 6 6" />
          </svg>
          <span className="text-[10px] font-extrabold tracking-wider leading-none">NHẢY</span>
        </button>

        {/* Đỡ Đòn (K — Tap 180ms Deflect / Hold Guard) — Large jade-gold button beside Attack */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Đỡ Đòn và Phản Đòn"
          {...makeActionHandlers(
            'deflect',
            () => onDeflect(true),
            () => onDeflect(false),
          )}
          className={`pointer-events-auto absolute bottom-[64px] left-[2px] w-[68px] h-[68px] sm:w-[72px] sm:h-[72px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
            pressedMap.deflect
              ? 'scale-92 bg-[#16594f] border-[#a7fff0] text-white shadow-[0_0_26px_rgba(94,234,212,0.95)]'
              : 'bg-[#101c1a]/92 border-[#4fd1b5] text-[#d6fff7] shadow-[0_0_12px_rgba(79,209,181,0.35),0_6px_18px_rgba(0,0,0,0.9)]'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 text-[#7ef7df]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
            <path d="M12 7v10" />
          </svg>
          <span className="text-[11px] font-extrabold tracking-wider leading-none">ĐỠ ĐÒN</span>
        </button>

        {/* Né / Lướt (Shift) — Bottom-left of Attack arc */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Né Tránh"
          {...makeActionHandlers('dash', onDash)}
          className={`pointer-events-auto absolute bottom-[4px] left-[50px] w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-full border-2 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 ${
            quenLangLocked
              ? 'bg-[#121615]/75 border-[#4d635d] text-[#809992] opacity-60'
              : pressedMap.dash
                ? 'scale-92 bg-[#4a3514] border-[#fff0b3] text-white shadow-[0_0_22px_rgba(245,199,98,0.85)]'
                : 'bg-[#181410]/90 border-[#b89458] text-[#f2e2c4] shadow-[0_4px_16px_rgba(0,0,0,0.9)]'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-[#f5d084]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M4 9h10a3 3 0 1 0-3-3M2 14h15a2.5 2.5 0 1 1-2.5 2.5M6 18h6" />
          </svg>
          <span className="text-[10px] font-extrabold tracking-wider leading-none">NÉ</span>
        </button>

        {/* Đánh Thường (J — Primary Large Anchor Button) */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Đánh Thường"
          {...makeActionHandlers(
            'attack',
            () => onAttack(true),
            () => onAttack(false),
          )}
          className={`pointer-events-auto absolute bottom-[12px] right-[8px] w-[78px] h-[78px] sm:w-[84px] sm:h-[84px] rounded-full border-[2.5px] flex flex-col items-center justify-center gap-1 transition-transform duration-75 ${
            hud.lightningCharged
              ? 'bg-[#5c3d0c]/95 border-[#fff08a] text-[#fffbeb] shadow-[0_0_30px_rgba(255,224,102,0.95)] animate-pulse'
              : pressedMap.attack
                ? 'scale-92 bg-[#7a1920] border-[#ffe399] text-white shadow-[0_0_28px_rgba(245,199,98,0.95)]'
                : 'bg-[#261210]/94 border-[#e0ae52] text-[#fff0d4] shadow-[0_0_18px_rgba(224,174,82,0.42),0_6px_22px_rgba(0,0,0,0.92)]'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 text-[#ffd875]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M4 20l5-5m0 0L19 5l1-1-1 5-8 8-2-2z" />
            <path d="M7 13l4 4" />
          </svg>
          <span className="text-[11px] font-display font-extrabold tracking-[0.1em] leading-none">
            {hud.lightningCharged ? 'PHẢN LÔI' : 'ĐÁNH'}
          </span>
        </button>
      </div>
    </div>
  );
};

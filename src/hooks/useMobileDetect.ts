import { useEffect, useState } from 'react';

export interface MobileDetectState {
  isMobileDevice: boolean;
  isPortrait: boolean;
}

function detectMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  const ua = navigator.userAgent || '';
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const iPadDesktopUa =
    navigator.platform === 'MacIntel' && (navigator.maxTouchPoints ?? 0) > 1;
  const hasFinePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(any-pointer: fine)').matches;
  const coarsePointerOnly =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches &&
    !hasFinePointer;
  return Boolean(mobileUa || iPadDesktopUa || coarsePointerOnly);
}

function detectPortrait(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerHeight > window.innerWidth;
}

export function useMobileDetect(): MobileDetectState {
  const [state, setState] = useState<MobileDetectState>(() => ({
    isMobileDevice: detectMobileDevice(),
    isPortrait: detectPortrait(),
  }));

  useEffect(() => {
    const update = () => {
      const nextMobile = detectMobileDevice();
      const nextPortrait = detectPortrait();
      setState((prev) =>
        prev.isMobileDevice === nextMobile && prev.isPortrait === nextPortrait
          ? prev
          : { isMobileDevice: nextMobile, isPortrait: nextPortrait },
      );
    };

    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    const mq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: coarse)')
        : null;
    if (mq && typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update);
    }
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      if (mq && typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', update);
      }
    };
  }, []);

  return state;
}

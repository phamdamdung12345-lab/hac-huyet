import { useEffect, useState } from 'react';

export interface MobileDetectState {
  isMobileDevice: boolean;
  isPortrait: boolean;
}

function detectMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  const coarsePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const touchTabletViewport =
    (navigator.maxTouchPoints ?? 0) > 0 && window.innerWidth <= 1024;
  return Boolean(coarsePointer || mobileUa || touchTabletViewport);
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

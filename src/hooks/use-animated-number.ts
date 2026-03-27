'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

type Options = {
  durationMs?: number;
  delayMs?: number;
  decimals?: number;
};

function easeOutExpo(t: number) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function useAnimatedNumber(target: number, options: Options = {}) {
  const { durationMs = 820, delayMs = 0, decimals = 0 } = options;
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReduced) return;

    let cancelled = false;

    const delayTimer = window.setTimeout(() => {
      const t0 = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = (now - t0) / durationMs;
        const t = Math.min(1, easeOutExpo(elapsed));
        const v = target * t;
        setDisplay(decimals > 0 ? Number(v.toFixed(decimals)) : Math.round(v));
        if (elapsed < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setDisplay(target);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      cancelled = true;
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(rafRef.current);
    };
  }, [target, durationMs, delayMs, decimals, prefersReduced]);

  if (prefersReduced) return target;
  return display;
}

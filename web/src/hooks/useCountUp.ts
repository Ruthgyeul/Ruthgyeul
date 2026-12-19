"use client";

import { useEffect, useState } from "react";

const DEFAULT_DURATION_MS = 900;

/**
 * Animate an integer from 0 up to `target` once, on mount. Honors
 * prefers-reduced-motion (jumps straight to the value). setState only ever
 * happens inside rAF / a microtask, never synchronously in the effect body.
 */
export function useCountUp(target: number, duration = DEFAULT_DURATION_MS): number {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || target <= 0) {
      queueMicrotask(() => setValue(target));
      return;
    }
    let raf = 0;
    let startTs = 0;
    const step = (ts: number) => {
      if (!startTs) startTs = ts;
      const progress = Math.min(1, (ts - startTs) / duration);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

"use client";

import { useEffect } from "react";

/**
 * Prevent the page behind an overlay (mobile menu, dialog) from scrolling
 * while `locked` is true. Restores the previous value on unlock/unmount.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const { style } = document.body;
    const previous = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previous;
    };
  }, [locked]);
}

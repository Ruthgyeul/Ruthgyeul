"use client";

import { useCallback, useSyncExternalStore } from "react";
import { THEME_ATTRIBUTE, THEME_STORAGE_KEY, type ThemeMode } from "@/lib/theme-mode";

/** Re-render whenever the theme attribute on <html> changes (from any toggle). */
function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [THEME_ATTRIBUTE] });
  return () => observer.disconnect();
}

const getSnapshot = (): ThemeMode =>
  document.documentElement.getAttribute(THEME_ATTRIBUTE) === "dark" ? "dark" : "light";

/** The theme is unknown on the server; it is applied by the pre-paint script. */
const getServerSnapshot = (): ThemeMode | null => null;

/**
 * Current theme plus setters. The <html> attribute is the single source of
 * truth; an explicit choice is persisted so it survives reloads.
 */
export function useTheme(): { theme: ThemeMode | null; setTheme: (next: ThemeMode) => void; toggle: () => void } {
  const theme = useSyncExternalStore<ThemeMode | null>(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((next: ThemeMode) => {
    document.documentElement.setAttribute(THEME_ATTRIBUTE, next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode, blocked): the choice lasts for this page only.
    }
  }, []);

  const toggle = useCallback(() => setTheme(getSnapshot() === "dark" ? "light" : "dark"), [setTheme]);

  return { theme, setTheme, toggle };
}

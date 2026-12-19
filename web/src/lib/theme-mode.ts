/**
 * Light/dark theme resolution — shared by the pre-paint inline script (see
 * layout.tsx) and the `useTheme` hook, so both always agree.
 *
 * Precedence: an explicit choice saved in localStorage, otherwise the
 * operating-system preference.
 */

export type ThemeMode = "light" | "dark";

/** localStorage key holding an explicit user choice. */
export const THEME_STORAGE_KEY = "theme";

/** Attribute on <html> that globals.css keys every color token off. */
export const THEME_ATTRIBUTE = "data-theme";

export const DARK_QUERY = "(prefers-color-scheme: dark)";

export const isThemeMode = (value: unknown): value is ThemeMode => value === "light" || value === "dark";

/** Pick the theme to apply from a stored choice and the OS preference. */
export function resolveTheme(stored: string | null, prefersDark: boolean): ThemeMode {
  if (isThemeMode(stored)) return stored;
  return prefersDark ? "dark" : "light";
}

/**
 * Inline script source executed in <head> before first paint. It mirrors
 * `resolveTheme` (kept in sync by theme-mode.test.ts) so the page never
 * flashes the wrong theme. Falls back to light if storage is unavailable.
 */
export const themeInitScript = `(function(){var d=document.documentElement;try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var t=s==="light"||s==="dark"?s:window.matchMedia(${JSON.stringify(
  DARK_QUERY,
)}).matches?"dark":"light";d.setAttribute(${JSON.stringify(THEME_ATTRIBUTE)},t)}catch(e){d.setAttribute(${JSON.stringify(
  THEME_ATTRIBUTE,
)},"light")}})();`;

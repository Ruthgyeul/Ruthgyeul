import { describe, expect, it } from "vitest";
import { resolveTheme, THEME_ATTRIBUTE, THEME_STORAGE_KEY, themeInitScript, type ThemeMode } from "./theme-mode";

/** Run the inline init script against stubbed browser globals; return the applied theme. */
function runInitScript(stored: string | null, prefersDark: boolean, storageThrows = false): string | null {
  const attributes = new Map<string, string>();
  const document = {
    documentElement: { setAttribute: (name: string, value: string) => attributes.set(name, value) },
  };
  const localStorage = {
    getItem: (key: string) => {
      if (storageThrows) throw new Error("storage disabled");
      return key === THEME_STORAGE_KEY ? stored : null;
    },
  };
  const window = { matchMedia: () => ({ matches: prefersDark }) };
  new Function("document", "localStorage", "window", themeInitScript)(document, localStorage, window);
  return attributes.get(THEME_ATTRIBUTE) ?? null;
}

describe("resolveTheme", () => {
  it("prefers an explicit stored choice", () => {
    expect(resolveTheme("dark", false)).toBe("dark");
    expect(resolveTheme("light", true)).toBe("light");
  });

  it("falls back to the OS preference for missing or invalid values", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
    expect(resolveTheme("sepia", true)).toBe("dark");
  });
});

describe("themeInitScript", () => {
  const cases: Array<[string | null, boolean]> = [
    ["dark", false],
    ["light", true],
    [null, true],
    [null, false],
    ["invalid", true],
  ];

  it.each(cases)("matches resolveTheme for stored=%s prefersDark=%s", (stored, prefersDark) => {
    const expected: ThemeMode = resolveTheme(stored, prefersDark);
    expect(runInitScript(stored, prefersDark)).toBe(expected);
  });

  it("falls back to light when storage throws", () => {
    expect(runInitScript(null, true, true)).toBe("light");
  });
});

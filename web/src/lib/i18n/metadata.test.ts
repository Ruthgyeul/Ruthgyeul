import { describe, expect, it } from "vitest";
import { defaultLocale, localeMeta, locales, localizedPath } from "./config";
import { alternateOgLocales, hreflangAlternates, pageAlternates, X_DEFAULT } from "./metadata";

describe("hreflangAlternates", () => {
  it("lists every locale and points x-default at the default locale", () => {
    const alternates = hreflangAlternates("/docs");
    for (const locale of locales) {
      expect(alternates[localeMeta[locale].hreflang]).toBe(localizedPath(locale, "/docs"));
    }
    expect(alternates[X_DEFAULT]).toBe(localizedPath(defaultLocale, "/docs"));
    expect(Object.keys(alternates)).toHaveLength(locales.length + 1);
  });
});

describe("pageAlternates", () => {
  it("uses the page in its own locale as canonical", () => {
    for (const locale of locales) {
      expect(pageAlternates(locale, "/").canonical).toBe(localizedPath(locale, "/"));
    }
  });
});

describe("alternateOgLocales", () => {
  it("lists the other locales only", () => {
    for (const locale of locales) {
      const others = alternateOgLocales(locale);
      expect(others).not.toContain(localeMeta[locale].ogLocale);
      expect(others).toHaveLength(locales.length - 1);
    }
  });
});

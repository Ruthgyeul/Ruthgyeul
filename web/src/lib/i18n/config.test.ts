import { describe, expect, it } from "vitest";
import { defaultLocale, isLocale, localeMeta, locales, localizedPath, toLocale, withLocalePrefix } from "./config";

describe("locale list", () => {
  it("includes the default locale and has metadata for every locale", () => {
    expect(locales).toContain(defaultLocale);
    for (const locale of locales) {
      expect(localeMeta[locale].endonym).not.toBe("");
    }
  });
});

describe("isLocale / toLocale", () => {
  it("accepts only configured locales", () => {
    expect(isLocale(defaultLocale)).toBe(true);
    expect(isLocale("xx")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale(["en"])).toBe(false);
  });

  it("falls back to the default locale for anything unknown", () => {
    expect(toLocale("xx")).toBe(defaultLocale);
    expect(toLocale(null)).toBe(defaultLocale);
    expect(toLocale(defaultLocale)).toBe(defaultLocale);
  });
});

describe("withLocalePrefix", () => {
  it("leaves the href unchanged without a prefix", () => {
    expect(withLocalePrefix(undefined, "/docs#awards")).toBe("/docs#awards");
  });

  it("prefixes the root without a trailing slash", () => {
    expect(withLocalePrefix("ko", "/")).toBe("/ko");
    expect(withLocalePrefix("ko", "/#top")).toBe("/ko#top");
  });

  it("prefixes nested paths and keeps the query string and hash", () => {
    expect(withLocalePrefix("ko", "/docs")).toBe("/ko/docs");
    expect(withLocalePrefix("ko", "/docs#awards")).toBe("/ko/docs#awards");
    expect(withLocalePrefix("ko", "/docs?x=1#a")).toBe("/ko/docs?x=1#a");
  });
});

describe("localizedPath", () => {
  it("keeps the default locale unprefixed", () => {
    expect(localizedPath(defaultLocale, "/")).toBe("/");
    expect(localizedPath(defaultLocale, "/docs#profile")).toBe("/docs#profile");
  });
});

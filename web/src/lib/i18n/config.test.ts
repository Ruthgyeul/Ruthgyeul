import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  isLocale,
  localeMeta,
  locales,
  localizedPath,
  splitLocalePath,
  toLocale,
  withLocalePrefix,
} from "./config";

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
    expect(isLocale("ko")).toBe(true);
    expect(isLocale("ko-KR")).toBe(false);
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

  it("prefixes Korean pages with /ko", () => {
    expect(localizedPath("ko", "/")).toBe("/ko");
    expect(localizedPath("ko", "/docs#profile")).toBe("/ko/docs#profile");
  });
});

describe("splitLocalePath", () => {
  it("treats unprefixed paths as the default locale", () => {
    expect(splitLocalePath("/docs")).toEqual({ locale: defaultLocale, path: "/docs" });
    expect(splitLocalePath("/")).toEqual({ locale: defaultLocale, path: "/" });
    expect(splitLocalePath("")).toEqual({ locale: defaultLocale, path: "/" });
  });

  it("strips a locale prefix", () => {
    expect(splitLocalePath(`/${defaultLocale}/docs`)).toEqual({ locale: defaultLocale, path: "/docs" });
    expect(splitLocalePath(`/${defaultLocale}`)).toEqual({ locale: defaultLocale, path: "/" });
    expect(splitLocalePath("/ko/docs")).toEqual({ locale: "ko", path: "/docs" });
    expect(splitLocalePath("/ko")).toEqual({ locale: "ko", path: "/" });
  });

  it("leaves unknown first segments in the path", () => {
    expect(splitLocalePath("/xx/docs")).toEqual({ locale: defaultLocale, path: "/xx/docs" });
  });

  it("round-trips with localizedPath for every locale", () => {
    for (const locale of locales) {
      expect(splitLocalePath(localizedPath(locale, "/docs"))).toEqual({ locale, path: "/docs" });
      expect(splitLocalePath(localizedPath(locale, "/"))).toEqual({ locale, path: "/" });
    }
  });
});

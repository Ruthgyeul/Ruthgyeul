import { describe, expect, it } from "vitest";
import { resolveRoute, type RoutingConfig } from "./routing";

const config: RoutingConfig = { locales: ["en", "ko"], defaultLocale: "en" };

describe("resolveRoute", () => {
  it("rewrites unprefixed paths to the default locale", () => {
    expect(resolveRoute("/", config)).toEqual({ type: "rewrite", locale: "en", pathname: "/en" });
    expect(resolveRoute("/docs", config)).toEqual({ type: "rewrite", locale: "en", pathname: "/en/docs" });
    expect(resolveRoute("/missing/page", config)).toEqual({
      type: "rewrite",
      locale: "en",
      pathname: "/en/missing/page",
    });
  });

  it("serves other locales at their prefix", () => {
    expect(resolveRoute("/ko", config)).toEqual({ type: "next", locale: "ko" });
    expect(resolveRoute("/ko/docs", config)).toEqual({ type: "next", locale: "ko" });
  });

  it("permanently redirects the default locale's prefix to the unprefixed URL", () => {
    expect(resolveRoute("/en", config)).toEqual({ type: "redirect", locale: "en", pathname: "/", status: 308 });
    expect(resolveRoute("/en/docs", config)).toEqual({
      type: "redirect",
      locale: "en",
      pathname: "/docs",
      status: 308,
    });
  });

  it("does not mistake a path that only starts with a locale code", () => {
    expect(resolveRoute("/kotlin", config)).toEqual({ type: "rewrite", locale: "en", pathname: "/en/kotlin" });
  });
});

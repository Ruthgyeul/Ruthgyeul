import { describe, expect, it } from "vitest";
import { NEGOTIATION_HEADERS, resolveRoute, type RoutingConfig } from "./routing";

const config: RoutingConfig = { locales: ["en", "ko"], defaultLocale: "en" };
const route = (pathname: string, extra: { acceptLanguage?: string; cookieLocale?: string } = {}) =>
  resolveRoute({ pathname, ...extra }, config);

const vary = NEGOTIATION_HEADERS;

describe("resolveRoute", () => {
  it("rewrites unprefixed paths to the default locale", () => {
    expect(route("/")).toEqual({ type: "rewrite", locale: "en", vary, pathname: "/en" });
    expect(route("/docs")).toEqual({ type: "rewrite", locale: "en", vary, pathname: "/en/docs" });
    expect(route("/missing/page")).toEqual({ type: "rewrite", locale: "en", vary, pathname: "/en/missing/page" });
  });

  it("serves other locales at their prefix", () => {
    expect(route("/ko")).toEqual({ type: "next", locale: "ko", vary: [] });
    expect(route("/ko/docs")).toEqual({ type: "next", locale: "ko", vary: [] });
  });

  it("permanently redirects the default locale's prefix to the unprefixed URL", () => {
    expect(route("/en")).toEqual({ type: "redirect", locale: "en", vary: [], pathname: "/", status: 308 });
    expect(route("/en/docs")).toEqual({ type: "redirect", locale: "en", vary: [], pathname: "/docs", status: 308 });
  });

  it("does not mistake a path that only starts with a locale code", () => {
    expect(route("/kotlin")).toEqual({ type: "rewrite", locale: "en", vary, pathname: "/en/kotlin" });
  });
});

describe("resolveRoute — first-visit negotiation", () => {
  it("sends browsers that prefer another locale to its prefix", () => {
    expect(route("/", { acceptLanguage: "ko-KR,ko;q=0.9,en;q=0.8" })).toEqual({
      type: "redirect",
      locale: "ko",
      vary,
      pathname: "/ko",
      status: 307,
    });
    expect(route("/docs", { acceptLanguage: "ko" })).toMatchObject({ type: "redirect", pathname: "/ko/docs" });
  });

  it("keeps the default locale for browsers that prefer it or name nothing supported", () => {
    expect(route("/", { acceptLanguage: "en-US,ko;q=0.5" })).toMatchObject({ type: "rewrite", pathname: "/en" });
    expect(route("/", { acceptLanguage: "fr-FR" })).toMatchObject({ type: "rewrite", pathname: "/en" });
  });

  it("lets an explicit choice in the cookie win over the browser language", () => {
    expect(route("/", { acceptLanguage: "ko", cookieLocale: "en" })).toMatchObject({ type: "rewrite" });
    expect(route("/docs", { acceptLanguage: "en", cookieLocale: "ko" })).toMatchObject({
      type: "redirect",
      pathname: "/ko/docs",
      status: 307,
    });
  });

  it("ignores an unsupported cookie value", () => {
    expect(route("/", { acceptLanguage: "ko", cookieLocale: "xx" })).toMatchObject({ pathname: "/ko" });
    expect(route("/", { cookieLocale: "../ko" })).toMatchObject({ type: "rewrite", pathname: "/en" });
  });

  it("never redirects a prefixed URL, whatever the preferences", () => {
    expect(route("/ko/docs", { acceptLanguage: "en", cookieLocale: "en" })).toEqual({
      type: "next",
      locale: "ko",
      vary: [],
    });
    expect(route("/en/docs", { cookieLocale: "ko" })).toMatchObject({ status: 308, pathname: "/docs" });
  });
});

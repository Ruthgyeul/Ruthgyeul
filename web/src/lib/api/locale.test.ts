import { describe, expect, it } from "vitest";
import { defaultLocale } from "../i18n/config";
import { langQuery, requestedLocale } from "./locale";

describe("requestedLocale", () => {
  it("uses the default locale when lang is missing", () => {
    expect(requestedLocale(new URLSearchParams())).toBe(defaultLocale);
  });

  it("accepts a supported locale", () => {
    expect(requestedLocale(new URLSearchParams("lang=en"))).toBe("en");
  });

  it("falls back for unsupported or malformed values", () => {
    for (const value of ["fr", "EN", "", "en-US", "../etc"]) {
      expect(requestedLocale(new URLSearchParams({ lang: value }))).toBe(defaultLocale);
    }
  });
});

describe("langQuery", () => {
  it("is empty for the default locale", () => {
    expect(langQuery(defaultLocale)).toBe("");
  });
});

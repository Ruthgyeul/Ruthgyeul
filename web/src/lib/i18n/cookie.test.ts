import { describe, expect, it } from "vitest";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE } from "./config";
import { localeCookie } from "./cookie";

describe("localeCookie", () => {
  it("stores the locale site-wide for a year", () => {
    expect(localeCookie("en", { secure: false })).toBe(
      `${LOCALE_COOKIE}=en; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax`,
    );
  });

  it("adds Secure on https", () => {
    expect(localeCookie("en", { secure: true }).endsWith("; Secure")).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { pickLocale } from "./negotiate";

const supported = ["en", "ko"] as const;

describe("pickLocale", () => {
  it("returns null without a usable header", () => {
    expect(pickLocale(null, supported)).toBeNull();
    expect(pickLocale(undefined, supported)).toBeNull();
    expect(pickLocale("", supported)).toBeNull();
    expect(pickLocale("*", supported)).toBeNull();
  });

  it("matches region-qualified tags on their primary subtag", () => {
    expect(pickLocale("ko-KR", supported)).toBe("ko");
    expect(pickLocale("EN-us", supported)).toBe("en");
  });

  it("follows quality values over list order", () => {
    expect(pickLocale("en;q=0.5, ko;q=0.8", supported)).toBe("ko");
    expect(pickLocale("ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7", supported)).toBe("ko");
    expect(pickLocale("en-US,en;q=0.9,ko;q=0.8", supported)).toBe("en");
  });

  it("keeps list order on equal quality", () => {
    expect(pickLocale("ko, en", supported)).toBe("ko");
    expect(pickLocale("en, ko", supported)).toBe("en");
  });

  it("skips unsupported languages and refused ranges", () => {
    expect(pickLocale("fr-FR, de;q=0.9, ko;q=0.1", supported)).toBe("ko");
    expect(pickLocale("ko;q=0, en;q=0.2", supported)).toBe("en");
    expect(pickLocale("fr, ja", supported)).toBeNull();
  });

  it("treats malformed quality values as refused", () => {
    expect(pickLocale("ko;q=abc, en;q=0.1", supported)).toBe("en");
    expect(pickLocale("ko;q=2, en;q=0.1", supported)).toBe("en");
  });
});

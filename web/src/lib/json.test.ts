import { describe, expect, it } from "vitest";
import { linesToText, toInlineScriptJson, tokenizeJson, type JsonValue } from "./json";

const samples: Array<[string, JsonValue]> = [
  ["scalar string", "hello"],
  ["scalar number", 42],
  ["null", null],
  ["empty object", {}],
  ["empty array", []],
  ["flat object", { name: "Jaeah Lee", year: 2, open: true, note: null }],
  ["nested", { focus: ["web3", "cloud"], school: { name: "Inha", tags: [] }, list: [{ a: 1 }, { b: [1, 2] }] }],
  ["escaped strings", { quote: 'say "hi"', path: "C:\\dir", unicode: "이재아" }],
];

describe("tokenizeJson", () => {
  it.each(samples)("round-trips %s to JSON.stringify output", (_name, value) => {
    expect(linesToText(tokenizeJson(value))).toBe(JSON.stringify(value, null, 2));
  });

  it("honors a custom indent size", () => {
    const value = { a: [1, { b: 2 }] };
    expect(linesToText(tokenizeJson(value, 4))).toBe(JSON.stringify(value, null, 4));
  });

  it("classifies keys, strings, numbers and literals", () => {
    const [, line] = tokenizeJson({ name: "x" });
    expect(line?.tokens.map((t) => t.kind)).toEqual(["key", "punctuation", "string"]);

    const kinds = tokenizeJson([1, true, null]).flatMap((l) => l.tokens.map((t) => t.kind));
    expect(kinds).toContain("number");
    expect(kinds.filter((k) => k === "literal")).toHaveLength(2);
  });
});

describe("toInlineScriptJson", () => {
  const hostile = { name: "</script><script>alert(1)</script>", note: "a & b <!-- c -->\u2028" };

  it("cannot close the surrounding script element", () => {
    const out = toInlineScriptJson(hostile);
    expect(out).not.toMatch(/[<>&\u2028\u2029]/);
  });

  it("still parses back to the same value", () => {
    expect(JSON.parse(toInlineScriptJson(hostile))).toEqual(hostile);
  });
});

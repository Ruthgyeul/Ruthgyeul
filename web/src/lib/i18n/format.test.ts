import { describe, expect, it } from "vitest";
import { formatPlural, interpolate, placeholdersOf, selectPlural } from "./format";

describe("interpolate", () => {
  it("fills named placeholders", () => {
    expect(interpolate("{shown} of {total} items", { shown: 3, total: 7 })).toBe("3 of 7 items");
  });

  it("fills a placeholder used more than once", () => {
    expect(interpolate("{a}-{a}", { a: "x" })).toBe("x-x");
  });

  it("leaves unknown placeholders as written", () => {
    expect(interpolate("Hello {name}", {})).toBe("Hello {name}");
  });
});

describe("placeholdersOf", () => {
  it("lists placeholder names sorted and de-duplicated", () => {
    expect(placeholdersOf("{b} {a} {b}")).toEqual(["a", "b"]);
    expect(placeholdersOf("no placeholders")).toEqual([]);
  });
});

describe("selectPlural", () => {
  const forms = { one: "one", other: "other" };

  it("uses English cardinal rules", () => {
    expect(selectPlural("en", 1, forms)).toBe("one");
    expect(selectPlural("en", 0, forms)).toBe("other");
    expect(selectPlural("en", 5, forms)).toBe("other");
  });

  it("falls back to `other` for languages without a `one` form", () => {
    expect(selectPlural("ko", 1, forms)).toBe("other");
  });

  it("supports ordinal rules", () => {
    const ordinal = { one: "st", two: "nd", few: "rd", other: "th" };
    expect(selectPlural("en", 1, ordinal, "ordinal")).toBe("st");
    expect(selectPlural("en", 22, ordinal, "ordinal")).toBe("nd");
    expect(selectPlural("en", 13, ordinal, "ordinal")).toBe("th");
  });
});

describe("formatPlural", () => {
  it("chooses a form and fills {count} plus extra variables", () => {
    const forms = { one: "{count} contribution on {when}", other: "{count} contributions on {when}" };
    expect(formatPlural("en", 1, forms, { when: "Jul 10" })).toBe("1 contribution on Jul 10");
    expect(formatPlural("en", 4, forms, { when: "Jul 10" })).toBe("4 contributions on Jul 10");
  });
});

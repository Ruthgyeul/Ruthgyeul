import { describe, expect, it } from "vitest";
import { contributionLabel, formatCount, monthName, plural, relativeTime } from "./format";

describe("plural", () => {
  it("adds an 's' for anything other than exactly one", () => {
    expect(plural(1, "day")).toBe("1 day");
    expect(plural(0, "day")).toBe("0 days");
    expect(plural(5, "day")).toBe("5 days");
  });
});

describe("relativeTime", () => {
  const now = new Date("2026-12-19T12:00:00Z");

  it("returns an empty string for an invalid timestamp", () => {
    expect(relativeTime("not-a-date", now)).toBe("");
  });

  it("uses 'today' and 'yesterday' for the last two days", () => {
    expect(relativeTime("2026-12-19T08:00:00Z", now)).toBe("today");
    expect(relativeTime("2026-12-18T08:00:00Z", now)).toBe("yesterday");
  });

  it("treats future timestamps as today", () => {
    expect(relativeTime("2026-12-25T00:00:00Z", now)).toBe("today");
  });

  it("counts days, then months, then years", () => {
    expect(relativeTime("2026-12-16T12:00:00Z", now)).toBe("3 days ago");
    expect(relativeTime("2026-10-19T12:00:00Z", now)).toBe("2 months ago");
    expect(relativeTime("2025-11-01T12:00:00Z", now)).toBe("1 year ago");
    expect(relativeTime("2023-12-01T12:00:00Z", now)).toBe("3 years ago");
  });
});

describe("contributionLabel", () => {
  it("returns an empty string for blank (future) cells", () => {
    expect(contributionLabel("", 0)).toBe("");
  });

  it("describes empty, single and multiple contribution days", () => {
    expect(contributionLabel("2026-07-10", 0)).toBe("No contributions on Jul 10");
    expect(contributionLabel("2026-07-10", 1)).toBe("1 contribution on Jul 10");
    expect(contributionLabel("2026-01-03", 12)).toBe("12 contributions on Jan 3");
  });
});

describe("monthName", () => {
  it("maps month numbers to short names", () => {
    expect(monthName("1")).toBe("Jan");
    expect(monthName("12")).toBe("Dec");
  });

  it("returns an empty string for blank or invalid labels", () => {
    expect(monthName("")).toBe("");
    expect(monthName("13")).toBe("");
    expect(monthName("x")).toBe("");
  });
});

describe("formatCount", () => {
  it("adds thousands separators", () => {
    expect(formatCount(0)).toBe("0");
    expect(formatCount(1234)).toBe("1,234");
  });
});

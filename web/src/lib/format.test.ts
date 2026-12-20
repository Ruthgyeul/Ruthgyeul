import { describe, expect, it } from "vitest";
import { contributionLabel, formatCount, monthName, relativeTime, weekdayNames } from "./format";

describe("relativeTime", () => {
  const now = new Date("2026-12-19T12:00:00Z");

  it("returns an empty string for an invalid timestamp", () => {
    expect(relativeTime("not-a-date", "en", now)).toBe("");
  });

  it("uses 'today' and 'yesterday' for the last two days", () => {
    expect(relativeTime("2026-12-19T08:00:00Z", "en", now)).toBe("today");
    expect(relativeTime("2026-12-18T08:00:00Z", "en", now)).toBe("yesterday");
  });

  it("treats future timestamps as today", () => {
    expect(relativeTime("2026-12-25T00:00:00Z", "en", now)).toBe("today");
  });

  it("counts days, then months, then years", () => {
    expect(relativeTime("2026-12-16T12:00:00Z", "en", now)).toBe("3 days ago");
    expect(relativeTime("2026-11-15T12:00:00Z", "en", now)).toBe("1 month ago");
    expect(relativeTime("2026-10-19T12:00:00Z", "en", now)).toBe("2 months ago");
    expect(relativeTime("2025-11-01T12:00:00Z", "en", now)).toBe("1 year ago");
    expect(relativeTime("2023-12-01T12:00:00Z", "en", now)).toBe("3 years ago");
  });

  it("follows the locale", () => {
    expect(relativeTime("2026-12-18T08:00:00Z", "ko", now)).toBe("어제");
    expect(relativeTime("2026-12-16T12:00:00Z", "ko", now)).toBe("3일 전");
  });
});

describe("weekdayNames", () => {
  it("lists short weekday names starting on Sunday", () => {
    expect(weekdayNames("en")).toEqual(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
    expect(weekdayNames("ko")[1]).toBe("월");
  });
});

describe("contributionLabel", () => {
  const messages = {
    none: "No contributions on {when}",
    some: { one: "{count} contribution on {when}", other: "{count} contributions on {when}" },
  };

  it("returns an empty string for blank (future) cells", () => {
    expect(contributionLabel("", 0, "en", messages)).toBe("");
  });

  it("describes empty, single and multiple contribution days", () => {
    expect(contributionLabel("2026-07-10", 0, "en", messages)).toBe("No contributions on Jul 10");
    expect(contributionLabel("2026-07-10", 1, "en", messages)).toBe("1 contribution on Jul 10");
    expect(contributionLabel("2026-01-03", 12, "en", messages)).toBe("12 contributions on Jan 3");
  });

  it("formats the day in the locale", () => {
    expect(contributionLabel("2026-07-10", 2, "ko", { none: "{when}", some: { other: "{when} {count}" } })).toBe(
      "7월 10일 2",
    );
  });
});

describe("monthName", () => {
  it("maps month numbers to short names", () => {
    expect(monthName("1", "en")).toBe("Jan");
    expect(monthName("12", "en")).toBe("Dec");
    expect(monthName("7", "ko")).toBe("7월");
  });

  it("returns an empty string for blank or invalid labels", () => {
    expect(monthName("", "en")).toBe("");
    expect(monthName("13", "en")).toBe("");
    expect(monthName("x", "en")).toBe("");
  });
});

describe("formatCount", () => {
  it("adds thousands separators", () => {
    expect(formatCount(0, "en")).toBe("0");
    expect(formatCount(1234, "en")).toBe("1,234");
  });
});

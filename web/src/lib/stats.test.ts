import { describe, expect, it } from "vitest";
import { getContent, type Award, type Project } from "./content";
import { defaultLocale } from "./i18n/config";
import { deriveStats, ordinal } from "./stats";

const { awards, learning, mainSkills, projects, tools } = getContent(defaultLocale);

describe("ordinal", () => {
  it.each([
    [1, "1st"],
    [2, "2nd"],
    [3, "3rd"],
    [4, "4th"],
    [11, "11th"],
    [12, "12th"],
    [13, "13th"],
    [21, "21st"],
    [102, "102nd"],
  ])("%i → %s", (n, expected) => {
    expect(ordinal(n)).toBe(expected);
  });
});

const award = (overrides: Partial<Award>): Award => ({
  date: "2024.01",
  contest: "Contest",
  title: "Entry",
  note: "Note",
  ...overrides,
});

const project = (scope: Project["scope"]): Project => ({
  name: "p",
  summary: "s",
  role: "r",
  stack: [],
  repoUrl: `https://github.com/example/${scope}`,
  scope,
});

describe("deriveStats", () => {
  it("derives every stat from the site content", () => {
    const stats = deriveStats({ awards, projects, skills: mainSkills, tools, learning });
    expect(stats.map((stat) => stat.label)).toEqual([
      "Top placement",
      "Hackathon awards",
      "Public projects",
      "Languages & tools",
    ]);
    expect(stats[1]?.value).toBe(String(awards.length));
    expect(stats[2]?.value).toBe(String(projects.length));
    expect(stats[3]?.value).toBe(String(mainSkills.length + tools.length));
  });

  it("picks the best rank, newest first on ties", () => {
    const [top] = deriveStats({
      awards: [
        award({ title: "Old second", rank: 2, date: "2023.01" }),
        award({ title: "Older first", rank: 1, date: "2022.05" }),
        award({ title: "Newer first", rank: 1, date: "2025.03" }),
      ],
      projects: [],
      skills: [],
      tools: [],
      learning: [],
    });
    expect(top).toEqual({ value: "1st", label: "Top placement", detail: "Newer first · 2025" });
  });

  it("counts personal and team projects and the earliest award year", () => {
    const stats = deriveStats({
      awards: [award({ date: "2025.03" }), award({ date: "2023.08" })],
      projects: [project("personal"), project("team"), project("team")],
      skills: ["TS"],
      tools: [],
      learning: [],
    });
    expect(stats.find((s) => s.label === "Hackathon awards")?.detail).toContain("since 2023");
    expect(stats.find((s) => s.label === "Public projects")?.detail).toBe("1 personal · 2 team");
    expect(stats.find((s) => s.label === "Languages & tools")?.detail).toBe("In regular use");
  });

  it("omits stats without data", () => {
    expect(deriveStats({ awards: [], projects: [], skills: [], tools: [], learning: [] })).toEqual([]);
  });
});

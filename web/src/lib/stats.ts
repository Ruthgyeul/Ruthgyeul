/**
 * Headline numbers for the landing page, derived from content.ts so they can
 * never drift from the data (no hand-maintained counts).
 */

import type { Award, Project } from "./content";

export interface Stat {
  /** Short display value, e.g. "1st" or "4". */
  value: string;
  label: string;
  detail: string;
}

/** English ordinal: 1 → "1st", 2 → "2nd", 11 → "11th", 23 → "23rd". */
export function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  const suffix = { 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th";
  return `${n}${suffix}`;
}

/** Four-digit year at the start of a "YYYY.MM(.DD)" date. */
const yearOf = (date: string): number => Number(date.slice(0, 4));

export interface StatsInput {
  awards: readonly Award[];
  projects: readonly Project[];
  skills: readonly string[];
  tools: readonly string[];
  learning: readonly string[];
}

/** Build the landing stats; entries without data are left out. */
export function deriveStats({ awards, projects, skills, tools, learning }: StatsInput): Stat[] {
  const stats: Stat[] = [];

  const best = awards
    .filter((award): award is Award & { rank: number } => typeof award.rank === "number")
    .sort((a, b) => a.rank - b.rank || b.date.localeCompare(a.date))[0];
  if (best) {
    stats.push({
      value: ordinal(best.rank),
      label: "Top placement",
      detail: `${best.title} · ${yearOf(best.date)}`,
    });
  }

  if (awards.length > 0) {
    const firstYear = Math.min(...awards.map((award) => yearOf(award.date)));
    stats.push({
      value: String(awards.length),
      label: "Hackathon awards",
      detail: `Smart contract, backend and frontend roles since ${firstYear}`,
    });
  }

  if (projects.length > 0) {
    const team = projects.filter((project) => project.scope === "team").length;
    stats.push({
      value: String(projects.length),
      label: "Public projects",
      detail: `${projects.length - team} personal · ${team} team`,
    });
  }

  const stackSize = skills.length + tools.length;
  if (stackSize > 0) {
    stats.push({
      value: String(stackSize),
      label: "Languages & tools",
      detail: learning.length > 0 ? `Learning ${learning.join(", ")} next` : "In regular use",
    });
  }

  return stats;
}

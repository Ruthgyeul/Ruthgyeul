/**
 * Headline numbers for the landing page, derived from content so they can
 * never drift from the data (no hand-maintained counts). Wording comes from
 * the dictionary (`landing.stats`).
 */

import type { Award, Project } from "./content";
import type { StatsDictionary } from "./content/dictionary";
import { formatPlural, interpolate, type PluralForms } from "./i18n/format";

export interface Stat {
  /** Short display value, e.g. "1st" or "4". */
  value: string;
  label: string;
  detail: string;
}

/** Ordinal in `locale` from its plural forms: 1 → "1st", 2 → "2nd", 11 → "11th". */
export const ordinal = (n: number, locale: string, forms: PluralForms): string =>
  formatPlural(locale, n, forms, {}, "ordinal");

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
export function deriveStats(
  { awards, projects, skills, tools, learning }: StatsInput,
  locale: string,
  messages: StatsDictionary,
): Stat[] {
  const stats: Stat[] = [];

  const best = awards
    .filter((award): award is Award & { rank: number } => typeof award.rank === "number")
    .sort((a, b) => a.rank - b.rank || b.date.localeCompare(a.date))[0];
  if (best) {
    stats.push({
      value: ordinal(best.rank, locale, messages.ordinal),
      label: messages.topPlacement.label,
      detail: interpolate(messages.topPlacement.detail, { title: best.title, year: yearOf(best.date) }),
    });
  }

  if (awards.length > 0) {
    const firstYear = Math.min(...awards.map((award) => yearOf(award.date)));
    stats.push({
      value: String(awards.length),
      label: messages.awards.label,
      detail: interpolate(messages.awards.detail, { year: firstYear }),
    });
  }

  if (projects.length > 0) {
    const team = projects.filter((project) => project.scope === "team").length;
    stats.push({
      value: String(projects.length),
      label: messages.projects.label,
      detail: interpolate(messages.projects.detail, { personal: projects.length - team, team }),
    });
  }

  const stackSize = skills.length + tools.length;
  if (stackSize > 0) {
    stats.push({
      value: String(stackSize),
      label: messages.stack.label,
      detail:
        learning.length > 0
          ? interpolate(messages.stack.learning, { items: learning.join(", ") })
          : messages.stack.inUse,
    });
  }

  return stats;
}

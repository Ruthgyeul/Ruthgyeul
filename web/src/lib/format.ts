/**
 * Pure, locale-aware formatting helpers built on `Intl`.
 *
 * Kept free of React and of the current clock (callers pass `now`) so every
 * branch can be unit-tested deterministically — see format.test.ts. Wording
 * that is not covered by `Intl` (contribution tooltips) comes from the
 * dictionary as plural forms.
 */

import { formatPlural, interpolate, type PluralForms } from "./i18n/format";

const DAY_MS = 86_400_000;
const DAYS_PER_MONTH = 30;
const DAYS_PER_YEAR = 365;

/** A UTC date to format names from; 2023-01-01 is a Sunday. */
const REFERENCE_SUNDAY = Date.UTC(2023, 0, 1);

/**
 * Compact relative time, e.g. "today", "yesterday", "3 days ago",
 * "2 months ago", "1 year ago" (or the locale's equivalent). Returns "" for an
 * unparseable timestamp.
 */
export function relativeTime(iso: string, locale: string, now: Date = new Date()): string {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return "";

  const days = Math.max(0, Math.floor((now.getTime() - then) / DAY_MS));
  if (days < DAYS_PER_MONTH) {
    // "auto" gives "today" / "yesterday" instead of "0 days ago" / "1 day ago".
    return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(-days, "day");
  }
  const numeric = new Intl.RelativeTimeFormat(locale, { numeric: "always" });
  if (days < DAYS_PER_YEAR) return numeric.format(-Math.floor(days / DAYS_PER_MONTH), "month");
  return numeric.format(-Math.floor(days / DAYS_PER_YEAR), "year");
}

/** Short weekday names, Sunday first: "Sun".."Sat" in English. */
export function weekdayNames(locale: string): string[] {
  const format = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  return Array.from({ length: 7 }, (_, day) => format.format(REFERENCE_SUNDAY + day * DAY_MS));
}

/**
 * Convert a month-number label from the contribution grid ("1".."12") to its
 * short name in `locale`. Blank or invalid labels become "".
 */
export function monthName(label: string, locale: string): string {
  const month = Number(label);
  if (!label || !Number.isInteger(month) || month < 1 || month > 12) return "";
  return new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" }).format(Date.UTC(2000, month - 1, 1));
}

/** Wording for a contribution-graph tooltip; `{when}` is the day, `{count}` the number. */
export interface ContributionMessages {
  none: string;
  some: PluralForms;
}

/**
 * Tooltip text for one contribution-graph cell, e.g. "3 contributions on Jul 10"
 * or "No contributions on Jul 10". Returns "" when the cell has no date.
 */
export function contributionLabel(
  date: string,
  count: number,
  locale: string,
  messages: ContributionMessages,
): string {
  const time = new Date(`${date}T00:00:00Z`).getTime();
  if (!date || !Number.isFinite(time)) return "";
  const when = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" }).format(time);
  if (count <= 0) return interpolate(messages.none, { when });
  return formatPlural(locale, count, messages.some, { when });
}

/** Thousands-separated integer, e.g. 1234 → "1,234". */
export const formatCount = (value: number, locale: string): string => value.toLocaleString(locale);

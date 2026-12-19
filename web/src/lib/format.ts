/**
 * Pure, locale-fixed (English) formatting helpers.
 *
 * Kept free of React and of the current clock (callers pass `now`) so every
 * branch can be unit-tested deterministically — see format.test.ts.
 */

const DAY_MS = 86_400_000;
const DAYS_PER_MONTH = 30;
const DAYS_PER_YEAR = 365;

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** "1 day" / "3 days" — naive English pluralization for whole-number units. */
export const plural = (count: number, unit: string): string =>
  `${count} ${unit}${count === 1 ? "" : "s"}`;

/**
 * Compact relative time, e.g. "today", "yesterday", "3 days ago",
 * "2 months ago", "1 year ago". Returns "" for an unparseable timestamp.
 */
export function relativeTime(iso: string, now: Date = new Date()): string {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return "";

  const days = Math.floor((now.getTime() - then) / DAY_MS);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < DAYS_PER_MONTH) return `${plural(days, "day")} ago`;
  if (days < DAYS_PER_YEAR) return `${plural(Math.floor(days / DAYS_PER_MONTH), "month")} ago`;
  return `${plural(Math.floor(days / DAYS_PER_YEAR), "year")} ago`;
}

/**
 * Tooltip text for one contribution-graph cell, e.g. "3 contributions on Jul 10"
 * or "No contributions on Jul 10". Returns "" when the cell has no date.
 */
export function contributionLabel(date: string, count: number): string {
  if (!date) return "";
  const [, month, day] = date.split("-");
  const when = `${monthName(month ?? "")} ${Number(day)}`;
  if (count <= 0) return `No contributions on ${when}`;
  return `${plural(count, "contribution")} on ${when}`;
}

/**
 * Convert a month-number label from the contribution grid ("1".."12") to its
 * short English name. Blank or invalid labels become "".
 */
export function monthName(label: string): string {
  const month = Number(label);
  if (!label || !Number.isInteger(month)) return "";
  return MONTH_SHORT[month - 1] ?? "";
}

/** Thousands-separated integer, e.g. 1234 → "1,234". */
export const formatCount = (value: number): string => value.toLocaleString("en-US");

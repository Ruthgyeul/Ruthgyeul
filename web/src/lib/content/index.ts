/**
 * All site content, per locale.
 *
 * `getContent(locale)` joins the locale-neutral data in `shared.ts` with that
 * locale's dictionary into the view model components read. To update the
 * portfolio, edit `shared.ts` (URLs, stacks, dates) and the dictionaries in
 * `locales/` (the words); components never hardcode copy.
 */

import { interpolate } from "../i18n/format";
import { locales, type Locale } from "../i18n/config";
import type { Dictionary, UiDictionary } from "./dictionary";
import { dictionaries } from "./locales";
import * as shared from "./shared";
import { PERIOD_STATUS, type ErrorId, type Period, type ProjectScope, type SitePageId } from "./shared";

export { identity as sharedIdentity, links, pages, socials, type ProjectScope, type SitePageId, type SocialId } from "./shared";
export type { Dictionary } from "./dictionary";

export interface WorkArea {
  id: string;
  /** Small uppercase label, e.g. "Frontend". */
  layer: string;
  title: string;
  body: string;
  tags: readonly string[];
}

export interface Project {
  name: string;
  summary: string;
  role: string;
  stack: readonly string[];
  /** Must point at a PUBLIC repository or organization — never a private one. */
  repoUrl: string;
  /** Optional live site or package page. */
  liveUrl?: string;
  scope: ProjectScope;
}

export interface Award {
  date: string;
  /** Name of the competition or event. */
  contest: string;
  /** Project or award title. */
  title: string;
  /** Prize and the role played. */
  note: string;
  /** Final placement when the award has one (1 = first place). */
  rank?: number;
  /** Public repository or organization for the entry, when one exists. */
  url?: string;
}

export interface Experience {
  org: string;
  role: string;
  duration: string;
  /** Ongoing role — highlighted with a "Current" badge. */
  current: boolean;
}

export interface EducationEntry {
  org: string;
  title: string;
  note: string;
  tags: readonly string[];
}

export interface Activity {
  org: string;
  role: string;
  duration: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export interface ErrorCopy {
  code: string;
  /** HTTP reason phrase shown next to the code, e.g. "Not Found". */
  status: string;
  title: string;
  message: string;
}

export interface SitePage {
  id: SitePageId;
  label: string;
  href: string;
}

export type Labels = UiDictionary["labels"];

/** Interface strings grouped by where they appear (navigation, palette, …). */
export type UiStrings = Pick<UiDictionary, "nav" | "palette" | "actions" | "console" | "github">;

export interface SiteContent {
  locale: Locale;
  meta: Dictionary["meta"];
  identity: { name: string; initials: string; githubHandle: string; avatar: string };
  profile: { headline: string; focus: string; availability: string; currently: string };
  focusAreas: readonly string[];
  bio: string;
  landing: Omit<Dictionary["landing"], "workAreas">;
  /** API reference copy, including each resource's title and summary. */
  docs: Dictionary["docs"];
  workAreas: readonly WorkArea[];
  mainSkills: readonly string[];
  tools: readonly string[];
  learning: readonly string[];
  projects: readonly Project[];
  awards: readonly Award[];
  experience: readonly Experience[];
  educationEntries: readonly EducationEntry[];
  activities: readonly Activity[];
  errorCopy: Record<ErrorId, ErrorCopy>;
  labels: Labels;
  /** Templates for formatted values (see src/lib/format.ts). */
  format: UiDictionary["format"];
  ui: UiStrings;
  sitePages: readonly SitePage[];
}

/** "2025.03–2025.06", "2025.02–Present" or "2024.07" for a single month. */
export function formatPeriod(period: Period, labels: Pick<Labels, "present" | "onHold">): string {
  if (!period.to) return period.from;
  const end =
    period.to === PERIOD_STATUS.present ? labels.present : period.to === PERIOD_STATUS.onHold ? labels.onHold : period.to;
  return `${period.from}–${end}`;
}

const isOngoing = (period: Period): boolean => period.to === PERIOD_STATUS.present;

function buildContent(locale: Locale, dict: Dictionary): SiteContent {
  const { meta, ui, landing, docs, profile, activities } = dict;
  const { workAreas, ...landingCopy } = landing;
  const focusAreas = shared.focusAreaIds.map((id) => profile.focusAreas[id]);
  const labels: Labels = { ...ui.labels, copyright: interpolate(ui.labels.copyright, { name: profile.name }) };

  return {
    locale,
    meta,
    identity: { ...shared.identity, name: profile.name },
    profile: {
      headline: profile.headline,
      focus: focusAreas.join(" · "),
      availability: profile.availability,
      currently: profile.currently,
    },
    focusAreas,
    bio: profile.bio,
    landing: landingCopy,
    docs,
    workAreas: shared.workAreas.map((area) => ({ ...area, ...workAreas[area.id] })),
    mainSkills: shared.mainSkills,
    tools: shared.tools,
    learning: shared.learning,
    projects: shared.projects.map(({ id, ...project }) => ({ ...project, ...profile.projects[id] })),
    awards: shared.awards.map(({ id, ...award }) => ({ ...award, ...profile.awards[id] })),
    experience: shared.experience.map(({ id, period }) => ({
      ...profile.experience[id],
      duration: formatPeriod(period, labels),
      current: isOngoing(period),
    })),
    educationEntries: shared.education.map(({ id, tags }) => ({ ...profile.education[id], tags })),
    activities: shared.activities.map(({ id, period, tags }) => ({
      ...activities[id],
      duration: formatPeriod(period, labels),
      tags,
    })),
    errorCopy: {
      notFound: { ...shared.errorStatus.notFound, ...ui.errors.notFound },
      serverError: { ...shared.errorStatus.serverError, ...ui.errors.serverError },
    },
    labels,
    format: ui.format,
    ui: { nav: ui.nav, palette: ui.palette, actions: ui.actions, console: ui.console, github: ui.github },
    sitePages: shared.pages.map((page) => ({ ...page, label: ui.pages[page.id] })),
  };
}

/** Built once at module load: content is static. */
const contentByLocale = Object.fromEntries(
  locales.map((locale) => [locale, buildContent(locale, dictionaries[locale])]),
) as Record<Locale, SiteContent>;

/** Everything the site shows, in one locale. */
export const getContent = (locale: Locale): SiteContent => contentByLocale[locale];

/**
 * The part of the content that client components need, handed to them once
 * per page through `I18nProvider` (it must stay serializable). Keeping it
 * small keeps other locales' dictionaries out of the browser bundle.
 */
export type ClientContent = Pick<
  SiteContent,
  "locale" | "identity" | "labels" | "format" | "ui" | "docs" | "errorCopy" | "sitePages"
>;

export function getClientContent(locale: Locale): ClientContent {
  const { identity, labels, format, ui, docs, errorCopy, sitePages } = getContent(locale);
  return { locale, identity, labels, format, ui, docs, errorCopy, sitePages };
}

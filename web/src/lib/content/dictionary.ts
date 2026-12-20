/**
 * Shape of a locale's dictionary — every word of copy the site shows.
 *
 * Each locale provides one object per section (see `./locales/<locale>/`).
 * Per-entry copy is a `Record` keyed by the ids in `shared.ts`, so adding a
 * project, award or role fails to compile until every locale describes it.
 *
 * Strings may contain `{placeholders}`, filled by `interpolate` in
 * `src/lib/i18n/format.ts`; count-dependent strings are `PluralForms`.
 */

import type { ResourceCopy, ResourceId } from "../api/resources";
import type { PluralForms } from "../i18n/format";
import type { PaletteGroups } from "../palette";
import type {
  ActivityId,
  AwardId,
  EducationId,
  ErrorId,
  ExperienceId,
  FocusAreaId,
  ProjectId,
  SitePageId,
  WorkAreaId,
} from "./shared";

/** Short UI strings used across the site. */
export interface UiDictionary {
  pages: Record<SitePageId, string>;
  labels: {
    available: string;
    availTip: string;
    current: string;
    present: string;
    onHold: string;
    personalProjects: string;
    teamProjects: string;
    repository: string;
    liveSite: string;
    viewEntry: string;
    statContributions: string;
    statRepos: string;
    statFollowers: string;
    statStars: string;
    viewProfile: string;
    githubUnavailable: string;
    /** Copyright line; `{name}` is the profile name. */
    copyright: string;
    repositories: string;
    recentActivity: string;
    languages: string;
    currentStreak: string;
    longestStreak: string;
    days: string;
    archived: string;
  };
  /** Title and message of the 404 and 500 screens. */
  errors: Record<ErrorId, { title: string; message: string }>;
  /** Header, skip link and other navigation chrome (mostly accessible names). */
  nav: {
    primary: string;
    skipToContent: string;
    search: string;
    openPalette: string;
    toggleDarkTheme: string;
    /** Accessible name of the landing stats row. */
    highlights: string;
  };
  /** ⌘K command palette. */
  palette: {
    label: string;
    placeholder: string;
    results: string;
    noResults: string;
    groups: PaletteGroups;
  };
  /** Buttons and links on the error screens. */
  actions: {
    backHome: string;
    tryAgain: string;
    openDocs: string;
  };
  /** Landing-page API console. */
  console: {
    tabs: string;
    /** `{path}` is the endpoint path. */
    response: string;
    fullResponse: string;
    /** `{shown}` and `{total}` are item counts. */
    partialResponse: string;
    readDocs: string;
  };
  /** Live GitHub overview. */
  github: {
    loading: string;
    /** `{count}` is the number of contributions. */
    graph: string;
    less: string;
    more: string;
    otherLanguages: string;
  };
  /** Templates for formatted values; `{when}` is a localized day, `{count}` a number. */
  format: {
    noContributions: string;
    contributions: PluralForms;
  };
}

/** Landing headline numbers; see `deriveStats` in src/lib/stats.ts. */
export interface StatsDictionary {
  /** Ordinal forms by `Intl.PluralRules` ordinal category, e.g. "{count}st". */
  ordinal: PluralForms;
  topPlacement: { label: string; detail: string };
  awards: { label: string; detail: string };
  projects: { label: string; detail: string };
  stack: { label: string; learning: string; inUse: string };
}

/** Landing-page copy. */
export interface LandingDictionary {
  headline: string;
  subhead: string;
  primaryAction: string;
  workTitle: string;
  calloutTitle: string;
  calloutAction: string;
  workAreas: Record<WorkAreaId, { layer: string; title: string; body: string }>;
  stats: StatsDictionary;
}

/** Who I am and what I have done. */
export interface ProfileDictionary {
  name: string;
  headline: string;
  availability: string;
  currently: string;
  bio: string;
  focusAreas: Record<FocusAreaId, string>;
  projects: Record<ProjectId, { summary: string; role: string }>;
  awards: Record<AwardId, { contest: string; title: string; note: string }>;
  experience: Record<ExperienceId, { org: string; role: string }>;
  education: Record<EducationId, { org: string; title: string; note: string }>;
}

/** API reference copy. */
export interface DocsDictionary {
  intro: {
    eyebrow: string;
    /** Rendered with `{method}` and `{shape}` replaced by inline code. */
    body: string;
    /** How to pick the payload language; `{param}` and `{values}` are rendered as inline code. */
    language: string;
    baseUrl: string;
  };
  nav: {
    label: string;
    introduction: string;
    about: string;
    endpoints: string;
  };
  /** Footer of each example response. */
  example: {
    fullResponse: string;
    /** `{shown}` and `{total}` are item counts. */
    partialResponse: string;
    openJson: string;
  };
  github: {
    excerpt: string;
    fetching: string;
    unavailable: string;
    source: string;
    scope: string;
  };
  /** Heading and summary of every resource in the registry (src/lib/api/resources.ts). */
  resources: Record<ResourceId, ResourceCopy>;
}

/** Clubs, communities and events. */
export type ActivitiesDictionary = Record<
  ActivityId,
  {
    org: string;
    role: string;
    /** What I did there, one short sentence per item. */
    highlights: readonly string[];
  }
>;

/**
 * Search and social metadata. The page title is built from the profile name
 * and headline, so it needs no entry here.
 */
export interface MetaDictionary {
  description: string;
  keywords: readonly string[];
  /** Topics for the schema.org Person markup. */
  knowsAbout: readonly string[];
  docs: {
    title: string;
    /** `{name}` is the profile name. */
    description: string;
  };
}

export interface Dictionary {
  meta: MetaDictionary;
  ui: UiDictionary;
  landing: LandingDictionary;
  docs: DocsDictionary;
  profile: ProfileDictionary;
  activities: ActivitiesDictionary;
}

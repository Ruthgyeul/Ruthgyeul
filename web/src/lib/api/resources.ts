/**
 * Public API resource registry — the single source for `/api/v1/*`, the
 * reference docs (`/docs`) and the landing-page console.
 *
 * Every static resource is built from content.ts, so the JSON a visitor sees in
 * a code panel is exactly what the matching endpoint returns. Adding a resource
 * means adding one entry here; routes, navigation and docs pick it up.
 *
 * Only public information already shown on the site may appear here.
 */

import { getContent, socials } from "../content";
import { defaultLocale } from "../i18n/config";
import type { JsonValue } from "../json";

/** Path prefix of the static JSON endpoints. */
export const API_BASE = "/api/v1";

interface ResourceBase {
  /** URL segment, docs anchor and nav key. Lowercase letters and dashes only. */
  id: string;
  /** Short heading, e.g. "Retrieve the profile". */
  title: string;
  /** One-sentence description shown under the heading. */
  summary: string;
}

/** Served as static JSON from content.ts at `${API_BASE}/<id>`. */
export interface StaticResource extends ResourceBase {
  kind: "static";
  build: () => JsonValue;
}

/** Served by an existing live route (e.g. the hourly-cached GitHub proxy). */
export interface LiveResource extends ResourceBase {
  kind: "live";
  path: string;
}

export type Resource = StaticResource | LiveResource;

const {
  activities,
  awards,
  bio,
  educationEntries,
  experience,
  focusAreas,
  identity,
  labels,
  learning,
  mainSkills,
  profile,
  projects,
  tools,
} = getContent(defaultLocale);

const primaryEducation = educationEntries[0];

/** Drop `undefined` fields so builders can pass optional content through. */
const compact = (record: Record<string, JsonValue | undefined>): { [key: string]: JsonValue } =>
  Object.fromEntries(Object.entries(record).filter((entry): entry is [string, JsonValue] => entry[1] !== undefined));

export const resources = [
  {
    kind: "static",
    id: "profile",
    title: "Retrieve the profile",
    summary: "Who I am and what I focus on. Stable across versions.",
    build: () =>
      compact({
        name: identity.name,
        handle: identity.githubHandle,
        role: profile.headline,
        focus: [...focusAreas],
        bio,
        currently: profile.currently,
        school: primaryEducation
          ? { name: primaryEducation.org, program: primaryEducation.title, standing: primaryEducation.note }
          : undefined,
        status: profile.availability,
      }),
  },
  {
    kind: "static",
    id: "experience",
    title: "List roles",
    summary: "Teams, developer communities and ambassador programs, newest first.",
    build: () =>
      experience.map((item) => ({
        organization: item.org,
        role: item.role,
        period: item.duration,
        current: item.current,
      })),
  },
  {
    kind: "static",
    id: "projects",
    title: "List projects",
    summary: "Personal and team projects with publicly available source code.",
    build: () =>
      projects.map((project) =>
        compact({
          name: project.name,
          summary: project.summary,
          role: project.role,
          scope: project.scope,
          stack: [...project.stack],
          repository: project.repoUrl,
          homepage: project.liveUrl,
        }),
      ),
  },
  {
    kind: "static",
    id: "awards",
    title: "List awards",
    summary: "Hackathon and competition results, with the part I owned.",
    build: () =>
      awards.map((award) =>
        compact({
          date: award.date,
          contest: award.contest,
          title: award.title,
          result: award.note,
          url: award.url,
        }),
      ),
  },
  {
    kind: "static",
    id: "stack",
    title: "Retrieve the stack",
    summary: "Languages, frameworks and infrastructure I use day to day, and what I'm learning next.",
    build: () => ({
      languages_and_frameworks: [...mainSkills],
      tools: [...tools],
      learning: [...learning],
    }),
  },
  {
    kind: "static",
    id: "education",
    title: "List education",
    summary: "Degree and long-running programs, most important first.",
    build: () =>
      educationEntries.map((entry) => ({
        organization: entry.org,
        program: entry.title,
        status: entry.note,
        topics: [...entry.tags],
      })),
  },
  {
    kind: "static",
    id: "activities",
    title: "List activities",
    summary: "Clubs, communities and events I've taken part in, newest first.",
    build: () =>
      activities.map((item) => ({
        organization: item.org,
        role: item.role,
        period: item.duration,
        highlights: [...item.highlights],
        tags: [...item.tags],
      })),
  },
  {
    kind: "live",
    id: "github",
    path: "/api/github",
    title: "Retrieve GitHub activity",
    summary: "Live contributions, streaks, languages and public repositories, cached for an hour.",
  },
  {
    kind: "static",
    id: "contact",
    title: "Reach me",
    summary: labels.contactBody,
    build: () => ({
      profiles: Object.fromEntries(socials.map((social) => [social.id, social.href])),
      availability: `${labels.available} · ${labels.availTip}`,
    }),
  },
] as const satisfies readonly Resource[];

export type ResourceId = (typeof resources)[number]["id"];
export type StaticResourceId = Extract<(typeof resources)[number], { kind: "static" }>["id"];

export const staticResources: readonly StaticResource[] = resources.filter(
  (resource): resource is Extract<(typeof resources)[number], { kind: "static" }> => resource.kind === "static",
);

/** Public URL path of a resource. */
export const resourcePath = (resource: Resource): string =>
  resource.kind === "static" ? `${API_BASE}/${resource.id}` : resource.path;

/** Look up a static resource by its URL segment. */
export const findStaticResource = (id: string): StaticResource | undefined =>
  staticResources.find((resource) => resource.id === id);

/** Look up any resource by id; ids are checked at compile time. */
export function getResource(id: ResourceId): Resource {
  const resource = resources.find((entry) => entry.id === id);
  if (!resource) throw new Error(`Unknown resource: ${id}`);
  return resource;
}

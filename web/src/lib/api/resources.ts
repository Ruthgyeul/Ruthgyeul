/**
 * Public API resource registry — the single source for `/api/v1/*`, the
 * reference docs (`/docs`) and the landing-page console.
 *
 * Every static resource is built from the site content of one locale, so the
 * JSON a visitor sees in a code panel is exactly what the matching endpoint
 * returns for that locale. Adding a resource means adding one entry here plus
 * its title and summary in each dictionary (`docs.resources`); routes,
 * navigation and docs pick it up.
 *
 * Only public information already shown on the site may appear here.
 */

import { getContent, socials, type SiteContent } from "../content";
import type { Locale } from "../i18n/config";
import { langQuery } from "./locale";
import type { PaletteLink } from "../palette";
import type { JsonValue } from "../json";

/** Path prefix of the static JSON endpoints. */
export const API_BASE = "/api/v1";

interface ResourceBase {
  /** URL segment, docs anchor and nav key. Lowercase letters and dashes only. */
  id: string;
}

/** Served as JSON built from the site content at `${API_BASE}/<id>`. */
export interface StaticResource extends ResourceBase {
  kind: "static";
  build: (content: SiteContent) => JsonValue;
}

/** Served by an existing live route (e.g. the hourly-cached GitHub proxy). */
export interface LiveResource extends ResourceBase {
  kind: "live";
  path: string;
}

export type Resource = StaticResource | LiveResource;

/** Heading and one-sentence description of a resource, from the dictionary. */
export interface ResourceCopy {
  /** Short heading, e.g. "Retrieve the profile". */
  title: string;
  /** One-sentence description shown under the heading. */
  summary: string;
}

/** Drop `undefined` fields so builders can pass optional content through. */
const compact = (record: Record<string, JsonValue | undefined>): { [key: string]: JsonValue } =>
  Object.fromEntries(Object.entries(record).filter((entry): entry is [string, JsonValue] => entry[1] !== undefined));

export const resources = [
  {
    kind: "static",
    id: "profile",
    build: ({ identity, profile, focusAreas, bio, educationEntries }) => {
      const school = educationEntries[0];
      return compact({
        name: identity.name,
        handle: identity.githubHandle,
        role: profile.headline,
        focus: [...focusAreas],
        bio,
        currently: profile.currently,
        school: school ? { name: school.org, program: school.title, standing: school.note } : undefined,
        status: profile.availability,
      });
    },
  },
  {
    kind: "static",
    id: "experience",
    build: ({ experience }) =>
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
    build: ({ projects }) =>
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
    build: ({ awards }) =>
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
    build: ({ mainSkills, tools, learning }) => ({
      languages_and_frameworks: [...mainSkills],
      tools: [...tools],
      learning: [...learning],
    }),
  },
  {
    kind: "static",
    id: "education",
    build: ({ educationEntries }) =>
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
    build: ({ activities }) =>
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
  },
  {
    kind: "static",
    id: "contact",
    build: ({ labels }) => ({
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

/**
 * URL that returns a resource in `locale`: the path plus `?lang=` for static
 * resources outside the default locale. Live resources are not localized.
 */
export const resourceUrl = (resource: Resource, locale: Locale): string =>
  resource.kind === "static" ? `${resourcePath(resource)}${langQuery(locale)}` : resource.path;

/** Look up a static resource by its URL segment. */
export const findStaticResource = (id: string): StaticResource | undefined =>
  staticResources.find((resource) => resource.id === id);

/** Look up any resource by id; ids are checked at compile time. */
export function getResource(id: ResourceId): Resource {
  const resource = resources.find((entry) => entry.id === id);
  if (!resource) throw new Error(`Unknown resource: ${id}`);
  return resource;
}

/** ⌘K palette entries for every resource: "<title> — /<id>", searchable by summary. */
export function resourcePaletteLinks(locale: Locale, hrefFor: (id: ResourceId) => string): PaletteLink[] {
  const { docs } = getContent(locale);
  return resources.map((resource) => ({
    id: resource.id,
    label: `${docs.resources[resource.id].title} — /${resource.id}`,
    href: hrefFor(resource.id),
    keywords: docs.resources[resource.id].summary,
  }));
}

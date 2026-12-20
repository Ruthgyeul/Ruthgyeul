import { describe, expect, it } from "vitest";
import { getContent, socials } from "../content";
import { defaultLocale } from "../i18n/config";
import { API_BASE, findStaticResource, resourcePath, resources, staticResources } from "./resources";

const content = getContent(defaultLocale);
const { activities, awards, docs, educationEntries, experience, identity, projects } = content;

const build = (id: string) => {
  const resource = findStaticResource(id);
  if (!resource) throw new Error(`missing resource ${id}`);
  return resource.build(content);
};

describe("resource registry", () => {
  it("has unique, URL-safe ids", () => {
    const ids = resources.map((resource) => resource.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  it("serves static resources under the API base and live ones at their own path", () => {
    for (const resource of resources) {
      const path = resourcePath(resource);
      if (resource.kind === "static") expect(path).toBe(`${API_BASE}/${resource.id}`);
      else expect(path).toBe(resource.path);
    }
  });

  it("builds JSON-serializable payloads for every static resource", () => {
    for (const resource of staticResources) {
      const payload = resource.build(content);
      expect(JSON.parse(JSON.stringify(payload))).toEqual(payload);
    }
  });

  it("has a title and summary for every resource", () => {
    for (const resource of resources) {
      expect(docs.resources[resource.id].title).not.toBe("");
      expect(docs.resources[resource.id].summary).not.toBe("");
    }
  });

  it("returns undefined for unknown ids", () => {
    expect(findStaticResource("does-not-exist")).toBeUndefined();
    expect(findStaticResource("github")).toBeUndefined(); // live, not static
  });
});

describe("payloads keep every content entry", () => {
  it("profile uses the site identity", () => {
    expect(build("profile")).toMatchObject({ name: identity.name, handle: identity.githubHandle });
  });

  it.each([
    ["experience", experience.length],
    ["projects", projects.length],
    ["awards", awards.length],
    ["education", educationEntries.length],
    ["activities", activities.length],
  ])("%s lists all %i entries", (id, count) => {
    expect(build(id)).toHaveLength(count);
  });

  it("projects only link to repositories listed in content", () => {
    const urls = (build("projects") as Array<{ repository: string }>).map((project) => project.repository);
    expect(urls).toEqual(projects.map((project) => project.repoUrl));
  });

  it("contact lists every social profile", () => {
    const payload = build("contact") as { profiles: Record<string, string> };
    expect(Object.keys(payload.profiles)).toEqual(socials.map((social) => social.id));
  });
});

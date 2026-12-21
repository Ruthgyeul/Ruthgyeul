import { describe, expect, it } from "vitest";
import { buildPaletteItems, filterPaletteItems, type PaletteGroups } from "./palette";

const groups: PaletteGroups = { pages: "Pages", navigate: "Navigate", profiles: "Profiles" };

const pages = [{ id: "docs", label: "API reference", href: "/docs" }];
const sections = [
  { id: "skills", label: "Go to Skills", href: "#skills" },
  { id: "projects", label: "Go to Projects", href: "#projects", keywords: "work" },
];
const socials = [{ id: "github", label: "GitHub", handle: "Ruthgyeul", href: "https://github.com/Ruthgyeul" }];

describe("buildPaletteItems", () => {
  it("orders pages, sections, then profiles and flags external links", () => {
    const items = buildPaletteItems({ groups, pages, sections, socials });
    expect(items).toEqual([
      { id: "page-docs", label: "API reference", group: groups.pages, href: "/docs", external: false },
      { id: "section-skills", label: "Go to Skills", group: groups.navigate, href: "#skills", external: false },
      {
        id: "section-projects",
        label: "Go to Projects",
        group: groups.navigate,
        href: "#projects",
        external: false,
        keywords: "work",
      },
      {
        id: "social-github",
        label: "GitHub — Ruthgyeul",
        group: groups.profiles,
        href: "https://github.com/Ruthgyeul",
        external: true,
      },
    ]);
  });

  it("treats http(s) links passed as pages as external", () => {
    const [item] = buildPaletteItems({ groups, pages: [{ id: "gh", label: "GitHub", href: "https://github.com" }] });
    expect(item?.external).toBe(true);
  });

  it("labels groups with the names it is given", () => {
    const named = buildPaletteItems({ groups: { pages: "페이지", navigate: "이동", profiles: "프로필" }, pages, socials });
    expect(named.map((item) => item.group)).toEqual(["페이지", "프로필"]);
  });
});

describe("filterPaletteItems", () => {
  const items = buildPaletteItems({ groups, pages, sections, socials });

  it("returns everything for a blank query", () => {
    expect(filterPaletteItems(items, "   ")).toHaveLength(items.length);
  });

  it("matches label and group case-insensitively", () => {
    expect(filterPaletteItems(items, "PROJ").map((i) => i.id)).toEqual(["section-projects"]);
    expect(filterPaletteItems(items, "profiles").map((i) => i.id)).toEqual(["social-github"]);
  });

  it("matches keywords", () => {
    expect(filterPaletteItems(items, "work").map((i) => i.id)).toEqual(["section-projects"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterPaletteItems(items, "zzz")).toEqual([]);
  });
});

import { describe, expect, it } from "vitest";
import { buildPaletteItems, filterPaletteItems, PALETTE_GROUPS } from "./palette";

const pages = [{ id: "docs", label: "API reference", href: "/docs" }];
const sections = [
  { id: "skills", label: "Go to Skills", href: "#skills" },
  { id: "projects", label: "Go to Projects", href: "#projects", keywords: "work" },
];
const socials = [{ id: "github", label: "GitHub", handle: "Ruthgyeul", href: "https://github.com/Ruthgyeul" }];

describe("buildPaletteItems", () => {
  it("orders pages, sections, then profiles and flags external links", () => {
    const items = buildPaletteItems({ pages, sections, socials });
    expect(items).toEqual([
      { id: "page-docs", label: "API reference", group: PALETTE_GROUPS.pages, href: "/docs", external: false },
      { id: "section-skills", label: "Go to Skills", group: PALETTE_GROUPS.navigate, href: "#skills", external: false },
      {
        id: "section-projects",
        label: "Go to Projects",
        group: PALETTE_GROUPS.navigate,
        href: "#projects",
        external: false,
        keywords: "work",
      },
      {
        id: "social-github",
        label: "GitHub — Ruthgyeul",
        group: PALETTE_GROUPS.profiles,
        href: "https://github.com/Ruthgyeul",
        external: true,
      },
    ]);
  });

  it("treats http(s) links passed as pages as external", () => {
    const [item] = buildPaletteItems({ pages: [{ id: "gh", label: "GitHub", href: "https://github.com" }] });
    expect(item?.external).toBe(true);
  });
});

describe("filterPaletteItems", () => {
  const items = buildPaletteItems({ pages, sections, socials });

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

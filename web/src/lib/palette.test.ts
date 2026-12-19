import { describe, expect, it } from "vitest";
import { buildPaletteItems, filterPaletteItems, PALETTE_GROUPS } from "./palette";

const sections = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];
const socials = [{ id: "github", label: "GitHub", handle: "Ruthgyeul", href: "https://github.com/Ruthgyeul" }];

describe("buildPaletteItems", () => {
  it("creates in-page links for sections and external links for profiles", () => {
    const items = buildPaletteItems(sections, socials);
    expect(items).toEqual([
      { id: "section-skills", label: "Go to Skills", group: PALETTE_GROUPS.navigate, href: "#skills", external: false },
      { id: "section-projects", label: "Go to Projects", group: PALETTE_GROUPS.navigate, href: "#projects", external: false },
      {
        id: "social-github",
        label: "GitHub — Ruthgyeul",
        group: PALETTE_GROUPS.profiles,
        href: "https://github.com/Ruthgyeul",
        external: true,
      },
    ]);
  });
});

describe("filterPaletteItems", () => {
  const items = buildPaletteItems(sections, socials);

  it("returns everything for a blank query", () => {
    expect(filterPaletteItems(items, "   ")).toHaveLength(items.length);
  });

  it("matches label and group case-insensitively", () => {
    expect(filterPaletteItems(items, "PROJ").map((i) => i.id)).toEqual(["section-projects"]);
    expect(filterPaletteItems(items, "profiles").map((i) => i.id)).toEqual(["social-github"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterPaletteItems(items, "zzz")).toEqual([]);
  });
});

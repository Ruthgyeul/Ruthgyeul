/**
 * Command-palette data model — pure functions, no React.
 *
 * Every entry is a plain link (a page, an in-page `#anchor` or an external
 * URL), so the palette needs no per-item callbacks and works with standard
 * link semantics.
 */

export interface PaletteItem {
  id: string;
  label: string;
  group: string;
  href: string;
  external: boolean;
  /** Extra words that should also match the search query. */
  keywords?: string;
}

/** An internal destination: a page path or an in-page anchor. */
export interface PaletteLink {
  id: string;
  label: string;
  href: string;
  keywords?: string;
}

interface SocialLike {
  id: string;
  label: string;
  handle: string;
  href: string;
}

/** Display names of the palette groups, supplied per locale. */
export interface PaletteGroups {
  pages: string;
  navigate: string;
  profiles: string;
}

const isExternal = (href: string): boolean => /^https?:\/\//.test(href);

const fromLink = (prefix: string, group: string) => (link: PaletteLink): PaletteItem => ({
  id: `${prefix}-${link.id}`,
  label: link.label,
  group,
  href: link.href,
  external: isExternal(link.href),
  ...(link.keywords ? { keywords: link.keywords } : {}),
});

/**
 * Build palette entries, grouped in display order: site pages, sections of
 * the current page, then social profiles (which open in a new tab).
 */
export function buildPaletteItems({
  groups,
  pages = [],
  sections = [],
  socials = [],
}: {
  groups: PaletteGroups;
  pages?: readonly PaletteLink[];
  sections?: readonly PaletteLink[];
  socials?: readonly SocialLike[];
}): PaletteItem[] {
  const profiles = socials.map<PaletteItem>((social) => ({
    id: `social-${social.id}`,
    label: `${social.label} — ${social.handle}`,
    group: groups.profiles,
    href: social.href,
    external: true,
  }));
  return [
    ...pages.map(fromLink("page", groups.pages)),
    ...sections.map(fromLink("section", groups.navigate)),
    ...profiles,
  ];
}

/** Case-insensitive match on label, group and keywords; empty query matches all. */
export function filterPaletteItems(items: readonly PaletteItem[], query: string): PaletteItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...items];
  return items.filter((item) =>
    `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase().includes(q),
  );
}

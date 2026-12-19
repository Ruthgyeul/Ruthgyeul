/**
 * Command-palette data model — pure functions, no React.
 *
 * Every entry is a plain link (an in-page `#anchor` or an external URL), so the
 * palette needs no per-item callbacks and works with standard link semantics.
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

interface SectionLike {
  id: string;
  label: string;
}

interface SocialLike {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const PALETTE_GROUPS = {
  navigate: "Navigate",
  profiles: "Profiles",
} as const;

/** Build palette entries from the page sections and social profiles. */
export function buildPaletteItems(
  sections: readonly SectionLike[],
  socials: readonly SocialLike[],
): PaletteItem[] {
  const navigation = sections.map<PaletteItem>((section) => ({
    id: `section-${section.id}`,
    label: `Go to ${section.label}`,
    group: PALETTE_GROUPS.navigate,
    href: `#${section.id}`,
    external: false,
  }));
  const profiles = socials.map<PaletteItem>((social) => ({
    id: `social-${social.id}`,
    label: `${social.label} — ${social.handle}`,
    group: PALETTE_GROUPS.profiles,
    href: social.href,
    external: true,
  }));
  return [...navigation, ...profiles];
}

/** Case-insensitive match on label, group and keywords; empty query matches all. */
export function filterPaletteItems(items: readonly PaletteItem[], query: string): PaletteItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...items];
  return items.filter((item) =>
    `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase().includes(q),
  );
}

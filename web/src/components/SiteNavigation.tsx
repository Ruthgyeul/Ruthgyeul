"use client";

import { useMemo } from "react";
import { useCommandPalette } from "@/hooks/useCommandPalette";
import { navSections, socials } from "@/lib/content";
import { buildPaletteItems } from "@/lib/palette";
import { CommandPalette } from "./CommandPalette";
import { SiteHeader } from "./SiteHeader";

/**
 * Client-side navigation shell: the sticky header plus the ⌘K command palette
 * it opens. Kept separate so the rest of the page can stay a server component.
 */
export function SiteNavigation() {
  const palette = useCommandPalette();
  const paletteItems = useMemo(
    () =>
      buildPaletteItems({
        sections: navSections.map((section) => ({
          id: section.id,
          label: `Go to ${section.label}`,
          href: `#${section.id}`,
        })),
        socials,
      }),
    [],
  );

  return (
    <>
      <SiteHeader onOpenPalette={palette.open} />
      {palette.isOpen && <CommandPalette items={paletteItems} onClose={palette.close} />}
    </>
  );
}

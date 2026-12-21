"use client";

import { useMemo } from "react";
import { useCommandPalette } from "@/hooks/useCommandPalette";
import { links, socials, type SitePageId } from "@/lib/content";
import { localizedPath } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { buildPaletteItems, type PaletteLink } from "@/lib/palette";
import { CommandPalette } from "../CommandPalette";
import { LocaleSwitch } from "../LocaleSwitch";
import { ThemeToggle } from "../ThemeToggle";
import { Wordmark } from "../Wordmark";
import { cn } from "../ui/cn";
import { Container, type ContainerWidth } from "../ui/Container";
import { ArrowUpRightIcon, SearchIcon } from "../ui/icons";

/**
 * Sticky top bar shared by every page: wordmark, page links, GitHub, the ⌘K
 * command palette and the theme toggle. `sections` adds the current page's
 * in-page destinations to the palette.
 */
export function TopNav({
  current,
  sections = [],
  width,
}: {
  current: SitePageId;
  sections?: readonly PaletteLink[];
  width?: ContainerWidth;
}) {
  const { locale, sitePages, ui } = useI18n();
  const palette = useCommandPalette();
  const pages = useMemo(
    () => sitePages.map((page) => ({ id: page.id, label: page.label, href: localizedPath(locale, page.href) })),
    [locale, sitePages],
  );
  const navPages = pages.filter((page) => page.id !== "home");
  const paletteItems = useMemo(
    () =>
      buildPaletteItems({
        groups: ui.palette.groups,
        pages: pages.filter((page) => page.id !== current),
        sections,
        socials,
      }),
    [current, pages, sections, ui.palette.groups],
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
        <Container width={width} className="flex h-16 items-center gap-2 sm:gap-3">
          <Wordmark />

          <nav aria-label={ui.nav.primary} className="ml-auto flex items-center sm:ml-4">
            <ul className="flex items-center gap-1">
              {navPages.map((page) => (
                <li key={page.id}>
                  <a
                    href={page.href}
                    aria-current={page.id === current ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium no-underline transition-colors sm:px-3",
                      page.id === current ? "text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {page.label}
                  </a>
                </li>
              ))}
              <li className="hidden sm:block">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-1 rounded-md px-3 text-sm font-medium text-fg-muted no-underline transition-colors hover:text-fg"
                >
                  GitHub
                  <ArrowUpRightIcon size={13} />
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:ml-auto">
            <button
              type="button"
              onClick={palette.open}
              aria-label={ui.nav.openPalette}
              className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-line px-3 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              <SearchIcon size={16} />
              <span className="hidden md:inline">{ui.nav.search}</span>
              <kbd className="hidden rounded border border-line-strong px-1.5 font-mono text-[10px] text-fg-subtle md:inline">
                ⌘K
              </kbd>
            </button>
            <LocaleSwitch path={sitePages.find((page) => page.id === current)?.href ?? "/"} />
            <ThemeToggle />
          </div>
        </Container>
      </header>
      {palette.isOpen && <CommandPalette items={paletteItems} onClose={palette.close} />}
    </>
  );
}

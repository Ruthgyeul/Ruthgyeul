"use client";

import { useEffect, useId, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { identity, navSections, socials } from "@/lib/content";
import { cn } from "./ui/cn";
import { Container } from "./ui/Container";
import { SocialIcon } from "./SocialIcon";
import { CloseIcon, MenuIcon, SearchIcon } from "./ui/icons";

const HEADER_LINKS = navSections.filter((section) => section.inHeader);
const ALL_SECTION_IDS = navSections.map((section) => section.id);
/** Matches Tailwind's `lg` breakpoint, where the desktop nav takes over. */
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * Sticky site header.
 * - Desktop (lg+): inline section links with scroll-spy highlight.
 * - Mobile/tablet: a menu button opens a full-width sheet listing every
 *   section plus social links; it closes on link tap, Escape, or when the
 *   viewport grows to desktop width.
 */
export function SiteHeader({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const activeId = useActiveSection(ALL_SECTION_IDS);
  useBodyScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
        <Container className="flex h-16 items-center gap-4">
          <a href="#about" onClick={closeMenu} className="flex shrink-0 items-center gap-2.5 text-fg no-underline hover:text-fg">
            <span
              aria-hidden
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-[13px] font-semibold text-brand-strong"
            >
              {identity.initials}
            </span>
            <span className="text-[15px] font-semibold tracking-tight">{identity.name}</span>
          </a>

          <nav aria-label="Primary" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {HEADER_LINKS.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "rounded-md px-3 py-2 text-sm font-medium no-underline transition-colors",
                        isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                      )}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-line px-3 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              <SearchIcon size={16} />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-line-strong px-1.5 font-mono text-[10px] text-fg-subtle sm:inline">
                ⌘K
              </kbd>
            </button>
            <a
              href="#contact"
              className="hidden h-11 items-center rounded-lg bg-brand px-4 text-sm font-medium text-white no-underline transition-colors hover:bg-brand-strong hover:text-white md:inline-flex"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-fg lg:hidden"
            >
              {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become
          the containing block for this fixed-position sheet and clip it. */}
      {menuOpen && (
        <div id={menuId} className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg lg:hidden">
          <Container className="py-4">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {navSections.map((section) => (
                  <li key={section.id} className="border-b border-line">
                    <a
                      href={`#${section.id}`}
                      onClick={closeMenu}
                      aria-current={activeId === section.id ? "location" : undefined}
                      className="flex min-h-13 items-center text-base font-medium text-fg no-underline hover:text-brand-strong"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="mt-6 flex gap-2">
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-fg-muted hover:text-fg"
                  >
                    <SocialIcon id={social.id} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </>
  );
}

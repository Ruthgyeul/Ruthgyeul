"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "../ui/cn";
import { MethodBadge } from "../ui/MethodBadge";

export interface DocsNavItem {
  id: string;
  label: string;
}

/**
 * Endpoint navigation with scroll-spy. A sticky sidebar from `lg` up; on
 * smaller screens a horizontally scrolling row above the content.
 */
export function DocsNav({ introId, items }: { introId: string; items: readonly DocsNavItem[] }) {
  const { nav } = useI18n().docs;
  const activeId = useActiveSection([introId, ...items.map((item) => item.id)]);

  const linkClass = (id: string) =>
    cn(
      "flex min-h-10 items-center gap-2 whitespace-nowrap rounded-md text-sm no-underline transition-colors",
      activeId === id ? "text-brand" : "text-fg-secondary hover:text-fg",
    );

  return (
    <nav aria-label={nav.label} className="lg:sticky lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:py-8">
      <p className="mb-2 hidden font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle lg:block">
        {nav.introduction}
      </p>
      <a href={`#${introId}`} className={cn(linkClass(introId), "hidden font-medium lg:flex")}>
        {nav.about}
      </a>
      <p className="mb-2 mt-6 hidden font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle lg:block">
        {nav.endpoints}
      </p>
      <ul className="scrollbar-none -mx-4 flex gap-4 overflow-x-auto border-b border-line px-4 py-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:block lg:border-0 lg:p-0">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              className={linkClass(item.id)}
            >
              <MethodBadge />
              <span className="font-mono text-[13px]">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

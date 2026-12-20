"use client";

import type { MouseEvent } from "react";
import { localeMeta, locales, localizedPath, type Locale } from "@/lib/i18n/config";
import { rememberLocale } from "@/lib/i18n/cookie";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "./ui/cn";
import { GlobeIcon } from "./ui/icons";

/**
 * Links to the same page in every other locale, each named in its own
 * language. Following one remembers the choice in a cookie, which wins over
 * the browser language on later visits, and keeps the current #section.
 * `path` is the locale-free path of the current page ("/", "/docs").
 * Renders nothing while the site has a single locale.
 */
export function LocaleSwitch({ path, className }: { path: string; className?: string }) {
  const { locale } = useI18n();
  const targets: Locale[] = locales.filter((candidate) => candidate !== locale);
  if (targets.length === 0) return null;

  const onSelect = (event: MouseEvent<HTMLAnchorElement>, target: Locale) => {
    rememberLocale(target);
    // The hash is not known while rendering; add it just before the browser follows the link.
    if (window.location.hash) event.currentTarget.hash = window.location.hash;
  };

  return (
    <div className={cn("flex items-center", className)}>
      {targets.map((target) => {
        const meta = localeMeta[target];
        return (
          <a
            key={target}
            href={localizedPath(target, path)}
            hrefLang={meta.htmlLang}
            lang={meta.htmlLang}
            onClick={(event) => onSelect(event, target)}
            className="flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-line px-3 text-sm font-medium text-fg-muted no-underline transition-colors hover:border-line-strong hover:text-fg"
          >
            <GlobeIcon size={16} />
            <span className="sr-only sm:not-sr-only">{meta.endonym}</span>
          </a>
        );
      })}
    </div>
  );
}

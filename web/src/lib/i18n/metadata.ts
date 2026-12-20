import type { Metadata } from "next";
import { localeMeta, locales, localizedPath, type Locale } from "./config";

/**
 * Canonical URL of a page in `locale` plus its `hreflang` alternates in every
 * locale. `href` is the page's unprefixed path, e.g. "/docs".
 */
export function pageAlternates(locale: Locale, href: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizedPath(locale, href),
    languages: Object.fromEntries(locales.map((entry) => [localeMeta[entry].hreflang, localizedPath(entry, href)])),
  };
}

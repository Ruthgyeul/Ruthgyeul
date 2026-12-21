import type { Metadata } from "next";
import { defaultLocale, localeMeta, locales, localizedPath, type Locale } from "./config";

/** hreflang value for visitors whose language matches no locale. */
export const X_DEFAULT = "x-default";

/**
 * Every language version of a page, keyed by hreflang, plus `x-default`
 * pointing at the default locale (where unmatched visitors are served).
 * `href` is the page's unprefixed path, e.g. "/docs".
 */
export function hreflangAlternates(href: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [localeMeta[locale].hreflang, localizedPath(locale, href)])),
    [X_DEFAULT]: localizedPath(defaultLocale, href),
  };
}

/** Canonical URL of a page in `locale` plus its hreflang alternates. */
export function pageAlternates(locale: Locale, href: string): NonNullable<Metadata["alternates"]> {
  return { canonical: localizedPath(locale, href), languages: hreflangAlternates(href) };
}

/** Open Graph locales of the other language versions (`og:locale:alternate`). */
export const alternateOgLocales = (locale: Locale): string[] =>
  locales.filter((entry): boolean => entry !== locale).map((entry) => localeMeta[entry].ogLocale);

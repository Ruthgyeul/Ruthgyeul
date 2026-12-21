/**
 * Locale configuration — the single place that decides which languages the
 * site serves and how their URLs look.
 *
 * The default locale lives at the unprefixed URLs (`/`, `/docs`); every other
 * locale gets a path prefix (`/ko`, `/ko/docs`). Adding a language means adding
 * it to `locales` and `localeMeta` and providing a dictionary for it in
 * `src/lib/content/locales/`.
 */

export const locales = ["en", "ko"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export interface LocaleMeta {
  /** Value of `<html lang>`. */
  htmlLang: string;
  /** Region-qualified tag used for `hreflang` alternates, e.g. "en-US". */
  hreflang: string;
  /** Open Graph locale, e.g. "en_US". */
  ogLocale: string;
  /** The language's name in that language, shown in the language switcher. */
  endonym: string;
  /**
   * Where lines may wrap: "normal" lets the renderer break inside words where
   * the script allows it; "keep-all" wraps only between space-separated words
   * (Korean). Used by the social card; the site applies the same rule in CSS.
   */
  lineBreak: "normal" | "keep-all";
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { htmlLang: "en", hreflang: "en-US", ogLocale: "en_US", endonym: "English", lineBreak: "normal" },
  ko: { htmlLang: "ko", hreflang: "ko-KR", ogLocale: "ko_KR", endonym: "한국어", lineBreak: "keep-all" },
};

/** Cookie that stores a language the visitor picked explicitly. */
export const LOCALE_COOKIE = "locale";

/** One year, in seconds — how long an explicit language choice is remembered. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

/** Narrow an untrusted value (route param, query string) to a locale, falling back to the default. */
export const toLocale = (value: unknown): Locale => (isLocale(value) ? value : defaultLocale);

/**
 * Prefix an absolute in-site href with `/<prefix>`, keeping any query string
 * or hash: ("ko", "/docs#awards") → "/ko/docs#awards", ("ko", "/") → "/ko".
 * A missing prefix returns the href unchanged.
 */
export function withLocalePrefix(prefix: string | undefined, href: string): string {
  if (!prefix) return href;
  const splitAt = href.search(/[?#]/);
  const path = splitAt === -1 ? href : href.slice(0, splitAt);
  const suffix = splitAt === -1 ? "" : href.slice(splitAt);
  return `/${prefix}${path === "/" ? "" : path}${suffix}`;
}

/** The URL of an in-site page for a locale: the default locale stays unprefixed. */
export const localizedPath = (locale: Locale, href: string): string =>
  withLocalePrefix(locale === defaultLocale ? undefined : locale, href);

/**
 * Split a browser pathname into its locale and the locale-free path:
 * "/ko/docs" → { locale: "ko", path: "/docs" }, "/docs" → { locale: "en", path: "/docs" }.
 * The inverse of `localizedPath`.
 */
export function splitLocalePath(pathname: string): { locale: Locale; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  if (!isLocale(first)) return { locale: defaultLocale, path: pathname || "/" };
  return { locale: first, path: `/${rest.join("/")}` };
}

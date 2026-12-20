/**
 * Locale routing decisions for `src/proxy.ts` — a pure function of the
 * request path, so every branch is unit-tested (routing.test.ts).
 *
 * Pages live under `app/[lang]/`. The default locale is served at unprefixed
 * URLs by rewriting them internally (`/docs` → `/en/docs`), and its prefixed
 * form permanently redirects to the unprefixed one so each page has a single
 * public URL. Other locales are served at their prefix as-is.
 *
 * Every decision also names the locale the request belongs to, which the
 * proxy forwards in `LOCALE_HEADER` so the global 404 page (which renders
 * outside the `[lang]` layout) can speak the visitor's language.
 */

import { defaultLocale, locales } from "./config";

/** Request header carrying the locale resolved by the proxy. */
export const LOCALE_HEADER = "x-site-locale";

export type RouteDecision = { locale: string } & (
  | { type: "next" }
  | { type: "rewrite"; pathname: string }
  | { type: "redirect"; pathname: string; status: 307 | 308 }
);

export interface RoutingConfig {
  locales: readonly string[];
  defaultLocale: string;
}

const appConfig: RoutingConfig = { locales, defaultLocale };

/** First path segment, e.g. "/ko/docs" → "ko", "/" → "". */
const firstSegment = (pathname: string): string => pathname.split("/")[1] ?? "";

/** Drop the first path segment: "/en/docs" → "/docs", "/en" → "/". */
const dropFirstSegment = (pathname: string): string => pathname.slice(firstSegment(pathname).length + 1) || "/";

/** Decide how to serve `pathname` (already decoded, without query string). */
export function resolveRoute(pathname: string, config: RoutingConfig = appConfig): RouteDecision {
  const segment = firstSegment(pathname);

  if (segment === config.defaultLocale) {
    return { type: "redirect", locale: segment, pathname: dropFirstSegment(pathname), status: 308 };
  }
  if (config.locales.includes(segment)) return { type: "next", locale: segment };

  const locale = config.defaultLocale;
  return { type: "rewrite", locale, pathname: `/${locale}${pathname === "/" ? "" : pathname}` };
}

/**
 * Locale routing decisions for `src/proxy.ts` — a pure function of the
 * request, so every branch is unit-tested (routing.test.ts).
 *
 * Pages live under `app/[lang]/`. The default locale is served at unprefixed
 * URLs by rewriting them internally (`/docs` → `/en/docs`), and its prefixed
 * form permanently redirects to the unprefixed one so each page has a single
 * public URL. Other locales are served at their prefix as-is.
 *
 * An unprefixed URL is the only one that negotiates: a language the visitor
 * picked in the switcher (cookie) wins, then the browser's Accept-Language.
 * If either names another locale, the visitor is sent there with a temporary
 * redirect; crawlers, which send neither, always get the default locale.
 * A prefixed URL is never redirected, so shared links open as sent.
 *
 * Every decision also names the locale the request belongs to, which the
 * proxy forwards in `LOCALE_HEADER` so the global 404 page (which renders
 * outside the `[lang]` layout) can speak the visitor's language, and the
 * request headers the answer depended on, for `Vary`.
 */

import { defaultLocale, locales } from "./config";
import { pickLocale } from "./negotiate";

/** Request header carrying the locale resolved by the proxy. */
export const LOCALE_HEADER = "x-site-locale";

/** Request headers that can change the answer for an unprefixed URL. */
export const NEGOTIATION_HEADERS = ["Accept-Language", "Cookie"] as const;

export type RouteDecision = {
  locale: string;
  /** Request headers this decision depended on (the response's `Vary`). */
  vary: readonly string[];
} & (
  | { type: "next" }
  | { type: "rewrite"; pathname: string }
  | { type: "redirect"; pathname: string; status: 307 | 308 }
);

export interface RouteRequest {
  /** Decoded path without the query string. */
  pathname: string;
  acceptLanguage?: string | null;
  /** Value of the locale cookie, if any. Untrusted. */
  cookieLocale?: string | null;
}

export interface RoutingConfig {
  locales: readonly string[];
  defaultLocale: string;
}

const appConfig: RoutingConfig = { locales, defaultLocale };

/** First path segment, e.g. "/ko/docs" → "ko", "/" → "". */
const firstSegment = (pathname: string): string => pathname.split("/")[1] ?? "";

/** Drop the first path segment: "/en/docs" → "/docs", "/en" → "/". */
const dropFirstSegment = (pathname: string): string => pathname.slice(firstSegment(pathname).length + 1) || "/";

/** Prefix a path with a locale segment: ("ko", "/") → "/ko". */
const prefixed = (locale: string, pathname: string): string => `/${locale}${pathname === "/" ? "" : pathname}`;

/** The locale a visitor prefers: an explicit choice first, then the browser's. */
function preferredLocale(request: RouteRequest, config: RoutingConfig): string {
  const { cookieLocale } = request;
  if (cookieLocale && config.locales.includes(cookieLocale)) return cookieLocale;
  return pickLocale(request.acceptLanguage, config.locales) ?? config.defaultLocale;
}

/** Decide how to serve a request for a page URL. */
export function resolveRoute(request: RouteRequest, config: RoutingConfig = appConfig): RouteDecision {
  const { pathname } = request;
  const segment = firstSegment(pathname);

  if (segment === config.defaultLocale) {
    return { type: "redirect", locale: segment, vary: [], pathname: dropFirstSegment(pathname), status: 308 };
  }
  if (config.locales.includes(segment)) return { type: "next", locale: segment, vary: [] };

  const vary = NEGOTIATION_HEADERS;
  const preferred = preferredLocale(request, config);
  if (preferred !== config.defaultLocale) {
    return { type: "redirect", locale: preferred, vary, pathname: prefixed(preferred, pathname), status: 307 };
  }
  return { type: "rewrite", locale: config.defaultLocale, vary, pathname: prefixed(config.defaultLocale, pathname) };
}

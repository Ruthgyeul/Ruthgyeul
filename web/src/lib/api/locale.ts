/**
 * Locale handling for the JSON API. Values are localized; keys never are, so
 * a client can switch languages without changing how it reads a payload.
 *
 * The locale comes from the `lang` query parameter (`/api/v1/profile?lang=ko`)
 * rather than Accept-Language, so every URL names exactly one payload and can
 * be cached and shared as-is.
 */

import { defaultLocale, isLocale, type Locale } from "../i18n/config";

/** Query parameter that selects the payload language. */
export const LANG_PARAM = "lang";

/**
 * The locale a request asks for. A missing or unsupported `lang` falls back
 * to the default locale; the response's Content-Language says which was used.
 */
export function requestedLocale(searchParams: URLSearchParams): Locale {
  const value = searchParams.get(LANG_PARAM);
  return value !== null && isLocale(value) ? value : defaultLocale;
}

/** Query string that selects `locale`, or "" for the default locale. */
export function langQuery(locale: Locale): string {
  return locale === defaultLocale ? "" : `?${LANG_PARAM}=${locale}`;
}

import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, type Locale } from "./config";

/**
 * `document.cookie` assignment that remembers an explicit language choice for
 * the whole site. Lax, so it is sent on normal navigation from other sites;
 * Secure whenever the page itself is served over HTTPS.
 */
export function localeCookie(locale: Locale, { secure }: { secure: boolean }): string {
  return [
    `${LOCALE_COOKIE}=${locale}`,
    "Path=/",
    `Max-Age=${LOCALE_COOKIE_MAX_AGE}`,
    "SameSite=Lax",
    ...(secure ? ["Secure"] : []),
  ].join("; ");
}

/** Remember `locale` as the visitor's explicit choice. Browser only. */
export function rememberLocale(locale: Locale): void {
  document.cookie = localeCookie(locale, { secure: window.location.protocol === "https:" });
}

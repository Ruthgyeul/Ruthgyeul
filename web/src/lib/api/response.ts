import { NextResponse } from "next/server";
import type { Locale } from "../i18n/config";

/** Browser and CDN cache lifetime of a localized payload, in seconds. */
export const API_CACHE_SECONDS = 60 * 60;

/**
 * JSON response tagged with its language. Successful payloads share a cache
 * lifetime; errors are never cached, so a resource added in a deploy is not
 * hidden behind a stale 404.
 */
export function localizedJson(body: unknown, locale: Locale, init?: { status?: number }): NextResponse {
  const status = init?.status ?? 200;
  return NextResponse.json(body, {
    status,
    headers: {
      "Content-Language": locale,
      "Cache-Control": status < 400 ? `public, max-age=${API_CACHE_SECONDS}` : "no-store",
    },
  });
}

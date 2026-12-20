import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_HEADER, resolveRoute } from "@/lib/i18n/routing";

/**
 * Locale routing (Next.js 16 `proxy`, formerly middleware). The decision is
 * made by the pure `resolveRoute`; this file only applies it to the request,
 * keeping the query string, and forwards the resolved locale in a request
 * header for the global 404 page.
 */
export function proxy(request: NextRequest) {
  const decision = resolveRoute(request.nextUrl.pathname);
  const url = request.nextUrl.clone();

  if (decision.type === "redirect") {
    url.pathname = decision.pathname;
    return NextResponse.redirect(url, decision.status);
  }

  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, decision.locale);
  if (decision.type === "next") return NextResponse.next({ request: { headers } });

  url.pathname = decision.pathname;
  return NextResponse.rewrite(url, { request: { headers } });
}

/**
 * Run on page URLs only. Skipped: API routes, Next.js internals, files with an
 * extension (public assets, sitemap.xml, robots.txt) and the generated social
 * images, which are already requested at their locale-prefixed URL.
 */
export const config = {
  matcher: ["/((?!api(?:/|$)|_next/|.*\\..*|(?:.*/)?(?:opengraph|twitter)-image).*)"],
};

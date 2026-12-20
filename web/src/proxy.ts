import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE } from "@/lib/i18n/config";
import { LOCALE_HEADER, resolveRoute, type RouteDecision } from "@/lib/i18n/routing";

/**
 * Add the request headers a decision depended on to the response's Vary.
 * Applied to redirects, which the proxy answers itself; on rewritten pages
 * Next.js writes its own Vary, so those rely on their cache headers instead.
 */
function withVary(response: NextResponse, decision: RouteDecision): NextResponse {
  for (const header of decision.vary) response.headers.append("Vary", header);
  return response;
}

/**
 * Locale routing (Next.js 16 `proxy`, formerly middleware). The decision is
 * made by the pure `resolveRoute`; this file only applies it to the request,
 * keeping the query string, and forwards the resolved locale in a request
 * header for the global 404 page.
 */
export function proxy(request: NextRequest) {
  const decision = resolveRoute({
    pathname: request.nextUrl.pathname,
    acceptLanguage: request.headers.get("accept-language"),
    cookieLocale: request.cookies.get(LOCALE_COOKIE)?.value,
  });
  const url = request.nextUrl.clone();

  if (decision.type === "redirect") {
    url.pathname = decision.pathname;
    const response = NextResponse.redirect(url, decision.status);
    // A preference-based redirect must not be reused for other visitors.
    if (decision.status === 307) response.headers.set("Cache-Control", "private, no-store");
    return withVary(response, decision);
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

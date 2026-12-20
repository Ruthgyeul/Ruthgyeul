import type { NextRequest } from "next/server";
import { requestedLocale } from "@/lib/api/locale";
import { findStaticResource } from "@/lib/api/resources";
import { localizedJson } from "@/lib/api/response";
import { getContent } from "@/lib/content";

/**
 * GET /api/v1/<resource>[?lang=<locale>] — JSON for one resource from the registry.
 *
 * Built per request from in-memory content (no I/O), so it stays cheap; the
 * response is cacheable for an hour. The segment is only ever matched against
 * the registry, and `lang` against the supported locales, so neither input
 * reaches anything else.
 */
export async function GET(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  const locale = requestedLocale(request.nextUrl.searchParams);
  const { resource: id } = await context.params;
  const resource = findStaticResource(id);
  if (!resource) {
    return localizedJson({ success: false, error: "Resource not found" }, locale, { status: 404 });
  }
  return localizedJson({ success: true, data: resource.build(getContent(locale)) }, locale);
}

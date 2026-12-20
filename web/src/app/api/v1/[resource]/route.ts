import { NextResponse } from "next/server";
import { findStaticResource, staticResources } from "@/lib/api/resources";
import { getContent } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";

/**
 * GET /api/v1/<resource> — static JSON for one resource from the registry.
 *
 * Every resource is prerendered at build time (`force-static`) from content.ts,
 * and `dynamicParams = false` makes any other segment a 404 without running
 * this handler, so there is no user input to validate at request time.
 */

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams(): Array<{ resource: string }> {
  return staticResources.map((resource) => ({ resource: resource.id }));
}

export async function GET(_request: Request, context: { params: Promise<{ resource: string }> }) {
  const { resource: id } = await context.params;
  const resource = findStaticResource(id);
  if (!resource) {
    return NextResponse.json({ success: false, error: "Resource not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: resource.build(getContent(defaultLocale)) });
}

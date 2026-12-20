import { NextResponse } from "next/server";
import { resourcePath, resources } from "@/lib/api/resources";
import { getContent } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";

/** GET /api/v1 — index of every documented resource and where to fetch it. */

export const dynamic = "force-static";

export function GET() {
  const { docs } = getContent(defaultLocale);
  return NextResponse.json({
    success: true,
    data: resources.map((resource) => ({
      id: resource.id,
      path: resourcePath(resource),
      title: docs.resources[resource.id].title,
      live: resource.kind === "live",
    })),
  });
}

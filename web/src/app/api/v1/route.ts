import { NextResponse } from "next/server";
import { resourcePath, resources } from "@/lib/api/resources";

/** GET /api/v1 — index of every documented resource and where to fetch it. */

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    success: true,
    data: resources.map((resource) => ({
      id: resource.id,
      path: resourcePath(resource),
      title: resource.title,
      live: resource.kind === "live",
    })),
  });
}

import type { NextRequest } from "next/server";
import { requestedLocale } from "@/lib/api/locale";
import { resourcePath, resources } from "@/lib/api/resources";
import { localizedJson } from "@/lib/api/response";
import { getContent } from "@/lib/content";

/** GET /api/v1[?lang=<locale>] — index of every documented resource and where to fetch it. */
export function GET(request: NextRequest) {
  const locale = requestedLocale(request.nextUrl.searchParams);
  const { docs } = getContent(locale);
  return localizedJson(
    {
      success: true,
      data: resources.map((resource) => ({
        id: resource.id,
        path: resourcePath(resource),
        title: docs.resources[resource.id].title,
        live: resource.kind === "live",
      })),
    },
    locale,
  );
}

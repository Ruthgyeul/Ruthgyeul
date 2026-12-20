import type { MetadataRoute } from "next";
import { pages as sitePages, type SitePageId } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Bump this manually whenever content.ts (or other page content) actually
 * changes — using `new Date()` here would restamp on every build regardless
 * of whether anything changed, which misrepresents the "monthly" cadence to
 * crawlers.
 */
const LAST_MODIFIED = new Date("2026-12-19");

/** Crawl priority per page; every page in `sitePages` must have one. */
const PRIORITY: Record<SitePageId, number> = {
  home: 1,
  docs: 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map((page) => ({
    url: new URL(page.href, SITE_URL).toString(),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: PRIORITY[page.id],
  }));
}

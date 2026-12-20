import type { MetadataRoute } from "next";
import { pages as sitePages, type SitePageId } from "@/lib/content";
import { locales, localizedPath } from "@/lib/i18n/config";
import { hreflangAlternates } from "@/lib/i18n/metadata";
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

const toUrl = (path: string): string => new URL(path, SITE_URL).toString();

/** Every page in every locale, each listing all of its language versions. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(hreflangAlternates(page.href)).map(([hreflang, path]) => [hreflang, toUrl(path)]),
    );
    return locales.map((locale) => ({
      url: toUrl(localizedPath(locale, page.href)),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: PRIORITY[page.id],
      alternates: { languages },
    }));
  });
}

import { DocsCallout } from "@/components/landing/DocsCallout";
import { Hero } from "@/components/landing/Hero";
import { StatsRow } from "@/components/landing/StatsRow";
import { WorkAreas } from "@/components/landing/WorkAreas";
import { PageFooter } from "@/components/layout/PageFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopNav } from "@/components/layout/TopNav";
import { resourcePaletteLinks } from "@/lib/api/resources";
import { localizedPath } from "@/lib/i18n/config";
import { localeFromParams, type LocaleRouteProps } from "@/lib/i18n/server";

/** L1 — landing page that introduces me and leads into the reference (/docs). */
export default async function Home({ params }: LocaleRouteProps) {
  const locale = await localeFromParams(params);
  // Reference sections offered in the ⌘K palette from the landing page.
  const paletteSections = resourcePaletteLinks(locale, (id) => localizedPath(locale, `/docs#${id}`));

  return (
    <>
      <SkipLink locale={locale} />
      <TopNav current="home" sections={paletteSections} />
      <main id="main">
        <Hero locale={locale} />
        <StatsRow locale={locale} />
        <WorkAreas locale={locale} />
        <DocsCallout locale={locale} />
      </main>
      <PageFooter locale={locale} />
    </>
  );
}

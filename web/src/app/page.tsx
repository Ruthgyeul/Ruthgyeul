import { DocsCallout } from "@/components/landing/DocsCallout";
import { Hero } from "@/components/landing/Hero";
import { StatsRow } from "@/components/landing/StatsRow";
import { WorkAreas } from "@/components/landing/WorkAreas";
import { PageFooter } from "@/components/layout/PageFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopNav } from "@/components/layout/TopNav";
import { resources } from "@/lib/api/resources";

/** Reference sections offered in the ⌘K palette from the landing page. */
const paletteSections = resources.map((resource) => ({
  id: resource.id,
  label: `${resource.title} — /${resource.id}`,
  href: `/docs#${resource.id}`,
  keywords: resource.summary,
}));

/** L1 — landing page that introduces me and leads into the reference (/docs). */
export default function Home() {
  return (
    <>
      <SkipLink />
      <TopNav current="home" sections={paletteSections} />
      <main id="main">
        <Hero />
        <StatsRow />
        <WorkAreas />
        <DocsCallout />
      </main>
      <PageFooter />
    </>
  );
}

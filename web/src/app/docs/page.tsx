import type { Metadata } from "next";
import { DocsNav } from "@/components/docs/DocsNav";
import { ResourceSections } from "@/components/docs/ResourceSections";
import { PageFooter } from "@/components/layout/PageFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopNav } from "@/components/layout/TopNav";
import { Container } from "@/components/ui/Container";
import { API_BASE, resources } from "@/lib/api/resources";
import { getContent } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/site";

const { bio, docs, identity } = getContent(defaultLocale);
const INTRO_ID = "introduction";

export const metadata: Metadata = {
  title: "API reference",
  description: `${identity.name}'s profile, experience, projects, awards, activities and live GitHub activity, documented as a read-only JSON API.`,
  alternates: { canonical: "/docs" },
};

const navItems = resources.map((resource) => ({ id: resource.id, label: `/${resource.id}` }));

const paletteSections = resources.map((resource) => ({
  id: resource.id,
  label: `${docs.resources[resource.id].title} — /${resource.id}`,
  href: `#${resource.id}`,
  keywords: docs.resources[resource.id].summary,
}));

/** C2 — the whole portfolio documented as an API reference. */
export default function DocsPage() {
  return (
    <>
      <SkipLink />
      <TopNav current="docs" sections={paletteSections} width="wide" />

      <Container width="wide" className="lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-12">
        <aside className="pt-3 lg:pt-0">
          <DocsNav introId={INTRO_ID} items={navItems} />
        </aside>

        <main id="main" className="min-w-0 pb-16">
          <section id={INTRO_ID} aria-labelledby="intro-heading" className="scroll-mt-24 max-w-3xl pb-12 pt-10 sm:pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand">API reference</p>
            <h1 id="intro-heading" className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {identity.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-fg-secondary sm:text-lg">{bio}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">
              Each section is a read-only <code className="font-mono text-[13px] text-fg">GET</code> endpoint that
              returns <code className="font-mono text-[13px] text-fg">{"{ success, data }"}</code>. The examples
              beside them are generated from the same data the endpoints serve.
            </p>
            <p className="mt-6 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px]">
              <span className="text-fg-muted">Base URL</span>
              <span className="break-all text-fg">
                {SITE_URL}
                {API_BASE}
              </span>
            </p>
          </section>

          <ResourceSections />
        </main>
      </Container>

      <PageFooter width="wide" />
    </>
  );
}

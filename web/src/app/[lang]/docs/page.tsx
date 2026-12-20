import type { Metadata } from "next";
import { DocsNav } from "@/components/docs/DocsNav";
import { ResourceSections } from "@/components/docs/ResourceSections";
import { PageFooter } from "@/components/layout/PageFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopNav } from "@/components/layout/TopNav";
import { Container } from "@/components/ui/Container";
import { RichText } from "@/components/ui/RichText";
import { LANG_PARAM } from "@/lib/api/locale";
import { API_BASE, resourcePaletteLinks, resources } from "@/lib/api/resources";
import { getContent } from "@/lib/content";
import { locales } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/format";
import { pageAlternates } from "@/lib/i18n/metadata";
import { localeFromParams, type LocaleRouteProps } from "@/lib/i18n/server";
import { SITE_URL } from "@/lib/site";

const INTRO_ID = "introduction";

export async function generateMetadata({ params }: LocaleRouteProps): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const { identity, meta } = getContent(locale);
  return {
    title: meta.docs.title,
    description: interpolate(meta.docs.description, { name: identity.name }),
    alternates: pageAlternates(locale, "/docs"),
  };
}

const navItems = resources.map((resource) => ({ id: resource.id, label: `/${resource.id}` }));

const inlineCode = "font-mono text-[13px] text-fg";

/** The accepted `lang` values as inline code: `en`, `ko`. */
const localeList = locales.map((locale, index) => (
  <span key={locale}>
    {index > 0 && ", "}
    <code className={inlineCode}>{locale}</code>
  </span>
));

/** C2 — the whole portfolio documented as an API reference. */
export default async function DocsPage({ params }: LocaleRouteProps) {
  const locale = await localeFromParams(params);
  const { bio, docs, identity } = getContent(locale);
  const paletteSections = resourcePaletteLinks(locale, (id) => `#${id}`);

  return (
    <>
      <SkipLink locale={locale} />
      <TopNav current="docs" sections={paletteSections} width="wide" />

      <Container width="wide" className="lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-12">
        <aside className="pt-3 lg:pt-0">
          <DocsNav introId={INTRO_ID} items={navItems} />
        </aside>

        <main id="main" className="min-w-0 pb-16">
          <section id={INTRO_ID} aria-labelledby="intro-heading" className="scroll-mt-24 max-w-3xl pb-12 pt-10 sm:pt-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand">{docs.intro.eyebrow}</p>
            <h1 id="intro-heading" className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {identity.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-fg-secondary sm:text-lg">{bio}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">
              <RichText
                template={docs.intro.body}
                values={{
                  method: <code className={inlineCode}>GET</code>,
                  shape: <code className={inlineCode}>{"{ success, data }"}</code>,
                }}
              />{" "}
              <RichText
                template={docs.intro.language}
                values={{ param: <code className={inlineCode}>{`?${LANG_PARAM}=`}</code>, values: localeList }}
              />
            </p>
            <p className="mt-6 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px]">
              <span className="text-fg-muted">{docs.intro.baseUrl}</span>
              <span className="break-all text-fg">
                {SITE_URL}
                {API_BASE}
              </span>
            </p>
          </section>

          <ResourceSections locale={locale} />
        </main>
      </Container>

      <PageFooter locale={locale} width="wide" />
    </>
  );
}

import { resources } from "@/lib/api/resources";
import { getContent } from "@/lib/content";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import { Container } from "../ui/Container";
import { ArrowRightIcon } from "../ui/icons";

/** Quiet hand-off to the reference: what it covers and a link to open it. */
export function DocsCallout({ locale }: { locale: Locale }) {
  const { landing } = getContent(locale);

  return (
    <section aria-labelledby="callout-heading" className="pb-16 sm:pb-24">
      <Container>
        <div className="flex flex-col gap-4 border-y border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 id="callout-heading" className="text-[17px] font-semibold text-fg">
              {landing.calloutTitle}
            </h2>
            <p className="mt-1 font-mono text-xs leading-relaxed text-fg-muted">
              {resources.map((resource) => `/${resource.id}`).join("  ·  ")}
            </p>
          </div>
          <a
            href={localizedPath(locale, "/docs")}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-medium text-brand no-underline hover:text-brand-strong"
          >
            {landing.calloutAction}
            <ArrowRightIcon size={15} />
          </a>
        </div>
      </Container>
    </section>
  );
}

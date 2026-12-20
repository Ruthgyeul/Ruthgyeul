import { findStaticResource, resourceUrl, type StaticResourceId } from "@/lib/api/resources";
import { previewPayload } from "@/lib/api/preview";
import { getContent, links } from "@/lib/content";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import { SITE_HOST } from "@/lib/site";
import { SocialIcon } from "../SocialIcon";
import { Avatar } from "../ui/Avatar";
import { ButtonLink } from "../ui/ButtonLink";
import { Container } from "../ui/Container";
import { ArrowRightIcon } from "../ui/icons";
import { StatusBadge } from "../ui/StatusBadge";
import { ApiConsole, type ConsoleEntry } from "./ApiConsole";

/** Endpoints offered as tabs in the hero console, in tab order. */
const CONSOLE_RESOURCES = ["profile", "awards", "experience", "stack"] as const satisfies readonly StaticResourceId[];

/** Console tabs, built on the server from the same registry the API serves. */
function consoleEntries(locale: Locale): ConsoleEntry[] {
  const content = getContent(locale);
  return CONSOLE_RESOURCES.flatMap((id) => {
    const resource = findStaticResource(id);
    if (!resource) return [];
    return [
      {
        id,
        path: resourceUrl(resource, locale),
        docsHref: localizedPath(locale, `/docs#${id}`),
        ...previewPayload(resource.build(content)),
      },
    ];
  });
}

/** Introduction: name, what I do, the main call to action and a live API preview. */
export function Hero({ locale }: { locale: Locale }) {
  const { educationEntries, identity, labels, landing, profile } = getContent(locale);
  const school = educationEntries[0]?.org;

  return (
    <section aria-labelledby="hero-heading" className="pb-14 pt-10 sm:pb-20 sm:pt-16">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-[15px] text-fg-muted">
            <Avatar size={48} className="h-12 w-12" />
            <span>
              <span className="font-semibold text-fg">{identity.name}</span> · {profile.headline}
              {school && `, ${school}`}
            </span>
          </p>

          <h1
            id="hero-heading"
            className="mt-7 text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-fg"
          >
            {landing.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">{landing.subhead}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={localizedPath(locale, "/docs")} variant="primary">
              {landing.primaryAction}
              <ArrowRightIcon size={16} />
            </ButtonLink>
            <ButtonLink href={links.github} variant="secondary">
              <SocialIcon id="github" />
              GitHub
            </ButtonLink>
          </div>
          <StatusBadge className="mt-6">
            {labels.available} · {labels.availTip}
          </StatusBadge>
        </div>

        <ApiConsole host={SITE_HOST} entries={consoleEntries(locale)} />
      </Container>
    </section>
  );
}

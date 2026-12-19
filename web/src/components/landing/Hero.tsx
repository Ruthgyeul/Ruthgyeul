import { findStaticResource, resourcePath, type StaticResourceId } from "@/lib/api/resources";
import { previewPayload } from "@/lib/api/preview";
import { educationEntries, identity, labels, landing, links, profile } from "@/lib/content";
import { SITE_HOST } from "@/lib/site";
import { SocialIcon } from "../SocialIcon";
import { ButtonLink } from "../ui/ButtonLink";
import { Container } from "../ui/Container";
import { ArrowRightIcon } from "../ui/icons";
import { StatusBadge } from "../ui/StatusBadge";
import { ApiConsole, type ConsoleEntry } from "./ApiConsole";

/** Endpoints offered as tabs in the hero console, in tab order. */
const CONSOLE_RESOURCES = ["profile", "awards", "experience", "stack"] as const satisfies readonly StaticResourceId[];

/** Built on the server from the same registry the API serves. */
const consoleEntries: ConsoleEntry[] = CONSOLE_RESOURCES.flatMap((id) => {
  const resource = findStaticResource(id);
  if (!resource) return [];
  return [{ id, path: resourcePath(resource), ...previewPayload(resource.build()) }];
});

const school = educationEntries[0]?.org;

/** Introduction: name, what I do, the main call to action and a live API preview. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-14 pt-10 sm:pb-20 sm:pt-16">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-[15px] text-fg-muted">
            <span
              aria-hidden
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fg text-sm font-semibold text-bg"
            >
              {identity.initials}
            </span>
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
            <ButtonLink href="/docs" variant="primary">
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

        <ApiConsole host={SITE_HOST} entries={consoleEntries} />
      </Container>
    </section>
  );
}

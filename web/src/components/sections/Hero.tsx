import { awards, bio, educationEntries, identity, links, profile, projects, socials } from "@/lib/content";
import { SocialIcon } from "../SocialIcon";
import { ButtonLink } from "../ui/ButtonLink";
import { Card } from "../ui/Card";
import { Container } from "../ui/Container";
import { StatusBadge } from "../ui/StatusBadge";

const primaryEducation = educationEntries[0];

/** Key facts shown beside the introduction, derived from content data. */
const highlights = [
  { term: "Currently", detail: profile.currently },
  { term: "Focus", detail: profile.focus },
  ...(primaryEducation ? [{ term: "Education", detail: `${primaryEducation.org} · ${primaryEducation.note}` }] : []),
  { term: "Track record", detail: `${awards.length} hackathon awards · ${projects.length} public projects` },
];

/** Introduction: who I am, what I do, and the primary calls to action. */
export function Hero() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 pb-14 pt-12 sm:pb-20 sm:pt-20">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-14">
        <div>
          <StatusBadge>{profile.availability}</StatusBadge>
          <h1
            id="about-heading"
            className="mt-6 text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl"
          >
            {identity.name}
          </h1>
          <p className="mt-3 text-lg text-fg-secondary sm:text-xl">
            {profile.headline}
            <span className="text-fg-subtle"> — </span>
            {profile.focus}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-[17px]">{bio}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects" variant="primary">
              View projects
            </ButtonLink>
            <ButtonLink href={links.github} variant="secondary">
              <SocialIcon id="github" />
              GitHub
            </ButtonLink>
            {socials
              .filter((social) => social.id !== "github")
              .map((social) => (
                <ButtonLink key={social.id} href={social.href} variant="secondary" label={social.label} className="w-11 px-0">
                  <SocialIcon id={social.id} />
                </ButtonLink>
              ))}
          </div>
        </div>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <span
              aria-hidden
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-soft text-lg font-semibold text-brand-strong"
            >
              {identity.initials}
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-fg">{identity.name}</p>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-fg-muted no-underline hover:text-fg"
              >
                github.com/{identity.githubHandle}
              </a>
            </div>
          </div>
          <dl className="mt-6 space-y-4 border-t border-line pt-5">
            {highlights.map((item) => (
              <div key={item.term}>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-subtle">{item.term}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fg-secondary">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </Container>
    </section>
  );
}

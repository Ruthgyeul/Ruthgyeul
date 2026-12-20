import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { deriveStats } from "@/lib/stats";
import { Container } from "../ui/Container";

/** Headline numbers derived from content (see lib/stats.ts). */
export function StatsRow({ locale }: { locale: Locale }) {
  const { awards, landing, learning, mainSkills, projects, tools, ui } = getContent(locale);
  const stats = deriveStats({ awards, projects, skills: mainSkills, tools, learning }, locale, landing.stats);

  return (
    <section aria-label={ui.nav.highlights} className="pb-14 sm:pb-20">
      <Container>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4 lg:gap-x-8">
          {stats.map((stat) => (
            <li key={stat.label} className="min-w-0 border-t-2 border-fg pt-4">
              <p className="text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-none tracking-tight text-fg tabular-nums">
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-semibold text-fg">{stat.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{stat.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

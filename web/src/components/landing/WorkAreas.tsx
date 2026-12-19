import { landing, workAreas } from "@/lib/content";
import { Card } from "../ui/Card";
import { Container } from "../ui/Container";

/** The three layers I build in: on-chain, off-chain and interface. */
export function WorkAreas() {
  return (
    <section aria-labelledby="work-heading" className="pb-14 sm:pb-20">
      <Container>
        <h2 id="work-heading" className="text-2xl font-semibold tracking-tight text-fg">
          {landing.workTitle}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {workAreas.map((area) => (
            <li key={area.id} className="min-w-0">
              <Card className="flex h-full flex-col bg-bg">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">{area.layer}</p>
                <h3 className="mt-2 text-base font-semibold text-fg">{area.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{area.body}</p>
                <p className="mt-4 font-mono text-xs text-fg-subtle">{area.tags.join(" · ")}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

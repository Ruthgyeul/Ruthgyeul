import { educationEntries, sectionCopy } from "@/lib/content";
import { Card } from "../ui/Card";
import { ChipList } from "../ui/Chip";
import { Section } from "../ui/Section";

/** Degree and long-running programs. */
export function Education() {
  return (
    <Section id="education" {...sectionCopy.education}>
      <ul className="grid gap-4 md:grid-cols-2">
        {educationEntries.map((entry) => (
          <li key={entry.org} className="min-w-0">
            <Card className="h-full">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-subtle">{entry.org}</p>
              <h3 className="mt-2 text-base font-semibold text-fg">{entry.title}</h3>
              <p className="mt-1 text-sm text-fg-muted">{entry.note}</p>
              <ChipList items={entry.tags} size="sm" className="mt-4" />
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

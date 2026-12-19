import { awards, labels, sectionCopy } from "@/lib/content";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";
import { ExternalLink } from "../ui/ExternalLink";
import { Section } from "../ui/Section";

/** Competition results, newest first, linking to public sources when available. */
export function Awards() {
  return (
    <Section id="awards" {...sectionCopy.awards}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {awards.map((award) => (
          <li key={`${award.date}-${award.title}`} className="min-w-0">
            <Card className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-fg-subtle">{award.date}</span>
                <Chip variant="brand" size="sm">
                  {award.note}
                </Chip>
              </div>
              <h3 className="mt-4 text-base font-semibold text-fg">{award.title}</h3>
              <p className="mt-1 flex-1 text-sm text-fg-muted">{award.contest}</p>
              {award.url && (
                <ExternalLink href={award.url} className="mt-4 text-sm">
                  {labels.viewEntry}
                </ExternalLink>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

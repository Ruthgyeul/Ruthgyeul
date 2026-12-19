import { experience, labels, sectionCopy } from "@/lib/content";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";
import { Section } from "../ui/Section";

/**
 * Roles as a single responsive list: organization and role stack on the left,
 * the period sits on the right on wider screens and below on mobile.
 */
export function Experience() {
  return (
    <Section id="experience" {...sectionCopy.experience}>
      <Card className="p-0 sm:p-0">
        <ul className="divide-y divide-line">
          {experience.map((item) => (
            <li
              key={`${item.org}-${item.role}`}
              className="flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
            >
              <div className="min-w-0">
                <p className="font-medium text-fg">{item.org}</p>
                <p className="mt-0.5 text-sm text-fg-muted">{item.role}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                {item.current && <Chip variant="brand" size="sm">{labels.current}</Chip>}
                <span className="font-mono text-xs text-fg-subtle">{item.duration}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </Section>
  );
}

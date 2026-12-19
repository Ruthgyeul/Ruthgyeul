import { labels, learning, mainSkills, sectionCopy, tools } from "@/lib/content";
import { Card } from "../ui/Card";
import { ChipList, type ChipVariant } from "../ui/Chip";
import { Section } from "../ui/Section";

interface SkillGroup {
  title: string;
  items: readonly string[];
  variant: ChipVariant;
}

const groups: SkillGroup[] = [
  { title: labels.mainStack, items: mainSkills, variant: "solid" },
  { title: labels.tools, items: tools, variant: "solid" },
  { title: labels.learning, items: learning, variant: "dashed" },
];

/** Main stack, tools and in-progress learning, one card per group. */
export function Skills() {
  return (
    <Section id="skills" {...sectionCopy.skills}>
      <div className="grid gap-4 md:grid-cols-3">
        {groups.map((group) => (
          <Card key={group.title}>
            <h3 className="mb-4 text-sm font-semibold text-fg">{group.title}</h3>
            <ChipList items={group.items} variant={group.variant} />
          </Card>
        ))}
      </div>
    </Section>
  );
}

import { labels, projects, sectionCopy, type Project, type ProjectScope } from "@/lib/content";
import { Card } from "../ui/Card";
import { Chip, ChipList } from "../ui/Chip";
import { ExternalLink } from "../ui/ExternalLink";
import { Section } from "../ui/Section";

const groups: Array<{ scope: ProjectScope; title: string }> = [
  { scope: "personal", title: labels.personalProjects },
  { scope: "team", title: labels.teamProjects },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-base font-semibold text-fg">{project.name}</h4>
        <Chip variant="outline" size="sm" className="shrink-0">
          {project.role}
        </Chip>
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{project.summary}</p>
      <ChipList items={project.stack} size="sm" className="mt-4" />
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
        <ExternalLink href={project.repoUrl}>{labels.repository}</ExternalLink>
        {project.liveUrl && <ExternalLink href={project.liveUrl}>{labels.liveSite}</ExternalLink>}
      </div>
    </Card>
  );
}

/** Curated public projects, grouped into personal and team work. */
export function Projects() {
  return (
    <Section id="projects" {...sectionCopy.projects}>
      <div className="space-y-10">
        {groups.map(({ scope, title }) => {
          const items = projects.filter((project) => project.scope === scope);
          if (items.length === 0) return null;
          return (
            <div key={scope}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-fg-subtle">{title}</h3>
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {items.map((project) => (
                  <li key={project.repoUrl} className="min-w-0">
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

import { Fragment, type ReactNode } from "react";
import { resources, type ResourceId } from "@/lib/api/resources";
import { getContent, socials } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";
import { Chip, ChipList } from "../ui/Chip";
import { ExternalLink } from "../ui/ExternalLink";
import { AttrList, AttrRow } from "./AttrList";
import { GithubSection } from "./GithubSection";
import { StaticSection } from "./StaticSection";

const {
  activities,
  awards,
  educationEntries,
  experience,
  focusAreas,
  identity,
  labels,
  learning,
  mainSkills,
  profile,
  projects,
  tools,
} = getContent(defaultLocale);

const primaryEducation = educationEntries[0];

/**
 * How each resource is documented. Typed as a full Record so adding a
 * resource to the registry fails to compile until it has a section here.
 */
const sections: Record<ResourceId, () => ReactNode> = {
  profile: () => (
    <StaticSection id="profile">
      <AttrList>
        <AttrRow term="name">{identity.name}</AttrRow>
        <AttrRow term="role">{profile.headline}</AttrRow>
        <AttrRow term="focus">{focusAreas.join(", ")}</AttrRow>
        {primaryEducation && (
          <AttrRow term="school">
            {primaryEducation.org} · {primaryEducation.title} · {primaryEducation.note}
          </AttrRow>
        )}
        <AttrRow term="currently">{profile.currently}</AttrRow>
        <AttrRow term="status">
          {profile.availability}. {labels.availTip}.
        </AttrRow>
      </AttrList>
    </StaticSection>
  ),

  experience: () => (
    <StaticSection id="experience">
      <AttrList>
        {experience.map((item) => (
          <AttrRow key={`${item.org}-${item.role}`} term={item.duration}>
            <span className="font-medium text-fg">{item.org}</span> · {item.role}
            {item.current && (
              <Chip variant="brand" size="sm" className="ml-2 align-middle">
                {labels.current}
              </Chip>
            )}
          </AttrRow>
        ))}
      </AttrList>
    </StaticSection>
  ),

  projects: () => (
    <StaticSection id="projects">
      <AttrList>
        {projects.map((project) => (
          <AttrRow key={project.repoUrl} term={project.scope === "team" ? labels.teamProjects : labels.personalProjects}>
            <span className="font-medium text-fg">{project.name}</span>
            <span className="text-fg-muted"> · {project.role}</span>
            <span className="mt-1 block text-fg-muted">{project.summary}</span>
            <ChipList items={project.stack} size="sm" className="mt-2" />
            <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <ExternalLink href={project.repoUrl}>{labels.repository}</ExternalLink>
              {project.liveUrl && <ExternalLink href={project.liveUrl}>{labels.liveSite}</ExternalLink>}
            </span>
          </AttrRow>
        ))}
      </AttrList>
    </StaticSection>
  ),

  awards: () => (
    <StaticSection id="awards">
      <AttrList>
        {awards.map((award) => (
          <AttrRow key={`${award.date}-${award.title}`} term={award.date}>
            <span className="font-medium text-fg">{award.title}</span> — {award.note}
            <span className="mt-0.5 block text-fg-muted">{award.contest}</span>
            {award.url && (
              <ExternalLink href={award.url} className="mt-1">
                {labels.viewEntry}
              </ExternalLink>
            )}
          </AttrRow>
        ))}
      </AttrList>
    </StaticSection>
  ),

  stack: () => (
    <StaticSection id="stack">
      <AttrList>
        <AttrRow term="main stack">
          <ChipList items={mainSkills} size="sm" />
        </AttrRow>
        <AttrRow term="tools">
          <ChipList items={tools} size="sm" />
        </AttrRow>
        <AttrRow term="learning">
          <ChipList items={learning} size="sm" variant="dashed" />
        </AttrRow>
      </AttrList>
    </StaticSection>
  ),

  education: () => (
    <StaticSection id="education">
      <AttrList>
        {educationEntries.map((entry) => (
          <AttrRow key={entry.org} term={entry.org}>
            <span className="font-medium text-fg">{entry.title}</span>
            <span className="mt-0.5 block text-fg-muted">{entry.note}</span>
            <ChipList items={entry.tags} size="sm" className="mt-2" />
          </AttrRow>
        ))}
      </AttrList>
    </StaticSection>
  ),

  activities: () => (
    <StaticSection id="activities">
      <AttrList>
        {activities.map((item) => (
          <AttrRow key={`${item.org}-${item.role}`} term={item.duration}>
            <span className="font-medium text-fg">{item.org}</span> · {item.role}
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-fg-muted marker:text-fg-subtle">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <ChipList items={item.tags} size="sm" className="mt-2" />
          </AttrRow>
        ))}
      </AttrList>
    </StaticSection>
  ),

  github: () => <GithubSection />,

  contact: () => (
    <StaticSection id="contact">
      <AttrList>
        {socials.map((social) => (
          <AttrRow key={social.id} term={social.id}>
            <ExternalLink href={social.href}>
              {social.label} · {social.handle}
            </ExternalLink>
          </AttrRow>
        ))}
        <AttrRow term="availability">
          {labels.available} · {labels.availTip}
        </AttrRow>
      </AttrList>
    </StaticSection>
  ),
};

/** Every resource in registry order. */
export function ResourceSections() {
  return (
    <>
      {resources.map((resource) => (
        <Fragment key={resource.id}>{sections[resource.id]()}</Fragment>
      ))}
    </>
  );
}

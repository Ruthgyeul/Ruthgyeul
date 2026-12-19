"use client";

import { useGithubData } from "@/hooks/useGithubData";
import { labels, links, sectionCopy } from "@/lib/content";
import { GithubOverview } from "../github/GithubOverview";
import { ExternalLink } from "../ui/ExternalLink";
import { Section } from "../ui/Section";

/** Live GitHub activity (public repositories only), proxied via /api/github. */
export function OpenSource() {
  const { data, status } = useGithubData();

  return (
    <Section
      id="open-source"
      {...sectionCopy["open-source"]}
      action={
        <ExternalLink href={links.github} className="text-sm">
          {labels.viewProfile}
        </ExternalLink>
      }
    >
      <GithubOverview status={status} data={data} />
    </Section>
  );
}

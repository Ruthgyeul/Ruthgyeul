"use client";

import { useGithubData } from "@/hooks/useGithubData";
import { getResource, resourcePath } from "@/lib/api/resources";
import { links } from "@/lib/content";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { GithubPayload } from "@/lib/github-types";
import type { JsonValue } from "@/lib/json";
import { SITE_HOST } from "@/lib/site";
import { GithubOverview } from "../github/GithubOverview";
import { CodePanel, JsonCode } from "../ui/CodePanel";
import { ExternalLink } from "../ui/ExternalLink";
import { AttrList, AttrRow } from "./AttrList";
import { EndpointSection } from "./EndpointSection";

const resource = getResource("github");

/** The headline fields of the live payload, shown as the response example. */
const summarize = (data: GithubPayload): JsonValue => ({
  totalLastYear: data.totalLastYear,
  currentStreak: data.currentStreak,
  longestStreak: data.longestStreak,
  publicRepos: data.publicRepos,
  totalStars: data.totalStars,
  languages: data.languages.slice(0, 3).map((lang) => lang.name),
  updatedAt: data.updatedAt,
});

/** Live GitHub resource: fetched once, shown both as JSON and as charts. */
export function GithubSection() {
  const { docs, labels } = useI18n();
  const { data, status } = useGithubData();

  const example = (
    <CodePanel
      label={`GET ${SITE_HOST}${resourcePath(resource)}`}
      meta={status === "ready" ? "200 OK" : status === "loading" ? "…" : docs.github.unavailable}
      footer={<span>{docs.github.excerpt}</span>}
    >
      {status === "ready" && data ? (
        <JsonCode value={summarize(data)} />
      ) : (
        <span className="text-code-dim">{status === "loading" ? docs.github.fetching : labels.githubUnavailable}</span>
      )}
    </CodePanel>
  );

  return (
    <EndpointSection resource={resource} copy={docs.resources.github} example={example} after={<GithubOverview status={status} data={data} />}>
      <AttrList>
        <AttrRow term="source">{docs.github.source}</AttrRow>
        <AttrRow term="scope">{docs.github.scope}</AttrRow>
        <AttrRow term="profile">
          <ExternalLink href={links.github}>{labels.viewProfile}</ExternalLink>
        </AttrRow>
      </AttrList>
    </EndpointSection>
  );
}

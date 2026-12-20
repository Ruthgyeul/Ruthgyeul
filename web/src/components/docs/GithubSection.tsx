"use client";

import { useGithubData } from "@/hooks/useGithubData";
import { getResource, resourcePath } from "@/lib/api/resources";
import { getContent, links } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";
import type { GithubPayload } from "@/lib/github-types";
import type { JsonValue } from "@/lib/json";
import { SITE_HOST } from "@/lib/site";
import { GithubOverview } from "../github/GithubOverview";
import { CodePanel, JsonCode } from "../ui/CodePanel";
import { ExternalLink } from "../ui/ExternalLink";
import { AttrList, AttrRow } from "./AttrList";
import { EndpointSection } from "./EndpointSection";

const { docs, labels } = getContent(defaultLocale);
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
  const { data, status } = useGithubData();

  const example = (
    <CodePanel
      label={`GET ${SITE_HOST}${resourcePath(resource)}`}
      meta={status === "ready" ? "200 OK" : status === "loading" ? "…" : "unavailable"}
      footer={<span>Excerpt · public repositories only · cached 1h</span>}
    >
      {status === "ready" && data ? (
        <JsonCode value={summarize(data)} />
      ) : (
        <span className="text-code-dim">{status === "loading" ? "Fetching live data…" : labels.githubUnavailable}</span>
      )}
    </CodePanel>
  );

  return (
    <EndpointSection resource={resource} copy={docs.resources.github} example={example} after={<GithubOverview status={status} data={data} />}>
      <AttrList>
        <AttrRow term="source">GitHub contribution calendar and REST API, proxied by this site</AttrRow>
        <AttrRow term="scope">Public, non-fork repositories only — private work is never listed</AttrRow>
        <AttrRow term="profile">
          <ExternalLink href={links.github}>{labels.viewProfile}</ExternalLink>
        </AttrRow>
      </AttrList>
    </EndpointSection>
  );
}

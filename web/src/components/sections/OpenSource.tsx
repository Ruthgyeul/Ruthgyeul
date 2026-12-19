"use client";

import { useGithubData } from "@/hooks/useGithubData";
import { labels, links, sectionCopy } from "@/lib/content";
import type { GithubPayload } from "@/lib/github-types";
import { ContributionGraph } from "../github/ContributionGraph";
import { GithubStats } from "../github/GithubStats";
import { LanguageBar } from "../github/LanguageBar";
import { RecentActivity } from "../github/RecentActivity";
import { RepoCard } from "../github/RepoCard";
import { Card } from "../ui/Card";
import { ExternalLink } from "../ui/ExternalLink";
import { Section } from "../ui/Section";

function LoadingState() {
  return (
    <div aria-busy="true" aria-label="Loading GitHub activity" className="space-y-4">
      <div className="h-[88px] animate-pulse rounded-xl border border-line bg-surface" />
      <div className="h-56 animate-pulse rounded-xl border border-line bg-surface" />
    </div>
  );
}

function ErrorState() {
  return (
    <Card className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-fg-muted">{labels.githubUnavailable}</p>
      <ExternalLink href={links.github} className="text-sm">
        {labels.viewProfile}
      </ExternalLink>
    </Card>
  );
}

function ReadyState({ data }: { data: GithubPayload }) {
  return (
    <div className="space-y-4">
      <GithubStats data={data} />

      <Card>
        <ContributionGraph data={data} />
      </Card>

      {(data.languages.length > 0 || data.recent.length > 0) && (
        <div className="grid gap-4 lg:grid-cols-2">
          {data.languages.length > 0 && (
            <Card>
              <LanguageBar languages={data.languages} title={labels.languages} />
            </Card>
          )}
          {data.recent.length > 0 && (
            <Card>
              <RecentActivity items={data.recent} title={labels.recentActivity} />
            </Card>
          )}
        </div>
      )}

      {data.repos.length > 0 && (
        <div className="pt-4">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-fg-subtle">
            {labels.repositories}
          </h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.repos.map((repo) => (
              <li key={repo.name} className="min-w-0">
                <RepoCard repo={repo} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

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
      {status === "loading" && <LoadingState />}
      {status === "error" && <ErrorState />}
      {status === "ready" && data && <ReadyState data={data} />}
    </Section>
  );
}

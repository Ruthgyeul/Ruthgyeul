"use client";

import { links } from "@/lib/content";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { GithubPayload } from "@/lib/github-types";
import type { GithubStatus } from "@/hooks/useGithubData";
import { Card } from "../ui/Card";
import { ExternalLink } from "../ui/ExternalLink";
import { ContributionGraph } from "./ContributionGraph";
import { GithubStats } from "./GithubStats";
import { LanguageBar } from "./LanguageBar";
import { RecentActivity } from "./RecentActivity";
import { RepoCard } from "./RepoCard";

function LoadingState() {
  const { ui } = useI18n();
  return (
    <div aria-busy="true" aria-label={ui.github.loading} className="space-y-4">
      <div className="h-[88px] animate-pulse rounded-xl border border-line bg-surface" />
      <div className="h-56 animate-pulse rounded-xl border border-line bg-surface" />
    </div>
  );
}

function ErrorState() {
  const { labels } = useI18n();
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
  const { labels, ui } = useI18n();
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
              <LanguageBar languages={data.languages} title={labels.languages} otherLabel={ui.github.otherLanguages} />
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

/**
 * Live GitHub overview (public repositories only): stats, contribution graph,
 * languages, recent activity and top repositories. Presentational — the caller
 * owns the `useGithubData` fetch so it can also reuse the payload.
 */
export function GithubOverview({ status, data }: { status: GithubStatus; data: GithubPayload | null }) {
  if (status === "loading") return <LoadingState />;
  if (status === "ready" && data) return <ReadyState data={data} />;
  return <ErrorState />;
}

"use client";

import { useCountUp } from "@/hooks/useCountUp";
import type { Labels } from "@/lib/content";
import { formatCount } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { GithubPayload } from "@/lib/github-types";

interface Stat {
  label: string;
  value: number;
  unit?: string;
}

/** Build the visible stats, skipping values GitHub did not return. */
function buildStats(data: GithubPayload, labels: Labels): Stat[] {
  const stats: Array<Stat | null> = [
    { label: labels.statContributions, value: data.totalLastYear },
    data.publicRepos !== null ? { label: labels.statRepos, value: data.publicRepos } : null,
    data.followers !== null ? { label: labels.statFollowers, value: data.followers } : null,
    { label: labels.statStars, value: data.totalStars },
    { label: labels.currentStreak, value: data.currentStreak, unit: labels.days },
    { label: labels.longestStreak, value: data.longestStreak, unit: labels.days },
  ];
  return stats.filter((stat): stat is Stat => stat !== null);
}

function StatValue({ value, locale }: { value: number; locale: Locale }) {
  return <>{formatCount(useCountUp(value), locale)}</>;
}

/** Headline GitHub numbers as a responsive grid of tiles. */
export function GithubStats({ data }: { data: GithubPayload }) {
  const { labels, locale } = useI18n();
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
      {buildStats(data, labels).map((stat) => (
        <div key={stat.label} className="bg-surface px-4 py-4 sm:px-5">
          <dt className="text-xs text-fg-muted">{stat.label}</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums text-fg sm:text-2xl">
            <StatValue value={stat.value} locale={locale} />
            {stat.unit && <span className="ml-1 text-sm font-normal text-fg-subtle">{stat.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

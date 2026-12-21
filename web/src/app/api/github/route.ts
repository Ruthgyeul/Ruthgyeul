import { NextResponse } from "next/server";
import { sharedIdentity as identity } from "@/lib/content";
import {
  aggregateLanguages,
  buildGrid,
  computeStreaks,
  parseContributionsHtml,
  repoUrl,
  selectPublicOwnedRepos,
  type LangSlice,
} from "@/lib/github";
import type { GithubActivity, GithubPayload, GithubRepo } from "@/lib/github-types";

/**
 * Real GitHub data, proxied server-side.
 *
 * The page's Content-Security-Policy is `connect-src 'self'`, so the browser
 * cannot call GitHub directly. This route runs on our own Node server, fetches
 * the live data first-party from GitHub, and hands the browser a small, shaped
 * JSON payload from the same origin.
 *
 * All parsing / grid-building / language aggregation lives in `@/lib/github`
 * (pure, unit-tested). This file is just the fetch + caching layer.
 *
 * Two first-party, token-free upstreams:
 *   - Contribution calendar: GitHub's own `/users/<user>/contributions`
 *     fragment (the HTML the profile page renders). GitHub does not expose the
 *     calendar via REST, and GraphQL needs a token — so we parse this fragment.
 *   - Profile stats / repos / commits: GitHub REST API, unauthenticated.
 *
 * Responses are cached for an hour (`revalidate`) so we stay well under the
 * unauthenticated rate limits no matter how much traffic the page gets.
 */

export const revalidate = 3600; // seconds

const REPO_LIMIT = 6;
const RECENT_LIMIT = 3;

/** Give up on a slow upstream rather than holding the request open. */
const UPSTREAM_TIMEOUT_MS = 8000;

const GH_HEADERS = {
  accept: "application/vnd.github+json",
  "user-agent": "ruthgyeul-portfolio",
} as const;

/** Cached, time-limited GET to a GitHub upstream. */
function fetchUpstream(url: string, headers: Record<string, string>): Promise<Response> {
  return fetch(url, {
    next: { revalidate },
    headers,
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
}

async function fetchContributions() {
  const res = await fetchUpstream(`https://github.com/users/${identity.githubHandle}/contributions`, {
    "x-requested-with": "XMLHttpRequest",
    "user-agent": GH_HEADERS["user-agent"],
    accept: "text/html",
  });
  if (!res.ok) throw new Error(`contributions upstream ${res.status}`);
  return parseContributionsHtml(await res.text());
}

async function fetchProfile(): Promise<{ publicRepos: number | null; followers: number | null }> {
  try {
    const res = await fetchUpstream(`https://api.github.com/users/${identity.githubHandle}`, GH_HEADERS);
    if (!res.ok) return { publicRepos: null, followers: null };
    const json = (await res.json()) as { public_repos?: number; followers?: number };
    return {
      publicRepos: typeof json.public_repos === "number" ? json.public_repos : null,
      followers: typeof json.followers === "number" ? json.followers : null,
    };
  } catch {
    return { publicRepos: null, followers: null };
  }
}

interface RawRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  private: boolean;
  visibility?: string;
  archived: boolean;
  default_branch: string;
}

/** The latest commit subject on a repo's default branch (first line only). */
async function fetchLatestCommit(repo: string): Promise<{ message: string; date: string } | null> {
  try {
    const res = await fetchUpstream(
      `https://api.github.com/repos/${identity.githubHandle}/${encodeURIComponent(repo)}/commits?per_page=1`,
      GH_HEADERS,
    );
    if (!res.ok) return null;
    const json = (await res.json()) as Array<{ commit?: { message?: string; author?: { date?: string } } }>;
    const c = json[0]?.commit;
    if (!c?.message) return null;
    return { message: c.message.split("\n")[0].slice(0, 72), date: (c.author?.date ?? "").slice(0, 10) };
  } catch {
    return null;
  }
}

/**
 * Public, owned (non-fork) repos, shaped three ways: the most notable by stars for the
 * repo showcase, a primary-language distribution, and the most recently pushed
 * (with their latest commit) for the live "in progress" activity feed. The
 * special profile repo (named after the account) and private repos are skipped.
 */
async function fetchRepos(): Promise<{
  repos: GithubRepo[];
  languages: LangSlice[];
  recent: GithubActivity[];
  totalStars: number;
}> {
  try {
    const res = await fetchUpstream(
      `https://api.github.com/users/${identity.githubHandle}/repos?per_page=100&sort=pushed`,
      GH_HEADERS,
    );
    if (!res.ok) return { repos: [], languages: [], recent: [], totalStars: 0 };
    const raw = (await res.json()) as RawRepo[];
    const owned = selectPublicOwnedRepos(raw, identity.githubHandle);

    const repos: GithubRepo[] = [...owned]
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      )
      .slice(0, REPO_LIMIT)
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        url: repoUrl(identity.githubHandle, r.name),
        pushedAt: r.pushed_at,
        archived: Boolean(r.archived),
      }));

    const languages = aggregateLanguages(owned.map((r) => r.language));
    const totalStars = owned.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    // `owned` is already newest-pushed first (sort=pushed).
    const recentRepos = owned.slice(0, RECENT_LIMIT);
    const commits = await Promise.all(recentRepos.map((r) => fetchLatestCommit(r.name)));
    const recent: GithubActivity[] = recentRepos.map((r, i) => ({
      repo: r.name,
      branch: r.default_branch,
      message: commits[i]?.message ?? "",
      date: commits[i]?.date ?? r.pushed_at.slice(0, 10),
      url: repoUrl(identity.githubHandle, r.name),
    }));

    return { repos, languages, recent, totalStars };
  } catch {
    return { repos: [], languages: [], recent: [], totalStars: 0 };
  }
}

export async function GET() {
  try {
    const [{ levelByDate, countByDate }, profile, repoData] = await Promise.all([
      fetchContributions(),
      fetchProfile(),
      fetchRepos(),
    ]);
    const now = new Date();
    const { cells, counts, dates, monthLabels, windowTotal } = buildGrid(
      levelByDate,
      countByDate,
      now,
    );
    const { current: currentStreak, longest: longestStreak } = computeStreaks(countByDate, now);
    let totalLastYear = 0;
    for (const c of countByDate.values()) totalLastYear += c;

    const payload: GithubPayload = {
      ok: true,
      cells,
      counts,
      dates,
      monthLabels,
      totalLastYear,
      windowTotal,
      publicRepos: profile.publicRepos,
      followers: profile.followers,
      totalStars: repoData.totalStars,
      currentStreak,
      longestStreak,
      repos: repoData.repos,
      languages: repoData.languages,
      recent: repoData.recent,
      updatedAt: new Date().toISOString(),
    };
    return NextResponse.json(payload);
  } catch {
    // Never break the page — signal failure so the client keeps its fallback.
    const empty: GithubPayload = {
      ok: false,
      cells: [],
      counts: [],
      dates: [],
      monthLabels: [],
      totalLastYear: 0,
      windowTotal: 0,
      publicRepos: null,
      followers: null,
      totalStars: 0,
      currentStreak: 0,
      longestStreak: 0,
      repos: [],
      languages: [],
      recent: [],
      updatedAt: new Date().toISOString(),
    };
    return NextResponse.json(empty, { status: 200 });
  }
}

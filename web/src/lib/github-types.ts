/**
 * Shape of the JSON returned by `/api/github`.
 *
 * Shared by the route handler (producer) and the client (consumer) so the two
 * sides can never drift apart.
 */

import type { LangSlice } from "./github";

export interface GithubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  pushedAt: string;
  archived: boolean;
}

export interface GithubActivity {
  repo: string;
  branch: string;
  message: string;
  date: string;
  url: string;
}

export type GithubLanguage = LangSlice;

export interface GithubPayload {
  ok: boolean;
  /** Heat levels (0..4) in row-major order (row = weekday, 26 columns). */
  cells: number[];
  /** Exact contribution counts aligned to `cells`. */
  counts: number[];
  /** ISO date per cell aligned to `cells` ("" for future/blank cells). */
  dates: string[];
  /** Month number labels aligned to the 26 columns ("" when unchanged). */
  monthLabels: string[];
  /** Contributions in the last year (as GitHub reports it). */
  totalLastYear: number;
  /** Contributions within the visible 26-week window. */
  windowTotal: number;
  publicRepos: number | null;
  followers: number | null;
  /** Total stargazers across all public owned repos. */
  totalStars: number;
  /** Current / longest contribution streak in days. */
  currentStreak: number;
  longestStreak: number;
  /** Top public owned (non-fork) repositories, most notable first. */
  repos: GithubRepo[];
  /** Primary-language distribution across public owned repos. */
  languages: GithubLanguage[];
  /** Most recently pushed public repos with their latest commit. */
  recent: GithubActivity[];
  updatedAt: string;
}

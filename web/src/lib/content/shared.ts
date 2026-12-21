/**
 * Locale-neutral content: URLs, handles, technology names, dates and the
 * stable ids that tie every entry to its translated copy.
 *
 * Nothing here is shown as prose. Words a visitor reads (summaries, roles,
 * titles) live in the per-locale dictionaries under `./locales/`, keyed by the
 * ids declared here, so a new entry does not compile until every locale
 * describes it.
 */

export const links = {
  github: "https://github.com/Ruthgyeul",
  linkedin: "https://www.linkedin.com/in/leejaeah",
  instagram: "https://www.instagram.com/jae.__.ah/",
} as const;

export const identity = {
  initials: "JL",
  githubHandle: "Ruthgyeul",
  /** Profile picture (same as the GitHub avatar), served from /public. */
  avatar: "/avatar.jpg",
} as const;

/** Top-level pages, in header order. Labels come from `ui.pages`. */
export const pages = [
  { id: "home", href: "/" },
  { id: "docs", href: "/docs" },
] as const;

export type SitePageId = (typeof pages)[number]["id"];

/** Social profiles, in display order. `id` selects the matching brand icon. */
export const socials = [
  { id: "github", label: "GitHub", handle: "Ruthgyeul", href: links.github },
  { id: "linkedin", label: "LinkedIn", handle: "leejaeah", href: links.linkedin },
  { id: "instagram", label: "Instagram", handle: "jae.__.ah", href: links.instagram },
] as const;

export type SocialId = (typeof socials)[number]["id"];

/** Areas of focus, most important first. */
export const focusAreaIds = ["full-stack", "web3", "cloud"] as const;

export type FocusAreaId = (typeof focusAreaIds)[number];

/** The three layers I build in, shown on the landing page (front to back). */
export const workAreas = [
  { id: "frontend", tags: ["Next.js", "React", "TypeScript", "Tailwind"] },
  { id: "backend", tags: ["Node.js", "NestJS", "Spring", "AWS", "Docker"] },
  { id: "on-chain", tags: ["Solidity", "Hardhat", "Web3", "dApp"] },
] as const;

export type WorkAreaId = (typeof workAreas)[number]["id"];

export const mainSkills = [
  "JavaScript",
  "TypeScript",
  "Node.js",
  "React",
  "Next.js",
  "Python",
  "C",
  "C++",
  "Solidity",
  "Java",
  "Spring",
  "Tailwind",
  "OpenCV",
] as const;

export const tools = [
  "VS Code",
  "WebStorm",
  "IntelliJ",
  "Vim",
  "AWS",
  "Firebase",
  "Cloudflare",
  "Git",
  "Docker",
  "Ubuntu",
  "Nginx",
  "PostgreSQL",
  "Redis",
  "MySQL",
  "MongoDB",
] as const;

export const learning = ["Figma", "Kubernetes"] as const;

export type ProjectScope = "personal" | "team";

/**
 * Curated projects. Every `repoUrl` was verified to be public; private
 * repositories are intentionally left out of the portfolio.
 */
export const projects = [
  {
    id: "server-monitor",
    name: "ServerMonitor",
    stack: ["TypeScript", "Next.js", "Recharts", "Ubuntu"],
    repoUrl: "https://github.com/Ruthgyeul/ServerMonitor",
    scope: "personal",
  },
  {
    id: "server-discord-bot",
    name: "ServerDiscordBot",
    stack: ["TypeScript", "discord.js"],
    repoUrl: "https://github.com/Ruthgyeul/ServerDiscordBot",
    scope: "personal",
  },
  {
    id: "tts-discord-bot",
    name: "TTSDiscordBot",
    stack: ["TypeScript", "discord.js"],
    repoUrl: "https://github.com/Ruthgyeul/TTSDiscordBot",
    scope: "personal",
  },
  {
    id: "stockprice-generator",
    name: "stockprice-generator",
    stack: ["TypeScript", "npm"],
    repoUrl: "https://github.com/Ruthgyeul/stockPriceGenerator",
    liveUrl: "https://www.npmjs.com/package/stockprice-generator",
    scope: "personal",
  },
  {
    id: "gdgoc-homepage",
    name: "GDGoC INHA Homepage",
    stack: ["TypeScript", "Next.js"],
    repoUrl: "https://github.com/GDGoCINHA/24-2_GDGoC_Web",
    liveUrl: "https://gdgocinha.com",
    scope: "team",
  },
  {
    id: "solution-gallery",
    name: "Solution Gallery",
    stack: ["TypeScript", "Next.js", "Supabase"],
    repoUrl: "https://github.com/GDGoCINHA/Solution-Gallery",
    liveUrl: "https://solution.gdgocinha.com",
    scope: "team",
  },
  {
    id: "inpick",
    name: "IN!PICK",
    stack: ["JavaScript", "AWS Amplify"],
    repoUrl: "https://github.com/2024-GDGoC-Iron",
    scope: "team",
  },
  {
    id: "groovybet",
    name: "GroovyBet",
    stack: ["TypeScript", "NestJS", "Next.js", "Solidity", "Hardhat"],
    repoUrl: "https://github.com/KOBAC-GroovyBet/Package",
    scope: "team",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  name: string;
  stack: readonly string[];
  /** Must point at a PUBLIC repository or organization — never a private one. */
  repoUrl: string;
  /** Optional live site or package page. */
  liveUrl?: string;
  scope: ProjectScope;
}>;

export type ProjectId = (typeof projects)[number]["id"];

export const awards = [
  { id: "ai-hackathon-2025", date: "2025.03", rank: 1 },
  { id: "kobac-2025", date: "2025.01", url: "https://github.com/KOBAC-GroovyBet" },
  { id: "gdgoc-marathon-2", date: "2024.11", rank: 2, url: "https://github.com/2024-GDGoC-Iron" },
  { id: "sw-convergence-hackathon-10", date: "2023.08", rank: 2 },
] as const satisfies ReadonlyArray<{
  id: string;
  date: string;
  /** Final placement when the award has one (1 = first place). */
  rank?: number;
  /** Public repository or organization for the entry, when one exists. */
  url?: string;
}>;

export type AwardId = (typeof awards)[number]["id"];

/**
 * A "YYYY.MM" span. `to` is omitted for a single month (an event), "present"
 * for an ongoing role and "on-hold" for a paused one.
 */
export interface Period {
  from: string;
  /** "YYYY.MM", or one of the `PERIOD_STATUS` values. */
  to?: string;
}

/** Non-date values of `Period.to`; their wording comes from `ui.labels`. */
export const PERIOD_STATUS = { present: "present", onHold: "on-hold" } as const;

export const experience = [
  { id: "gdgoc-inha-lead", period: { from: "2026.12", to: PERIOD_STATUS.present } },
  { id: "gdgoc-inha", period: { from: "2025.03", to: "2025.06" } },
  { id: "arbitrum", period: { from: "2025.02", to: "2026.09" } },
  { id: "hyperbolic", period: { from: "2025.02", to: PERIOD_STATUS.present } },
  { id: "blockchain-valley", period: { from: "2024.09", to: PERIOD_STATUS.onHold } },
  { id: "alpaco-mentor", period: { from: "2024.08", to: "2024.11" } },
  { id: "net-zero-hackathon", period: { from: "2024.07" } },
  { id: "igrus", period: { from: "2024.03", to: "2024.08" } },
] as const satisfies ReadonlyArray<{ id: string; period: Period }>;

export type ExperienceId = (typeof experience)[number]["id"];

/** Degree and long-running programs, most important first. */
export const education = [
  { id: "inha", tags: ["AWS", "Data Structure", "Algorithm", "Java", "Network", "Database"] },
] as const satisfies ReadonlyArray<{ id: string; tags: readonly string[] }>;

export type EducationId = (typeof education)[number]["id"];

/** Clubs, communities and events I've taken part in, newest first. */
export const activities = [
  {
    id: "gdgoc-inha-lead",
    period: { from: "2026.12", to: PERIOD_STATUS.present },
    tags: ["Leadership", "Next.js", "TypeScript", "AWS"],
  },
  {
    id: "gdgoc-inha",
    period: { from: "2025.03", to: "2025.06" },
    tags: ["Next.js", "TypeScript", "AWS", "Docker", "CI/CD"],
  },
  {
    id: "blockchain-valley",
    period: { from: "2024.09", to: PERIOD_STATUS.onHold },
    tags: ["Solidity", "Web3", "dApp", "DAO", "DID"],
  },
  { id: "net-zero-hackathon", period: { from: "2024.07" }, tags: ["Hackathon", "Event"] },
  { id: "igrus", period: { from: "2024.03", to: "2024.08" }, tags: ["Study", "Mentoring", "Event"] },
] as const satisfies ReadonlyArray<{ id: string; period: Period; tags: readonly string[] }>;

export type ActivityId = (typeof activities)[number]["id"];

/** HTTP status lines for the error screens; reason phrases stay in English, as in HTTP. */
export const errorStatus = {
  notFound: { code: "404", status: "Not Found" },
  serverError: { code: "500", status: "Internal Server Error" },
} as const;

export type ErrorId = keyof typeof errorStatus;

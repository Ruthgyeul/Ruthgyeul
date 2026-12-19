import { color } from "./theme";

/**
 * All site content lives here.
 *
 * To update the portfolio, edit this file only: add an award, a role, a skill,
 * change the bio, etc. Components read from these structures and never hardcode
 * copy, which keeps the site easy to maintain and extend.
 */

export const links = {
  github: "https://github.com/Ruthgyeul",
  linkedin: "https://www.linkedin.com/in/leejaeah",
  instagram: "https://www.instagram.com/jae.__.ah/",
} as const;

export const identity = {
  name: "Jaeah Lee",
  initials: "JL",
  githubHandle: "Ruthgyeul",
  githubPath: "~/github.com/",
} as const;

export interface NavSection {
  /** DOM id of the section; also its URL hash (#id). */
  id: string;
  label: string;
  /** Whether the link is shown in the desktop header (all show in the mobile menu). */
  inHeader: boolean;
}

/**
 * Page sections in display order. The header, the mobile menu and the command
 * palette are all generated from this list — add a section here once and it
 * becomes navigable everywhere.
 */
export const navSections = [
  { id: "about", label: "About", inHeader: false },
  { id: "skills", label: "Skills", inHeader: true },
  { id: "experience", label: "Experience", inHeader: true },
  { id: "projects", label: "Projects", inHeader: true },
  { id: "open-source", label: "Open Source", inHeader: true },
  { id: "awards", label: "Awards", inHeader: true },
  { id: "education", label: "Education", inHeader: true },
  { id: "contact", label: "Contact", inHeader: false },
] as const satisfies readonly NavSection[];

export type SectionId = (typeof navSections)[number]["id"];

/** Social profiles, in display order. `id` selects the matching brand icon. */
export const socials = [
  { id: "github", label: "GitHub", handle: "Ruthgyeul", href: links.github },
  { id: "linkedin", label: "LinkedIn", handle: "leejaeah", href: links.linkedin },
  { id: "instagram", label: "Instagram", handle: "jae.__.ah", href: links.instagram },
] as const;

export type SocialId = (typeof socials)[number]["id"];

export const whoami =
  "Jaeah Lee — CS @ Inha University, full-stack developer across Web3, blockchain and cloud";

/** Hero copy. */
export const profile = {
  headline: "Full-Stack Developer",
  focus: "Web3 · Blockchain · Cloud",
  availability: "Available for new opportunities",
  currently: "Blockchain Valley 6th Senior · Arbitrum & Hyperbolic Ambassador",
} as const;

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description?: string;
}

/** Heading copy for each content section, keyed by section id. */
export const sectionCopy = {
  skills: {
    eyebrow: "Skills",
    title: "Tools I build with",
    description: "Languages, frameworks and infrastructure I use day to day — and what I'm learning next.",
  },
  experience: {
    eyebrow: "Experience",
    title: "Roles and communities",
    description: "Teams, developer communities and ambassador programs I have contributed to.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected work",
    description: "Personal and team projects with publicly available source code.",
  },
  "open-source": {
    eyebrow: "Open Source",
    title: "GitHub activity",
    description: "Live contribution data and public repositories, refreshed hourly.",
  },
  awards: {
    eyebrow: "Awards",
    title: "Hackathons and recognition",
    description: "Competition results across smart contracts, backend, frontend and cloud architecture.",
  },
  education: {
    eyebrow: "Education",
    title: "Education and programs",
  },
} as const satisfies Partial<Record<SectionId, SectionCopy>>;

export const bio =
  "A full-stack developer building across Web3, blockchain and cloud — from Solidity smart contracts to production services in Next.js. Studying Computer Science and Engineering at Inha University.";

export const statusLine =
  "Currently active — Blockchain Valley 6th Senior · Arbitrum & Hyperbolic Ambassador";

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
  "K8s",
  "MySQL",
  "MongoDB",
] as const;

export const learning = ["PHP", "FastAPI", "Figma"] as const;

export type ProjectScope = "personal" | "team";

export interface Project {
  name: string;
  summary: string;
  role: string;
  stack: readonly string[];
  /** Must point at a PUBLIC repository or organization — never a private one. */
  repoUrl: string;
  /** Optional live site or package page. */
  liveUrl?: string;
  scope: ProjectScope;
}

/**
 * Curated projects. Every `repoUrl` was verified to be public; private
 * repositories are intentionally left out of the portfolio.
 */
export const projects: Project[] = [
  {
    name: "ServerMonitor",
    summary: "Web dashboard for real-time resource monitoring of self-hosted Ubuntu servers.",
    role: "Developer",
    stack: ["TypeScript", "Next.js", "Ubuntu"],
    repoUrl: "https://github.com/Ruthgyeul/ServerMonitor",
    scope: "personal",
  },
  {
    name: "ServerDiscordBot",
    summary: "Discord bot for monitoring and managing a home server from chat.",
    role: "Developer",
    stack: ["TypeScript", "discord.js"],
    repoUrl: "https://github.com/Ruthgyeul/ServerDiscordBot",
    scope: "personal",
  },
  {
    name: "TTSDiscordBot",
    summary: "Text-to-speech Discord bot that speaks in voice channels on your behalf.",
    role: "Developer",
    stack: ["TypeScript", "discord.js"],
    repoUrl: "https://github.com/Ruthgyeul/TTSDiscordBot",
    scope: "personal",
  },
  {
    name: "stockprice-generator",
    summary: "npm package that generates synthetic stock price series with random-walk and GBM models.",
    role: "Developer",
    stack: ["TypeScript", "npm"],
    repoUrl: "https://github.com/Ruthgyeul/stockPriceGenerator",
    liveUrl: "https://www.npmjs.com/package/stockprice-generator",
    scope: "personal",
  },
  {
    name: "GDGoC INHA Homepage",
    summary: "Official website of the Google Developer Group on Campus at Inha University.",
    role: "Frontend",
    stack: ["TypeScript", "Next.js"],
    repoUrl: "https://github.com/GDGoCINHA/24-2_GDGoC_Web",
    liveUrl: "https://gdgocinha.com",
    scope: "team",
  },
  {
    name: "Solution Gallery",
    summary: "Showcase gallery for GDGoC INHA Solution Challenge projects.",
    role: "Frontend",
    stack: ["TypeScript", "Next.js", "Supabase"],
    repoUrl: "https://github.com/GDGoCINHA/Solution-Gallery",
    liveUrl: "https://solution.gdgocinha.com",
    scope: "team",
  },
  {
    name: "IN!PICK",
    summary: "AI service that matches students with graduate-school professors by research interest.",
    role: "Frontend",
    stack: ["JavaScript", "AWS Amplify"],
    repoUrl: "https://github.com/2024-GDGoC-Iron",
    scope: "team",
  },
  {
    name: "GroovyBet",
    summary: "Issue-betting platform with built-in risk management, backed by Solidity smart contracts.",
    role: "Backend",
    stack: ["TypeScript", "NestJS", "Next.js", "Solidity", "Hardhat"],
    repoUrl: "https://github.com/KOBAC-GroovyBet/Package",
    scope: "team",
  },
];

export interface Award {
  date: string;
  color: string;
  /** Name of the competition or event. */
  contest: string;
  /** Project or award title. */
  title: string;
  /** Prize and the role played. */
  note: string;
  /** Public repository or organization for the entry, when one exists. */
  url?: string;
}

export const awards: Award[] = [
  {
    date: "2025.03.25",
    color: color.green,
    contest: "2025 AI Hackathon",
    title: "Innovation Business Drawn by AI",
    note: "Grand Prize (1st) · Smart Contract",
  },
  {
    date: "2025.01",
    color: color.accent,
    contest: "Korea Blockchain Academic Conference 2025",
    title: "GroovyBet",
    note: "Zetachain Award · Backend",
    url: "https://github.com/KOBAC-GroovyBet",
  },
  {
    date: "2024.11",
    color: color.pink,
    contest: "GDGoC Project Marathon 2nd",
    title: "IN!PICK",
    note: "Excellence Award (2nd) · Frontend",
    url: "https://github.com/2024-GDGoC-Iron",
  },
  {
    date: "2023.08",
    color: color.yellow,
    contest: "10th Korea SW Convergence Hackathon",
    title: "Chungnam Governor's Award",
    note: "Excellence Award (2nd) · AWS/Backend",
  },
];

export interface Experience {
  org: string;
  role: string;
  duration: string;
  /** Ongoing role — highlighted with a "Current" badge. */
  current: boolean;
  color: string;
}

export const experience: Experience[] = [
  {
    org: "GDGoC at Inha: Core Member",
    role: "Tech Team FE",
    duration: "2025.03–2025.06",
    current: false,
    color: color.muted,
  },
  {
    org: "Arbitrum",
    role: "Ambassador",
    duration: "2025.02–Present",
    current: true,
    color: color.green,
  },
  {
    org: "Hyperbolic",
    role: "Ambassador",
    duration: "2025.02–Present",
    current: true,
    color: color.green,
  },
  {
    org: "Blockchain Valley 6th",
    role: "Dev. Team Senior",
    duration: "2024.09–On hold",
    current: false,
    color: color.muted,
  },
  {
    org: "2024 Alpaco Youth Digital Problem-Solving Project",
    role: "Advanced Program Mentor",
    duration: "2024.08–2024.11",
    current: false,
    color: color.muted,
  },
  {
    org: "2024 INHA SW NET-ZERO Joint Hackathon",
    role: "Organizer",
    duration: "2024.07",
    current: false,
    color: color.muted,
  },
  {
    org: "IGRUS (Inha Programming Club)",
    role: "Tech Team Member",
    duration: "2024.03–2024.08",
    current: false,
    color: color.muted,
  },
];

export const education = {
  degree: {
    title: "Computer Science and Engineering, '24",
    note: "Undergraduate — Year 2",
    tags: ["AWS", "Data Structure", "Algorithm", "Java"],
  },
  blockchainValley: {
    title: "Development Team",
    note: "Since 2024 (6th cohort, Senior)",
    tags: ["Blockchain", "Web3", "Solidity", "dApp", "DAO", "DID"],
  },
} as const;

export interface EducationEntry {
  org: string;
  title: string;
  note: string;
  tags: readonly string[];
}

/** Degree and long-running programs, most important first. */
export const educationEntries: EducationEntry[] = [
  {
    org: "Inha University",
    title: "B.S. Computer Science and Engineering ('24)",
    note: "Undergraduate — Year 2",
    tags: ["AWS", "Data Structure", "Algorithm", "Java"],
  },
  {
    org: "Blockchain Valley 6th",
    title: "Development Team",
    note: "Since 2024 (6th cohort, Senior)",
    tags: ["Blockchain", "Web3", "Solidity", "dApp", "DAO", "DID"],
  },
];

/** UI label strings used across the dashboard. */
export const labels = {
  available: "Available",
  availTip: "Average response time ~24h",
  mainStack: "Main Stack",
  tools: "Tools",
  learning: "Currently Learning",
  awards: "Award Log",
  inProgress: "In Progress",
  changes: "Changes:",
  experience: "Experience",
  current: "Current",
  personalProjects: "Personal",
  teamProjects: "Team",
  repository: "Repository",
  liveSite: "Live",
  viewEntry: "View project",
  statContributions: "Contributions (last year)",
  statRepos: "Public repositories",
  statFollowers: "Followers",
  statStars: "Total stars",
  viewProfile: "View GitHub profile",
  githubUnavailable: "Live GitHub data is temporarily unavailable.",
  org: "Organization",
  role: "Role",
  duration: "Duration",
  contact: "Contact",
  contactTitle: "Get in touch",
  contactBody:
    "Open to collaborations, internships and Web3 projects. The fastest way to reach me is through any of the profiles below.",
  builtWith: "Built with Next.js · Self-hosted",
  copyright: "© 2026 Jaeah Lee",
  githubNote: "Live commit activity on",
  githubLive: "Live activity on GitHub",
  githubContribs: "contributions in the last year",
  githubRepos: "public repos",
  githubFollowers: "followers",
  repositories: "Public repositories",
  reposLive: "Live from GitHub",
  recentActivity: "Recent Activity",
  languages: "Languages",
  currentStreak: "Current streak",
  longestStreak: "Longest streak",
  totalStars: "Total stars",
  days: "days",
  archived: "archived",
  fullStack: "Full-Stack Developer",
  university: "Inha University",
} as const satisfies Record<string, string>;

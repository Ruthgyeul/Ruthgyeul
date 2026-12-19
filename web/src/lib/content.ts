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

export const whoami =
  "Jaeah Lee — CS @ Inha University, full-stack developer across Web3, blockchain and cloud";

export const bootLines = [
  "Initializing kernel...",
  "Loading modules...",
  "Mounting portfolio.fs...",
  "Ready.",
];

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

export interface Award {
  date: string;
  color: string;
  title: string;
  note: string;
}

export const awards: Award[] = [
  {
    date: "2025.03.25",
    color: color.green,
    title: "Innovation Business Drawn by AI",
    note: "Grand Prize (1st) · Smart Contract",
  },
  {
    date: "2025.01",
    color: color.accent,
    title: "GroovyBet",
    note: "Zetachain Award · Backend",
  },
  {
    date: "2024.11",
    color: color.pink,
    title: "IN!PICK",
    note: "Excellence Award (2nd) · Frontend",
  },
  {
    date: "2023.08",
    color: color.yellow,
    title: "Chungnam Governor's Award",
    note: "Excellence Award (2nd) · AWS/Backend",
  },
];

export interface Experience {
  org: string;
  role: string;
  duration: string;
  color: string;
}

export const experience: Experience[] = [
  {
    org: "GDGoC at Inha: Core Member",
    role: "Tech Team FE",
    duration: "2025.03–2025.06",
    color: color.muted,
  },
  {
    org: "Arbitrum",
    role: "Ambassador",
    duration: "2025.02–Present",
    color: color.green,
  },
  {
    org: "Hyperbolic",
    role: "Ambassador",
    duration: "2025.02–Present",
    color: color.green,
  },
  {
    org: "Blockchain Valley 6th",
    role: "Dev. Team Senior",
    duration: "2024.09–On hold",
    color: color.muted,
  },
  {
    org: "2024 Alpaco Youth Digital Problem-Solving Project",
    role: "Advanced Program Mentor",
    duration: "2024.08–2024.11",
    color: color.muted,
  },
  {
    org: "2024 INHA SW NET-ZERO Joint Hackathon",
    role: "Organizer",
    duration: "2024.07",
    color: color.muted,
  },
  {
    org: "IGRUS (Inha Programming Club)",
    role: "Tech Team Member",
    duration: "2024.03–2024.08",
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

/** UI label strings used across the dashboard. */
export const labels = {
  available: "Available",
  availTip: "Average response time ~24h",
  mainStack: "Main Stack",
  tools: "Tools",
  learning: "Learning",
  awards: "Award Log",
  inProgress: "In Progress",
  changes: "Changes:",
  experience: "Experience",
  org: "Organization",
  role: "Role",
  duration: "Duration",
  contact: "Contact",
  copyright: "© 2026 Jaeah Lee",
  githubNote: "Live commit activity on",
  githubLive: "Live activity on GitHub",
  githubContribs: "contributions in the last year",
  githubRepos: "public repos",
  githubFollowers: "followers",
  repositories: "Repositories",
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
  palettePlaceholder: "Search a place or action...",
} as const satisfies Record<string, string>;

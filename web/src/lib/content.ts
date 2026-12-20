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
  /** Profile picture (same as the GitHub avatar), served from /public. */
  avatar: "/avatar.jpg",
} as const;

/** Top-level pages, in header order. */
export const sitePages = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
] as const;

export type SitePageId = (typeof sitePages)[number]["id"];

/** Social profiles, in display order. `id` selects the matching brand icon. */
export const socials = [
  { id: "github", label: "GitHub", handle: "Ruthgyeul", href: links.github },
  { id: "linkedin", label: "LinkedIn", handle: "leejaeah", href: links.linkedin },
  { id: "instagram", label: "Instagram", handle: "jae.__.ah", href: links.instagram },
] as const;

export type SocialId = (typeof socials)[number]["id"];

/** Areas of focus, most important first. */
export const focusAreas = ["Full-Stack", "Web3", "Cloud"] as const;

/** Hero copy. */
export const profile = {
  headline: "Full-Stack Developer",
  focus: focusAreas.join(" · "),
  availability: "Available for new opportunities",
  currently: "Hyperbolic Ambassador",
} as const;

/** Landing-page introduction. */
export const landing = {
  headline: "I build web products end to end — the interface, the API behind it, and the servers it runs on.",
  subhead:
    "Next.js and React in front, Node.js and Spring behind, Solidity on-chain — deployed on AWS, Cloudflare or my own hardware.",
  primaryAction: "Read the full reference",
  workTitle: "Where I work",
  calloutTitle: "The rest is in the reference.",
  calloutAction: "Open the reference",
} as const;

export interface WorkArea {
  id: string;
  /** Small uppercase label, e.g. "Frontend". */
  layer: string;
  title: string;
  body: string;
  tags: readonly string[];
}

/** The three layers I build in, shown on the landing page (front to back). */
export const workAreas: WorkArea[] = [
  {
    id: "frontend",
    layer: "Frontend",
    title: "Web frontends",
    body: "Next.js and React apps in TypeScript and Tailwind — the GDGoC INHA homepage, its Solution Gallery, a real-time server dashboard and this site.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    id: "backend",
    layer: "Backend",
    title: "Backends & infrastructure",
    body: "APIs in Node.js, NestJS and Spring, shipped on AWS and Cloudflare or self-hosted Ubuntu servers, containerised with Docker.",
    tags: ["Node.js", "NestJS", "Spring", "AWS", "Docker"],
  },
  {
    id: "on-chain",
    layer: "On-chain",
    title: "Smart contracts & dApps",
    body: "Solidity contracts tested and deployed with Hardhat — DAO and DID work at Blockchain Valley, GroovyBet, and a first-place hackathon entry.",
    tags: ["Solidity", "Hardhat", "Web3", "dApp"],
  },
];

export const bio =
  "A full-stack developer who ships web products end to end — Next.js interfaces, Node.js and Spring APIs, Solidity contracts and the servers underneath. Studying Computer Science and Engineering at Inha University.";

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
    summary: "Real-time dashboard for self-hosted Ubuntu servers — CPU, memory, disk, temperature and network, with webhook alerts.",
    role: "Developer",
    stack: ["TypeScript", "Next.js", "Recharts", "Ubuntu"],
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
  /** Name of the competition or event. */
  contest: string;
  /** Project or award title. */
  title: string;
  /** Prize and the role played. */
  note: string;
  /** Final placement when the award has one (1 = first place). */
  rank?: number;
  /** Public repository or organization for the entry, when one exists. */
  url?: string;
}

export const awards: Award[] = [
  {
    date: "2025.03",
    contest: "2025 AI Hackathon",
    title: "Innovation Business Drawn by AI",
    note: "Grand Prize (1st) · Smart Contract",
    rank: 1,
  },
  {
    date: "2025.01",
    contest: "Korea Blockchain Academic Conference 2025",
    title: "GroovyBet",
    note: "Zetachain Award · Backend",
    url: "https://github.com/KOBAC-GroovyBet",
  },
  {
    date: "2024.11",
    contest: "GDGoC Project Marathon 2nd",
    title: "IN!PICK",
    note: "Excellence Award (2nd) · Frontend",
    rank: 2,
    url: "https://github.com/2024-GDGoC-Iron",
  },
  {
    date: "2023.08",
    contest: "10th Korea SW Convergence Hackathon",
    title: "Chungnam Governor's Award",
    note: "Excellence Award (2nd) · AWS/Backend",
    rank: 2,
  },
];

export interface Experience {
  org: string;
  role: string;
  duration: string;
  /** Ongoing role — highlighted with a "Current" badge. */
  current: boolean;
}

export const experience: Experience[] = [
  {
    org: "GDGoC at Inha: Core Member",
    role: "Tech Team FE",
    duration: "2025.03–2025.06",
    current: false,
  },
  {
    org: "Arbitrum",
    role: "Ambassador",
    duration: "2025.02–2026.09",
    current: false,
  },
  {
    org: "Hyperbolic",
    role: "Ambassador",
    duration: "2025.02–Present",
    current: true,
  },
  {
    org: "Blockchain Valley 6th",
    role: "Dev. Team Senior",
    duration: "2024.09–On hold",
    current: false,
  },
  {
    org: "2024 Alpaco Youth Digital Problem-Solving Project",
    role: "Advanced Program Mentor",
    duration: "2024.08–2024.11",
    current: false,
  },
  {
    org: "2024 INHA SW NET-ZERO Joint Hackathon",
    role: "Organizer",
    duration: "2024.07",
    current: false,
  },
  {
    org: "IGRUS (Inha Programming Club)",
    role: "Tech Team Organizer",
    duration: "2024.03–2024.08",
    current: false,
  },
];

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
    tags: ["AWS", "Data Structure", "Algorithm", "Java", "Network", "Database"],
  },
];

export interface Activity {
  org: string;
  role: string;
  duration: string;
  /** What I did there, one short sentence per item. */
  highlights: readonly string[];
  tags: readonly string[];
}

/** Clubs, communities and events I've taken part in, newest first. */
export const activities: Activity[] = [
  {
    org: "GDGoC at Inha",
    role: "Core Member · Tech Team FE",
    duration: "2025.03–2025.06",
    highlights: [
      "Led the restructuring of the chapter's Next.js website: reorganized the frontend file structure, modularized the code, and proposed and carried out the move from JavaScript to TypeScript.",
      "Split the AWS development and production servers, and led Docker-based CI/CD and resource optimization.",
      "Defined the team's Git branching and commit conventions.",
      "Finished the first development phase of the Solution Challenge gallery, a showcase for the chapter's projects (Spring 2025).",
      "Helped run chapter events.",
    ],
    tags: ["Next.js", "TypeScript", "AWS", "Docker", "CI/CD"],
  },
  {
    org: "Blockchain Valley 6th",
    role: "Dev. Team Senior",
    duration: "2024.09–On hold",
    highlights: [
      "Built Solidity smart contracts and dApps for DAO and DID projects.",
      "Presented team projects at blockchain academic conferences, including GroovyBet at KOBAC 2025 (Zetachain Award).",
    ],
    tags: ["Solidity", "Web3", "dApp", "DAO", "DID"],
  },
  {
    org: "2024 INHA SW NET-ZERO Joint Hackathon",
    role: "Organizer",
    duration: "2024.07",
    highlights: ["Planned and ran the joint hackathon as part of the organizing team."],
    tags: ["Hackathon", "Event"],
  },
  {
    org: "IGRUS (Inha Programming Club)",
    role: "Tech Team Organizer",
    duration: "2024.03–2024.08",
    highlights: [
      "Ran study groups and seminars for club members.",
      "Helped organize club events and programming competitions.",
      "Answered members' technical questions and mentored them.",
    ],
    tags: ["Study", "Mentoring", "Event"],
  },
];

export interface ErrorCopy {
  code: string;
  /** HTTP reason phrase shown next to the code, e.g. "Not Found". */
  status: string;
  title: string;
  message: string;
}

/** Copy for the 404 and 500 screens. */
export const errorCopy = {
  notFound: {
    code: "404",
    status: "Not Found",
    title: "Page not found",
    message: "The page you are looking for doesn't exist or has been moved.",
  },
  serverError: {
    code: "500",
    status: "Internal Server Error",
    title: "Something went wrong",
    message: "An unexpected error occurred. Please try again in a moment.",
  },
} as const satisfies Record<string, ErrorCopy>;

/** Short UI strings used across the site. */
export const labels = {
  available: "Available",
  availTip: "Average response time ~12h",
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
  contactBody:
    "Open to collaborations, internships and full-stack or Web3 projects. The fastest way to reach me is through any of the profiles below.",
  copyright: "© 2026 Jaeah Lee",
  repositories: "Public repositories",
  recentActivity: "Recent Activity",
  languages: "Languages",
  currentStreak: "Current streak",
  longestStreak: "Longest streak",
  days: "days",
  archived: "archived",
} as const satisfies Record<string, string>;

import type { MetaDictionary } from "../../dictionary";

export const meta = {
  description:
    "Jaeah Lee — full-stack developer building web products end to end: Next.js and React interfaces, Node.js and Spring backends, Solidity smart contracts and cloud infrastructure. Computer Science and Engineering at Inha University.",
  keywords: [
    "Jaeah Lee",
    "Ruthgyeul",
    "full-stack developer",
    "frontend",
    "backend",
    "Web3",
    "blockchain",
    "smart contract",
    "Solidity",
    "dApp",
    "cloud",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring",
    "Inha University",
    "portfolio",
  ],
  knowsAbout: [
    "Web3",
    "Blockchain",
    "Smart Contracts",
    "Solidity",
    "Cloud Computing",
    "Full-Stack Development",
    "Frontend Development",
    "Backend Development",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring",
  ],
  docs: {
    title: "API reference",
    description:
      "{name}'s profile, experience, projects, awards, activities and live GitHub activity, documented as a read-only JSON API.",
  },
} as const satisfies MetaDictionary;

import type { ActivitiesDictionary } from "../../dictionary";

export const activities = {
  "gdgoc-inha-lead": {
    org: "GDGoC at Inha",
    role: "Core Lead · Tech Team",
    highlights: ["Leading the chapter's Tech Team."],
  },
  "gdgoc-inha": {
    org: "GDGoC at Inha",
    role: "Core Member · Tech Team FE",
    highlights: [
      "Led the restructuring of the chapter's Next.js website: reorganized the frontend file structure, modularized the code, and proposed and carried out the move from JavaScript to TypeScript.",
      "Split the AWS development and production servers, and led Docker-based CI/CD and resource optimization.",
      "Defined the team's Git branching and commit conventions.",
      "Finished the first development phase of the Solution Challenge gallery, a showcase for the chapter's projects (Spring 2025).",
      "Helped run chapter events.",
    ],
  },
  "blockchain-valley": {
    org: "Blockchain Valley 6th",
    role: "Dev. Team Senior",
    highlights: [
      "Built Solidity smart contracts and dApps for DAO and DID projects.",
      "Presented team projects at blockchain academic conferences, including GroovyBet at KOBAC 2025 (Zetachain Award).",
    ],
  },
  "net-zero-hackathon": {
    org: "2024 INHA SW NET-ZERO Joint Hackathon",
    role: "Organizer",
    highlights: ["Planned and ran the joint hackathon as part of the organizing team."],
  },
  igrus: {
    org: "IGRUS (Inha Programming Club)",
    role: "Tech Team Organizer",
    highlights: [
      "Ran study groups and seminars for club members.",
      "Helped organize club events and programming competitions.",
      "Answered members' technical questions and mentored them.",
    ],
  },
} as const satisfies ActivitiesDictionary;

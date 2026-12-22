import type { ProfileDictionary } from "../../dictionary";

export const profile = {
  name: "Jaeah Lee",
  headline: "Full-Stack Developer",
  availability: "Available for new opportunities",
  currently: "GDGoC at Inha Tech Team Lead",
  bio: "A full-stack developer who ships web products end to end — Next.js interfaces, Node.js and Spring APIs, Solidity contracts and the servers underneath. Studying Computer Science and Engineering at Inha University.",
  focusAreas: {
    "full-stack": "Full-Stack",
    web3: "Web3",
    cloud: "Cloud",
  },
  projects: {
    "server-monitor": {
      summary:
        "Real-time dashboard for self-hosted Ubuntu servers — CPU, memory, disk, temperature and network, with webhook alerts.",
      role: "Developer",
    },
    "server-discord-bot": {
      summary: "Discord bot for monitoring and managing a home server from chat.",
      role: "Developer",
    },
    "tts-discord-bot": {
      summary: "Text-to-speech Discord bot that speaks in voice channels on your behalf.",
      role: "Developer",
    },
    "stockprice-generator": {
      summary: "npm package that generates synthetic stock price series with random-walk and GBM models.",
      role: "Developer",
    },
    "gdgoc-homepage": {
      summary: "Official website of the Google Developer Group on Campus at Inha University.",
      role: "Frontend",
    },
    "solution-gallery": {
      summary: "Showcase gallery for GDGoC INHA Solution Challenge projects.",
      role: "Frontend",
    },
    inpick: {
      summary: "AI service that matches students with graduate-school professors by research interest.",
      role: "Frontend",
    },
    groovybet: {
      summary: "Issue-betting platform with built-in risk management, backed by Solidity smart contracts.",
      role: "Backend",
    },
  },
  awards: {
    "ai-hackathon-2025": {
      contest: "2025 AI Hackathon",
      title: "Innovation Business Drawn by AI",
      note: "Grand Prize (1st) · Smart Contract",
    },
    "kobac-2025": {
      contest: "Korea Blockchain Academic Conference 2025",
      title: "GroovyBet",
      note: "Zetachain Award · Backend",
    },
    "gdgoc-marathon-2": {
      contest: "GDGoC Project Marathon 2nd",
      title: "IN!PICK",
      note: "Excellence Award (2nd) · Frontend",
    },
    "sw-convergence-hackathon-10": {
      contest: "10th Korea SW Convergence Hackathon",
      title: "Chungnam Governor's Award",
      note: "Excellence Award (2nd) · AWS/Backend",
    },
  },
  experience: {
    "gdgoc-inha-lead": { org: "GDGoC at Inha: Core Lead", role: "Tech Team Lead" },
    "gdgoc-inha": { org: "GDGoC at Inha: Core Member", role: "Tech Team FE" },
    arbitrum: { org: "Arbitrum", role: "Ambassador" },
    hyperbolic: { org: "Hyperbolic", role: "Ambassador" },
    "blockchain-valley": { org: "Blockchain Valley 6th", role: "Dev. Team Senior" },
    "alpaco-mentor": { org: "2024 Alpaco Youth Digital Problem-Solving Project", role: "Advanced Program Mentor" },
    "net-zero-hackathon": { org: "2024 INHA SW NET-ZERO Joint Hackathon", role: "Organizer" },
    igrus: { org: "IGRUS (Inha Programming Club)", role: "Tech Team Organizer" },
  },
  education: {
    inha: {
      org: "Inha University",
      title: "B.S. Computer Science and Engineering ('24)",
      note: "Undergraduate — Year 2",
    },
  },
} as const satisfies ProfileDictionary;

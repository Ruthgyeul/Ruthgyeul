import type { LandingDictionary } from "../../dictionary";

export const landing = {
  headline: "I build web products end to end — the interface, the API behind it, and the servers it runs on.",
  subhead:
    "Next.js and React in front, Node.js and Spring behind, Solidity on-chain — deployed on AWS, Cloudflare or my own hardware.",
  primaryAction: "Read the full reference",
  workTitle: "Where I work",
  calloutTitle: "The rest is in the reference.",
  calloutAction: "Open the reference",
  workAreas: {
    frontend: {
      layer: "Frontend",
      title: "Web frontends",
      body: "Next.js and React apps in TypeScript and Tailwind — the GDGoC INHA homepage, its Solution Gallery, a real-time server dashboard and this site.",
    },
    backend: {
      layer: "Backend",
      title: "Backends & infrastructure",
      body: "APIs in Node.js, NestJS and Spring, shipped on AWS and Cloudflare or self-hosted Ubuntu servers, containerised with Docker.",
    },
    "on-chain": {
      layer: "On-chain",
      title: "Smart contracts & dApps",
      body: "Solidity contracts tested and deployed with Hardhat — DAO and DID work at Blockchain Valley, GroovyBet, and a first-place hackathon entry.",
    },
  },
} as const satisfies LandingDictionary;

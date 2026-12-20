import type { DocsDictionary } from "../../dictionary";

export const docs = {
  resources: {
    profile: {
      title: "Retrieve the profile",
      summary: "Who I am and what I focus on. Stable across versions.",
    },
    experience: {
      title: "List roles",
      summary: "Teams, developer communities and ambassador programs, newest first.",
    },
    projects: {
      title: "List projects",
      summary: "Personal and team projects with publicly available source code.",
    },
    awards: {
      title: "List awards",
      summary: "Hackathon and competition results, with the part I owned.",
    },
    stack: {
      title: "Retrieve the stack",
      summary: "Languages, frameworks and infrastructure I use day to day, and what I'm learning next.",
    },
    education: {
      title: "List education",
      summary: "Degree and long-running programs, most important first.",
    },
    activities: {
      title: "List activities",
      summary: "Clubs, communities and events I've taken part in, newest first.",
    },
    github: {
      title: "Retrieve GitHub activity",
      summary: "Live contributions, streaks, languages and public repositories, cached for an hour.",
    },
    contact: {
      title: "Reach me",
      summary:
        "Open to collaborations, internships and full-stack or Web3 projects. The fastest way to reach me is through any of the profiles below.",
    },
  },
} as const satisfies DocsDictionary;

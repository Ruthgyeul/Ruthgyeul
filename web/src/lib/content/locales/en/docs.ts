import type { DocsDictionary } from "../../dictionary";

export const docs = {
  intro: {
    eyebrow: "API reference",
    body: "Each section is a read-only {method} endpoint that returns {shape}. The examples beside them are generated from the same data the endpoints serve.",
    language: "Add {param} to choose the language of the values ({values}). Keys are the same in every language.",
    baseUrl: "Base URL",
  },
  nav: {
    label: "Endpoints",
    introduction: "Introduction",
    about: "About this API",
    endpoints: "Endpoints",
  },
  example: {
    fullResponse: "Full response",
    partialResponse: "Showing {shown} of {total} items",
    openJson: "Open JSON",
  },
  github: {
    excerpt: "Excerpt · public repositories only · cached 1h",
    fetching: "Fetching live data…",
    unavailable: "unavailable",
    source: "GitHub contribution calendar and REST API, proxied by this site",
    scope: "Public, non-fork repositories only — private work is never listed",
  },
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

import type { UiDictionary } from "../../dictionary";

export const ui = {
  pages: {
    home: "Home",
    docs: "Docs",
  },
  labels: {
    available: "Available",
    availTip: "Average response time ~12h",
    current: "Current",
    present: "Present",
    onHold: "On hold",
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
    copyright: "© 2026 {name}",
    repositories: "Public repositories",
    recentActivity: "Recent Activity",
    languages: "Languages",
    currentStreak: "Current streak",
    longestStreak: "Longest streak",
    days: "days",
    archived: "archived",
  },
  errors: {
    notFound: {
      title: "Page not found",
      message: "The page you are looking for doesn't exist or has been moved.",
    },
    serverError: {
      title: "Something went wrong",
      message: "An unexpected error occurred. Please try again in a moment.",
    },
  },
  format: {
    noContributions: "No contributions on {when}",
    contributions: { one: "{count} contribution on {when}", other: "{count} contributions on {when}" },
  },
} as const satisfies UiDictionary;

/**
 * Colors that must be computed at runtime (inline styles), so they cannot be
 * static Tailwind classes. All other colors are design tokens in
 * src/app/globals.css.
 */

/**
 * Contribution-graph heat shades (low → high), a blue ramp that ends on the
 * brand color (--color-brand in globals.css) so the graph matches the site.
 */
export const contribShades = [
  "#171b24",
  "#1b2d4d",
  "#234a85",
  "#336cc4",
  "#5b8def",
] as const;

/** GitHub's canonical per-language dot colors (subset we actually ship). */
export const langColor: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Solidity: "#aa6746",
  Kotlin: "#a97bff",
  Swift: "#f05138",
  Ruby: "#701516",
  PHP: "#4f5d95",
  Shell: "#89e051",
  Go: "#00add8",
  Rust: "#dea584",
  Dockerfile: "#384d54",
  Vue: "#41b883",
  Svelte: "#ff3e00",
};

/** Dot color for a repo language, with a neutral fallback for unknowns. */
export const languageColor = (lang: string | null): string =>
  (lang && langColor[lang]) || "#8b93a7";

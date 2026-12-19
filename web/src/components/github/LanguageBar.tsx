import type { GithubLanguage } from "@/lib/github-types";
import { languageColor } from "@/lib/theme";

const OTHER = "Other";
const OTHER_COLOR = "var(--color-fg-subtle)";

const colorFor = (name: string): string => (name === OTHER ? OTHER_COLOR : languageColor(name));

/** Stacked bar plus legend of primary languages across public repositories. */
export function LanguageBar({ languages, title }: { languages: readonly GithubLanguage[]; title: string }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-fg">{title}</h3>
      <div
        role="img"
        aria-label={`${title}: ${languages.map((lang) => `${lang.name} ${lang.pct}%`).join(", ")}`}
        className="flex h-2 w-full overflow-hidden rounded-full bg-surface-raised"
      >
        {languages.map((lang) => (
          <span key={lang.name} style={{ width: `${lang.pct}%`, background: colorFor(lang.name) }} />
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {languages.map((lang) => (
          <li key={lang.name} className="flex items-center gap-2 text-sm text-fg-secondary">
            <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: colorFor(lang.name) }} />
            <span className="truncate">{lang.name}</span>
            <span className="ml-auto font-mono text-xs text-fg-subtle">{lang.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

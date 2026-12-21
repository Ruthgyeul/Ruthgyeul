import { OTHER_LANGUAGE } from "@/lib/github";
import type { GithubLanguage } from "@/lib/github-types";
import { languageColor } from "@/lib/theme";

const OTHER_COLOR = "var(--color-fg-subtle)";

const colorFor = (name: string): string => (name === OTHER_LANGUAGE ? OTHER_COLOR : languageColor(name));

/** Stacked bar plus legend of primary languages across public repositories. */
export function LanguageBar({
  languages,
  title,
  otherLabel,
}: {
  languages: readonly GithubLanguage[];
  title: string;
  /** Display name for the folded "Other" slice. */
  otherLabel: string;
}) {
  const nameOf = (name: string): string => (name === OTHER_LANGUAGE ? otherLabel : name);

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-fg">{title}</h3>
      <div
        role="img"
        aria-label={`${title}: ${languages.map((lang) => `${nameOf(lang.name)} ${lang.pct}%`).join(", ")}`}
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
            <span className="truncate">{nameOf(lang.name)}</span>
            <span className="ml-auto font-mono text-xs text-fg-subtle">{lang.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

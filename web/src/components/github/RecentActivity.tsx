import type { GithubActivity } from "@/lib/github-types";
import { CommitIcon } from "../ui/icons";

/** Latest commit on each of the most recently pushed public repositories. */
export function RecentActivity({ items, title }: { items: readonly GithubActivity[]; title: string }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-fg">{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={`${item.repo}-${item.date}`} className="flex gap-3">
            <CommitIcon size={16} className="mt-0.5 shrink-0 text-fg-subtle" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-fg no-underline hover:text-brand-strong"
                >
                  {item.repo}
                </a>
                <span className="font-mono text-[11px] text-fg-subtle">{item.branch}</span>
                <span className="ml-auto font-mono text-[11px] text-fg-subtle">{item.date}</span>
              </div>
              {item.message && (
                <p className="mt-0.5 truncate text-sm text-fg-muted" title={item.message}>
                  {item.message}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { getContent } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";
import { relativeTime } from "@/lib/format";
import type { GithubRepo } from "@/lib/github-types";
import { languageColor } from "@/lib/theme";
import { CardLink } from "../ui/Card";
import { Chip } from "../ui/Chip";
import { RepoIcon, StarIcon } from "../ui/icons";

const { labels, locale } = getContent(defaultLocale);

/** Tile for one public repository from the live GitHub feed. */
export function RepoCard({ repo }: { repo: GithubRepo }) {
  return (
    <CardLink href={repo.url} className="flex h-full flex-col gap-2">
      <div className="flex items-center gap-2">
        <RepoIcon size={15} className="shrink-0 text-fg-subtle" />
        <span className="truncate text-sm font-semibold">{repo.name}</span>
        {repo.archived && (
          <Chip variant="outline" size="sm" className="ml-auto shrink-0">
            {labels.archived}
          </Chip>
        )}
      </div>
      <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-fg-muted">{repo.description || "—"}</p>
      <div className="flex items-center gap-4 text-xs text-fg-subtle">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: languageColor(repo.language) }} />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <StarIcon size={13} />
          {repo.stars}
        </span>
        <span className="ml-auto">{relativeTime(repo.pushedAt, locale)}</span>
      </div>
    </CardLink>
  );
}

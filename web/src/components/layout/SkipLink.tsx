import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";

/** Keyboard "skip to content" link; visible only when focused. */
export function SkipLink({ locale, target = "main" }: { locale: Locale; target?: string }) {
  return (
    <a
      href={`#${target}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bg focus:px-4 focus:py-2 focus:text-fg"
    >
      {getContent(locale).ui.nav.skipToContent}
    </a>
  );
}

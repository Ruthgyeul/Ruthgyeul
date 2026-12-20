"use client";

import { localizedPath } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Avatar } from "./ui/Avatar";

/** Profile picture + name, linking to `href` (the current locale's home page by default). */
export function Wordmark({ href, onClick }: { href?: string; onClick?: () => void }) {
  const { identity, locale } = useI18n();

  return (
    <a
      href={href ?? localizedPath(locale, "/")}
      onClick={onClick}
      className="flex shrink-0 items-center gap-2.5 text-fg no-underline hover:text-fg"
    >
      <Avatar size={32} className="h-8 w-8" />
      <span className="text-[15px] font-semibold tracking-tight">{identity.name}</span>
    </a>
  );
}

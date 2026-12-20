import { getContent } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";
import { Avatar } from "./ui/Avatar";

const { identity } = getContent(defaultLocale);

/** Profile picture + name, linking to `href` (the home page by default). */
export function Wordmark({ href = "/", onClick }: { href?: string; onClick?: () => void }) {
  return (
    <a href={href} onClick={onClick} className="flex shrink-0 items-center gap-2.5 text-fg no-underline hover:text-fg">
      <Avatar size={32} className="h-8 w-8" />
      <span className="text-[15px] font-semibold tracking-tight">{identity.name}</span>
    </a>
  );
}

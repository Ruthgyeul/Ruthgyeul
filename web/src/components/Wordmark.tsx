import { identity } from "@/lib/content";

/** Initials badge + name, linking to `href` (the top of the home page by default). */
export function Wordmark({ href = "/#about", onClick }: { href?: string; onClick?: () => void }) {
  return (
    <a href={href} onClick={onClick} className="flex shrink-0 items-center gap-2.5 text-fg no-underline hover:text-fg">
      <span
        aria-hidden
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-[13px] font-semibold text-brand-strong"
      >
        {identity.initials}
      </span>
      <span className="text-[15px] font-semibold tracking-tight">{identity.name}</span>
    </a>
  );
}

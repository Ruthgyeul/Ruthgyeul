import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * `min-w-0` lets cards shrink inside grid/flex parents; without it, truncated
 * text (e.g. long commit messages) forces the card wider than the viewport.
 */
const base = "min-w-0 rounded-xl border border-line bg-surface";

/**
 * Static content panel. Use `padding="none"` when the children manage their
 * own spacing (e.g. full-bleed dividers) instead of overriding padding classes.
 */
export function Card({
  children,
  className,
  padding = "default",
}: {
  children: ReactNode;
  className?: string;
  padding?: "default" | "none";
}) {
  return <div className={cn(base, padding === "default" && "p-5 sm:p-6", className)}>{children}</div>;
}

/**
 * A whole-card external link (e.g. a repository tile). Hover only shifts the
 * border/background — no motion — to stay calm and accessible.
 */
export function CardLink({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** Accessible name when the visible content is not descriptive enough. */
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        base,
        "block p-4 text-fg no-underline transition-colors hover:border-line-strong hover:bg-surface-raised hover:text-fg",
        className,
      )}
    >
      {children}
    </a>
  );
}

import type { ReactNode } from "react";
import { cn } from "./cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const variantClass: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-strong hover:text-white",
  secondary: "border border-line-strong bg-white/[0.03] text-fg hover:bg-white/[0.07] hover:text-fg",
  ghost: "text-fg-muted hover:bg-white/[0.05] hover:text-fg",
};

/**
 * Anchor styled as a button. External URLs (http/https) open in a new tab with
 * `noopener noreferrer`; in-page anchors (#id) stay in the same tab.
 * Minimum height of 44px keeps it a comfortable touch target on mobile.
 */
export function ButtonLink({
  href,
  children,
  variant = "secondary",
  className,
  label,
  iconOnly = false,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Accessible name; required in practice when `iconOnly` is set. */
  label?: string;
  /** Square 44×44 button that holds a single icon. */
  iconOnly?: boolean;
}) {
  const isExternal = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      aria-label={label}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-medium no-underline transition-colors",
        iconOnly ? "w-11" : "px-4",
        variantClass[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}

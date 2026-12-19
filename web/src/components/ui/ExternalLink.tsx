import type { ReactNode } from "react";
import { cn } from "./cn";
import { ArrowUpRightIcon } from "./icons";

/** Inline text link to another site, with a trailing ↗ affordance. */
export function ExternalLink({
  href,
  children,
  className,
  showIcon = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1 font-medium no-underline hover:underline", className)}
    >
      {children}
      {showIcon && <ArrowUpRightIcon size={13} />}
    </a>
  );
}

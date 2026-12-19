import type { ReactNode } from "react";
import { cn } from "./cn";

export type StatusTone = "success" | "neutral";

const toneClass: Record<StatusTone, { pill: string; dot: string }> = {
  success: { pill: "bg-success-soft text-success", dot: "bg-success" },
  neutral: { pill: "bg-surface-raised text-fg-muted", dot: "bg-fg-subtle" },
};

/** Pill with a leading status dot, e.g. "Available for opportunities". */
export function StatusBadge({
  children,
  tone = "success",
  className,
}: {
  children: ReactNode;
  tone?: StatusTone;
  className?: string;
}) {
  const { pill, dot } = toneClass[tone];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium", pill, className)}>
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      {children}
    </span>
  );
}

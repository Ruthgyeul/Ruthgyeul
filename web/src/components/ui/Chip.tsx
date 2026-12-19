import type { ReactNode } from "react";
import { cn } from "./cn";

export type ChipVariant = "solid" | "outline" | "dashed" | "brand";

const variantClass: Record<ChipVariant, string> = {
  solid: "border-transparent bg-surface-raised text-fg-secondary",
  outline: "border-line text-fg-muted",
  dashed: "border-dashed border-line-strong text-fg-muted",
  brand: "border-transparent bg-brand-soft text-brand-strong",
};

/** Small label for a technology, tag or status. */
export function Chip({
  children,
  variant = "solid",
  size = "md",
  className,
}: {
  children: ReactNode;
  variant?: ChipVariant;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border font-medium",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        variantClass[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A wrapping row of chips rendered from a list of strings. */
export function ChipList({
  items,
  variant,
  size,
  className,
}: {
  items: readonly string[];
  variant?: ChipVariant;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item}>
          <Chip variant={variant} size={size}>
            {item}
          </Chip>
        </li>
      ))}
    </ul>
  );
}

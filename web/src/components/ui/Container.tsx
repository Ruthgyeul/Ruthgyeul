import type { ReactNode } from "react";
import { cn } from "./cn";

const widthClass = {
  /** Reading-width pages (landing, error screens). */
  default: "max-w-6xl",
  /** Documentation layout with a sidebar. */
  wide: "max-w-[1400px]",
} as const;

export type ContainerWidth = keyof typeof widthClass;

/** Centered, width-capped page column with responsive side padding. */
export function Container({
  children,
  className,
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  width?: ContainerWidth;
}) {
  return <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", widthClass[width], className)}>{children}</div>;
}

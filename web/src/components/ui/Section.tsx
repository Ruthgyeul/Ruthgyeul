import type { ReactNode } from "react";
import { cn } from "./cn";
import { Container } from "./Container";

interface SectionProps {
  /** Anchor id; also used by the header navigation and the command palette. */
  id: string;
  /** Small label above the title, e.g. "Experience". */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Optional element aligned to the right of the heading (e.g. a link). */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * A top-level page section: consistent vertical rhythm, heading hierarchy and
 * anchor offset (scroll-margin) so in-page links land below the sticky header.
 */
export function Section({ id, eyebrow, title, description, action, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("scroll-mt-20 py-14 sm:py-20", className)}>
      <Container>
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand">{eyebrow}</p>
            )}
            <h2 id={headingId} className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              {title}
            </h2>
            {description && <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {children}
      </Container>
    </section>
  );
}

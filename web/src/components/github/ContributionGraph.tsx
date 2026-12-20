"use client";

import { useEffect, useRef } from "react";
import { getContent } from "@/lib/content";
import { contributionLabel, monthName, weekdayNames } from "@/lib/format";
import { defaultLocale } from "@/lib/i18n/config";
import { COLUMNS, ROWS } from "@/lib/github";
import type { GithubPayload } from "@/lib/github-types";
import { contribShades } from "@/lib/theme";

/** Weekday labels shown on alternate rows (Mon / Wed / Fri), like GitHub. */
const LABELED_ROWS = new Set([1, 3, 5]);

type GraphData = Pick<GithubPayload, "cells" | "counts" | "dates" | "monthLabels" | "totalLastYear">;

const { format, locale } = getContent(defaultLocale);
const contributionMessages = { none: format.noContributions, some: format.contributions };

const shadeFor = (level: number): string => contribShades[level] ?? contribShades[0];

/**
 * 26-week contribution heatmap. Cells arrive in row-major order (row = weekday).
 * On narrow screens the graph keeps a readable cell size and scrolls
 * horizontally inside its own container instead of shrinking; it starts
 * scrolled to the right so the most recent weeks are visible first.
 */
export function ContributionGraph({ data }: { data: GraphData }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, []);

  return (
    <div>
      <div ref={scrollerRef} className="-mx-1 overflow-x-auto px-1 pb-1">
        <div className="flex min-w-[520px] gap-2">
          <div
            aria-hidden
            className="grid shrink-0 gap-[3px] pt-5 text-right font-mono text-[10px] leading-none text-fg-subtle"
            style={{ gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
          >
            {weekdayNames(locale).map((day, row) => (
              <span key={day} className="flex items-center">
                {LABELED_ROWS.has(row) ? day : ""}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div
              aria-hidden
              className="mb-1.5 grid h-3.5 gap-[3px] font-mono text-[10px] leading-none text-fg-subtle"
              style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1fr)` }}
            >
              {data.monthLabels.map((label, column) => (
                <span key={column} className="whitespace-nowrap">
                  {monthName(label, locale)}
                </span>
              ))}
            </div>
            <div
              role="img"
              aria-label={`GitHub contribution graph: ${data.totalLastYear} contributions in the last year`}
              className="grid gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1fr)` }}
            >
              {data.cells.map((level, index) => (
                <span
                  key={index}
                  title={contributionLabel(data.dates[index] ?? "", data.counts[index] ?? 0, locale, contributionMessages)}
                  className="aspect-square rounded-[3px]"
                  style={{ background: shadeFor(level) }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-fg-subtle">
        <span className="mr-1">Less</span>
        {contribShades.map((shade) => (
          <span key={shade} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: shade }} />
        ))}
        <span className="ml-1">More</span>
      </div>
    </div>
  );
}

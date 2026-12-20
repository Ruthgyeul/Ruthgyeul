"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { interpolate } from "@/lib/i18n/format";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { JsonValue } from "@/lib/json";
import { JsonCode } from "../ui/CodePanel";
import { cn } from "../ui/cn";

export interface ConsoleEntry {
  id: string;
  /** Endpoint URL, e.g. "/api/v1/profile" or "/api/v1/profile?lang=ko". */
  path: string;
  /** Docs section for this endpoint, already localized. */
  docsHref: string;
  value: JsonValue;
  /** Set when a long list was shortened for display. */
  shown?: number;
  total?: number;
}

/**
 * Interactive API preview: one tab per endpoint, showing the JSON that the
 * endpoint returns. Tabs follow the WAI-ARIA pattern (arrow keys, Home/End).
 */
export function ApiConsole({ host, entries }: { host: string; entries: readonly ConsoleEntry[] }) {
  const { console: strings } = useI18n().ui;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const active = entries[activeIndex];
  if (!active) return null;

  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = `${baseId}-panel`;

  const select = (index: number) => {
    const next = (index + entries.length) % entries.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: entries.length - 1,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-code-edge bg-code-bg shadow-raised">
      <div role="tablist" aria-label={strings.tabs} className="code-scroll flex gap-1 overflow-x-auto border-b border-code-line p-2">
        {entries.map((entry, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={entry.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={tabId(index)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={onKeyDown}
              className={cn(
                "min-h-9 shrink-0 rounded-md px-2.5 font-mono text-xs transition-colors sm:px-3 sm:text-[13px]",
                selected ? "bg-code-line text-code-fg" : "text-code-dim hover:text-code-fg",
              )}
            >
              /{entry.id}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={tabId(activeIndex)}>
        <div className="flex items-center justify-between gap-4 px-4 pt-4 font-mono text-xs">
          <span className="min-w-0 truncate text-code-fg">
            <span className="text-code-dim">GET</span> {host}
            {active.path}
          </span>
          <span className="shrink-0 text-code-dim">200 OK</span>
        </div>
        <pre
          tabIndex={0}
          aria-label={interpolate(strings.response, { path: active.path })}
          className="code-scroll m-0 h-[21rem] overflow-y-auto overflow-x-hidden px-4 py-4 font-mono text-[12.5px] leading-[1.7] text-code-fg sm:text-[13px]"
        >
          <code>
            <JsonCode value={active.value} />
          </code>
        </pre>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-code-line px-4 py-3 font-mono text-xs text-code-dim">
          <span>
            {active.total
              ? interpolate(strings.partialResponse, { shown: active.shown ?? 0, total: active.total })
              : strings.fullResponse}
          </span>
          <a href={active.docsHref} className="text-code-key no-underline hover:underline">
            {`${strings.readDocs} →`}
          </a>
        </div>
      </div>
    </div>
  );
}

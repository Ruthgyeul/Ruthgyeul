"use client";

import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { filterPaletteItems, type PaletteItem } from "@/lib/palette";
import { cn } from "./ui/cn";
import { ArrowUpRightIcon, SearchIcon } from "./ui/icons";

/** Group items by their `group` while preserving the original order. */
function groupItems(items: readonly PaletteItem[]): Array<[string, PaletteItem[]]> {
  const groups = new Map<string, PaletteItem[]>();
  for (const item of items) {
    const list = groups.get(item.group) ?? [];
    list.push(item);
    groups.set(item.group, list);
  }
  return [...groups.entries()];
}

/**
 * ⌘K / Ctrl-K command palette. Mount it only while open — it owns its query,
 * so every opening starts fresh. Arrow keys move the selection, Enter follows
 * it, Escape (handled by useCommandPalette) or a backdrop click closes it.
 */
export function CommandPalette({ items, onClose }: { items: readonly PaletteItem[]; onClose: () => void }) {
  const { palette } = useI18n().ui;
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listId = useId();
  useBodyScrollLock(true);

  const results = useMemo(() => filterPaletteItems(items, query), [items, query]);
  const active = results.length === 0 ? -1 : Math.min(activeIndex, results.length - 1);
  const optionId = (index: number) => `${listId}-option-${index}`;

  const onQueryChange = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((active + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((active - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      document.getElementById(optionId(active))?.click();
    }
  };

  // Flat index of each result, so grouped rendering can still map to `active`.
  const indexOf = new Map(results.map((item, index) => [item.id, index]));

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-overlay px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={palette.label}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line-strong bg-bg shadow-raised"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon size={18} className="shrink-0 text-fg-subtle" />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={onInputKeyDown}
            autoFocus
            placeholder={palette.placeholder}
            aria-label={palette.placeholder}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={active >= 0 ? optionId(active) : undefined}
            className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-fg-subtle"
          />
          <kbd className="hidden rounded border border-line-strong px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle sm:inline">
            Esc
          </kbd>
        </div>

        <div id={listId} role="listbox" aria-label={palette.results} className="max-h-[min(60vh,22rem)] overflow-y-auto p-2">
          {results.length === 0 && <p className="px-3 py-8 text-center text-sm text-fg-muted">{palette.noResults}</p>}

          {groupItems(results).map(([group, groupItemsList]) => (
            <div key={group} role="group" aria-label={group} className="mb-1 last:mb-0">
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                {group}
              </p>
              {groupItemsList.map((item) => {
                const index = indexOf.get(item.id) ?? -1;
                const isActive = index === active;
                return (
                  <a
                    key={item.id}
                    id={optionId(index)}
                    role="option"
                    aria-selected={isActive}
                    href={item.href}
                    onClick={onClose}
                    onMouseMove={() => setActiveIndex(index)}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn(
                      "flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-sm text-fg no-underline",
                      isActive && "bg-surface-raised text-fg",
                    )}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.external && <ArrowUpRightIcon size={14} className="shrink-0 text-fg-subtle" />}
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

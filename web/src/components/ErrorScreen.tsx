"use client";

import type { ErrorCopy } from "@/lib/content";
import { localizedPath, splitLocalePath } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "./ui/cn";
import { CodePanel, JsonCode } from "./ui/CodePanel";
import { Container } from "./ui/Container";
import { MethodBadge } from "./ui/MethodBadge";
import { Wordmark } from "./Wordmark";

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-medium no-underline transition-colors";

/**
 * Shared layout for the 404 and 500 pages, written like an API error
 * response to match the rest of the site. `path` is the requested path, if
 * known; `onRetry` adds a "Try again" button (500 only).
 */
export function ErrorScreen({
  copy,
  path,
  onRetry,
}: {
  copy: ErrorCopy;
  path?: string;
  onRetry?: () => void;
}) {
  const { locale, ui } = useI18n();

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="border-b border-line">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Wordmark />
          <div className="flex items-center gap-2">
            {/* The path is known only after hydration; until then, offer the other locale's home. */}
            <LocaleSwitch path={path ? splitLocalePath(path).path : "/"} />
            <ThemeToggle />
          </div>
        </Container>
      </header>

      <main id="main" className="flex flex-1 items-center py-16">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-14">
          <div className="min-w-0 max-w-xl">
            <p className="font-mono text-sm font-medium text-brand">
              {copy.code} {copy.status}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{copy.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">{copy.message}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {/* Plain anchors on purpose: a full reload cleanly resets error state. */}
              <a
                href={localizedPath(locale, "/")}
                className={cn(buttonBase, "bg-fg text-bg hover:bg-fg/85 hover:text-bg")}
              >
                {ui.actions.backHome}
              </a>
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className={cn(buttonBase, "border border-line-strong bg-bg text-fg hover:bg-surface")}
                >
                  {ui.actions.tryAgain}
                </button>
              ) : (
                <a
                  href={localizedPath(locale, "/docs")}
                  className={cn(buttonBase, "border border-line-strong bg-bg text-fg hover:bg-surface")}
                >
                  {ui.actions.openDocs}
                </a>
              )}
            </div>
          </div>

          <CodePanel
            label={
              <span className="flex items-center gap-2">
                <MethodBadge method="GET" />
                <span className="break-all">{path || "/"}</span>
              </span>
            }
            meta={`${copy.code} ${copy.status}`}
          >
            <JsonCode value={{ success: false, error: copy.status }} />
          </CodePanel>
        </Container>
      </main>
    </div>
  );
}

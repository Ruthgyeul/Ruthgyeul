import type { ErrorCopy } from "@/lib/content";
import { Container } from "./ui/Container";
import { Wordmark } from "./Wordmark";

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-medium no-underline transition-colors";

/**
 * Shared layout for the 404 and 500 pages: wordmark header, status code,
 * explanation and recovery actions. `detail` shows extra context such as the
 * requested path; `onRetry` adds a "Try again" button (500 only).
 */
export function ErrorScreen({
  copy,
  detail,
  onRetry,
}: {
  copy: ErrorCopy;
  detail?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="border-b border-line">
        <Container className="flex h-16 items-center">
          <Wordmark href="/" />
        </Container>
      </header>

      <main className="flex flex-1 items-center py-16">
        <Container>
          <div className="max-w-xl">
            <p className="font-mono text-sm font-medium text-brand">Error {copy.code}</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{copy.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">{copy.message}</p>
            {detail && (
              <p className="mt-4 break-all rounded-lg border border-line bg-surface px-3 py-2 font-mono text-xs text-fg-subtle">
                {detail}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {/* Plain anchor on purpose: a full reload cleanly resets error state. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className={`${buttonBase} bg-brand text-white hover:bg-brand-strong hover:text-white`}>
                Back to home
              </a>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className={`${buttonBase} border border-line-strong bg-white/[0.03] text-fg hover:bg-white/[0.07]`}
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}

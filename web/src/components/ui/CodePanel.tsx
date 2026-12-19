import type { ReactNode } from "react";
import { tokenizeJson, type JsonTokenKind, type JsonValue } from "@/lib/json";
import { cn } from "./cn";

const tokenClass: Record<JsonTokenKind, string> = {
  key: "text-code-key",
  string: "text-code-string",
  number: "text-code-number",
  literal: "text-code-number",
  punctuation: "text-code-fg",
};

/** Syntax-highlighted, pretty-printed JSON. */
export function JsonCode({ value }: { value: JsonValue }) {
  return (
    <>
      {tokenizeJson(value).map((line, index) => (
        <span key={index} className="block">
          {/* Real spaces (not padding) so copied code keeps its indentation. */}
          {" ".repeat(line.indent)}
          {line.tokens.map((token, tokenIndex) => (
            <span key={tokenIndex} className={tokenClass[token.kind]}>
              {token.text}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

/**
 * Dark code panel used for request/response examples. It stays dark in both
 * themes (code tokens in globals.css); long lines scroll horizontally inside
 * the panel instead of widening the page.
 */
export function CodePanel({
  label,
  meta,
  children,
  footer,
  className,
}: {
  /** Left side of the panel header, e.g. "GET /api/v1/profile". */
  label: ReactNode;
  /** Right side of the panel header, e.g. "200 OK". */
  meta?: ReactNode;
  /** Code content: `<JsonCode>` or plain text. */
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn("m-0 min-w-0 overflow-hidden rounded-lg border border-code-edge bg-code-bg", className)}>
      <figcaption className="flex items-center justify-between gap-4 border-b border-code-line px-4 py-2.5 font-mono text-xs text-code-dim">
        <span className="min-w-0 truncate">{label}</span>
        {meta && <span className="shrink-0">{meta}</span>}
      </figcaption>
      <pre className="code-scroll m-0 overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-[1.7] text-code-fg sm:text-[13px]">
        <code>{children}</code>
      </pre>
      {footer && (
        <div className="border-t border-code-line px-4 py-2.5 font-mono text-xs text-code-dim">{footer}</div>
      )}
    </figure>
  );
}

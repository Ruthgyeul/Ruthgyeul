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

/** Extra indent (in `ch`) for the continuation rows of a wrapped line. */
const WRAP_HANG_CH = 2;

/**
 * Syntax-highlighted, pretty-printed JSON. Long lines wrap instead of
 * scrolling: a hanging indent (padding plus an equal negative text-indent)
 * keeps continuation rows aligned under the line's content.
 */
export function JsonCode({ value }: { value: JsonValue }) {
  return (
    <>
      {tokenizeJson(value).map((line, index) => (
        <span
          key={index}
          className="block whitespace-pre-wrap [overflow-wrap:anywhere]"
          style={{
            paddingLeft: `${line.indent + WRAP_HANG_CH}ch`,
            textIndent: `-${line.indent + WRAP_HANG_CH}ch`,
          }}
        >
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
 * themes (code tokens in globals.css); long lines wrap inside the panel, so
 * it never scrolls sideways or widens the page.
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
      <pre className="m-0 overflow-hidden whitespace-pre-wrap px-4 [overflow-wrap:anywhere] py-4 font-mono text-[12.5px] leading-[1.7] text-code-fg sm:text-[13px]">
        <code>{children}</code>
      </pre>
      {footer && (
        <div className="border-t border-code-line px-4 py-2.5 font-mono text-xs text-code-dim">{footer}</div>
      )}
    </figure>
  );
}

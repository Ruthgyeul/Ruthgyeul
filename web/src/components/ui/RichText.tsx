import { Fragment, type ReactNode } from "react";
import { splitTemplate } from "@/lib/i18n/format";

/**
 * Render a dictionary template with elements in place of its placeholders,
 * e.g. template "returns {shape}" with `{ shape: <code>…</code> }`. Unknown
 * placeholders are rendered as written.
 */
export function RichText({ template, values }: { template: string; values: Readonly<Record<string, ReactNode>> }) {
  return (
    <>
      {splitTemplate(template).map((part, index) => (
        <Fragment key={index}>{"text" in part ? part.text : (values[part.name] ?? `{${part.name}}`)}</Fragment>
      ))}
    </>
  );
}

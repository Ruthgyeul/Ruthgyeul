import type { ReactNode } from "react";

/**
 * Field/value rows describing a resource, like an API reference's attribute
 * table. The term column narrows on small screens so values keep room.
 */
export function AttrList({ children }: { children: ReactNode }) {
  return <dl className="mt-6 border-b border-line">{children}</dl>;
}

export function AttrRow({ term, children }: { term: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-3 border-t border-line py-3 text-sm sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)] sm:gap-4">
      <dt className="break-words font-mono text-[13px] text-fg-muted">{term}</dt>
      <dd className="m-0 min-w-0 leading-relaxed text-fg-secondary">{children}</dd>
    </div>
  );
}

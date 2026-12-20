import type { ReactNode } from "react";
import { resourcePath, type Resource, type ResourceCopy } from "@/lib/api/resources";
import { MethodBadge } from "../ui/MethodBadge";

/**
 * One documented resource: the description and attribute rows on the left,
 * a request/response example on the right (stacked below on smaller screens),
 * and optional full-width content underneath.
 */
export function EndpointSection({
  resource,
  copy,
  example,
  children,
  after,
}: {
  resource: Resource;
  copy: ResourceCopy;
  example: ReactNode;
  children?: ReactNode;
  after?: ReactNode;
}) {
  const headingId = `${resource.id}-heading`;
  return (
    <section id={resource.id} aria-labelledby={headingId} className="scroll-mt-24 border-t border-line py-12 sm:py-14">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-10">
        <div className="min-w-0">
          <p className="flex items-center gap-2.5">
            <MethodBadge />
            <code className="font-mono text-[15px] text-fg">{resourcePath(resource)}</code>
          </p>
          <h2 id={headingId} className="mt-3 text-2xl font-semibold tracking-tight text-fg">
            {copy.title}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{copy.summary}</p>
          {children}
        </div>
        <div className="min-w-0 xl:sticky xl:top-24 xl:self-start">{example}</div>
      </div>
      {after && <div className="mt-8">{after}</div>}
    </section>
  );
}

import type { ReactNode } from "react";
import { findStaticResource, resourceUrl, type StaticResourceId } from "@/lib/api/resources";
import { previewPayload } from "@/lib/api/preview";
import { getContent } from "@/lib/content";
import { interpolate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/config";
import { SITE_HOST } from "@/lib/site";
import { CodePanel, JsonCode } from "../ui/CodePanel";
import { EndpointSection } from "./EndpointSection";

/** A content-backed resource with its live JSON example (same builder as the endpoint). */
export function StaticSection({
  id,
  locale,
  children,
}: {
  id: StaticResourceId;
  locale: Locale;
  children: ReactNode;
}) {
  const resource = findStaticResource(id);
  if (!resource) return null;

  const url = resourceUrl(resource, locale);
  const content = getContent(locale);
  const { example } = content.docs;
  const preview = previewPayload(resource.build(content));
  const note = preview.total
    ? interpolate(example.partialResponse, { shown: preview.shown ?? 0, total: preview.total })
    : example.fullResponse;

  return (
    <EndpointSection
      resource={resource}
      copy={content.docs.resources[id]}
      example={
        <CodePanel
          label={`GET ${SITE_HOST}${url}`}
          meta="200 OK"
          footer={
            <span className="flex flex-wrap items-center justify-between gap-2">
              <span>data · {note}</span>
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-code-key no-underline hover:underline">
                {`${example.openJson} ↗`}
              </a>
            </span>
          }
        >
          <JsonCode value={preview.value} />
        </CodePanel>
      }
    >
      {children}
    </EndpointSection>
  );
}

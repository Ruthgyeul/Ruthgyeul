"use client";

import { useCurrentPath } from "@/hooks/useCurrentPath";
import type { ErrorCopy } from "@/lib/content";
import { ErrorScreen } from "./ErrorScreen";

/** The 404 screen for the path the visitor requested. */
export function NotFoundScreen({ copy }: { copy: ErrorCopy }) {
  const path = useCurrentPath();
  return <ErrorScreen copy={copy} path={path || undefined} />;
}

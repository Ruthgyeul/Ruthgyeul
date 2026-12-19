"use client";

import { ErrorScreen } from "@/components/ErrorScreen";
import { useCurrentPath } from "@/hooks/useCurrentPath";
import { errorCopy } from "@/lib/content";

export default function NotFound() {
  const path = useCurrentPath();
  return <ErrorScreen copy={errorCopy.notFound} path={path || undefined} />;
}

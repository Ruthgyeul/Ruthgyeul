"use client";

import { ErrorScreen } from "@/components/ErrorScreen";
import { useCurrentPath } from "@/hooks/useCurrentPath";
import { getContent } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";

const { errorCopy } = getContent(defaultLocale);

export default function NotFound() {
  const path = useCurrentPath();
  return <ErrorScreen copy={errorCopy.notFound} path={path || undefined} />;
}

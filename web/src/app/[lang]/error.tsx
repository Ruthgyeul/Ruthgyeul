"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/ErrorScreen";
import { useCurrentPath } from "@/hooks/useCurrentPath";
import { getContent } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n/config";

const { errorCopy } = getContent(defaultLocale);

/**
 * Client error boundary: if a runtime error escapes React, show the 500 screen
 * (with a retry) instead of a blank page.
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const path = useCurrentPath();

  useEffect(() => {
    // Surface the error for debugging; real logging can be wired here later.
    console.error(error);
  }, [error]);

  return <ErrorScreen copy={errorCopy.serverError} path={path || undefined} onRetry={reset} />;
}

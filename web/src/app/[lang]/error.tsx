"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/ErrorScreen";
import { useCurrentPath } from "@/hooks/useCurrentPath";
import { useI18n } from "@/lib/i18n/I18nProvider";

/**
 * Client error boundary: if a runtime error escapes React, show the 500 screen
 * (with a retry) instead of a blank page.
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const path = useCurrentPath();
  const { errorCopy } = useI18n();

  useEffect(() => {
    // Surface the error for debugging; real logging can be wired here later.
    console.error(error);
  }, [error]);

  return <ErrorScreen copy={errorCopy.serverError} path={path || undefined} onRetry={reset} />;
}

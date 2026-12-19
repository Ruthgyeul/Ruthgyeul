"use client";

import { useSyncExternalStore } from "react";
import { ErrorScreen } from "@/components/ErrorScreen";
import { errorCopy } from "@/lib/content";

const subscribe = () => () => {}; // the path never changes for a given render

export default function NotFound() {
  // Show the requested path on the client; nothing during SSR.
  const path = useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "",
  );

  return <ErrorScreen copy={errorCopy.notFound} detail={path || undefined} />;
}

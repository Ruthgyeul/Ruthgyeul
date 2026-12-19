"use client";

import { useSyncExternalStore } from "react";

// The path never changes while an error screen is shown, so nothing to subscribe to.
const subscribe = () => () => {};

/** The current `location.pathname` on the client; an empty string during SSR. */
export function useCurrentPath(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "",
  );
}

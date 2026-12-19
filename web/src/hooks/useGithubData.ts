"use client";

import { useEffect, useState } from "react";
import { CELLS } from "@/lib/github";
import type { GithubPayload } from "@/lib/github-types";

export type GithubStatus = "loading" | "ready" | "error";

const ENDPOINT = "/api/github";

/** Accept only a successful payload whose grid has the expected shape. */
const isUsable = (data: GithubPayload | null): data is GithubPayload =>
  Boolean(data && data.ok && data.cells.length === CELLS);

/**
 * Fetch live GitHub data from our own `/api/github` proxy once on mount.
 * Never throws: network or upstream failures resolve to `status: "error"` so
 * the UI can show a graceful fallback.
 */
export function useGithubData(): { data: GithubPayload | null; status: GithubStatus } {
  const [data, setData] = useState<GithubPayload | null>(null);
  const [status, setStatus] = useState<GithubStatus>("loading");

  useEffect(() => {
    let alive = true;
    fetch(ENDPOINT)
      .then((res) => (res.ok ? (res.json() as Promise<GithubPayload>) : null))
      .then((payload) => {
        if (!alive) return;
        if (isUsable(payload)) {
          setData(payload);
          setStatus("ready");
        } else {
          setStatus("error");
        }
      })
      .catch(() => {
        if (alive) setStatus("error");
      });
    return () => {
      alive = false;
    };
  }, []);

  return { data, status };
}

import { useEffect, useState } from "react";
import { isContributions } from "@/lib/contributions";
import type { Contributions } from "@/types/contributions";

export type ContributionsState =
  { status: "loading" } | { status: "ready"; data: Contributions } | { status: "error" };

/** Fetches the contributions.json snapshot once. Any failure or bad shape becomes the error state. */
export function useContributions(): ContributionsState {
  const [state, setState] = useState<ContributionsState>({ status: "loading" });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${import.meta.env.BASE_URL}contributions.json`, { signal: ctrl.signal })
      .then((res) => {
        if (!res.ok) throw new Error("bad status");
        return res.json();
      })
      .then((data: unknown) => {
        if (!isContributions(data)) throw new Error("bad shape");
        setState({ status: "ready", data });
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setState({ status: "error" });
      });
    return () => ctrl.abort();
  }, []);

  return state;
}

import { vi } from "vitest";

type IOCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

/**
 * jsdom has no IntersectionObserver, matchMedia or scrollTo; stub them.
 * `io` calls every observer created since the stub (nav tracking and reveals alike).
 */
export function stubBrowser(containerWidth = 1000) {
  const callbacks: IOCallback[] = [];
  const state = {
    io: (entries: Partial<IntersectionObserverEntry>[]) => callbacks.forEach((cb) => cb(entries)),
  };
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: IOCallback) {
        callbacks.push(cb);
      }
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private cb: (e: { contentRect: { width: number } }[]) => void) {}
      observe() {
        this.cb([{ contentRect: { width: containerWidth } }]);
      }
      disconnect() {}
    },
  );
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.reject(new Error("offline"))),
  );
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  vi.stubGlobal("scrollTo", vi.fn());
  return state;
}

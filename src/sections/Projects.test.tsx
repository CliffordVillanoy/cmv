import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { site } from "@/content/site";
import { stubBrowser } from "@/test-utils";
import Projects from "./Projects";

const body = {
  total: 826,
  fetchedAt: "now",
  weeks: [{ days: [{ date: "2026-12-02", count: 4 }] }],
};

const mockFetch = (impl: () => Promise<Response>) => {
  stubBrowser();
  vi.stubGlobal("fetch", vi.fn(impl));
};

beforeEach(() => {
  document.documentElement.dataset.theme = "light";
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("project cards", () => {
  it("render in the approved order with status words, no tech chips or repo links", () => {
    mockFetch(() => new Promise(() => {}));
    const { container } = render(<Projects />);
    const cards = [...container.querySelectorAll("article")];
    expect(cards.map((c) => c.querySelector("h3")!.textContent)).toEqual(
      site.projects
        .map((p) => p.name)
        .map((n) => (n === "FlakeLens" ? "FlakeLens (opens in a new tab)" : n)),
    );
    expect(cards.map((c) => [...c.querySelectorAll("span")].at(-1)!.textContent)).toEqual([
      "Ongoing",
      "Ongoing",
      "Coming soon",
      "Coming soon",
    ]);
    expect(container.querySelectorAll("article a")).toHaveLength(1);
  });

  it("only FlakeLens links out, in a new tab", () => {
    mockFetch(() => new Promise(() => {}));
    render(<Projects />);
    const link = screen.getByRole("link", { name: /FlakeLens/ });
    expect(link.getAttribute("href")).toBe("https://flakelens.pages.dev/");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });
});

describe("graph data", () => {
  it("shows the snapshot total when contributions.json loads", async () => {
    mockFetch(async () => new Response(JSON.stringify(body)));
    render(<Projects />);
    expect(await screen.findByText("826")).toBeTruthy();
    expect(fetch).toHaveBeenCalledWith(`${import.meta.env.BASE_URL}contributions.json`, expect.anything());
  });

  it.each([
    ["503", async () => new Response("{}", { status: 503 })],
    ["network error", async () => Promise.reject(new Error("offline"))],
    ["bad shape", async () => new Response(JSON.stringify({ total: "x" }))],
  ])("falls back to the unavailable state on %s", async (_, impl) => {
    mockFetch(impl);
    render(<Projects />);
    await waitFor(() =>
      expect(screen.getByText("Contribution data is unavailable right now.")).toBeTruthy(),
    );
  });
});

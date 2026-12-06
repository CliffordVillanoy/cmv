import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { site } from "@/content/site";
import { stubBrowser } from "@/test-utils";
import ProjectCard from "@/components/ProjectCard";
import Projects from "./Projects";

const body = {
  total: 851,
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

describe("bento grid", () => {
  it("renders four separate cells: FlakeLens, Cura, QAEOps, Prodctv", () => {
    mockFetch(() => new Promise(() => {}));
    const { container } = render(<Projects />);
    const cells = [...container.querySelectorAll<HTMLElement>("#projects article")];
    expect(cells).toHaveLength(4);
    const [flake, cura, qae, prod] = cells;
    expect(within(flake).getByRole("heading", { level: 3 }).textContent).toBe(
      "FlakeLens (opens in a new tab)",
    );
    expect(within(cura).getByRole("heading", { level: 3 }).textContent).toBe(site.projects[1].name);
    for (const [cell, name] of [
      [qae, "QAEOps"],
      [prod, "Prodctv"],
    ] as const) {
      expect(within(cell).getByRole("heading", { level: 3 }).textContent).toBe(name);
      expect(within(cell).getByText(/coming soon/i).tagName).toBe("P"); // description only, no status badge
      expect(cell.querySelectorAll("span")).toHaveLength(0);
    }
    // Coming soon cells share the right column, stacked; no divider inside a cell.
    expect(qae.parentElement).toBe(prod.parentElement);
    expect(qae.className).not.toContain("border-t");
  });

  it("FlakeLens spans both columns and shows a lazy, sized screenshot with alt text", () => {
    mockFetch(() => new Promise(() => {}));
    const { container } = render(<Projects />);
    const flake = container.querySelector("article")!;
    expect(flake.className).toContain("col-span-full");
    const img = flake.querySelector("img")!;
    const { image } = site.projects[0];
    expect(img.getAttribute("alt")).toBe(image!.alt);
    expect(img.getAttribute("alt")!.length).toBeGreaterThan(10);
    expect(img.getAttribute("width")).toBe(String(image!.width));
    expect(img.getAttribute("height")).toBe(String(image!.height));
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.getAttribute("src")).toMatch(/\.webp/);
    expect(container.querySelectorAll("#projects img")).toHaveLength(1);
  });

  it("only FlakeLens links out: one link, new tab, hidden hint, noopener", () => {
    mockFetch(() => new Promise(() => {}));
    const { container } = render(<Projects />);
    expect(container.querySelectorAll("#projects a")).toHaveLength(1);
    const link = screen.getByRole("link", { name: /^FlakeLens/ });
    expect(link.getAttribute("href")).toBe("https://flakelens.pages.dev/");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.querySelector(".sr-only")!.textContent).toBe(" (opens in a new tab)");
    expect(link.querySelector("svg")).toBeNull();
  });

  it("tech tiles are 32px with names: FlakeLens Playwright, Cura Playwright and TypeScript", () => {
    mockFetch(() => new Promise(() => {}));
    const { container } = render(<Projects />);
    const stacks = [...container.querySelectorAll('#projects [aria-label="Tech stack"]')];
    expect(
      stacks.map((s) => [...s.querySelectorAll("li")].map((li) => li.getAttribute("title"))),
    ).toEqual([["Playwright"], ["Playwright", "TypeScript"]]);
    for (const li of container.querySelectorAll("#projects [aria-label='Tech stack'] li")) {
      expect(li.className).toContain("size-8");
      expect(li.querySelector(".sr-only")!.textContent).toBe(li.getAttribute("title"));
    }
  });
});

describe("ProjectCard edge cases", () => {
  beforeEach(() => stubBrowser());
  const plain = { name: "Solo", status: "Ongoing" as const, description: "No picture." };

  it("without an image there is no <img> and no tech list", () => {
    const { container } = render(<ProjectCard project={plain} index={0} />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector('[aria-label="Tech stack"]')).toBeNull();
    expect(container.querySelector("article")!.className).not.toContain("col-span-full");
  });
});

describe("graph data", () => {
  it("shows the snapshot total when contributions.json loads", async () => {
    mockFetch(async () => new Response(JSON.stringify(body)));
    render(<Projects />);
    expect(await screen.findByText("851")).toBeTruthy();
    expect(fetch).toHaveBeenCalledWith(
      `${import.meta.env.BASE_URL}contributions.json`,
      expect.anything(),
    );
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

import { site } from "@/content/site";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ContributionsState } from "@/hooks/useContributions";
import { stubBrowser } from "@/test-utils";
import ContributionGraph from "./ContributionGraph";

// 4 weeks starting Sunday 2026-11-01 (28 days), counts 0..27
const days = Array.from({ length: 28 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 10, 1 + i)).toISOString().slice(0, 10),
  count: i,
}));
const ready: ContributionsState = {
  status: "ready",
  data: {
    total: 1234,
    fetchedAt: "now",
    weeks: [0, 1, 2, 3].map((w) => ({ days: days.slice(w * 7, w * 7 + 7) })),
  },
};

// width 72 + 13 * 8 = 8 weeks fit (the minimum), so all 28 days show
const setup = (state: ContributionsState) => {
  stubBrowser(72 + 13 * 8);
  return render(<ContributionGraph state={state} />);
};

beforeEach(() => {
  document.documentElement.dataset.theme = "light";
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const cells = (c: HTMLElement) => [...c.querySelectorAll<HTMLButtonElement>("button[data-i]")];

describe("ready", () => {
  it("renders every day with an exact-count aria-label and the profile total", () => {
    const { container } = setup(ready);
    expect(cells(container)).toHaveLength(28);
    expect(cells(container)[0].getAttribute("aria-label")).toBe("0 contributions on Nov 1");
    expect(cells(container)[1].getAttribute("aria-label")).toBe("1 contribution on Nov 2");
    expect(cells(container)[27].getAttribute("aria-label")).toBe("27 contributions on Nov 28");
    expect(screen.getByText(site.profileTotal!.toLocaleString("en-US")).className).toContain(
      "tabular-nums",
    );
    expect(container.textContent).toContain("contributions in the last year");
  });

  it("is one tab stop, on the latest day", () => {
    const { container } = setup(ready);
    const stops = cells(container).filter((c) => c.tabIndex === 0);
    expect(stops).toEqual([cells(container)[27]]);
  });

  it("arrow keys move a week or a day, Home and End jump, and the tab stop follows", () => {
    const { container } = setup(ready);
    const all = cells(container);
    all[27].focus();
    fireEvent.keyDown(all[27], { key: "ArrowLeft" });
    expect(document.activeElement).toBe(all[20]);
    fireEvent.keyDown(all[20], { key: "ArrowUp" });
    expect(document.activeElement).toBe(all[19]);
    fireEvent.keyDown(all[19], { key: "ArrowDown" });
    expect(document.activeElement).toBe(all[20]);
    fireEvent.keyDown(all[20], { key: "Home" });
    expect(document.activeElement).toBe(all[0]);
    expect(all[0].tabIndex).toBe(0);
    expect(all[27].tabIndex).toBe(-1);
    fireEvent.keyDown(all[0], { key: "End" });
    expect(document.activeElement).toBe(all[27]);
  });

  it("shows the tooltip with the same text on focus and hides it on blur", () => {
    const { container } = setup(ready);
    const tip = container.querySelector<HTMLElement>("[data-show]")!;
    act(() => cells(container)[4].focus());
    expect(tip.textContent).toBe("4 contributions on Nov 5");
    expect(tip.dataset.show).toBe("true");
    act(() => cells(container)[4].blur());
    expect(tip.dataset.show).toBe("false");
  });

  it("colors cells by level", () => {
    const { container } = setup(ready);
    const cls = (i: number) => cells(container)[i].className;
    expect(cls(0)).toContain("--graph-0"); // 0
    expect(cls(2)).toContain("--graph-1"); // 2
    expect(cls(5)).toContain("--graph-2"); // 5
    expect(cls(9)).toContain("--graph-3"); // 9
    expect(cls(10)).toContain("--graph-4"); // 10
  });
});

describe("loading", () => {
  it("is busy, final-size, inert and keeps the footer row", () => {
    const { container } = setup({ status: "loading" });
    expect(container.querySelector('[role="group"]')!.getAttribute("aria-busy")).toBe("true");
    expect(container.querySelectorAll("button")).toHaveLength(8 * 7);
    expect(container.querySelectorAll("button:not([disabled])")).toHaveLength(0);
    expect(container.querySelectorAll('button[tabindex="0"]')).toHaveLength(0);
    expect(container.textContent).toContain("Loading contributions");
  });
});

describe("failure and empty year", () => {
  it.each([
    ["error", { status: "error" } as ContributionsState],
    [
      "empty",
      { status: "ready", data: { total: 0, weeks: [], fetchedAt: "now" } } as ContributionsState,
    ],
  ])("%s shows the message and the GitHub link", (_, state) => {
    const { container } = setup(state);
    expect(container.textContent).toContain("Contribution data is unavailable right now.");
    const link = screen.getByRole("link", { name: /See activity on GitHub/ });
    expect(link.getAttribute("href")).toBe("https://github.com/cliffordvillanoy");
    expect(container.querySelector("button")).toBeNull();
  });
});

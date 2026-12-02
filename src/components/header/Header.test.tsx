import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { stubBrowser } from "@/test-utils";

let browser: ReturnType<typeof stubBrowser>;

beforeEach(() => {
  browser = stubBrowser();
  document.documentElement.dataset.theme = "light";
  history.replaceState(null, "", "/");
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
  localStorage.clear();
  document.title = "";
});

const intersect = (id: string) =>
  act(() => browser.io!([{ isIntersecting: true, target: document.getElementById(id)! }]));

describe("theme toggle", () => {
  it("label names the target theme and flips on click, and the choice is stored", () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: "Switch to dark theme" });
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("cmv-theme")).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light theme" })).toBeTruthy();
  });

  it("still switches for the session when storage is blocked", () => {
    vi.stubGlobal("localStorage", {
      setItem: () => {
        throw new Error("blocked");
      },
    });
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});

describe("mobile menu", () => {
  it("opens with focus on the first link, Esc closes and returns focus to the button", () => {
    render(<App />);
    const button = screen.getByRole("button", { name: "Open menu" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.getAttribute("aria-controls")).toBe("menu");
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(button.getAttribute("aria-label")).toBe("Close menu");
    expect(document.activeElement).toBe(document.querySelector("#menu a"));
    fireEvent.keyDown(window, { key: "Escape" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("closes when a link is tapped", () => {
    render(<App />);
    const button = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(button);
    fireEvent.click(document.querySelector("#menu a")!);
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("section tracking", () => {
  it("has a labelled primary nav", () => {
    render(<App />);
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeTruthy();
  });

  it('starts at "CMV" with no current link', () => {
    render(<App />);
    expect(document.title).toBe("CMV");
    expect(document.querySelector("[aria-current]")).toBeNull();
  });

  it("marks the section in view current and sets the tab title", () => {
    render(<App />);
    intersect("projects");
    expect(document.title).toBe("CMV | Projects");
    const current = document.querySelectorAll('nav [aria-current="true"]');
    expect(current).toHaveLength(1);
    expect(current[0].textContent).toBe("Projects");
  });

  it("falls back to the previous section, then the top, when scrolling up past one", () => {
    render(<App />);
    intersect("projects");
    const leave = (id: string) =>
      act(() =>
        browser.io!([
          {
            isIntersecting: false,
            target: document.getElementById(id)!,
            boundingClientRect: { top: 500 } as DOMRectReadOnly,
          },
        ]),
      );
    leave("projects");
    expect(document.title).toBe("CMV | Role");
    leave("role");
    expect(document.title).toBe("CMV");
  });

  it("click: scrolls, sets hash, focuses the section, holds current until a manual scroll", () => {
    render(<App />);
    fireEvent.click(screen.getAllByText("About")[0]);
    expect(scrollTo).toHaveBeenCalled();
    expect(location.hash).toBe("#about");
    expect(document.activeElement).toBe(document.getElementById("about"));
    expect(document.title).toBe("CMV | About");
    intersect("role"); // ignored while the click holds
    expect(document.title).toBe("CMV | About");
    fireEvent.wheel(window);
    intersect("role");
    expect(document.title).toBe("CMV | Role");
  });

  it("wordmark returns to the top and clears the hash", () => {
    render(<App />);
    fireEvent.click(screen.getAllByText("About")[0]);
    fireEvent.click(screen.getByText("CMV"));
    expect(location.hash).toBe("");
    expect(document.title).toBe("CMV");
  });

  it("deep link on load lands on the section", () => {
    history.replaceState(null, "", "/#projects");
    render(<App />);
    expect(document.title).toBe("CMV | Projects");
    expect(scrollTo).toHaveBeenCalled();
  });

  it("ignores a link whose section is missing", () => {
    render(<App />);
    document.getElementById("about")!.remove();
    fireEvent.click(screen.getAllByText("About")[0]);
    expect(document.title).toBe("CMV");
  });
});

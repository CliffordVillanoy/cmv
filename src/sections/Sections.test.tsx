import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import CertificationCard from "@/components/CertificationCard";
import { initials } from "@/lib/initials";
import { site } from "@/content/site";
import { stubBrowser } from "@/test-utils";

beforeEach(() => {
  stubBrowser();
  document.documentElement.dataset.theme = "light";
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
});

describe("CertificationCard", () => {
  const base = {
    title: "Some Cert",
    provider: "Acme Corp Ltd",
    verifyUrl: "https://example.com/v",
  };

  it("verify opens a new tab safely with hidden context text", () => {
    render(<CertificationCard item={base} index={0} />);
    const a = screen.getByRole("link", { name: /Verify/ });
    expect(a.getAttribute("href")).toBe(base.verifyUrl);
    expect(a.getAttribute("target")).toBe("_blank");
    expect(a.getAttribute("rel")).toBe("noopener noreferrer");
    expect(a.textContent).toContain("Some Cert certificate, opens in a new tab");
  });

  it("shows provider initials when the logo is missing", () => {
    render(<CertificationCard item={base} index={0} />);
    expect(screen.getByText("AC")).toBeTruthy();
    expect(initials("Credly by Pearson")).toBe("CB");
  });

  it("renders a real logo when the key exists", () => {
    const { container } = render(<CertificationCard item={{ ...base, logo: "aws" }} index={0} />);
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("disabled state: aria-disabled and no navigation target", () => {
    render(<CertificationCard item={{ ...base, verifyUrl: null }} index={0} />);
    const v = screen.getByText("Verify");
    expect(v.getAttribute("aria-disabled")).toBe("true");
    expect(v.getAttribute("href")).toBeNull();
  });
});

describe("page content", () => {
  it("heading order has no skips: h1, then h2 sections, h3 under Role", () => {
    const { container } = render(<App />);
    const levels = [...container.querySelectorAll("h1,h2,h3")].map((h) => Number(h.tagName[1]));
    expect(levels[0]).toBe(1);
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    levels.forEach((l, i) => i > 0 && expect(l - levels[i - 1]).toBeLessThanOrEqual(1));
    expect([...container.querySelectorAll("h2,h3")].map((h) => h.textContent)).toEqual([
      "Role",
      "Experience",
      "Certifications",
      "Projects",
      "FlakeLens (opens in a new tab)",
      "Cura Playwright Automation Framework",
      "QAEOps",
      "Prodctv",
      "About",
      "Contact",
    ]);
  });

  it("hero: no buttons, portrait has alt, dimensions set", () => {
    const { container } = render(<App />);
    const hero = container.querySelector("#top")!;
    expect(hero.querySelector("button, a")).toBeNull();
    const img = hero.querySelector("img")!;
    expect(img.getAttribute("alt")).toBe(site.hero.portraitAlt);
    expect(img.getAttribute("width")).toBe("720");
  });

  it("renders every certification and experience entry; tiles carry names", () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll("#role > div > ul:last-of-type > li")).toHaveLength(12);
    // 3 experience rows + FlakeLens + Cura.
    expect(container.querySelectorAll('[aria-label="Tech stack"]')).toHaveLength(5);
    expect(container.querySelector('li[title="Playwright"] .sr-only')?.textContent).toBe(
      "Playwright",
    );
  });

  it("experience timeline: one current row, no row borders, current role reads as text", () => {
    const { container } = render(<App />);
    const rows = [...container.querySelectorAll("#role li[data-current]")].filter((li) =>
      li.className.includes("grid-cols-[11rem_1fr]"),
    );
    expect(rows).toHaveLength(3);
    expect(rows.filter((r) => r.getAttribute("data-current") === "true")).toHaveLength(1);
    expect(rows[0].getAttribute("data-current")).toBe("true");
    expect(rows[0].textContent).toContain("2024 to present");
    for (const r of rows)
      expect(r.className).not.toMatch(/(^|\s)(border-t|border-b|last:border-b)/);
  });

  it("contact: LinkedIn is the only link, no mailto anywhere", () => {
    const { container } = render(<App />);
    const links = container.querySelectorAll("#contact a");
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute("href")).toBe("https://www.linkedin.com/in/clffmv/");
    expect(links[0].getAttribute("target")).toBe("_blank");
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
  });

  it("footer is centered text", () => {
    const { container } = render(<App />);
    expect(container.querySelector("footer")!.textContent).toBe("CMV © 2026");
  });
});

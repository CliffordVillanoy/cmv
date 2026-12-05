import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import BusinessCard from "@/components/BusinessCard";
import { site } from "@/content/site";
import { stubBrowser } from "@/test-utils";

beforeEach(() => {
  stubBrowser();
  document.documentElement.dataset.theme = "light";
  history.replaceState(null, "", "/");
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

const enter = () =>
  fireEvent.click(screen.getByRole("button", { name: "Switch to business mode" }));
const leave = () =>
  fireEvent.click(screen.getByRole("button", { name: "Switch to portfolio mode" }));
const front = () => screen.getByRole("button", { name: "Flip the card to show contact details" });
const flipBack = () => screen.getByRole("button", { name: "Flip the card back to the front" });
const faces = (c: HTMLElement) => ({
  front: c.querySelector(".bc-front") as HTMLElement,
  back: c.querySelector(".bc-back") as HTMLElement,
});
const side = (c: HTMLElement) => c.querySelector(".bc")!.getAttribute("data-side");

describe("business button", () => {
  it("sits left of the theme button; label and tooltip follow the mode; no aria-pressed", () => {
    render(<App />);
    const biz = screen.getByRole("button", { name: "Switch to business mode" });
    const theme = screen.getByRole("button", { name: /Switch to (dark|light) theme/ });
    expect(biz.compareDocumentPosition(theme) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(biz.getAttribute("data-tip")).toBe("Business mode");
    expect(biz.hasAttribute("aria-pressed")).toBe(false);
    fireEvent.click(biz);
    const back = screen.getByRole("button", { name: "Switch to portfolio mode" });
    expect(back.getAttribute("data-tip")).toBe("Portfolio mode");
  });

  it("opens the portfolio on every load and writes no storage or URL flag", () => {
    history.replaceState(null, "", "/?mode=business");
    localStorage.setItem("mode", "business");
    const { container } = render(<App />);
    expect(container.querySelector("#top")).not.toBeNull();
    expect(container.querySelector(".bc")).toBeNull();
    enter();
    fireEvent.click(front());
    expect(Object.keys(localStorage)).toEqual(["mode"]);
    expect(location.search).toBe("?mode=business");
  });
});

describe("mode switch", () => {
  it("shows only the header buttons and the card, then restores the portfolio at the top", () => {
    const { container } = render(<App />);
    enter();
    expect(container.querySelector(".bc")).not.toBeNull();
    for (const id of ["top", "role", "projects", "about", "contact"])
      expect(container.querySelector(`#${id}`)).toBeNull();
    expect(container.querySelector("footer")).toBeNull();
    expect(screen.queryByRole("link", { name: "Role" })).toBeNull();
    expect(screen.queryByRole("link", { name: "CMV" })).toBeNull();
    expect(screen.queryByRole("button", { name: /menu/i })).toBeNull();
    expect(container.querySelectorAll("header button")).toHaveLength(2);

    (scrollTo as ReturnType<typeof vi.fn>).mockClear();
    leave();
    expect(container.querySelector("#top")).not.toBeNull();
    expect(container.querySelector(".bc")).toBeNull();
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });

  it("focus stays on the business button, and an open mobile menu closes on entering", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const biz = screen.getByRole("button", { name: "Switch to business mode" });
    biz.focus();
    fireEvent.click(biz);
    const back = screen.getByRole("button", { name: "Switch to portfolio mode" });
    expect(document.activeElement).toBe(back);
    fireEvent.click(back);
    expect(screen.queryByRole("button", { name: "Close menu" })).toBeNull();
    expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();
  });

  it("returning resets the card to the front", () => {
    const { container } = render(<App />);
    enter();
    fireEvent.click(front());
    expect(side(container)).toBe("back");
    leave();
    enter();
    expect(side(container)).toBe("front");
  });

  it("section links still work after a round trip", () => {
    render(<App />);
    enter();
    leave();
    fireEvent.click(screen.getAllByRole("link", { name: "Projects" })[0]);
    expect(screen.getAllByRole("link", { name: "Projects" })[0].getAttribute("aria-current")).toBe(
      "true",
    );
  });
});

describe("card faces", () => {
  it("front shows the CMV mark, header, sub header, portrait and flip icon only", () => {
    const { container } = render(<BusinessCard />);
    const f = faces(container).front;
    expect(f.querySelector("h1")!.textContent).toBe(site.hero.headline);
    expect(f.textContent).toContain(site.hero.tagline);
    expect(f.textContent).not.toContain(site.hero.intro);
    expect(f.textContent).not.toContain(site.hero.closing);
    const img = f.querySelector("img")!;
    expect(img.getAttribute("alt")).toBe(site.hero.portraitAlt);
    expect(img.getAttribute("width")).toBe("720");
    expect(img.getAttribute("height")).toBe("720");
    expect(f.querySelector(".bc-chip svg")).not.toBeNull();
  });

  it("back shows role line, contact line, badge, one LinkedIn link and the flip button", () => {
    const { container } = render(<BusinessCard />);
    const b = faces(container).back;
    expect(b.textContent).toContain(site.business.role);
    expect(b.querySelector("h2")!.textContent).toBe(site.business.contactLine);
    const img = b.querySelector("img")!;
    expect(img.getAttribute("alt")).toBe(site.business.badge!.alt);
    expect(img.getAttribute("width")).toBe("525");
    expect(img.getAttribute("height")).toBe("530");
    const links = b.querySelectorAll("a");
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute("href")).toBe(site.contact.linkUrl);
    expect(links[0].getAttribute("target")).toBe("_blank");
    expect(links[0].getAttribute("rel")).toBe("noopener noreferrer");
    expect(links[0].textContent?.trim()).toBe(`${site.business.linkLabel} (opens in a new tab)`);
    expect(links[0].className).not.toContain("underline");
    expect(flipBack()).toBeTruthy();
  });

  it("without a badge no image renders", () => {
    const badge = site.business.badge;
    site.business.badge = undefined;
    const { container } = render(<BusinessCard />);
    expect(faces(container).back.querySelector("img")).toBeNull();
    site.business.badge = badge;
  });
});

describe("flip", () => {
  it("front click flips; the hidden face is inert and focus moves to the back button", () => {
    const { container } = render(<BusinessCard />);
    const { front: f, back: b } = faces(container);
    expect(side(container)).toBe("front");
    expect(b.hasAttribute("inert")).toBe(true);
    expect(f.hasAttribute("inert")).toBe(false);
    fireEvent.click(front());
    expect(side(container)).toBe("back");
    expect(f.hasAttribute("inert")).toBe(true);
    expect(b.hasAttribute("inert")).toBe(false);
    expect(document.activeElement).toBe(flipBack());
  });

  it("the front is a real button, so Enter and Space flip it natively", () => {
    render(<BusinessCard />);
    expect(front().tagName).toBe("BUTTON");
    expect(front().getAttribute("type")).toBe("button");
  });

  it("back: the flip button, a click on the card, and Esc each flip to the front and move focus", () => {
    const { container } = render(<BusinessCard />);
    const frontBtn = front();

    fireEvent.click(frontBtn);
    fireEvent.click(flipBack());
    expect(side(container)).toBe("front");
    expect(document.activeElement).toBe(frontBtn);

    fireEvent.click(frontBtn);
    fireEvent.click(faces(container).back.querySelector("h2")!);
    expect(side(container)).toBe("front");

    fireEvent.click(frontBtn);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(side(container)).toBe("front");
    expect(document.activeElement).toBe(frontBtn);
  });

  it("Esc on the front does nothing", () => {
    const { container } = render(<BusinessCard />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(side(container)).toBe("front");
  });

  it("a click on the LinkedIn link does not flip the card", () => {
    const { container } = render(<BusinessCard />);
    fireEvent.click(front());
    const link = faces(container).back.querySelector("a")!;
    link.addEventListener("click", (e) => e.preventDefault());
    fireEvent.click(link);
    expect(side(container)).toBe("back");
  });

  it("survives rapid repeated flips", () => {
    const { container } = render(<BusinessCard />);
    for (let i = 0; i < 5; i++) {
      act(() => {
        fireEvent.click(side(container) === "front" ? front() : flipBack());
      });
    }
    expect(side(container)).toBe("back");
    expect(faces(container).front.hasAttribute("inert")).toBe(true);
  });

  it("switching theme while flipped keeps the side", () => {
    const { container } = render(<App />);
    enter();
    fireEvent.click(front());
    fireEvent.click(screen.getByRole("button", { name: /Switch to (dark|light) theme/ }));
    expect(side(container)).toBe("back");
  });
});

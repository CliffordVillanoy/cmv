import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getStoredTheme, resolveTheme, setTheme, type Theme } from "./theme";

const cases: [string | null, boolean, Theme][] = [
  ["light", true, "light"], // stored wins over system
  ["dark", false, "dark"],
  [null, true, "dark"], // first visit follows system
  [null, false, "light"],
  ["purple", true, "dark"], // unknown stored value ignored
  ["", false, "light"],
];

afterEach(() => {
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
});

function blockStorage() {
  const blocked = () => {
    throw new Error("blocked");
  };
  vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
}

describe("resolveTheme", () => {
  it.each(cases)("stored=%s systemDark=%s -> %s", (stored, systemDark, expected) => {
    expect(resolveTheme(stored, systemDark)).toBe(expected);
  });
});

describe("storage access", () => {
  it("getStoredTheme returns null when storage throws", () => {
    blockStorage();
    expect(getStoredTheme()).toBeNull();
  });
  it("setTheme still applies the theme when storage throws", () => {
    blockStorage();
    setTheme("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
  it("setTheme stores the choice", () => {
    setTheme("light");
    expect(getStoredTheme()).toBe("light");
  });
});

// The pre-paint script in index.html must agree with resolveTheme.
describe("inline pre-paint script", () => {
  const script = /<script>([\s\S]*?)<\/script>/.exec(readFileSync("index.html", "utf8"))![1];

  function run(stored: string | null, systemDark: boolean, blocked = false) {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        if (blocked) throw new Error("blocked");
        return stored;
      },
    });
    vi.stubGlobal("matchMedia", () => ({ matches: systemDark }));
    new Function(script)();
    return document.documentElement.dataset.theme;
  }

  it.each(cases)("stored=%s systemDark=%s -> %s", (stored, systemDark, expected) => {
    expect(run(stored, systemDark)).toBe(expected);
  });
  it("falls back to system theme when storage throws", () => {
    expect(run(null, true, true)).toBe("dark");
    expect(run(null, false, true)).toBe("light");
  });
});

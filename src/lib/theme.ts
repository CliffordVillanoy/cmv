export type Theme = "light" | "dark";

export const THEME_KEY = "cmv-theme";

/** Stored value wins; anything else (null, junk) falls back to the system theme. */
export function resolveTheme(stored: string | null, systemDark: boolean): Theme {
  if (stored === "light" || stored === "dark") return stored;
  return systemDark ? "dark" : "light";
}

export function getStoredTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null; // storage blocked
  }
}

/** Applies the theme and remembers it. Storage failure must not break the toggle. */
export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* page works without storage */
  }
}

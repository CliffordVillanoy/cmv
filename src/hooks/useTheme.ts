import { useCallback, useState } from "react";
import { resolveTheme, setTheme, type Theme } from "@/lib/theme";

export function useTheme() {
  // index.html sets data-theme before paint; the fallback only matters where that script did not run.
  const [theme, set] = useState<Theme>(() =>
    resolveTheme(
      document.documentElement.dataset.theme ?? null,
      matchMedia("(prefers-color-scheme: dark)").matches,
    ),
  );
  const toggle = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    set(next);
  }, [theme]);
  return { theme, toggle };
}

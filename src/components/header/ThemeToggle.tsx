import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { iconButton } from "./styles";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const Icon = theme === "dark" ? Moon : Sun;
  return (
    <button
      type="button"
      className={iconButton}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      onClick={toggle}
    >
      <Icon aria-hidden="true" className="size-(--icon-size)" />
    </button>
  );
}

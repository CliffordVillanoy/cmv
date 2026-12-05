import { IdCard } from "lucide-react";
import { iconButton } from "./styles";

// Same pattern as ThemeToggle (label names the target, no aria-pressed). The icon never changes;
// accent colour shows the mode is on. The tooltip is the name for sighted users (hover and keyboard focus).
const tooltip =
  "after:pointer-events-none after:absolute after:top-[calc(100%+6px)] after:right-0 after:-translate-y-0.5 after:rounded-sm after:bg-(--color-tooltip-bg) after:px-3 after:py-2 after:text-(length:--fs-xs) after:font-semibold after:whitespace-nowrap after:text-(color:--color-tooltip-text) after:opacity-0 after:shadow-(shadow:--shadow-tooltip) after:transition-[opacity,transform] after:duration-(--dur-fast) after:ease-(--ease) after:content-[attr(data-tip)] hover:after:translate-y-0 hover:after:opacity-100 focus-visible:after:translate-y-0 focus-visible:after:opacity-100";

export default function BusinessToggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className={`${iconButton} relative transition-colors hover:text-primary data-[on=true]:text-primary ${tooltip}`}
      data-on={on}
      data-tip={on ? "Portfolio mode" : "Business mode"}
      aria-label={on ? "Switch to portfolio mode" : "Switch to business mode"}
      onClick={onToggle}
    >
      <IdCard aria-hidden="true" className="size-(--icon-size)" />
    </button>
  );
}

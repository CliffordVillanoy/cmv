import type { TechItem } from "@/content/site";
import { techLogos } from "@/lib/logos";
import { cn } from "@/lib/utils";
import InlineSvg from "./InlineSvg";

type Size = "md" | "sm";

// md: 44px tile, 24px logo (Experience). sm: 32px tile, 18px logo (project cells).
const sizes: Record<Size, { tile: string; logo: string }> = {
  md: { tile: "size-11", logo: "size-6" },
  sm: { tile: "size-8", logo: "size-[18px]" },
};

export function TechTile({ name, icon, size = "md" }: TechItem & { size?: Size }) {
  return (
    <li
      title={name}
      className={cn(
        "grid place-items-center rounded-[30%] border border-border bg-card shadow-(shadow:--shadow-sm) supports-[corner-shape:squircle]:rounded-[14px] supports-[corner-shape:squircle]:[corner-shape:squircle]",
        sizes[size].tile,
      )}
    >
      <InlineSvg
        svg={techLogos[icon] ?? ""}
        className={cn("[&>svg]:size-full", sizes[size].logo)}
      />
      <span className="sr-only">{name}</span>
    </li>
  );
}

export default function TechStack({ items, size }: { items: TechItem[]; size?: Size }) {
  return (
    <ul aria-label="Tech stack" className="flex flex-wrap gap-[6px]">
      {items.map((t) => (
        <TechTile key={t.name} {...t} size={size} />
      ))}
    </ul>
  );
}

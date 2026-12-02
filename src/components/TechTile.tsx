import type { TechItem } from "@/content/site";
import { techLogos } from "@/lib/logos";
import InlineSvg from "./InlineSvg";

export default function TechTile({ name, icon }: TechItem) {
  return (
    <li
      title={name}
      className="grid size-11 place-items-center rounded-[30%] border border-border bg-card shadow-(shadow:--shadow-sm) supports-[corner-shape:squircle]:rounded-[14px] supports-[corner-shape:squircle]:[corner-shape:squircle]"
    >
      <InlineSvg svg={techLogos[icon] ?? ""} className="size-6 [&>svg]:size-full" />
      <span className="sr-only">{name}</span>
    </li>
  );
}

import type { Experience } from "@/content/site";
import Reveal from "./Reveal";
import TechTile from "./TechTile";

export default function ExperienceRow({ item, index }: { item: Experience; index: number }) {
  return (
    <Reveal
      as="li"
      index={index}
      className="grid grid-cols-[11rem_1fr] gap-(--space-4) border-t border-border py-(--space-4) last:border-b max-[640px]:grid-cols-1 max-[640px]:gap-1"
    >
      <span className="pt-0.5 font-semibold tabular-nums text-muted-foreground">{item.years}</span>
      <div>
        <p className="text-(length:--fs-md) font-semibold tracking-(--tracking-heading)">
          {item.role}
        </p>
        <p className="mt-1 mb-(--space-2) text-muted-foreground">{item.organization}</p>
        <ul aria-label="Tech stack" className="flex flex-wrap gap-[6px]">
          {item.tech.map((t) => (
            <TechTile key={t.name} {...t} />
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

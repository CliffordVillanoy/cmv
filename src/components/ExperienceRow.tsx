import type { Experience } from "@/content/site";
import Reveal from "./Reveal";
import TechStack from "./TechTile";

// Timeline node (pseudo-element, so it is decorative): hollow ring for past roles, filled for the current one.
const node =
  "before:absolute before:top-[calc(var(--space-3)+6px)] before:left-[calc(var(--space-5)*-1+2px)] before:size-3 before:rounded-full before:bg-background before:shadow-[0_0_0_4px_var(--background),inset_0_0_0_2px_var(--muted-foreground)]";
const nodeCurrent =
  "data-[current=true]:before:bg-primary data-[current=true]:before:shadow-[0_0_0_4px_var(--background)]";

export default function ExperienceRow({ item, index }: { item: Experience; index: number }) {
  return (
    <Reveal
      as="li"
      index={index}
      data-current={item.current === true}
      className={`relative grid grid-cols-[11rem_1fr] gap-(--space-4) py-(--space-3) max-[640px]:grid-cols-1 max-[640px]:gap-1 ${node} ${nodeCurrent}`}
    >
      <span className="pt-0.5 font-semibold tabular-nums text-muted-foreground">{item.years}</span>
      <div>
        <p className="text-(length:--fs-md) font-semibold tracking-(--tracking-heading)">
          {item.role}
        </p>
        <p className="mt-1 mb-(--space-2) text-muted-foreground">{item.organization}</p>
        <TechStack items={item.tech} />
      </div>
    </Reveal>
  );
}

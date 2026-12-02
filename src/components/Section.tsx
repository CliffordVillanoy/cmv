import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface Props {
  id: string;
  title: string;
  children: ReactNode;
}

/** Shared section frame: padded block, content-width wrapper and the h2 title. */
export default function Section({ id, title, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="section py-(--section-pad) [.section+&]:pt-0"
    >
      <div className="wrap">
        <Reveal
          as="h2"
          className="mb-(--space-5) text-(length:--fs-xl) font-bold tracking-(--tracking-heading)"
        >
          <span id={`${id}-h`}>{title}</span>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

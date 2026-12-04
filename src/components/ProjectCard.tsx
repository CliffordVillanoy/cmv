import type { Project } from "@/content/site";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import TechStack from "./TechTile";

// Link covers the head row only: ::after stretches over it, the focus ring is drawn on that box.
const link =
  "text-inherit no-underline transition-colors duration-(--dur-fast) ease-(--ease) hover:text-primary after:absolute after:inset-0 after:rounded-md focus-visible:outline-none focus-visible:after:[outline:var(--focus-ring)] focus-visible:after:[outline-offset:var(--focus-offset)]";

function Item({ project, lead }: { project: Project; lead: boolean }) {
  const { name, status, description, url, tech, image } = project;
  return (
    <div
      className={cn(
        "grid content-start gap-(--space-2)",
        image &&
          "grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-(--space-4) max-[720px]:grid-cols-1",
      )}
    >
      <div className="grid content-center gap-(--space-2)">
        <div className="relative flex items-baseline justify-between gap-(--space-2)">
          <h3
            className={cn(
              "font-semibold tracking-(--tracking-heading) [overflow-wrap:anywhere]",
              lead ? "text-(length:--fs-lg)" : "text-(length:--fs-md)",
            )}
          >
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className={link}>
                {name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              name
            )}
          </h3>
          <span
            className={cn(
              "shrink-0 text-(length:--fs-xs) leading-[1.6] font-semibold whitespace-nowrap",
              status === "Ongoing" ? "text-primary" : "text-muted-foreground",
            )}
          >
            {status}
          </span>
        </div>
        <p className="text-(length:--fs-sm) text-muted-foreground">{description}</p>
        {tech && <TechStack items={tech} size="sm" />}
      </div>
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          className="block h-auto w-full rounded-md border border-border max-[720px]:order-first"
        />
      )}
    </div>
  );
}

// One bento cell. One project = article; several = one cell split by 1px dividers (Coming soon).
export default function ProjectCard({ projects, index }: { projects: Project[]; index: number }) {
  const group = projects.length > 1;
  const lead = !group && projects[0]?.image !== undefined;
  return (
    <Reveal
      as={group ? "div" : "article"}
      index={index}
      className={cn(
        "grid rounded-lg border border-border bg-card p-(--space-4) shadow-(shadow:--shadow-sm)",
        lead && "col-span-full",
        group &&
          "auto-rows-fr gap-(--space-3) [&>*+*]:border-t [&>*+*]:border-border [&>*+*]:pt-(--space-3)",
      )}
    >
      {projects.map((p) => (
        <Item key={p.name} project={p} lead={lead} />
      ))}
    </Reveal>
  );
}

import type { Project } from "@/content/site";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { name, status, description, url } = project;
  return (
    <Reveal
      as="article"
      index={index}
      className="grid gap-1 rounded-lg border border-border bg-card px-(--space-3) py-(--space-2) shadow-(shadow:--shadow-sm) max-[640px]:p-(--space-3)"
    >
      <div className="flex items-start justify-between gap-(--space-2) max-[640px]:flex-col-reverse max-[640px]:gap-1">
        <h3 className="text-(length:--fs-md) font-semibold tracking-(--tracking-heading) [overflow-wrap:anywhere]">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-inherit no-underline transition-colors duration-(--dur-fast) ease-(--ease) hover:text-primary"
            >
              {name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            name
          )}
        </h3>
        <span
          className={cn(
            "shrink-0 text-(length:--fs-xs) leading-[1.6] font-semibold",
            status === "Ongoing" ? "text-primary" : "text-muted-foreground",
          )}
        >
          {status}
        </span>
      </div>
      <p className="text-muted-foreground">{description}</p>
    </Reveal>
  );
}

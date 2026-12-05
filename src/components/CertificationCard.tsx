import type { Certification } from "@/content/site";
import { initials } from "@/lib/initials";
import { providerLogos } from "@/lib/logos";
import { cn } from "@/lib/utils";
import InlineSvg from "./InlineSvg";
import Reveal from "./Reveal";

const verify =
  "mt-auto inline-flex min-h-8 items-center rounded-md border border-primary px-4 text-(length:--fs-xs) leading-none font-semibold text-primary no-underline transition-[background-color,color,transform] duration-(--dur-fast) ease-(--ease)";

export default function CertificationCard({ item, index }: { item: Certification; index: number }) {
  const logo = item.logo ? providerLogos[item.logo] : undefined;
  return (
    <Reveal as="li" index={index}>
      <div className="flex h-full flex-col items-center gap-1 rounded-lg border border-border bg-card p-(--space-2) text-center shadow-(shadow:--shadow-sm) transition-[transform,box-shadow] duration-(--dur-base) ease-(--ease) hover:-translate-y-0.5 hover:shadow-(shadow:--shadow-md)">
        <span className="mb-1 grid size-9 place-items-center overflow-hidden rounded-md border border-border bg-background">
          {logo ? (
            <InlineSvg
              svg={logo}
              className={cn(
                "grid place-items-center [&>svg]:size-full",
                item.logo === "astqb"
                  ? "size-full [&>svg]:[clip-path:circle(50%)]" // seal image has an opaque light square: clip it to the circle so the tile shows through
                  : "size-[22px]",
              )}
            />
          ) : (
            <span
              aria-hidden="true"
              className="text-(length:--fs-xs) font-bold tracking-[0.04em] text-muted-foreground"
            >
              {initials(item.provider)}
            </span>
          )}
        </span>
        <p className="text-(length:--fs-sm) leading-[1.3] font-semibold tracking-(--tracking-heading) [overflow-wrap:anywhere]">
          {item.title}
        </p>
        <p className="mb-(--space-1) text-(length:--fs-xs) text-muted-foreground">
          {item.provider}
        </p>
        {item.verifyUrl ? (
          <a
            href={item.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              verify,
              "hover:bg-primary hover:text-primary-foreground active:scale-[0.97]",
            )}
          >
            Verify
            <span className="sr-only"> {item.title} certificate, opens in a new tab</span>
          </a>
        ) : (
          <span
            role="link"
            aria-disabled="true"
            className={cn(
              verify,
              "cursor-not-allowed border-muted-foreground text-muted-foreground opacity-80",
            )}
          >
            Verify
          </span>
        )}
      </div>
    </Reveal>
  );
}

import type { CSSProperties } from "react";
import portrait from "@/assets/images/portrait.webp";
import { site } from "@/content/site";

const line = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const { headline, tagline, intro, closing, portraitAlt } = site.hero;
  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="wrap relative grid min-h-[min(820px,calc(100svh-var(--nav-height)))] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-(--space-5) pt-(--space-7) pb-(--space-6) max-[760px]:grid-cols-1 max-[760px]:justify-items-start max-[760px]:gap-y-(--space-4)"
    >
      <div className="min-w-0">
        <h1
          id="hero-name"
          style={line(0)}
          className="hero-line mb-(--space-3) text-(length:--fs-hero) leading-(--lh-tight) font-bold tracking-(--tracking-hero) whitespace-nowrap"
        >
          {headline}
        </h1>
        <p
          style={line(1)}
          className="hero-line mb-(--space-2) text-[1.375rem] font-semibold tracking-(--tracking-heading) text-primary"
        >
          {tagline}
        </p>
        <p
          style={line(2)}
          className="hero-line mb-(--space-2) max-w-[52ch] hyphens-auto text-justify text-muted-foreground"
        >
          {intro}
        </p>
        <p style={line(3)} className="hero-line max-w-[52ch] text-muted-foreground">
          {closing}
        </p>
      </div>
      <img
        src={portrait}
        alt={portraitAlt}
        width={720}
        height={720}
        fetchPriority="high"
        style={line(2)}
        className="hero-line block h-auto w-[clamp(16rem,42vw,34rem)] max-[760px]:w-[min(18rem,80%)] max-[760px]:justify-self-center min-[1100px]:-mr-16"
      />
    </section>
  );
}

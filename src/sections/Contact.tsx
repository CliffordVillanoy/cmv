import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { sections } from "@/config/sections";
import { site } from "@/content/site";

export default function Contact() {
  const { before, linkLabel, linkUrl, after } = site.contact;
  return (
    <Section id="contact" title={sections[3].label}>
      <Reveal as="p" className="max-w-(--measure) text-(length:--fs-md) text-muted-foreground">
        {before}
        <a
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline decoration-1 underline-offset-[0.25em] hover:decoration-2"
        >
          {linkLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        {after}
      </Reveal>
    </Section>
  );
}

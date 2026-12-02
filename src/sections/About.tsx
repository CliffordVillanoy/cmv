import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { sections } from "@/config/sections";
import { site } from "@/content/site";

export default function About() {
  return (
    <Section id="about" title={sections[2].label}>
      <Reveal as="p" className="max-w-(--measure) text-(length:--fs-md) leading-[1.7]">
        {site.about}
      </Reveal>
    </Section>
  );
}

import CertificationCard from "@/components/CertificationCard";
import ExperienceRow from "@/components/ExperienceRow";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { sections } from "@/config/sections";
import { site } from "@/content/site";

const subTitle = "mb-(--space-3) text-(length:--fs-lg) font-semibold tracking-(--tracking-heading)";

export default function Role() {
  return (
    <Section id="role" title={sections[0].label}>
      <Reveal as="h3" className={subTitle}>
        Experience
      </Reveal>
      <ul className="mb-(--space-7)">
        {site.experience.map((item, i) => (
          <ExperienceRow key={item.organization + item.role} item={item} index={i} />
        ))}
      </ul>
      <Reveal as="h3" className={subTitle}>
        Certifications
      </Reveal>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] gap-(--space-2)">
        {site.certifications.map((item, i) => (
          <CertificationCard key={item.title} item={item} index={i} />
        ))}
      </ul>
    </Section>
  );
}

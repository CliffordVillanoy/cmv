import ContributionGraph from "@/components/ContributionGraph";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { sections } from "@/config/sections";
import { site } from "@/content/site";
import { useContributions } from "@/hooks/useContributions";

export default function Projects() {
  const contributions = useContributions();
  return (
    <Section id="projects" title={sections[1].label}>
      <ContributionGraph state={contributions} />
      <div className="mx-auto grid max-w-[52rem] gap-(--space-2)">
        {site.projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}

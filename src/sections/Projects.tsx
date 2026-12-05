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
      <div className="mx-auto grid max-w-[56rem] grid-cols-[repeat(2,minmax(0,1fr))] gap-(--space-3) max-[720px]:grid-cols-1">
        {site.projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
        <div className="grid grid-rows-2 gap-(--space-3)">
          {site.comingSoon.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={site.projects.length + i} />
          ))}
        </div>
      </div>
    </Section>
  );
}

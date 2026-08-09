import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-10">
      {items.map((project, i) => (
        <Reveal key={project.slug} delay={i * 60}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}

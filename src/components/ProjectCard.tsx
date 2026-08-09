import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/projects";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ProjectMeta } from "./ProjectMeta";

export function ProjectCard({ project }: { project: Project }) {
  const media = (
    <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_20px_40px_-28px_oklch(0.2_0.02_265_/_0.7)] transition duration-500 ease-out group-hover:-translate-y-1">
      <div className="overflow-hidden rounded-[1.75rem]">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
          <ImagePlaceholder
            src={project.imageSrc}
            alt={project.name}
            label={project.placeholder}
            ratio="16 / 9"
            className="rounded-[1.75rem] border-0"
          />
        </div>
      </div>
    </div>
  );

  const body = (
    <div className="space-y-5 p-6 md:p-8">
      <div className="flex flex-col gap-3">
        <span className="label-meta text-primary uppercase tracking-[0.3em]">
          {project.tags[0] ?? "Case study"}
        </span>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-3xl font-semibold tracking-tight">
            {project.name}
          </h3>
          <span className="label-meta text-muted-foreground">
            {project.year}
          </span>
        </div>
      </div>
      <p className="text-base leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
      <ProjectMeta items={project.tags.slice(1)} />
      <div className="mt-4">
        {project.href ? (
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            Read case study
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        ) : (
          <span className="text-sm font-medium text-muted-foreground">
            {project.status}
          </span>
        )}
      </div>
    </div>
  );

  const inner = (
    <>
      {media}
      {body}
    </>
  );

  if (project.href) {
    return (
      <article className="group rounded-[2rem] border border-border bg-card shadow-sm transition-transform duration-300 ease-out hover:-translate-y-1">
        <Link
          to={project.href}
          className="block rounded-[2rem] focus-visible:outline-offset-8"
          aria-label={`${project.name} case study`}
        >
          {inner}
        </Link>
      </article>
    );
  }

  return (
    <article className="rounded-[2rem] border border-border bg-card shadow-sm">
      {inner}
    </article>
  );
}

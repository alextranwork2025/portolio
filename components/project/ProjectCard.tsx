import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectMeta } from "@/components/project/ProjectMeta";
import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-neutral-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-700">
      <ProjectMeta project={project} />
      <h3 className="mt-5 font-serif text-2xl text-neutral-950 dark:text-neutral-50">
        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
      </h3>
      <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{project.description}</p>
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">Main challenge</p>
        <p className="mt-2 text-sm leading-6 text-neutral-700 dark:text-neutral-300">{project.challenge}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.deliverables.slice(0, 4).map((item) => (
          <Badge key={item}>{item}</Badge>
        ))}
      </div>
      <div className="mt-auto pt-6">
        <Button href={`/projects/${project.slug}`} variant="secondary" className="w-full">View case study</Button>
      </div>
    </article>
  );
}

import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/project/ProjectCard";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="Selected projects"
            title="Business systems shaped through clear analysis."
            description="A few examples of projects across education, ERP, and internal operations."
          />
          <Button href="/projects" variant="secondary">View My Work</Button>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

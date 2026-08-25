"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project/ProjectCard";
import { projectIndustries } from "@/data/projects";
import type { Project } from "@/types/content";
import { cn } from "@/lib/utils";

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("All");
  const visibleProjects = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.industry === active)),
    [active, projects],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by industry">
        {projectIndustries.map((industry) => (
          <button
            key={industry}
            type="button"
            onClick={() => setActive(industry)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
              active === industry
                ? "border-neutral-950 bg-neutral-950 text-white dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950"
                : "border-neutral-200 text-neutral-600 hover:border-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-50",
            )}
          >
            {industry}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

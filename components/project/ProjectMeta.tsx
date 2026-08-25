import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/types/content";

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>{project.industry}</Badge>
      <Badge>{project.role}</Badge>
      <Badge>{project.duration}</Badge>
    </div>
  );
}

import { Badge } from "@/components/ui/Badge";
import type { CaseStudy } from "@/types/content";

export function CaseStudyHeader({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <header className="max-w-4xl">
      <Badge>{caseStudy.category}</Badge>
      <h1 className="mt-5 font-serif text-4xl leading-tight text-neutral-950 dark:text-neutral-50 sm:text-5xl lg:text-6xl">
        {caseStudy.title}
      </h1>
      <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{caseStudy.summary}</p>
    </header>
  );
}

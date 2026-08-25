import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProcessDiagram } from "@/components/case-study/ProcessDiagram";
import { caseStudies } from "@/data/case-studies";

export function CaseStudiesSection() {
  return (
    <section className="border-y border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-neutral-950 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="How I think"
          title="From business problem to measurable impact."
          description="Case studies are where the reasoning is visible: context, root cause, trade-offs, requirements, and outcomes."
        />
        <div className="mt-10">
          <ProcessDiagram />
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {caseStudies.map((item) => (
            <article key={item.slug} className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800">
              <Badge>{item.category}</Badge>
              <h3 className="mt-5 font-serif text-2xl text-neutral-950 dark:text-neutral-50">
                <Link href={`/case-studies/${item.slug}`}>{item.title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{item.summary}</p>
              <div className="mt-6">
                <Button href={`/case-studies/${item.slug}`} variant="secondary">Read case study</Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

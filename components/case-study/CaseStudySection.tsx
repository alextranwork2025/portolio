import type { ReactNode } from "react";

export function CaseStudySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-neutral-200 py-8 dark:border-neutral-800 lg:grid-cols-[260px_1fr]">
      <h2 className="font-serif text-2xl text-neutral-950 dark:text-neutral-50">{title}</h2>
      <div className="text-base leading-8 text-neutral-600 dark:text-neutral-400">{children}</div>
    </section>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
};

export function SectionTitle({ eyebrow, title, description, className, as: Heading = "h2" }: SectionTitleProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{eyebrow}</p>
      ) : null}
      <Heading className="font-serif text-3xl leading-tight text-neutral-950 dark:text-neutral-50 sm:text-4xl lg:text-5xl">
        {title}
      </Heading>
      {description ? <p className="mt-4 text-base leading-8 text-neutral-600 dark:text-neutral-400 sm:text-lg">{description}</p> : null}
    </div>
  );
}

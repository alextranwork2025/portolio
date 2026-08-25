import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";
import { skillGroups } from "@/data/skills";

const icons = ["briefcase", "document", "layers", "chart", "message"] as const;

export function SkillsSection() {
  return (
    <section className="border-y border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-neutral-950 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="What I do"
          title="Capability across analysis, product, documentation, and systems."
          description="The value is not a list of tools. It is knowing when to use each method to move a problem forward."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.slice(0, 5).map((group, index) => (
            <article key={group.title} className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon name={icons[index]} />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-neutral-950 dark:text-neutral-50">{group.title}</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{group.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

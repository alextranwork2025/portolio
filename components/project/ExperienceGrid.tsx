import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { getExperience } from "@/data/experience";
import { label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function ExperienceGrid({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const l = (vi: string, en: string) => label(locale, vi, en);
  const work = getExperience(locale);
  return <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-5 md:grid-cols-2"}>
    {(compact ? work.slice(0, 2) : work).map(item => <article key={item.slug} className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6">
      <div className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name={item.icon}/></span><Badge>{item.domain}</Badge></div>
      <h3 className="mt-4 font-serif text-2xl leading-tight">{item.name}</h3>
      <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{item.summary}</p>
      <p className="mt-3 text-xs font-medium text-neutral-600 dark:text-neutral-400">{item.status}</p>
      <Link className="mt-auto flex min-h-11 items-center gap-2 pt-3 text-sm font-semibold text-[var(--accent)] hover:underline" href={withLocale(locale,`/projects/${item.slug}`)} aria-label={`${l("Xem dự án", "View project")}: ${item.name}`}>{l("Xem chi tiết dự án", "View project details")}<Icon name="arrow" className="h-4 w-4"/></Link>
    </article>)}
  </div>;
}

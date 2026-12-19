import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ExampleFilter, type ExampleCard } from "@/components/project/ExampleFilter";
import { getExamples, label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";
export function ExampleList({locale,kind="projects",showFilters=true}:{locale:Locale;kind?:"projects"|"case-studies";showFilters?:boolean}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  const cards:ExampleCard[]=getExamples(locale).map(item=>({slug:item.slug,domain:item.domain,node:
    <article key={item.slug} className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="flex flex-wrap gap-2"><Badge>{item.domain}</Badge><Badge>{l("Mô phỏng","Simulation")}</Badge></div>
      <h3 className="mt-4 font-serif text-2xl"><Link className="hover:underline" href={withLocale(locale,`/${kind}/${item.slug}`)}>{item.title}</Link></h3>
      <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{item.summary}</p><p className="mt-4 text-sm">{item.role}</p>
      <Link className="mt-auto flex min-h-11 items-center pt-5 font-semibold text-[var(--accent)] hover:underline" aria-label={`${l("Xem chi tiết","View details")}: ${item.title}`} href={withLocale(locale,`/${kind}/${item.slug}`)}>{l("Xem chi tiết","View details")} →</Link>
    </article>
  }));
  return showFilters ? <ExampleFilter cards={cards} allLabel={l("Tất cả","All")} groupLabel={l("Lọc theo lĩnh vực","Filter by domain")}/> : <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{cards.map(x=>x.node)}</div>;
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { getExamples, label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";
export function ExampleList({locale,kind="projects",showFilters=true}:{locale:Locale;kind?:"projects"|"case-studies";showFilters?:boolean}){
 const [active,setActive]=useState("all"); const examples=getExamples(locale);const options=["all",...new Set(examples.map(x=>x.domain))];const l=(vi:string,en:string)=>label(locale,vi,en);
 return <div>{showFilters && <div role="group" aria-label={l("Lọc theo lĩnh vực","Filter by domain")} className="flex flex-wrap gap-2">{options.map(x=><button key={x} type="button" aria-pressed={active===x} onClick={()=>setActive(x)} className={`rounded-full border px-4 py-2 text-sm font-medium ${active===x?"bg-neutral-950 text-white dark:bg-white dark:text-neutral-950":"border-neutral-300 dark:border-neutral-700"}`}>{x==="all"?l("Tất cả","All"):x}</button>)}</div>}<div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{examples.filter(x=>active==="all"||x.domain===active).map(item=><article key={item.slug} className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950"><div className="flex flex-wrap gap-2"><Badge>{item.domain}</Badge><Badge>{l("Mô phỏng","Simulation")}</Badge></div><h3 className="mt-4 font-serif text-2xl"><Link className="hover:underline" href={withLocale(locale,`/${kind}/${item.slug}`)}>{item.title}</Link></h3><p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{item.summary}</p><p className="mt-4 text-sm">{item.role}</p><Link className="mt-auto pt-5 font-semibold text-[var(--accent)] hover:underline" href={withLocale(locale,`/${kind}/${item.slug}`)}>{l("Xem chi tiết","View details")} →</Link></article>)}</div></div>;
}

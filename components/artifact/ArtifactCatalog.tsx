"use client";
import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/types/content";
import type { listArtifacts } from "@/lib/artifact/catalog";
type Summary=ReturnType<typeof listArtifacts>[number];
import { filterArtifacts } from "@/lib/artifact/filter";
export function ArtifactCatalog({locale,items}:{locale:Locale;items:Summary[]}) {
 const l=(vi:string,en:string)=>locale==="vi"?vi:en;
 const [search,setSearch]=useState("");const [group,setGroup]=useState("all");
 const groups=[...new Map(items.map(x=>[x.group,x.category])).entries()];
 const filtered=filterArtifacts(items,group,search);
 const reset=()=>{setGroup("all");setSearch("");};
 return <div>
   <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:p-5">
     <label className="block text-sm font-semibold" htmlFor="artifact-search">{l("Tìm tài liệu","Search artifacts")}</label>
     <input id="artifact-search" value={search} onChange={e=>setSearch(e.target.value)} type="search" placeholder={l("VD: BRD, quy trình, UAT…","e.g. BRD, process, UAT…")} className="mt-2 min-h-12 w-full rounded-xl border border-neutral-300 bg-[var(--background)] px-4 text-base focus-visible:outline-2 focus-visible:outline-[var(--accent)] dark:border-neutral-700"/>
     <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={l("Nhóm tài liệu","Artifact categories")}>{[["all",l("Tất cả","All")],...groups].map(([key,name])=><button type="button" key={key} aria-pressed={group===key} onClick={()=>setGroup(key)} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${group===key?"border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950":"border-neutral-300 dark:border-neutral-700"}`}>{name}</button>)}</div>
   </div>
   <p role="status" className="mt-5 text-sm text-neutral-600 dark:text-neutral-400">{filtered.length} / {items.length} {l("tài liệu","artifacts")}</p>
   {filtered.length===0?<div className="mt-4 rounded-2xl border border-dashed border-neutral-300 p-6 text-center dark:border-neutral-700"><h2 className="font-semibold">{l("Không tìm thấy tài liệu","No matching artifacts")}</h2><p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{l("Thử từ khóa khác hoặc bỏ bộ lọc.","Try another search or clear the filter.")}</p><Button className="mt-4" variant="secondary" onClick={reset}>{l("Xóa bộ lọc","Clear filters")}</Button></div>:<div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map(a=><article key={a.slug} className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
       <div className="flex items-center justify-between gap-2"><span className="rounded-lg bg-[var(--accent-soft)] px-3 py-2 text-sm font-semibold text-[var(--accent)]">{a.acronym}</span><Badge>{l("Mẫu giả lập","Sample")}</Badge></div>
       <p className="mt-4 text-xs text-neutral-600 dark:text-neutral-400">{a.category}</p>
       <h2 className="mt-1 font-serif text-2xl leading-tight"><Link href={`/${locale}/artifacts/${a.slug}`} className="hover:underline">{a.title}</Link></h2>
       <p className="mb-5 mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{a.description}</p>
       <div className="mt-auto flex flex-wrap items-center gap-2"><Button href={`/${locale}/artifacts/${a.slug}`} variant="secondary">{l("Xem tài liệu","View artifact")}</Button><a aria-label={`${l("Tải Markdown","Download Markdown")}: ${a.title}`} className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-[var(--accent)] hover:underline" href={`/${locale}/artifacts/${a.slug}/download`} download>{l("Tải .md","Download .md")}</a></div>
     </article>)}</div>}
 </div>;
}

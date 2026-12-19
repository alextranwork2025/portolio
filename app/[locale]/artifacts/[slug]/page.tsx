import { notFound } from "next/navigation";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getArtifact,sampleNotice } from "@/lib/artifact/catalog";
import { showArtifactLibrary,isArtifactLibraryPublished } from "@/lib/artifact/visibility";
import { getLocale,withLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
type Props={params:Promise<{locale:string;slug:string}>};
export async function generateMetadata({params}:Props){
 const {locale:raw,slug}=await params;const locale=getLocale(raw);const a=getArtifact(locale,slug);
 if(!showArtifactLibrary()||!a)return {};
 const m=pageMetadata(locale,`/artifacts/${slug}`,`${a.acronym} — ${a.title}`,a.description);
 return isArtifactLibraryPublished()?m:{...m,robots:{index:false,follow:false}};
}
export default async function Page({params}:Props){
 const {locale:raw,slug}=await params;const locale=getLocale(raw);const a=getArtifact(locale,slug);
 if(!showArtifactLibrary()||!a)notFound();const l=(vi:string,en:string)=>locale==="vi"?vi:en;
 return <PageContainer>
   <Button href={withLocale(locale,"/artifacts")} variant="secondary">{l("← Tất cả tài liệu","← All artifacts")}</Button>
   <header className="mt-6 max-w-4xl">
     <div className="flex flex-wrap gap-2"><Badge>{a.acronym}</Badge><Badge>{a.category}</Badge>{!isArtifactLibraryPublished()&&<Badge>{l("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}</div>
     <h1 className="mt-4 font-serif text-3xl leading-tight sm:text-5xl">{a.title}</h1><p className="mt-4 text-base leading-7 text-neutral-600 dark:text-neutral-400">{a.description}</p>
     <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{sampleNotice(locale)}</p>
     <div className="mt-5 flex flex-wrap gap-3"><a href={withLocale(locale,`/artifacts/${slug}/download`)} download className="inline-flex min-h-11 items-center justify-center rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:bg-white dark:text-neutral-950">{l("Tải Markdown (.md)","Download Markdown (.md)")}</a><Button href={withLocale(locale,"/case-studies/payroll-validation/demo")} variant="secondary">{l("Mở Payroll Lab","Open Payroll Lab")}</Button></div>
   </header>
   <div className="mt-8 grid min-w-0 gap-5 border-t border-neutral-200 pt-6 dark:border-neutral-800 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
    <aside><nav aria-label={l("Mục lục tài liệu","Document contents")} className="rounded-xl border border-neutral-200 p-3 dark:border-neutral-800 lg:sticky lg:top-24"><p className="px-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400">{l("Mục lục","Contents")}</p><ul className="mt-1">{a.sections.map((s,i)=><li key={s.title}><a className="flex min-h-11 items-center rounded-lg px-2 py-2 text-sm leading-5 hover:bg-[var(--accent-soft)]" href={`#section-${i+1}`}>{s.title}</a></li>)}</ul></nav></aside>
    <article className="min-w-0">{a.sections.map((s,i)=><section key={s.title} id={`section-${i+1}`} className="scroll-mt-24 border-b border-neutral-200 pb-7 pt-6 first:pt-0 dark:border-neutral-800">
      <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{s.title}</h2>
      {s.paragraphs?.map(p=><p key={p} className="mt-4 text-base leading-8 text-neutral-700 dark:text-neutral-300">{p}</p>)}
      {s.steps&&<ol className="mt-4 space-y-2">{s.steps.map((step,j)=><li key={step} className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"><span className="shrink-0 rounded-md bg-[var(--accent-soft)] px-2 py-1 text-sm font-semibold text-[var(--accent)]">{j+1}</span><span className="text-sm leading-7">{step}</span></li>)}</ol>}
      {s.table&&<div className="mt-4"><div className="hidden overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 md:block"><table className="w-full table-fixed text-left text-sm leading-6"><caption className="sr-only">{s.title}</caption><thead className="bg-neutral-100 dark:bg-neutral-900"><tr>{s.table.headers.map((h,j)=><th key={j} scope="col" className="break-words px-3 py-3 font-semibold">{h}</th>)}</tr></thead><tbody>{s.table.rows.map((r,j)=><tr key={j} className="border-t border-neutral-200 dark:border-neutral-800">{r.map((v,k)=><td key={k} className="break-words px-3 py-3 align-top text-neutral-700 dark:text-neutral-300">{v}</td>)}</tr>)}</tbody></table></div><div className="space-y-3 md:hidden">{s.table.rows.map((r,j)=><dl key={j} className="space-y-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">{r.map((v,k)=><div key={k}><dt className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">{s.table!.headers[k]}</dt><dd className="mt-1 break-words text-sm leading-6">{v}</dd></div>)}</dl>)}</div></div>}
    </section>)}
    <section className="mt-7"><h2 className="font-serif text-2xl">{l("Tài liệu liên quan","Related artifacts")}</h2><div className="mt-3 grid gap-3 sm:grid-cols-2">{a.related.map(id=>{const r=getArtifact(locale,id)!;return <Link key={id} href={withLocale(locale,`/artifacts/${id}`)} className="rounded-xl border border-neutral-200 p-4 text-sm font-semibold leading-6 hover:border-[var(--accent)] dark:border-neutral-800">{r.acronym} · {r.title}</Link>})}</div><div className="mt-5"><Button href={withLocale(locale,"/case-studies/payroll-validation")} variant="secondary">{l("Xem Case Study đầy đủ","View full case study")}</Button></div></section>
    </article>
   </div>
 </PageContainer>;
}

import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema } from "@/lib/structured-data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { getVisibleArticle,getVisibleArticles } from "@/data/articles";
import { getLocale,withLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { label } from "@/data/mvp";
import { formatDate, getBaseUrl } from "@/lib/utils";
type Props={params:Promise<{locale:string;slug:string}>};
export async function generateMetadata({params}:Props) {
  const {locale:raw,slug}=await params;const locale=getLocale(raw);
  const a=getVisibleArticle(locale,slug);if(!a)return {};
  if(a.status==="draft")return {title:`${a.title} | Draft`,description:a.description,robots:{index:false,follow:false}};
  const m=pageMetadata(locale,`/articles/${slug}`,a.title,a.description);
  return {...m,openGraph:{...m.openGraph,type:"article" as const,publishedTime:a.publishedOn,authors:[`${getBaseUrl()}/${locale}/about`]}};
}
export default async function Page({params}:Props) {
  const {locale:raw,slug}=await params;const locale=getLocale(raw);
  const a=getVisibleArticle(locale,slug);if(!a)notFound();
  const l=(vi:string,en:string)=>label(locale,vi,en);
  const related=getVisibleArticles(locale).filter(x=>x.slug!==slug).slice(0,2);
  return <PageContainer>
    {a.status==="published"&&<JsonLd data={articleSchema(getBaseUrl(),locale,a)}/>}
    <Button href={withLocale(locale,"/articles")} variant="secondary">{l("← Tất cả bài viết","← All articles")}</Button>
    <article className="mt-6">
      <header className="max-w-4xl">
        <div className="flex flex-wrap gap-2"><Badge>{a.category}</Badge>{a.status==="draft"&&<Badge>{l("Bản nháp — chờ duyệt","Draft — awaiting approval")}</Badge>}</div>
        <h1 className="mt-4 font-serif text-3xl leading-tight sm:text-5xl lg:text-6xl">{a.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-600 dark:text-neutral-400 sm:text-lg">{a.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
          {a.status==="published"&&<><span>Trần Việt Anh</span><time dateTime={a.publishedOn}>{formatDate(a.publishedOn,locale)}</time></>}
          <span>{a.readingMinutes} {l("phút đọc","min read")}</span>{a.tags.map(t=><Badge key={t}>{t}</Badge>)}
        </div>
      </header>
      <div className="mt-8 grid min-w-0 gap-5 border-t border-neutral-200 pt-6 dark:border-neutral-800 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
        <aside className="min-w-0"><nav aria-label={l("Mục lục bài viết","Article contents")} className="rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950 lg:sticky lg:top-24">
          <p className="px-2 pt-1 text-xs font-semibold text-neutral-600 dark:text-neutral-400">{l("Mục lục","Contents")}</p><ul className="mt-1 space-y-1">{a.sections.map(s=><li key={s.id}><a href={`#${s.id}`} className="flex min-h-11 items-center rounded-lg px-2 py-2 text-sm font-medium leading-5 text-neutral-700 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] dark:text-neutral-300">{s.heading}</a></li>)}</ul>
        </nav></aside>
        <div className="min-w-0 max-w-3xl">
          {a.sections.map(s=><section id={s.id} key={s.id} className="scroll-mt-24 border-b border-neutral-200 py-6 first:pt-0 dark:border-neutral-800">
            <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{s.heading}</h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-neutral-700 dark:text-neutral-300">{s.body.map((b,i)=><p key={i}>{b}</p>)}</div>
            {s.checklist&&<div className="mt-5 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:p-5"><h3 className="text-sm font-semibold">{l("Checklist thực hành","Practical checklist")}</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-700 dark:text-neutral-300">{s.checklist.map(t=><li key={t}>{t}</li>)}</ul></div>}
          </section>)}
          <section className="mt-7 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950"><h2 className="font-serif text-2xl">{l("Áp dụng vào bài toán minh họa","Apply to a simulated case")}</h2><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Xem sơ đồ quy trình, business rules và tiêu chí nghiệm thu trong Case Study liên quan.","Explore process diagrams, business rules and acceptance criteria in the related case study.")}</p><div className="mt-4 flex flex-wrap gap-3"><Button href={withLocale(locale,`/case-studies/${a.relatedCase}`)}>{l("Xem Case Study","View case study")}</Button>{a.relatedProject&&<Button href={withLocale(locale,`/projects/${a.relatedProject}`)} variant="secondary">{l("Xem dự án thực tế","View actual project")}</Button>}</div></section>
          {related.length>0&&<section className="mt-8"><h2 className="font-serif text-2xl">{l("Bài viết liên quan","Related reading")}</h2><div className="mt-3 grid gap-3 sm:grid-cols-2">{related.map(r=><Link key={r.slug} href={withLocale(locale,`/articles/${r.slug}`)} className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4 text-sm font-semibold leading-6 hover:border-[var(--accent)] dark:border-neutral-800 dark:bg-neutral-950">{r.title}<Icon name="arrow" className="h-4 w-4 shrink-0"/></Link>)}</div></section>}
          <div className="mt-6"><Button href={withLocale(locale,"/contact")} variant="secondary">{l("Liên hệ để trao đổi","Get in touch")}</Button></div>
        </div>
      </div>
    </article>
  </PageContainer>;
}

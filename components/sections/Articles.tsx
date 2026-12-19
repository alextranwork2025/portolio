import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ExampleFilter, type ExampleCard } from "@/components/project/ExampleFilter";
import { getVisibleArticles } from "@/data/articles";
import { withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";
import { formatDate } from "@/lib/utils";
import type { Locale } from "@/types/content";

export function ArticleGrid({locale,compact=false}:{locale:Locale;compact?:boolean}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  const list=getVisibleArticles(locale);
  const cards:ExampleCard[]=(compact?list.slice(0,3):list).map(a=>({slug:a.slug,domain:a.category,node:<article key={a.slug} className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6">
    <div className="flex flex-wrap items-center gap-2"><Badge>{a.category}</Badge>{a.status==="draft"&&<Badge>{l("Bản nháp","Draft")}</Badge>}</div>
    {compact?<h3 className="mt-4 font-serif text-2xl leading-tight"><Link className="hover:underline" href={withLocale(locale,`/articles/${a.slug}`)}>{a.title}</Link></h3>:<h2 className="mt-4 font-serif text-2xl leading-tight"><Link className="hover:underline" href={withLocale(locale,`/articles/${a.slug}`)}>{a.title}</Link></h2>}
    <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{a.description}</p>
    <div className="mt-4 flex flex-wrap gap-2">{a.tags.map(t=><span key={t} className="rounded-md bg-[var(--accent-soft)] px-2 py-1 text-xs font-medium text-[var(--accent)]">{t}</span>)}</div>
    <p className="mt-4 text-xs text-neutral-600 dark:text-neutral-400">{a.publishedOn ? <><time dateTime={a.publishedOn}>{formatDate(a.publishedOn,locale)}</time> · </> : null}{a.readingMinutes} {l("phút đọc","min read")}</p>
    <Link className="mt-auto flex min-h-11 items-center gap-2 pt-4 text-sm font-semibold text-[var(--accent)] hover:underline" href={withLocale(locale,`/articles/${a.slug}`)} aria-label={`${l("Đọc bài viết","Read article")}: ${a.title}`}>{l("Đọc bài viết","Read article")}<Icon name="arrow" className="h-4 w-4"/></Link>
  </article>}));
  return compact?<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{cards.map(x=>x.node)}</div>:<ExampleFilter cards={cards} allLabel={l("Tất cả","All")} groupLabel={l("Lọc theo chủ đề","Filter by topic")}/>;
}
export function ArticlesSection({locale}:{locale:Locale}) {
  if(!getVisibleArticles(locale).length)return null;
  const l=(vi:string,en:string)=>label(locale,vi,en);
  return <section className="border-t border-neutral-200 py-10 dark:border-neutral-800 sm:py-14"><Container>
    <div className="flex flex-wrap items-end justify-between gap-4"><SectionTitle title={l("Bài viết chuyên môn","Knowledge hub")} description={l("Góc nhìn thực hành về phân tích nghiệp vụ, hệ thống ERP và AI.","Practical perspectives on business analysis, ERP and AI.")}/><Button href={withLocale(locale,"/articles")} variant="secondary">{l("Tất cả bài viết","All articles")}</Button></div>
    <div className="mt-6"><ArticleGrid locale={locale} compact/></div>
  </Container></section>;
}

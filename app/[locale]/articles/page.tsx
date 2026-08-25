import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { articles } from "@/data/articles";
import { createTranslator, getLocale, withLocale } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
type Props = { params: Promise<{ locale: string }> };
export default async function ArticlesPage({ params }: Props) { const locale = getLocale((await params).locale); const t = createTranslator(locale); return <PageContainer><SectionTitle eyebrow={t("nav.articles")} title={t("sections.articlesTitle")} description={t("sections.articlesDescription")} /><div className="mt-10 grid gap-5 md:grid-cols-3">{articles.map((item) => <article key={item.slug} className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800"><Badge>{item.category}</Badge><h2 className="mt-4 text-xl font-semibold text-neutral-950 dark:text-neutral-50"><Link href={withLocale(locale, `/articles/${item.slug}`)}>{item.title}</Link></h2><p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{item.description}</p><p className="mt-4 text-xs text-neutral-500">{formatDate(item.date, locale)} · {item.readingTime}</p></article>)}</div></PageContainer>; }

import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { articles } from "@/data/articles";
import { getLocale } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
type Props = { params: Promise<{ locale: string; slug: string }> };
export default async function ArticlePage({ params }: Props) { const { locale: localeParam, slug } = await params; const locale = getLocale(localeParam); const article = articles.find((item) => item.slug === slug); if (!article) notFound(); return <PageContainer><article className="max-w-3xl"><Badge>{article.category}</Badge><h1 className="mt-5 font-serif text-4xl text-neutral-950 dark:text-neutral-50 sm:text-6xl">{article.title}</h1><p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{article.description}</p><p className="mt-4 text-sm text-neutral-500">{formatDate(article.date, locale)} · {article.readingTime}</p><div className="mt-10 space-y-10">{article.sections.map((section) => <section key={section.heading}><h2 className="font-serif text-3xl text-neutral-950 dark:text-neutral-50">{section.heading}</h2>{section.body.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-8 text-neutral-600 dark:text-neutral-400">{paragraph}</p>)}</section>)}</div></article></PageContainer>; }

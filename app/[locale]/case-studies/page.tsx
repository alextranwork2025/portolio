import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { caseStudies } from "@/data/case-studies";
import { createTranslator, getLocale, withLocale } from "@/lib/i18n";
type Props = { params: Promise<{ locale: string }> };
export default async function CasesPage({ params }: Props) { const locale = getLocale((await params).locale); const t = createTranslator(locale); return <PageContainer><SectionTitle eyebrow={t("nav.caseStudies")} title={t("sections.caseTitle")} description={t("sections.caseDescription")} /><div className="mt-10 grid gap-5 lg:grid-cols-2">{caseStudies.map((item) => <article key={item.slug} className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800"><Badge>{item.category}</Badge><h2 className="mt-5 font-serif text-3xl text-neutral-950 dark:text-neutral-50"><Link href={withLocale(locale, `/case-studies/${item.slug}`)}>{item.title}</Link></h2><p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{item.summary}</p></article>)}</div></PageContainer>; }

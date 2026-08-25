import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { createTranslator, getLocale } from "@/lib/i18n";
import { workflow } from "@/data/profile";
type Props = { params: Promise<{ locale: string }> };
export default async function Home({ params }: Props) { const locale = getLocale((await params).locale); const t = createTranslator(locale); return <><Hero locale={locale} /><AboutPreview locale={locale} /><section className="border-y border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-neutral-950 sm:py-20"><Container><SectionTitle eyebrow={t("sections.workflowEyebrow")} title={t("sections.workflowTitle")} description={t("sections.workflowDescription")} /><div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-7">{workflow.map((item, index) => <article key={item.step} className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950"><span className="text-xs font-semibold text-[var(--accent)]">0{index + 1}</span><h3 className="mt-3 text-lg font-semibold text-neutral-950 dark:text-neutral-50">{item.step}</h3><p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{item.text}</p></article>)}</div></Container></section><ContactCTA locale={locale} /></>; }

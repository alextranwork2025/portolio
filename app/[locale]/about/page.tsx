import { PageContainer } from "@/components/layout/PageContainer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { createTranslator, getLocale } from "@/lib/i18n";
type Props = { params: Promise<{ locale: string }> };
export default async function AboutPage({ params }: Props) { const t = createTranslator(getLocale((await params).locale)); return <PageContainer><SectionTitle eyebrow={t("aboutPage.eyebrow")} title={t("aboutPage.title")} description={t("aboutPage.description")} /><div className="mt-12 max-w-3xl space-y-6 text-base leading-8 text-neutral-600 dark:text-neutral-400"><p>{t("aboutPage.p1")}</p><p>{t("aboutPage.p2")}</p><p>{t("aboutPage.p3")}</p></div></PageContainer>; }

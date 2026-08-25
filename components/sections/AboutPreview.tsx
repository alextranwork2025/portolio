import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { createTranslator, withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";
export function AboutPreview({ locale }: { locale: Locale }) { const t = createTranslator(locale); return <section className="py-16 sm:py-20"><Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start"><SectionTitle eyebrow={t("aboutPreview.eyebrow")} title={t("aboutPreview.title")} description={t("aboutPreview.description")} /><div className="space-y-5 text-base leading-8 text-neutral-600 dark:text-neutral-400"><p>{t("aboutPreview.p1")}</p><p>{t("aboutPreview.p2")}</p><Button href={withLocale(locale, "/about")} variant="secondary">{t("aboutPreview.cta")}</Button></div></Container></section>; }

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";
import type { Locale } from "@/types/content";
export function ContactCTA({ locale }: { locale: Locale }) { const l = (vi:string,en:string) => label(locale,vi,en); return <section className="py-10 sm:py-14"><Container><div className="rounded-2xl border border-neutral-200 bg-neutral-950 p-8 text-white dark:border-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 sm:p-10 lg:p-12"><div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><h2 className="max-w-3xl font-serif text-2xl leading-tight sm:text-4xl">{l("Trao đổi về cơ hội công việc","Discuss a work opportunity")}</h2><Button href={withLocale(locale, "/contact")} variant="secondary" className="border-white text-white hover:bg-white hover:text-neutral-950 dark:border-neutral-950 dark:text-neutral-950 dark:hover:bg-neutral-950 dark:hover:text-white">{l("Liên hệ","Contact")}</Button></div></div></Container></section>; }

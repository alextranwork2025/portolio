import Link from "next/link";
import { profile } from "@/data/profile";
import { createTranslator } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Footer({ locale }: { locale: Locale }) {
  const t = createTranslator(locale);
  return <footer className="border-t border-neutral-200 py-10 dark:border-neutral-800"><div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 text-sm text-neutral-600 dark:text-neutral-400 sm:px-8 lg:flex-row lg:items-center lg:justify-between"><div><p className="font-semibold text-neutral-950 dark:text-neutral-50">{t("footer.role")}</p><p className="mt-1">{t("footer.tagline")}</p></div><p>{t("footer.rights")}</p><div className="flex gap-4"><Link href={profile.linkedin} className="hover:text-neutral-950 dark:hover:text-neutral-50">LinkedIn</Link><Link href={profile.github} className="hover:text-neutral-950 dark:hover:text-neutral-50">GitHub</Link><Link href={`mailto:${profile.email}`} className="hover:text-neutral-950 dark:hover:text-neutral-50">Email</Link></div></div></footer>;
}

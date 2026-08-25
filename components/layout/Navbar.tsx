"use client";

import Link from "next/link";
import { useState } from "react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { createTranslator, withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const t = createTranslator(locale);
  const links = ["about", "projects", "caseStudies", "articles", "contact"] as const;
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("theme", next ? "dark" : "light");
  }
  return <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-[var(--background)]/90 backdrop-blur dark:border-neutral-800/80">
    <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8" aria-label={t("nav.home")}>
      <Link href={withLocale(locale, "/")} className="font-serif text-2xl font-semibold text-neutral-950 dark:text-neutral-50">{profile.shortName}</Link>
      <div className="hidden items-center gap-7 lg:flex">{links.map((item) => <Link key={item} href={withLocale(locale, item === "caseStudies" ? "/case-studies" : `/${item}`)} className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-neutral-50">{t(`nav.${item}`)}</Link>)}</div>
      <div className="hidden items-center gap-3 lg:flex"><LanguageSwitcher locale={locale} label={t("common.changeLanguage")} /><button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 transition hover:border-neutral-950 hover:text-neutral-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-50 dark:hover:text-neutral-50" aria-label={t("common.toggleDarkMode")} title={t("common.toggleDarkMode")}><Icon name="moon" /></button><Button href={withLocale(locale, "/contact")}>{t("nav.letsTalk")}</Button></div>
      <div className="flex items-center gap-2 lg:hidden"><button type="button" onClick={toggleTheme} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300" aria-label={t("common.toggleDarkMode")}><Icon name="moon" /></button><button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300" aria-label={t("common.toggleMenu")} aria-expanded={open}><Icon name={open ? "close" : "menu"} /></button></div>
    </nav>
    <div className={cn("border-t border-neutral-200 px-5 py-4 dark:border-neutral-800 lg:hidden", open ? "block" : "hidden")}><div className="flex flex-col gap-3">{links.map((item) => <Link key={item} href={withLocale(locale, item === "caseStudies" ? "/case-studies" : `/${item}`)} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900">{t(`nav.${item}`)}</Link>)}<LanguageSwitcher locale={locale} label={t("common.changeLanguage")} /><Button href={withLocale(locale, "/contact")} className="mt-1 w-full">{t("nav.letsTalk")}</Button></div></div>
  </header>;
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { profile } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { createTranslator, withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Navbar({ locale, showArticles = false, showArtifacts = false, showDemos = false, showMethodology = false }: { locale: Locale; showArticles?: boolean; showArtifacts?: boolean; showDemos?: boolean; showMethodology?: boolean }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const t = createTranslator(locale);
  const links = (["projects", "caseStudies", "articles", "artifacts", "demos", "methodology", "about", "skills", "contact"] as const).filter(item => (item !== "articles" || showArticles) && (item !== "artifacts" || showArtifacts) && (item !== "demos" || showDemos) && (item !== "methodology" || showMethodology));
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try { window.localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* keep the current theme */ }
  }
  function navLinks(mobile = false) {
    return links.map(item => {
      const href = withLocale(locale, item === "caseStudies" ? "/case-studies" : `/${item}`);
      const active = pathname === href || pathname.startsWith(href + "/");
      return <Link key={item} href={href} onClick={() => setOpenPath(null)} aria-current={active ? (pathname === href ? "page" : "location") : undefined} className={cn(
        "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition",
        active ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-neutral-50",
        mobile && "w-full", !mobile && showMethodology && "px-2"
      )}>{item==="artifacts"?(locale==="vi"?"Tài liệu":"Artifacts"):item==="demos"?"Demo":item==="methodology"?(locale==="vi"?"Phương pháp":"Methodology"):t(`nav.${item}`)}</Link>;
    });
  }
  return <header lang={locale} className="sticky top-0 z-50 border-b border-neutral-200/80 bg-[var(--background)]/95 backdrop-blur dark:border-neutral-800/80" onKeyDown={e => { if (e.key === "Escape" && open) { setOpenPath(null); document.getElementById("mobile-menu-toggle")?.focus(); } }}>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-[var(--background)] focus:p-3">{locale === "vi" ? "Đến nội dung chính" : "Skip to main content"}</a>
    <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-8" aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
      <Link href={withLocale(locale, "/")} onClick={() => setOpenPath(null)} aria-label={t("nav.home")} aria-current={pathname === withLocale(locale, "/") ? "page" : undefined} className="flex min-h-11 items-center font-serif text-2xl font-semibold">{profile.shortName}</Link>
      <div className={cn("hidden items-center gap-1",showArtifacts?"xl:flex":"lg:flex")}>{navLinks()}</div>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <LanguageSwitcher locale={locale} label={t("common.changeLanguage")}/>
        <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 transition hover:border-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-50" aria-label={t("common.toggleDarkMode")} title={t("common.toggleDarkMode")}><Icon name="moon"/></button>
        <button id="mobile-menu-toggle" type="button" onClick={() => setOpenPath(open ? null : pathname)} className={cn("inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300",showArtifacts?"xl:hidden":"lg:hidden")} aria-label={open ? (locale === "vi" ? "Đóng menu" : "Close menu") : t("common.toggleMenu")} aria-expanded={open} aria-controls="mobile-navigation"><Icon name={open ? "close" : "menu"}/></button>
      </div>
    </nav>
    <nav id="mobile-navigation" aria-label={locale === "vi" ? "Điều hướng di động" : "Mobile navigation"} className={cn("max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-neutral-200 px-5 py-3 dark:border-neutral-800",showArtifacts?"xl:hidden":"lg:hidden", open ? "block" : "hidden")}><div className="flex flex-col gap-1">{navLinks(true)}</div></nav>
  </header>;
}

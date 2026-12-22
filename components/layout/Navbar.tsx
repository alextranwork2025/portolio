"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { createTranslator, withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

type Item = "learning" | "projects" | "caseStudies" | "articles" | "artifacts" | "demos" | "methodology" | "about" | "skills" | "contact";
type Group = "resources" | "profile";

export function Navbar({ locale, showArticles = false, showArtifacts = false, showDemos = false, showMethodology = false, showLearning = false }: { locale: Locale; showArticles?: boolean; showArtifacts?: boolean; showDemos?: boolean; showMethodology?: boolean; showLearning?: boolean }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [dropdown, setDropdown] = useState<{ group: Group; path: string } | null>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const open = openPath === pathname;
  const activeGroup = dropdown?.path === pathname ? dropdown.group : null;
  const t = createTranslator(locale);
  const resources: Item[] = [];
  if (showLearning) resources.push("learning");
  if (showArticles) resources.push("articles");
  if (showArtifacts) resources.push("artifacts");
  if (showDemos) resources.push("demos");
  if (showMethodology) resources.push("methodology");
  const personal: Item[] = ["about", "skills"];
  const groupLabels = { resources: locale === "vi" ? "Tài nguyên" : "Resources", profile: locale === "vi" ? "Hồ sơ" : "Profile" };
  const hrefFor = (item: Item) => withLocale(locale, item === "caseStudies" ? "/case-studies" : `/${item}`);
  const isActive = (item: Item) => pathname === hrefFor(item) || pathname.startsWith(hrefFor(item) + "/");
  const labelFor = (item: Item) => item === "learning" ? "Learning Hub" : item === "artifacts" ? (locale === "vi" ? "Tài liệu" : "Artifacts") : item === "demos" ? "Demo" : item === "methodology" ? (locale === "vi" ? "Phương pháp" : "Methodology") : t(`nav.${item}`);
  const itemStyle = (active: boolean) => cn("flex min-h-11 items-center rounded-lg px-3 text-sm font-medium whitespace-nowrap transition", active ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50");

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!desktopRef.current?.contains(event.target as Node)) setDropdown(null);
    }
    function onResize(event: MediaQueryListEvent) {
      if (event.matches) setOpenPath(null);
      else setDropdown(null);
    }
    const media = window.matchMedia("(min-width: 1024px)");
    document.addEventListener("pointerdown", dismiss);
    media.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      media.removeEventListener("change", onResize);
    };
  }, []);

  function closeMenus() {
    setOpenPath(null);
    setDropdown(null);
  }
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try { window.localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* keep the current theme */ }
  }
  function navLink(item: Item, fullWidth = false) {
    const href = hrefFor(item);
    return <Link key={item} href={href} onClick={closeMenus} aria-current={isActive(item) ? (pathname === href ? "page" : "location") : undefined} className={cn(itemStyle(isActive(item)), fullWidth && "w-full")}>{labelFor(item)}</Link>;
  }
  function desktopGroup(group: Group, items: Item[]) {
    if (!items.length) return null;
    const expanded = activeGroup === group;
    const selected = items.some(isActive);
    return <div className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(current => current?.group === group ? null : current); }}>
      <button id={`nav-${group}-toggle`} type="button" aria-expanded={expanded} aria-controls={`nav-${group}-links`} onClick={() => setDropdown(expanded ? null : { group, path: pathname })} className={cn(itemStyle(selected || expanded), "gap-2")}>
        {groupLabels[group]} <span aria-hidden="true" className={cn("mb-1 h-2 w-2 rotate-45 border-b border-r border-current", expanded && "mb-0 -rotate-[135deg]")}/>
      </button>
      <div id={`nav-${group}-links`} hidden={!expanded} className="absolute left-0 top-full mt-2 min-w-48 rounded-xl border border-neutral-200 bg-[var(--background)] p-1.5 shadow-lg dark:border-neutral-800">
        {items.map(item => navLink(item, true))}
      </div>
    </div>;
  }

  return <header lang={locale} className="sticky top-0 z-50 border-b border-neutral-200/80 bg-[var(--background)]/95 backdrop-blur dark:border-neutral-800/80" onKeyDown={e => {
    if (e.key !== "Escape") return;
    if (activeGroup) {
      e.preventDefault();
      setDropdown(null);
      document.getElementById(`nav-${activeGroup}-toggle`)?.focus();
    } else if (open) {
      e.preventDefault();
      setOpenPath(null);
      document.getElementById("mobile-menu-toggle")?.focus();
    }
  }}>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-[var(--background)] focus:p-3">{locale === "vi" ? "Đến nội dung chính" : "Skip to main content"}</a>
    <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-8" aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
      <Link href={withLocale(locale, "/")} onClick={closeMenus} aria-label={t("nav.home")} aria-current={pathname === withLocale(locale, "/") ? "page" : undefined} className="flex min-h-11 shrink-0 items-center gap-1.5 font-serif text-2xl font-semibold"><Image src="/brand/alex-mark.png" alt="" width={32} height={32} unoptimized/><span className="max-[359px]:hidden">{profile.shortName}</span></Link>
      <div ref={desktopRef} className="hidden items-center gap-1 lg:flex">
        {navLink("projects")}
        {navLink("caseStudies")}
        {desktopGroup("resources", resources)}
        {desktopGroup("profile", personal)}
        {navLink("contact")}
      </div>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <LanguageSwitcher locale={locale} label={t("common.changeLanguage")}/>
        <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 transition hover:border-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-50" aria-label={t("common.toggleDarkMode")} title={t("common.toggleDarkMode")}><Icon name="moon"/></button>
        <button id="mobile-menu-toggle" type="button" onClick={() => { setDropdown(null); setOpenPath(open ? null : pathname); }} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300 lg:hidden" aria-label={open ? (locale === "vi" ? "Đóng menu" : "Close menu") : t("common.toggleMenu")} aria-expanded={open} aria-controls="mobile-navigation"><Icon name={open ? "close" : "menu"}/></button>
      </div>
    </nav>
    <nav id="mobile-navigation" aria-label={locale === "vi" ? "Điều hướng di động" : "Mobile navigation"} className={cn("max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-neutral-200 px-5 py-3 dark:border-neutral-800 lg:hidden", open ? "block" : "hidden")}>
      <div className="flex flex-col gap-1">
        {navLink("projects", true)}{navLink("caseStudies", true)}
        {resources.length > 0 && <div className="mt-1 border-t border-neutral-200 pt-2 dark:border-neutral-800"><p className="px-3 py-1 text-xs font-semibold text-neutral-500 dark:text-neutral-400">{groupLabels.resources}</p>{resources.map(item => navLink(item, true))}</div>}
        <div className="mt-1 border-t border-neutral-200 pt-2 dark:border-neutral-800"><p className="px-3 py-1 text-xs font-semibold text-neutral-500 dark:text-neutral-400">{groupLabels.profile}</p>{personal.map(item => navLink(item, true))}</div>
        {navLink("contact", true)}
      </div>
    </nav>
  </header>;
}

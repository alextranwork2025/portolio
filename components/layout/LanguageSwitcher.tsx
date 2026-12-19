"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  return <div className="flex shrink-0 items-center" aria-label={label} role="group">
    {(["vi", "en"] as const).map(item => {
      const parts = pathname.split("/");
      parts[1] = item;
      const active = locale === item;
      return <Link key={item} href={parts.join("/") || `/${item}`} lang={item} hrefLang={item} aria-label={item === "vi" ? "Tiếng Việt" : "English"} aria-current={active ? "true" : undefined} onClick={() => { document.cookie = `NEXT_LOCALE=${item}; path=/; max-age=31536000; samesite=lax`; }} className={cn("inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-1 text-xs font-bold uppercase transition focus-visible:ring-2 focus-visible:ring-[var(--accent)]", active ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-50")}>{item}</Link>;
    })}
  </div>;
}

"use client";

import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const router = useRouter();
  function changeLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;
    // eslint-disable-next-line react-hooks/immutability -- cookie persistence is an intentional browser side effect.
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    const parts = pathname.split("/");
    parts[1] = nextLocale;
    router.push(parts.join("/") || `/${nextLocale}`);
  }
  return <div className="flex shrink-0 items-center gap-1" aria-label={label} role="group">{(["vi", "en"] as const).map((item) => <button key={item} type="button" onClick={() => changeLocale(item)} aria-current={locale === item ? "true" : undefined} className={cn("min-w-9 border-b-2 px-1 py-1 text-xs font-bold uppercase transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]", locale === item ? "border-[var(--accent)] text-[var(--accent)]" : "border-transparent text-neutral-500 hover:text-neutral-950 dark:hover:text-neutral-50")}>{item}</button>)}</div>;
}

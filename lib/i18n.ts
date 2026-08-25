import common from "@/locales/common.json";
import home from "@/locales/home.json";
import about from "@/locales/about.json";
import contact from "@/locales/contact.json";
import type { Locale } from "@/types/content";

export const locales = ["vi", "en"] as const;
export const defaultLocale: Locale = "vi";

const dictionaries = {
  vi: { ...common.vi, ...home.vi, ...about.vi, ...contact.vi },
  en: { ...common.en, ...home.en, ...about.en, ...contact.en },
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}


export function createTranslator(locale: Locale) {
  const dictionary = dictionaries[locale] ?? dictionaries[defaultLocale];

  return function t(key: string): string {
    const value = key.split(".").reduce<unknown>((current, part) => {
      if (current && typeof current === "object" && part in current) {
        return (current as Record<string, unknown>)[part];
      }
      return undefined;
    }, dictionary);

    if (typeof value === "string") {
      return value;
    }

    if (process.env.NODE_ENV === "development") {
      console.warn(`Missing translation: ${locale}.${key}`);
    }

    const fallback = key.split(".").at(-1);
    return fallback ? fallback.replace(/([A-Z])/g, " $1").trim() : "";
  };
}

export function withLocale(locale: Locale, href: string) {
  if (href.startsWith("http") || href.startsWith("mailto:")) return href;
  return `/${locale}${href === "/" ? "" : href}`;
}

export function alternateLanguages(pathname = "") {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return {
    vi: `/vi${path === "/" ? "" : path}`,
    en: `/en${path === "/" ? "" : path}`,
  };
}

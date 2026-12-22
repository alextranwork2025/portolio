import type { Metadata } from "next";
import type { Locale } from "@/types/content";
import { getBaseUrl } from "@/lib/utils";

export const isIndexableProduction = () => process.env.VERCEL_ENV === "production";
export const brandIcons: Metadata["icons"] = {
  icon: { url: "/brand/favicon.png", type: "image/png", sizes: "96x96" },
  apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
};

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const base = getBaseUrl();
  const canonical = `${base}/${locale}${path}`;
  const fullTitle = path ? `${title} | Alex.` : title;
  const share = `${base}/brand/share-${locale}.png`;
  const alt = locale === "vi" ? "Trần Việt Anh – Hồ sơ Business Analyst" : "Trần Việt Anh – Business Analyst portfolio";
  return {
    title: fullTitle,
    description,
    alternates: { canonical, languages: { vi: `${base}/vi${path}`, en: `${base}/en${path}`, "x-default": `${base}/vi${path}` } },
    openGraph: { title: fullTitle, description, url: canonical, siteName: "Alex. | Trần Việt Anh", locale: locale === "vi" ? "vi_VN" : "en_US", alternateLocale: [locale === "vi" ? "en_US" : "vi_VN"], type: "website", images: [{ url: share, width: 1200, height: 630, alt }] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [{ url: share, alt }] },
    robots: { index: isIndexableProduction(), follow: isIndexableProduction() },
  };
}

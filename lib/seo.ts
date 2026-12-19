import type { Metadata } from "next";
import type { Locale } from "@/types/content";
import { getBaseUrl } from "@/lib/utils";

export const isIndexableProduction = () => process.env.VERCEL_ENV === "production";
const siteTitle = "Trần Việt Anh – Business Analyst";
export function pageMetadata(locale:Locale, path:string, title:string, description:string): Metadata {
  const base = getBaseUrl();
  const canonical = `${base}/${locale}${path}`;
  return {
    title: path ? `${title} | ${siteTitle}` : siteTitle,
    description,
    alternates: {canonical, languages:{"vi":`${base}/vi${path}`,"en":`${base}/en${path}`,"x-default":`${base}/vi${path}`}},
    openGraph: {title:path ? `${title} | ${siteTitle}` : siteTitle,description,url:canonical,siteName:siteTitle,locale:locale==="vi"?"vi_VN":"en_US",type:"website"},
    twitter: {card:"summary",title:path ? `${title} | ${siteTitle}` : siteTitle,description},
    robots:{index:isIndexableProduction(),follow:isIndexableProduction()},
  };
}

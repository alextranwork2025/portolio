import { showLearning } from "@/lib/learning/visibility";
import { showMethodology } from "@/lib/methodology/visibility";
import { showDemoCenter } from "@/lib/demo-center/visibility";
import { showArtifactLibrary } from "@/lib/artifact/visibility";
import { getVisibleArticles } from "@/data/articles";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { RootDocument } from "@/components/layout/RootDocument";
import { isLocale, locales } from "@/lib/i18n";
import { getBaseUrl } from "@/lib/utils";
import { brandIcons, isIndexableProduction } from "@/lib/seo";

type Props = LayoutProps<"/[locale]">;
export const metadata: Metadata = {metadataBase:new URL(getBaseUrl()),icons:brandIcons,robots:{index:isIndexableProduction(),follow:isIndexableProduction()}};
export function generateStaticParams() { return locales.map(locale=>({locale})); }
export default async function LocaleLayout({children,params}:Props) {
  const {locale:value}=await params;
  if (!isLocale(value)) notFound();
  return <RootDocument lang={value}><Navbar locale={value} showArticles={getVisibleArticles(value).length>0} showArtifacts={showArtifactLibrary()} showDemos={showDemoCenter()} showMethodology={showMethodology()} showLearning={showLearning()}/><main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-20" lang={value}>{children}</main><Footer locale={value}/></RootDocument>;
}

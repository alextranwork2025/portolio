import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { createTranslator, isLocale, locales } from "@/lib/i18n";
import { getBaseUrl } from "@/lib/utils";

type Props = LayoutProps<"/[locale]">;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: value } = await params;
  const locale = isLocale(value) ? value : "vi";
  const t = createTranslator(locale);
  return { title: { default: t("meta.title"), template: `%s | ${t("meta.title")}` }, description: t("meta.description"), alternates: { canonical: `/${locale}`, languages: { vi: "/vi", en: "/en" } }, openGraph: { title: t("meta.title"), description: t("meta.description"), url: `${getBaseUrl()}/${locale}`, locale: locale === "vi" ? "vi_VN" : "en_US", type: "website" } };
}
export default async function LocaleLayout({ children, params }: Props) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  return <><Navbar locale={value} /><main className="flex-1">{children}</main><Footer locale={value} /></>;
}

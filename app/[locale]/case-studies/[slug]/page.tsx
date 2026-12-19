import { notFound } from "next/navigation";
import { ExampleDetail } from "@/components/case-study/ExampleDetail";
import { getExamples } from "@/data/mvp";
import { getLocale } from "@/lib/i18n";
type Props={params:Promise<{locale:string;slug:string}>};
export async function generateMetadata({params}:Props){const p=await params;const locale=getLocale(p.locale);const item=getExamples(locale).find(x=>x.slug===p.slug);return item?{title:item.title,description:item.summary,alternates:{canonical:`/${locale}/case-studies/${item.slug}`,languages:{vi:`/vi/case-studies/${item.slug}`,en:`/en/case-studies/${item.slug}`}}}:{};}
export default async function Page({params}:Props){const p=await params;const locale=getLocale(p.locale);const item=getExamples(locale).find(x=>x.slug===p.slug);if(!item)notFound();return <ExampleDetail locale={locale} item={item} kind="case-studies"/>;}

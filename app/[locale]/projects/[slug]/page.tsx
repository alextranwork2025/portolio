import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ExampleDetail } from "@/components/case-study/ExampleDetail";
import { ExperienceDetail } from "@/components/project/ExperienceDetail";
import { getExperience } from "@/data/experience";
import { getExamples } from "@/data/mvp";
import { getLocale } from "@/lib/i18n";
type Props = { params: Promise<{ locale:string; slug:string }> };
export async function generateMetadata({params}: Props) {
  const p = await params;
  const locale = getLocale(p.locale);
  const work = getExperience(locale).find(x => x.slug === p.slug);
  const example = getExamples(locale).find(x => x.slug === p.slug);
  const item = work ? {title:work.name,summary:work.summary,slug:work.slug} : example;
  return item ? pageMetadata(locale, `/${work ? "projects" : "case-studies"}/${item.slug}`,item.title,item.summary) : {};
}
export default async function Page({params}: Props) {
  const p = await params;
  const locale = getLocale(p.locale);
  const work = getExperience(locale).find(x => x.slug === p.slug);
  if (work) return <ExperienceDetail locale={locale} item={work}/>;
  const example = getExamples(locale).find(x => x.slug === p.slug);
  if (!example) notFound();
  return <ExampleDetail locale={locale} item={example} kind="projects"/>;
}

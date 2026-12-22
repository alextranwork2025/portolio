import {notFound} from "next/navigation";
import Link from "next/link";
import {PageContainer} from "@/components/layout/PageContainer";
import {SectionTitle} from "@/components/ui/SectionTitle";
import {Badge} from "@/components/ui/Badge";
import {Button} from "@/components/ui/Button";
import {LearningCatalog,LearningProgress} from "@/components/learning/LearningCatalog";
import {overview,getCatalog,learningIds} from "@/lib/learning/catalog";
import {levels,lessons} from "@/lib/learning/content";
import {isSection} from "@/lib/learning/model";
import {showLearning,isLearningPublished} from "@/lib/learning/visibility";
import {getLocale,withLocale} from "@/lib/i18n";
import {pageMetadata} from "@/lib/seo";
type Props={params:Promise<{locale:string;section:string}>};
export async function generateMetadata({params}:Props){const {locale:value,section}=await params;const locale=getLocale(value);if(!showLearning()||!isSection(section))return {};const x=overview(locale).find(x=>x.id===section)!;const m=pageMetadata(locale,`/learning/${section}`,x.title,x.description);return isLearningPublished()?m:{...m,robots:{index:false,follow:false}}}
export default async function Page({params}:Props){
 const {locale:value,section}=await params;if(!showLearning()||!isSection(section))notFound();const locale=getLocale(value);const t=(vi:string,en:string)=>locale==="vi"?vi:en;const info=overview(locale).find(x=>x.id===section)!;
 return <PageContainer>
 <Button variant="ghost" href={withLocale(locale,"/learning")}>← BA Learning Hub</Button>
 <header className="mt-4">{!isLearningPublished()&&<Badge>{t("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}<SectionTitle as="h1" className="mt-3" title={info.title} description={info.description}/></header>
 <nav aria-label={t("Các phần học tập","Learning sections")} className="mt-6 flex flex-wrap gap-2">{overview(locale).map(x=><Link key={x.id} aria-current={x.id===section?"page":undefined} className={`inline-flex min-h-11 items-center rounded-lg border border-neutral-200 px-3 text-sm font-medium dark:border-neutral-800 ${x.id===section?"bg-[var(--accent-soft)] text-[var(--accent)]":""}`} href={withLocale(locale,`/learning/${x.id}`)}>{x.title}</Link>)}</nav>
 <div className="mt-6"><LearningProgress locale={locale} ids={learningIds}/></div>
 {section==="roadmap"?<div className="mt-8 grid gap-5 sm:grid-cols-2">{levels.map((level,index)=><section key={level.id} className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950"><p className="text-xs font-semibold text-[var(--accent)]">{t("Cấp độ","Level")} {index+1}</p><h2 className="mt-2 font-serif text-2xl">{level.title[locale]}</h2><p className="mt-3 text-sm leading-7">{level.goal[locale]}</p><p className="mt-3 text-sm font-semibold">{t("Kết quả mong đợi","Expected outputs")}</p><p className="mt-1 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{level.outcome[locale]}</p><ul className="mt-4 space-y-1">{level.lessons.map(id=><li key={id}><Link className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent)] hover:underline" href={withLocale(locale,`/learning/lessons#lesson-${id}`)}>{lessons.find(x=>x.id===id)!.title[locale]} →</Link></li>)}</ul></section>)}</div>:<LearningCatalog locale={locale} {...getCatalog(section,locale)}/>}
 </PageContainer>
}

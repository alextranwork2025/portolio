import {notFound} from "next/navigation";
import {PageContainer} from "@/components/layout/PageContainer";
import {Button} from "@/components/ui/Button";
import {Badge} from "@/components/ui/Badge";
import {HrmLab,WorkflowLab,RulesLab} from "@/components/demo-center/Labs";
import {demos,getDemo,text} from "@/lib/demo-center/catalog";
import {showDemoCenter,isDemoCenterPublished} from "@/lib/demo-center/visibility";
import {getLocale,withLocale} from "@/lib/i18n";
import {pageMetadata} from "@/lib/seo";
type Props={params:Promise<{locale:string;slug:string}>};
export async function generateMetadata({params}:Props){
 const {locale:raw,slug}=await params;const locale=getLocale(raw);const d=getDemo(slug);if(!d||!showDemoCenter())return {};
 const m=pageMetadata(locale,d.path,text(d.title,locale),text(d.description,locale));return isDemoCenterPublished()?m:{...m,robots:{index:false,follow:false}};
}
export default async function Page({params}:Props){
 const {locale:raw,slug}=await params;const locale=getLocale(raw);const d=getDemo(slug);if(!d||!showDemoCenter())notFound();const l=(vi:string,en:string)=>locale==="vi"?vi:en;
 return <PageContainer><Button href={withLocale(locale,"/demos")} variant="secondary">{l("← Tất cả Lab","← All labs")}</Button><header className="mt-6 max-w-4xl"><div className="flex flex-wrap gap-2"><Badge>{l("Mô phỏng nghiệp vụ","Business simulation")}</Badge>{!isDemoCenterPublished()&&<Badge>{l("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}</div><h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{text(d.title,locale)}</h1><p className="mt-3 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{text(d.description,locale)}</p><p className="mt-3 text-sm leading-6">{text(d.task,locale)}</p><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Quy tắc và dữ liệu chỉ phục vụ minh họa; không phải chính sách nhân sự, phân quyền thật hay quy trình của khách hàng. Không lưu trữ dữ liệu.","Rules and data are illustrative: not employment policy, real authorization or client workflows. No data is stored.")}</p></header>
 <div className="mt-8">{slug==="hrm"?<HrmLab locale={locale}/>:slug==="workflow"?<WorkflowLab locale={locale}/>:<RulesLab locale={locale}/>}</div>
 <section className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800"><h2 className="font-serif text-3xl">{l("Minh chứng phân tích nghiệp vụ","Business analysis evidence")}</h2><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Mỗi yêu cầu liên kết quy tắc và kết quả kỳ vọng để nghiệm thu. Không phải kết quả kiểm thử thực tế tại khách hàng.","Each requirement links a rule to an expected acceptance outcome. Not real client acceptance evidence.")}</p><div className="mt-4 grid gap-3 md:grid-cols-3">{d.trace.map(row=><article className="rounded-2xl border border-neutral-200 p-4 dark:border-neutral-800" key={row.req}><div className="flex flex-wrap gap-1"><Badge>{row.req}</Badge><Badge>{row.rule}</Badge><Badge>{row.ac}</Badge></div><p className="mt-3 text-sm font-semibold leading-6">{text(row.requirement,locale)}</p><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{text(row.expected,locale)}</p></article>)}</div></section>
 <section className="mt-8"><h2 className="font-serif text-2xl">{l("Lab khác","Other labs")}</h2><div className="mt-3 flex flex-wrap gap-2">{demos.filter(x=>x.slug!==slug).map(x=><Button key={x.slug} href={withLocale(locale,x.path)} variant="secondary">{text(x.title,locale)}</Button>)}<Button href={withLocale(locale,"/artifacts")} variant="secondary">{l("Thư viện BA","BA Artifact Library")}</Button></div></section>
 </PageContainer>
}

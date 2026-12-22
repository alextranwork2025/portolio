import {notFound} from "next/navigation";
import Link from "next/link";
import {PageContainer} from "@/components/layout/PageContainer";
import {SectionTitle} from "@/components/ui/SectionTitle";
import {Badge} from "@/components/ui/Badge";
import {Button} from "@/components/ui/Button";
import {LearningProgress} from "@/components/learning/LearningCatalog";
import {overview,learningIds} from "@/lib/learning/catalog";
import {showLearning,isLearningPublished} from "@/lib/learning/visibility";
import {getLocale,withLocale} from "@/lib/i18n";
import {pageMetadata} from "@/lib/seo";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){const loc=getLocale((await params).locale);if(!showLearning())return {};const m=pageMetadata(loc,"/learning","BA Learning Hub",loc==="vi"?"Lộ trình học và thực hành Business Analysis.":"Business analysis learning roadmap and practice.");return isLearningPublished()?m:{...m,robots:{index:false,follow:false}}}
export default async function Page({params}:Props){
 if(!showLearning())notFound();const locale=getLocale((await params).locale);const t=(vi:string,en:string)=>locale==="vi"?vi:en;
 return <PageContainer>
 <header>{!isLearningPublished()&&<Badge>{t("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}<SectionTitle as="h1" className="mt-3" title="BA Learning Hub" description={t("Học Business Analysis từ nền tảng đến thực hành, theo lộ trình của bạn. Chọn cấp độ hoặc chủ đề để bắt đầu.","Learn business analysis from foundations to application, at your own pace. Choose a level or topic to begin.")}/><p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-600 dark:text-neutral-400">{t("Nội dung tham chiếu và tình huống giả lập, không phải chương trình chứng nhận hoặc dữ liệu khách hàng.","Reference material and simulated scenarios, not a certification program or client data.")}</p><div className="mt-6 flex flex-wrap gap-3"><Button href={withLocale(locale,"/learning/roadmap")}>{t("Bắt đầu lộ trình","Start roadmap")}</Button><Button variant="secondary" href={withLocale(locale,"/learning/interview")}>{t("Luyện phỏng vấn","Prepare for interviews")}</Button></div></header>
 <div className="mt-8"><LearningProgress locale={locale} ids={learningIds}/></div>
 <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{overview(locale).map(x=><Link key={x.id} href={withLocale(locale,`/learning/${x.id}`)} className="rounded-2xl border border-neutral-200 bg-white p-6 hover:border-[var(--accent)] dark:border-neutral-800 dark:bg-neutral-950"><p className="text-sm font-semibold text-[var(--accent)]">{x.count} {t("mục","items")}</p><h2 className="mt-3 font-serif text-xl">{x.title}</h2><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{x.description}</p><p className="mt-4 text-sm font-semibold">{t("Khám phá","Explore")} →</p></Link>)}</div>
 <section className="mt-12"><SectionTitle title={t("Học qua minh chứng","Learn through evidence")} description={t("Áp dụng kiến thức vào các tài liệu và mô phỏng hiện có trên portfolio.","Apply knowledge through existing portfolio artifacts and simulations.")}/><div className="mt-5 flex flex-wrap gap-3">{[["/methodology",t("Phương pháp BA","BA Methodology")],["/case-studies","Case Study"],["/artifacts",t("Tài liệu BA","BA Artifact Library")],["/demos","BA Labs"]].map(([path,label])=><Button key={path} href={withLocale(locale,path)} variant="secondary">{label}</Button>)}</div></section>
 </PageContainer>
}

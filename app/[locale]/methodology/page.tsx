import {notFound} from "next/navigation";
import {PageContainer} from "@/components/layout/PageContainer";
import {Button} from "@/components/ui/Button";
import {Badge} from "@/components/ui/Badge";
import {stages,localize} from "@/lib/methodology/catalog";
import {showMethodology,isMethodologyPublished} from "@/lib/methodology/visibility";
import {getLocale,withLocale} from "@/lib/i18n";
import {pageMetadata} from "@/lib/seo";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){
 const locale=getLocale((await params).locale);if(!showMethodology())return {};
 const m=pageMetadata(locale,"/methodology",locale==="vi"?"Phương pháp phân tích nghiệp vụ":"BA Methodology",locale==="vi"?"Khung thực hành BA từ Discovery đến UAT, kỹ thuật và checklist liên kết minh chứng.":"Practical BA framework from Discovery to UAT, with techniques, checklists and evidence.");
 return isMethodologyPublished()?m:{...m,robots:{index:false,follow:false}};
}
export default async function Page({params}:Props){
 if(!showMethodology())notFound();const locale=getLocale((await params).locale);const l=(vi:string,en:string)=>locale==="vi"?vi:en;
 return <PageContainer><header className="max-w-4xl">{!isMethodologyPublished()&&<Badge>{l("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}<h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{l("Phương pháp phân tích nghiệp vụ","BA Methodology")}</h1><p className="mt-4 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{l("Một khung thực hành đề xuất để chuyển vấn đề kinh doanh thành yêu cầu, mô hình, sản phẩm và bằng chứng nghiệm thu. Các ví dụ trên portfolio minh họa cách áp dụng từng giai đoạn.","A proposed practical framework for translating business problems into requirements, models, delivery and acceptance evidence. Portfolio examples illustrate how each stage can be applied.")}</p><p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Đây là khung tham chiếu linh hoạt, không phải phương pháp đã được chứng nhận hay kết quả thực tế của khách hàng.","This is a flexible reference framework, not a certified methodology or actual client outcomes.")}</p></header>
 <section className="mt-8"><h2 className="font-serif text-2xl">{l("Vòng đời phân tích nghiệp vụ","Business analysis lifecycle")}</h2><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Có thể lặp lại các giai đoạn khi cần bổ sung thông tin hoặc xử lý change request; không phải quy trình một chiều.","Revisit stages when information changes or change requests arise; this is not a one-way process.")}</p>
 <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{stages.map((s,i)=><li key={s.slug} className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"><p className="text-xs font-semibold text-[var(--accent)]">{l("Giai đoạn","Stage")} {i+1}</p><h3 className="mt-2 font-serif text-xl leading-tight">{localize(s.title,locale)}</h3><p className="mb-4 mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{localize(s.summary,locale)}</p><Button href={withLocale(locale,"/methodology/"+s.slug)} className="mt-auto" variant="secondary">{l("Xem giai đoạn","Explore stage")} {i+1}</Button></li>)}</ol>
 </section><section className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800"><h2 className="font-serif text-2xl">{l("Bộ công cụ thực hành","Practical toolkit")}</h2><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Mỗi giai đoạn có 5 mục tự rà soát, tiến độ và checklist Markdown sao chép được. Chọn giai đoạn để áp dụng cho dự án của bạn.","Each stage includes five self-review items, progress and a copyable Markdown checklist. Select a stage to apply it to your project.")}</p><div className="mt-4 grid gap-3 sm:grid-cols-2">{stages.map(s=><Button key={s.slug} href={withLocale(locale,"/methodology/"+s.slug+"#checklist-title")} variant="secondary">{localize(s.title,locale)} · {l("Checklist","Checklist")}</Button>)}</div>
 <div className="mt-6 flex flex-wrap gap-3"><Button href={withLocale(locale,"/artifacts")}>{l("Thư viện tài liệu BA","BA Artifact Library")}</Button><Button href={withLocale(locale,"/demos")} variant="secondary">{l("Trải nghiệm Lab","Explore labs")}</Button><Button href={withLocale(locale,"/case-studies")} variant="secondary">{l("Case Study","Case studies")}</Button></div></section>
 </PageContainer>
}

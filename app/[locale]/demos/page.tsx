import {notFound} from "next/navigation";
import {PageContainer} from "@/components/layout/PageContainer";
import {Button} from "@/components/ui/Button";
import {Badge} from "@/components/ui/Badge";
import {demos,text} from "@/lib/demo-center/catalog";
import {isDemoCenterPublished,showDemoCenter} from "@/lib/demo-center/visibility";
import {getLocale,withLocale} from "@/lib/i18n";
import {pageMetadata} from "@/lib/seo";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){
 const locale=getLocale((await params).locale);if(!showDemoCenter())return {};
 const m=pageMetadata(locale,"/demos",locale==="vi"?"Trung tâm demo nghiệp vụ":"Interactive Demo Center",locale==="vi"?"Bốn mô phỏng tương tác giúp khám phá năng lực phân tích nghiệp vụ.":"Four interactive simulations demonstrating business analysis skills.");
 return isDemoCenterPublished()?m:{...m,robots:{index:false,follow:false}};
}
export default async function Page({params}:Props){
 if(!showDemoCenter())notFound();
 const locale=getLocale((await params).locale);const l=(vi:string,en:string)=>locale==="vi"?vi:en;
 return <PageContainer><header className="max-w-4xl"><div className="flex flex-wrap gap-2"><Badge>{l("Dữ liệu giả lập","Synthetic data")}</Badge>{!isDemoCenterPublished()&&<Badge>{l("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}</div><h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{l("Trung tâm demo nghiệp vụ","Interactive Demo Center")}</h1><p className="mt-4 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{l("Tự thao tác với bốn bài toán nghiệp vụ: kiểm soát dữ liệu, hồ sơ nhân sự, phê duyệt và bảng quyết định. Mỗi Lab cho thấy cách yêu cầu được chuyển thành hành vi kiểm thử được.","Try four business scenarios: data controls, employee profiles, approvals and decision tables. Each lab shows how requirements translate into testable behavior.")}</p><p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Không cần đăng nhập. Tất cả là ví dụ thiết kế, không phải hệ thống hoặc kết quả triển khai thực tế.","No login required. All are design examples, not actual systems or implementation outcomes.")}</p></header>
 <div className="mt-8 grid gap-4 md:grid-cols-2">{demos.map(d=><article key={d.slug} className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6"><h2 className="font-serif text-2xl">{text(d.title,locale)}</h2><p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{text(d.description,locale)}</p><div className="mt-4 flex flex-wrap gap-2">{d.skills.map(skill=><Badge key={skill.en}>{text(skill,locale)}</Badge>)}</div><p className="mb-5 mt-4 text-sm leading-7">{text(d.task,locale)}</p><div className="mt-auto"><Button href={withLocale(locale,d.path)}>{l("Mở Lab","Open lab")} · {text(d.title,locale)}</Button></div></article>)}</div>
 <div className="mt-8 border-t border-neutral-200 pt-6 dark:border-neutral-800"><Button href={withLocale(locale,"/artifacts")} variant="secondary">{l("Xem tài liệu BA liên quan","Explore BA artifacts")}</Button></div></PageContainer>
}

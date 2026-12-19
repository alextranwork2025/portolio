import { pageMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ExperienceGrid } from "@/components/project/ExperienceGrid";
import { Button } from "@/components/ui/Button";
import { getLocale, withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";

type Props = { params: Promise<{locale:string}> };
export default async function Page({params}: Props) {
  const locale = getLocale((await params).locale);
  const l = (vi:string,en:string) => label(locale,vi,en);
  return <PageContainer>
    <SectionTitle as="h1" title={l("Kinh nghiệm dự án","Project experience")} description={l("Các hệ thống tôi đã tham gia và đóng góp, theo hồ sơ nghề nghiệp.","Systems I contributed to, as documented in my professional profile.")}/>
    <div className="mt-8"><ExperienceGrid locale={locale}/></div>
    <section className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950 sm:p-8">
      <h2 className="font-serif text-2xl">{l("Tìm hiểu cách tôi phân tích","Explore my analysis approach")}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-600 dark:text-neutral-400">{l("Case Study là các bài toán mô phỏng riêng biệt, minh họa phương pháp làm việc; không phải tài liệu nội bộ hoặc kết quả của các dự án trên.","Case studies are separate simulated scenarios showing my working methods; they are not internal deliverables or outcomes of the above projects.")}</p>
      <Button className="mt-5" href={withLocale(locale,"/case-studies")} variant="secondary">{l("Xem Case Study","View case studies")}</Button>
    </section>
  </PageContainer>;
}

export async function generateMetadata({params}: Props) { const locale=getLocale((await params).locale); return pageMetadata(locale,"/projects",label(locale,"Kinh nghiệm dự án","Project experience"),label(locale,"Các dự án ERP, LMS, quản lý trường đại học và tài sản bệnh viện theo CV công khai.","ERP, LMS, university management and hospital asset management project experience from the public CV.")); }

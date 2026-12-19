import { showMethodology } from "@/lib/methodology/visibility";
import { showDemoCenter } from "@/lib/demo-center/visibility";
import { showArtifactLibrary } from "@/lib/artifact/visibility";
import { ArticlesSection } from "@/components/sections/Articles";
import { pageMetadata } from "@/lib/seo";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { ExampleList } from "@/components/project/ExampleList";
import { ExperienceGrid } from "@/components/project/ExperienceGrid";
import { getLocale, withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";
type Props = { params: Promise<{locale:string}> };
export default async function Home({params}: Props) {
  const locale = getLocale((await params).locale);
  const l = (vi:string,en:string) => label(locale,vi,en);
  return <>
    <Hero locale={locale}/>
    <section className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4"><SectionTitle title={l("Dự án tiêu biểu", "Selected project experience")} description={l("Các hệ thống tôi đã tham gia phân tích theo hồ sơ nghề nghiệp.", "Systems I contributed to, as documented in my professional profile.")}/><Button href={withLocale(locale,"/projects")} variant="secondary">{l("Tất cả dự án","All projects")}</Button></div>
        <div className="mt-6"><ExperienceGrid locale={locale} compact/></div>
      </Container>
    </section>
    <section className="border-y border-neutral-200 py-10 dark:border-neutral-800 sm:py-14">
      <Container><SectionTitle title={l("Case Study nghiệp vụ","Business analysis case studies")} description={l("Ba bài toán mô phỏng thể hiện cách phân tích quy trình, yêu cầu và tiêu chí nghiệm thu; không phải kết quả triển khai thực tế.","Three simulated scenarios demonstrating process analysis, requirements and acceptance criteria; not production outcomes.")}/><div className="mt-6"><ExampleList locale={locale} kind="case-studies" showFilters={false}/></div><div className="mt-6"><Button href={withLocale(locale,"/case-studies")} variant="secondary">{l("Tất cả Case Study","All case studies")}</Button></div></Container>
    </section>
    <section className="py-10 sm:py-14"><Container><SectionTitle title={l("Kinh nghiệm & kỹ năng","Experience & skills")} description={l("Nền tảng phân tích nghiệp vụ, kiểm thử và phát triển phần mềm hỗ trợ tôi kết nối yêu cầu với triển khai.","A background in business analysis, testing and software development helps me connect requirements to delivery.")}/><div className="mt-5 flex flex-wrap gap-3"><Button href={withLocale(locale,"/about")} variant="secondary">{l("Hồ sơ nghề nghiệp","Professional profile")}</Button><Button href={withLocale(locale,"/skills")} variant="secondary">{l("Xem kỹ năng","Explore skills")}</Button></div></Container></section>
    {showMethodology()&&<section className="border-t border-neutral-200 py-10 dark:border-neutral-800 sm:py-14"><Container><div className="flex flex-wrap items-center justify-between gap-5"><SectionTitle title={l("Phương pháp phân tích nghiệp vụ","BA methodology")} description={l("Khung thực hành từ Discovery đến UAT, liên kết tài liệu, mô hình và checklist.","Practical framework from discovery to UAT, linked to artifacts, models and checklists.")}/><Button href={withLocale(locale,"/methodology")}>{l("Khám phá phương pháp","Explore methodology")}</Button></div></Container></section>}
    {showDemoCenter()&&<section className="border-t border-neutral-200 py-10 dark:border-neutral-800 sm:py-14"><Container><div className="flex flex-wrap items-center justify-between gap-5"><SectionTitle title={l("Demo nghiệp vụ","Interactive demos")} description={l("Bốn Lab tương tác: Payroll, HRM, Workflow và Business Rules.","Four interactive labs: Payroll, HRM, Workflow and Business Rules.")}/><Button href={withLocale(locale,"/demos")}>{l("Trải nghiệm demo","Explore demos")}</Button></div></Container></section>}
    {showArtifactLibrary()&&<section className="border-t border-neutral-200 py-10 dark:border-neutral-800 sm:py-14"><Container><div className="flex flex-wrap items-center justify-between gap-5"><SectionTitle title={l("Thư viện tài liệu BA","BA Artifact Library")} description={l("10 tài liệu mẫu liên kết từ BRD đến UAT, gồm mô hình và hướng dẫn thực hành.","10 connected sample deliverables from BRD to UAT, including models and practical guidance.")}/><Button href={withLocale(locale,"/artifacts")}>{l("Khám phá tài liệu","Explore artifacts")}</Button></div></Container></section>}
    <ArticlesSection locale={locale}/>
    <ContactCTA locale={locale}/>
  </>;
}

export async function generateMetadata({params}: Props) { const locale=getLocale((await params).locale); return pageMetadata(locale,"",label(locale,"Trần Việt Anh – Business Analyst","Trần Việt Anh – Business Analyst"),label(locale,"Portfolio của Trần Việt Anh: kinh nghiệm Business Analyst về ERP, HRM, Payroll, dự án và Case Study nghiệp vụ.","Portfolio of Trần Việt Anh: business analysis experience in ERP, HRM, payroll, projects and simulated case studies.")); }

import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/structured-data";
import { getBaseUrl } from "@/lib/utils";
import { showLearning } from "@/lib/learning/visibility";
import { showMethodology } from "@/lib/methodology/visibility";
import { showDemoCenter } from "@/lib/demo-center/visibility";
import { showPayrollLab } from "@/lib/demo/visibility";
import { showArtifactLibrary } from "@/lib/artifact/visibility";
import { demos } from "@/lib/demo-center/catalog";
import { getVisibleArticles } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ExampleList } from "@/components/project/ExampleList";
import { ExperienceGrid } from "@/components/project/ExperienceGrid";
import { getLocale, withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";

type Props = { params: Promise<{locale:string}> };

export default async function Home({params}: Props) {
  const locale = getLocale((await params).locale);
  const l = (vi:string,en:string) => label(locale,vi,en);
  const labs = demos.filter(d => d.slug === "payroll" ? showPayrollLab() : showDemoCenter());
  const resources = [
    ...(showLearning() ? [{ href:"/learning", icon:"layers" as const, title:"BA Learning Hub", description:l("Lộ trình học, tình huống thực hành và phỏng vấn.", "Learning paths, practice scenarios and interview preparation.") }] : []),
    ...(showArtifactLibrary() ? [{ href:"/artifacts", icon:"document" as const, title:l("Thư viện tài liệu BA", "BA Artifact Library"), description:l("Tài liệu mẫu liên kết từ BRD đến UAT.", "Connected sample deliverables from BRD to UAT.") }] : []),
    ...(getVisibleArticles(locale).length ? [{ href:"/articles", icon:"message" as const, title:l("Bài viết chuyên môn", "Knowledge hub"), description:l("Góc nhìn thực hành về BA, ERP và AI.", "Practical perspectives on BA, ERP and AI.") }] : []),
  ];
  const linkFocus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
  return <>
    <JsonLd data={websiteSchema(getBaseUrl(),locale)}/>
    <Hero locale={locale} labCount={labs.length}/>

    <section id="featured-projects" aria-label={l("Dự án tiêu biểu", "Featured projects")} className="scroll-mt-20 py-8 sm:py-11">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionTitle title={l("Dự án tiêu biểu", "Selected projects")} description={l("Kinh nghiệm tham gia phân tích hệ thống doanh nghiệp và sản phẩm số.", "Experience analyzing enterprise systems and digital products.")}/>
          <Button href={withLocale(locale,"/projects")} variant="secondary">{l("Tất cả dự án", "All projects")}</Button>
        </div>
        <div className="mt-5"><ExperienceGrid locale={locale} compact/></div>
      </Container>
    </section>

    <section id="featured-cases" aria-label={l("Case Study tiêu biểu", "Featured case studies")} className="scroll-mt-20 border-y border-neutral-200 py-8 dark:border-neutral-800 sm:py-11">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionTitle title={l("Case Study nghiệp vụ","Business analysis case studies")} description={l("Bài toán mô phỏng để chứng minh cách phân tích quy trình, quy tắc và nghiệm thu; không phải kết quả triển khai thực tế.", "Simulated cases that demonstrate process analysis, business rules and acceptance criteria—not production outcomes.")}/>
          <Button href={withLocale(locale,"/case-studies")} variant="secondary">{l("Tất cả Case Study", "All case studies")}</Button>
        </div>
        <div className="mt-5"><ExampleList locale={locale} kind="case-studies" showFilters={false}/></div>
      </Container>
    </section>

    {labs.length > 0 && <section id="featured-labs" aria-label={l("Lab tương tác", "Interactive labs")} className="scroll-mt-20 py-8 sm:py-11">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionTitle title={l("Trải nghiệm Lab nghiệp vụ", "Try a business analysis lab")} description={l("Thử xử lý tình huống, kiểm tra quy tắc và quan sát kết quả trên dữ liệu giả lập.", "Solve scenarios, test rules and observe results using synthetic data.")}/>
          {showDemoCenter() && <Button href={withLocale(locale,"/demos")} variant="secondary">{l("Tất cả Lab", "All labs")}</Button>}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {labs.map(d => <Link key={d.slug} prefetch={false} href={withLocale(locale,d.path)} className={`group flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-[var(--accent)] dark:border-neutral-800 dark:bg-neutral-950 ${linkFocus}`}>
            <span className="flex items-start justify-between gap-2"><h3 className="text-base font-semibold leading-6">{d.title[locale]}</h3><Icon name="arrow" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"/></span>
            <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{d.description[locale]}</p>
          </Link>)}
        </div>
      </Container>
    </section>}

    {showMethodology() && <section aria-label={l("Phương pháp phân tích nghiệp vụ", "BA methodology")} className="border-t border-neutral-200 py-8 dark:border-neutral-800 sm:py-11">
      <Container>
        <div className="grid items-center gap-5 rounded-2xl border border-neutral-200 bg-[var(--accent-soft)] p-5 dark:border-neutral-800 sm:p-7 lg:grid-cols-[1fr_auto]">
          <div><h2 className="font-serif text-2xl leading-tight sm:text-3xl">{l("Phương pháp làm việc", "How I work")}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-neutral-700 dark:text-neutral-300">{l("Từ Discovery đến UAT: làm rõ mục tiêu, mô hình hóa, đặc tả và kiểm chứng yêu cầu.", "From discovery to UAT: clarify objectives, model processes, specify and validate requirements.")}</p>
          </div>
          <div className="flex flex-wrap gap-3"><Button href={withLocale(locale,"/methodology")}>{l("Khám phá phương pháp", "Explore methodology")}</Button><Button href={withLocale(locale,"/skills")} variant="secondary">{l("Kỹ năng", "Skills")}</Button></div>
        </div>
      </Container>
    </section>}

    {resources.length > 0 && <section aria-label={l("Kiến thức và tài nguyên", "Knowledge and resources")} className="border-t border-neutral-200 py-8 dark:border-neutral-800 sm:py-11">
      <Container>
        <SectionTitle title={l("Kiến thức & tài nguyên", "Knowledge & resources")} description={l("Khám phá tài liệu và kiến thức Business Analysis theo nhu cầu.", "Explore practical business analysis guides and resources.")}/>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map(r => <Link key={r.href} prefetch={false} href={withLocale(locale,r.href)} className={`flex min-w-0 items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-[var(--accent)] dark:border-neutral-800 dark:bg-neutral-950 ${linkFocus}`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name={r.icon}/></span>
            <div className="min-w-0 flex-1"><h3 className="font-semibold leading-6">{r.title}</h3><p className="mt-1 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{r.description}</p></div>
            <Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"/>
          </Link>)}
        </div>
      </Container>
    </section>}

    <ContactCTA locale={locale}/>
  </>;
}

export async function generateMetadata({params}: Props) {
  const locale=getLocale((await params).locale);
  return pageMetadata(locale,"",label(locale,"Trần Việt Anh | Business Analyst tại Hà Nội","Trần Việt Anh | Business Analyst in Hanoi"),label(locale,"Portfolio của Trần Việt Anh (Alex): Business Analyst tại Hà Nội, kinh nghiệm ERP, HRM, Payroll, case study, tài liệu mẫu và lộ trình học BA.","Explore Trần Việt Anh (Alex), a Business Analyst in Hanoi: ERP, HRM and payroll experience, case studies, sample artifacts and BA learning resources."));
}

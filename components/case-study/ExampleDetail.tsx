import { showArtifactLibrary } from "@/lib/artifact/visibility";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProcessDiagram } from "@/components/case-study/ProcessDiagram";
import { Deliverables } from "@/components/case-study/Deliverables";
import { ArtifactMatrix, ArtifactRules, ArtifactScenarios } from "@/components/case-study/CaseArtifact";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getExamples,label } from "@/data/mvp";
import { showPayrollLab } from "@/lib/demo/visibility";
import { getCaseArtifact } from "@/data/case-artifacts";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";
import type { ReactNode } from "react";

type Item=ReturnType<typeof getExamples>[number];
function Section({id,title,children}:{id:string;title:string;children:ReactNode}) {
  return <section id={id} className="min-w-0 scroll-mt-24 border-t border-neutral-200 py-6 dark:border-neutral-800 sm:py-8">
    <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{title}</h2>
    <div className="mt-4 min-w-0 text-sm leading-7 text-neutral-700 dark:text-neutral-300 sm:text-base">{children}</div>
  </section>;
}
export function ExampleDetail({locale,item,kind}:{locale:Locale;item:Item;kind:string}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  const artifact=getCaseArtifact(item.slug,locale);
  const cases=getExamples(locale);
  const next=cases[(cases.findIndex(c=>c.slug===item.slug)+1)%cases.length];
  const sections = [
    {id:"context",title:l("Bối cảnh & vai trò","Context & role")},
    {id:"process",title:l("Quy trình AS-IS / TO-BE","AS-IS / TO-BE")},
    {id:"requirements",title:l("Yêu cầu nghiệp vụ","Requirements")},
    ...(artifact?[{id:"artifact",title:l("Mẫu sản phẩm phân tích","Analysis artifact")}]:[]),
    {id:"rules",title:l("Business Rules","Business rules")},
    {id:"acceptance",title:l("Tiêu chí nghiệm thu","Acceptance criteria")},
    {id:"impact",title:l("Tác động kỳ vọng","Expected impact")},
  ];
  return <PageContainer>
    <Button href={withLocale(locale,kind==="projects"?"/projects":"/case-studies")} variant="secondary">{l("← Quay lại danh sách","← Back to list")}</Button>
    <header className="mt-6 max-w-4xl">
      <div className="flex flex-wrap gap-2"><Badge>{item.domain}</Badge><Badge>{l("Case Study mô phỏng","Simulated case study")}</Badge></div>
      <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">{item.title}</h1>
      <p className="mt-4 text-base leading-7 text-neutral-600 dark:text-neutral-400 sm:text-lg">{item.summary}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"><h2 className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{l("Vấn đề cần giải quyết","Problem to solve")}</h2><p className="mt-2 text-sm font-medium leading-6">{item.problem}</p></div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"><h2 className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{l("Vai trò phân tích","Analysis role")}</h2><p className="mt-2 text-sm font-medium leading-6">{item.role}</p></div>
      </div>
      <p className="mt-3 text-xs leading-6 text-neutral-600 dark:text-neutral-400">{l("Bài toán và tài liệu bên dưới là thiết kế minh họa, không phải hồ sơ dự án thực tế hoặc kết quả đã triển khai.","The scenario and artifacts below are illustrative designs, not actual project records or delivered outcomes.")}</p>
      {item.slug==="payroll-validation"&&showPayrollLab()&&<div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--accent)] bg-[var(--accent-soft)] p-4 sm:p-5"><div><h2 className="font-semibold text-[var(--accent)]">{l("Thử quy trình trực tiếp","Try the interactive workflow")}</h2><p className="mt-1 text-sm leading-6">{l("Kiểm tra dữ liệu giả lập, xử lý sai lệch và khóa kỳ theo Business Rules.","Validate synthetic data, resolve issues and lock a period according to business rules.")}</p></div><Button href={withLocale(locale,"/case-studies/payroll-validation/demo")}>{l("Mở Payroll Lab","Open Payroll Lab")}</Button></div>}
      {item.slug==="payroll-validation"&&showArtifactLibrary()&&<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"><p className="text-sm leading-6">{l("Xem bộ 10 tài liệu mẫu liên kết với bài toán này.","Explore 10 connected sample artifacts for this scenario.")}</p><Button href={withLocale(locale,"/artifacts")} variant="secondary">{l("Thư viện tài liệu","Artifact library")}</Button></div>}
    </header>
    <div className="mt-6 grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
      <aside className="min-w-0">
        <nav aria-label={l("Mục lục","Case contents")} className="rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950 lg:sticky lg:top-24">
          <p className="px-2 pt-1 text-xs font-semibold text-neutral-600 dark:text-neutral-400">{l("Mục lục","Contents")}</p>
          <ul className="mt-1 grid grid-cols-2 gap-1 lg:grid-cols-1">{sections.map(s=><li key={s.id} className="min-w-0"><a href={`#${s.id}`} className="flex min-h-11 items-center rounded-lg px-2 py-2 text-xs font-medium leading-5 text-neutral-700 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] dark:text-neutral-300 sm:text-sm">{s.title}</a></li>)}</ul>
        </nav>
      </aside>
      <div className="min-w-0">
        <Section id="context" title={sections[0].title}><p>{item.context}</p><h3 className="mt-4 text-sm font-semibold">{l("Các bên liên quan","Stakeholders")}</h3><div className="mt-2 flex flex-wrap gap-2">{item.stakeholders.map(s=><Badge key={s}>{s}</Badge>)}</div></Section>
        <Section id="process" title={l("So sánh quy trình AS-IS / TO-BE","Compare AS-IS / TO-BE")}><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl border border-neutral-200 p-3 dark:border-neutral-800"><h3 className="mb-3 font-semibold">{l("AS-IS · Hiện tại","AS-IS · Current")}</h3><ProcessDiagram steps={item.asIs} variant="flow"/></div><div className="rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] p-3"><h3 className="mb-3 font-semibold text-[var(--accent)]">{l("TO-BE · Đề xuất","TO-BE · Proposed")}</h3><ProcessDiagram steps={item.toBe} variant="flow"/></div></div></Section>
        <Section id="requirements" title={l("Yêu cầu nghiệp vụ","Business requirements")}><ul className="list-disc space-y-2 pl-5">{item.requirements.map(r=><li key={r}>{r}</li>)}</ul></Section>
        {artifact&&<Section id="artifact" title={l("Mẫu sản phẩm phân tích","Analysis artifact")}><ArtifactMatrix artifact={artifact} locale={locale}/></Section>}
        <Section id="rules" title="Business Rules">{artifact?<ArtifactRules artifact={artifact} locale={locale}/>:<ul className="list-disc pl-5">{item.rules.map(r=><li key={r}>{r}</li>)}</ul>}</Section>
        <Section id="acceptance" title={l("Tiêu chí nghiệm thu","Acceptance criteria")}>{artifact?<ArtifactScenarios artifact={artifact} locale={locale}/>:<ul className="list-disc pl-5">{item.ac.map(a=><li key={a}>{a}</li>)}</ul>}</Section>
        <Section id="impact" title={l("Tác động kỳ vọng & bài học","Expected impact & lessons")}><p>{item.impact}</p><p className="mt-3">{item.lesson}</p><h3 className="mt-5 text-sm font-semibold">{l("Sản phẩm phân tích đề xuất","Proposed deliverables")}</h3><div className="mt-2"><Deliverables items={item.deliverables}/></div></Section>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950"><div className="min-w-0"><p className="text-xs text-neutral-600 dark:text-neutral-400">{l("Case Study tiếp theo","Next case study")}</p><p className="mt-1 font-semibold">{next.title}</p></div><Button className="gap-2" href={withLocale(locale,`/case-studies/${next.slug}`)} variant="secondary">{l("Xem Case Study","View case study")}<Icon name="arrow" className="h-4 w-4"/></Button></div>
        <div className="mt-5 flex flex-wrap gap-3"><Button href={withLocale(locale,"/contact")}>{l("Liên hệ","Contact")}</Button><Button href={withLocale(locale,"/projects")} variant="secondary">{l("Dự án thực tế","Project experience")}</Button></div>
      </div>
    </div>
  </PageContainer>;
}

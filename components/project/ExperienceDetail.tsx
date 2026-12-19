import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { getExperience } from "@/data/experience";
import { label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

type Project = ReturnType<typeof getExperience>[number];
export function ExperienceDetail({ locale, item }: { locale: Locale; item: Project }) {
  const l = (vi: string, en: string) => label(locale, vi, en);
  const projects = getExperience(locale);
  const next = projects[(projects.findIndex(p => p.slug === item.slug) + 1) % projects.length];
  return <PageContainer>
    <Button href={withLocale(locale, "/projects")} variant="secondary">{l("← Tất cả dự án", "← All projects")}</Button>
    <header className="mt-6 max-w-4xl">
      <div className="flex flex-wrap gap-2"><Badge>{item.domain}</Badge><Badge>{l("Kinh nghiệm thực tế", "Professional experience")}</Badge></div>
      <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">{item.name}</h1>
      <p className="mt-4 text-base leading-7 text-neutral-600 dark:text-neutral-400 sm:text-lg">{item.summary}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <dl className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"><dt className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{l("Vai trò", "Role")}</dt><dd className="mt-1 font-semibold">Business Analyst</dd></dl>
        <dl className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"><dt className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{l("Quy mô người dùng (theo CV)", "User scale (per CV)")}</dt><dd className="mt-1 font-semibold">{locale === "vi" ? item.scale.replace(",", ".") : item.scale}</dd></dl>
      </div>
    </header>
    <div className="mt-8">
      <CaseStudySection title={l("Phạm vi nghiệp vụ", "Business scope")}><p>{item.scope}</p></CaseStudySection>
      <CaseStudySection title={l("Đóng góp của tôi", "My contributions")}><ul className="list-disc space-y-2 pl-5">{item.contributions.map(c => <li key={c}>{c}</li>)}</ul></CaseStudySection>
      <CaseStudySection title={l("Sản phẩm phân tích", "Analysis deliverables")}><div className="flex flex-wrap gap-2">{item.deliverables.map(d => <Badge key={d}>{d}</Badge>)}</div><p className="mt-3 text-sm">{l("Liệt kê loại tài liệu đã tham gia thực hiện theo CV; không công khai tài liệu nội bộ.", "Deliverable types documented in my CV; internal artifacts are not published.")}</p></CaseStudySection>
      <CaseStudySection title={l("Giai đoạn triển khai", "Delivery stage")}><p>{item.status}</p><p className="mt-3 text-sm">{l("Quy mô và trạng thái được trích theo CV công khai, không phải số liệu tác động được đo lường độc lập.", "Scale and status are from the public CV, not independently measured impact metrics.")}</p></CaseStudySection>
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
      <div><p className="text-sm text-neutral-600 dark:text-neutral-400">{l("Dự án tiếp theo", "Next project")}</p><p className="mt-1 font-semibold">{next.name}</p></div>
      <Button className="gap-2" href={withLocale(locale,`/projects/${next.slug}`)} variant="secondary">{l("Xem dự án", "View project")}<Icon name="arrow" className="h-4 w-4"/></Button>
    </div>
    <div className="mt-6 flex flex-wrap gap-3"><Button href={withLocale(locale,"/contact")}>{l("Liên hệ", "Contact")}</Button><Button href={withLocale(locale,"/case-studies")} variant="secondary">{l("Xem Case Study mô phỏng", "View simulated case studies")}</Button></div>
  </PageContainer>;
}

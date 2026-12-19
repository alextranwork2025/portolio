import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { label } from "@/data/mvp";
import type { Locale } from "@/types/content";

export function ExperienceGrid({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const l = (vi: string, en: string) => label(locale, vi, en);
  const work = [
    { name: "ERP / Lexora", domain: "ERP · HRM · Payroll", icon: "layers", desc: l("Phân tích 5 phân hệ: HRM, Payroll, CRM, Project và danh mục. BRD, SRS, CRD, luồng dữ liệu và prototype.", "Analyzed five ERP modules: HRM, Payroll, CRM, Projects and shared catalogs. BRD, SRS, CRD, data flows and prototypes."), status: l("Giai đoạn UAT (theo CV)", "UAT stage (per CV)") },
    { name: "Enterprise LMS", domain: "Education · LMS", icon: "document", desc: l("Hỗ trợ UAT, đặc tả thay đổi hồ sơ học viên và khóa học.", "Supported UAT and change requirements for learner profiles and courses.") },
    { name: "University Management", domain: "Education", icon: "briefcase", desc: l("Khảo sát, SRS, ERD, prototype, backlog, chuyển đổi dữ liệu và hỗ trợ Go-live.", "Discovery, SRS, ERD, prototypes, backlog, data migration and Go-live support.") },
    { name: "Hospital Asset Management", domain: "Healthcare · Assets", icon: "chart", desc: l("Khảo sát quản lý kho và tài sản, SRS, ERD, prototype, Test Case.", "Inventory and asset requirements, SRS, ERD, prototypes and test cases."), status: l("Đã Go-live (theo CV)", "Live (per CV)") },
  ] as const;
  return <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-5 md:grid-cols-2"}>
    {(compact ? work.slice(0, 2) : work).map(item => <article key={item.name} className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6">
      <div className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name={item.icon}/></span><Badge>{item.domain}</Badge></div>
      <h3 className="mt-4 font-serif text-2xl leading-tight">{item.name}</h3>
      <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{item.desc}</p>
      {"status" in item && <p className="mt-3 text-xs font-medium text-[var(--accent)]">{item.status}</p>}
    </article>)}
  </div>;
}

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Hero({ locale, labCount }: { locale: Locale; labCount: number }) {
  const l = (vi: string, en: string) => label(locale, vi, en);
  const expertise = [
    { icon: "layers", title: l("Phân tích nghiệp vụ", "Business analysis"), text: l("Quy trình, yêu cầu, business rules", "Processes, requirements, business rules") },
    { icon: "document", title: l("Đặc tả & thiết kế", "Specifications & design"), text: "BRD, SRS, ERD, prototype" },
    { icon: "briefcase", title: l("Phối hợp triển khai", "Delivery collaboration"), text: l("Backlog, UAT, hỗ trợ Go-live", "Backlog, UAT, Go-live support") },
  ] as const;
  const highlights = [
    { value: l("2,5+", "2.5+"), title: l("Năm kinh nghiệm", "Years of experience"), detail: l("Phân tích, phát triển và kiểm thử", "Analysis, development and testing") },
    { value: "ERP", title: l("Chuyên môn nghiệp vụ", "Domain expertise"), detail: "HRM · Payroll · CRM" },
    ...(labCount > 0 ? [{ value: String(labCount), title: l("Lab tương tác", "Interactive labs"), detail: l("Bài toán nghiệp vụ mô phỏng", "Simulated business scenarios") }] : []),
  ];
  return <section aria-labelledby="home-intro" className="border-b border-neutral-200 dark:border-neutral-800">
    <Container className="pb-7 pt-10 sm:pb-9 sm:pt-14 lg:pt-16">
      <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--accent)]">{l("Business Analyst · Hà Nội, Việt Nam", "Business Analyst · Hanoi, Vietnam")}</p>
          <h1 id="home-intro" className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
          <p className="mt-4 max-w-2xl text-xl font-semibold leading-snug sm:text-2xl">{l("Kết nối bài toán nghiệp vụ với giải pháp công nghệ.", "Turning business problems into clear digital solutions.")}</p>
          <p className="mt-3 max-w-xl text-base leading-7 text-neutral-600 dark:text-neutral-300">{l("Tôi phân tích và thiết kế hệ thống ERP, HRM, Payroll: từ làm rõ yêu cầu đến đặc tả, kiểm thử và hỗ trợ triển khai.", "I analyze and design ERP, HRM and payroll systems, from requirements discovery to specifications, testing and delivery support.")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={withLocale(locale, "/projects")} className="gap-2">{l("Xem dự án", "Explore projects")}<Icon name="arrow" className="h-4 w-4"/></Button>
            <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-neutral-300 px-5 py-2.5 text-center text-sm font-semibold transition hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:border-neutral-700 dark:hover:border-neutral-50" href="/cv-tran-viet-anh.pdf" download><Icon name="document" className="h-4 w-4 shrink-0"/>{l("Tải CV", "Download CV")}</a>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <a className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href="/cv-tran-viet-anh.pdf" target="_blank" rel="noopener noreferrer">{l("Xem trước CV (PDF tiếng Việt)", "Preview CV (Vietnamese PDF)")}</a>
            <Link className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--accent)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href={withLocale(locale, "/contact")}>{l("Liên hệ", "Get in touch")}<Icon name="arrow" className="h-4 w-4"/></Link>
          </div>
        </div>
        <aside aria-label={l("Năng lực chuyên môn", "Core expertise")} className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6">
          <h2 className="text-base font-semibold">{l("Năng lực chuyên môn", "Core expertise")}</h2>
          <div className="mt-2 divide-y divide-neutral-200 dark:divide-neutral-800">
            {expertise.map(item => <div key={item.icon} className="flex items-start gap-3 py-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name={item.icon}/></span><div className="min-w-0"><h3 className="text-sm font-semibold">{item.title}</h3><p className="mt-1 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{item.text}</p></div></div>)}
          </div>
          <Link href={withLocale(locale, "/about")} className="flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">{l("Hồ sơ nghề nghiệp", "Professional profile")}<Icon name="arrow" className="h-4 w-4"/></Link>
        </aside>
      </div>
      <dl aria-label={l("Điểm nổi bật", "Professional highlights")} className={`mt-7 grid overflow-hidden rounded-2xl border border-neutral-200 bg-[var(--accent-soft)] dark:border-neutral-800 ${labCount > 0 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {highlights.map((item, index) => <div key={item.title} className={`grid min-w-0 grid-cols-[minmax(4.5rem,auto)_1fr] items-center gap-x-3 gap-y-1 p-4 sm:grid-cols-1 sm:gap-1 sm:p-5 ${index ? "border-t border-[var(--border)] sm:border-l sm:border-t-0" : ""}`}>
          <dt className="col-start-2 row-start-1 self-end text-sm font-semibold sm:col-start-1 sm:row-start-2">{item.title}</dt>
          <dd className="col-start-1 row-span-2 row-start-1 font-serif text-3xl font-semibold leading-none text-[var(--accent)] sm:row-span-1">{item.value}</dd>
          <dd className="col-start-2 row-start-2 text-xs leading-5 text-neutral-600 dark:text-neutral-300 sm:col-start-1 sm:row-start-3">{item.detail}</dd>
        </div>)}
      </dl>
    </Container>
  </section>;
}

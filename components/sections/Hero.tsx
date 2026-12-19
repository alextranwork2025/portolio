import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Hero({ locale }: { locale: Locale }) {
  const l = (vi: string, en: string) => label(locale, vi, en);
  return <section className="border-b border-neutral-200 dark:border-neutral-800">
    <Container className="grid items-center gap-7 py-9 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-16">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">{l("Business Analyst · Hà Nội, Việt Nam", "Business Analyst · Hanoi, Vietnam")}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-neutral-600 dark:text-neutral-300 sm:text-lg sm:leading-8">{l("Tôi phân tích nghiệp vụ và thiết kế giải pháp cho hệ thống ERP, HRM, Payroll và các sản phẩm số.", "I analyze business needs and design solutions for ERP, HRM, payroll and digital products.")}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
          <span className="font-semibold">{l("2,5+ năm kinh nghiệm", "2.5+ years of experience")}</span><span className="text-neutral-500 dark:text-neutral-400">BRD · SRS · UAT</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <Button href={withLocale(locale, "/projects")} className="gap-2">{l("Xem dự án", "View projects")}<Icon name="arrow" className="h-4 w-4"/></Button>
          <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-neutral-300 px-3 py-2.5 text-center text-sm font-semibold transition hover:border-neutral-950 dark:border-neutral-700 dark:hover:border-neutral-50" href="/cv-tran-viet-anh.pdf" download><Icon name="document" className="h-4 w-4 shrink-0"/>{l("Tải CV", "Download CV")}</a>
        </div>
        <a className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent)] underline" href="/cv-tran-viet-anh.pdf" target="_blank" rel="noopener noreferrer">{l("Xem trước CV (PDF tiếng Việt)", "Preview CV (Vietnamese PDF)")}</a>
      </div>
      <aside aria-label={l("Năng lực chuyên môn", "Core expertise")} className="grid gap-0 rounded-2xl border border-neutral-200 bg-white px-5 dark:border-neutral-800 dark:bg-neutral-950 sm:px-6">
        {[
          { icon: "layers", title: l("Phân tích nghiệp vụ", "Business analysis"), text: l("Khảo sát yêu cầu, luồng nghiệp vụ, business rules", "Requirements, business processes and business rules") },
          { icon: "document", title: l("Đặc tả & thiết kế", "Specifications & design"), text: l("BRD, SRS, ERD, prototype", "BRD, SRS, ERD and prototypes") },
          { icon: "briefcase", title: l("Phối hợp triển khai", "Delivery collaboration"), text: l("Backlog, UAT và hỗ trợ Go-live", "Backlog, UAT and Go-live support") },
        ].map((item, index) => <div key={item.title} className={`flex items-start gap-3 py-4 ${index ? "border-t border-neutral-200 dark:border-neutral-800" : ""}`}><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name={item.icon as "layers" | "document" | "briefcase"} className="h-4 w-4"/></span><div><p className="text-sm font-semibold">{item.title}</p><p className="mt-1 text-xs leading-5 text-neutral-600 dark:text-neutral-400 sm:text-sm">{item.text}</p></div></div>)}
      </aside>
    </Container>
  </section>;
}

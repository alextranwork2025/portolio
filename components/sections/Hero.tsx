import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Hero({ locale }: { locale: Locale }) {
  const l = (vi: string, en: string) => label(locale, vi, en);
  return <section aria-labelledby="home-intro" id="personal-profile" className="border-b border-neutral-200 dark:border-neutral-800">
    <Container className="py-8 sm:py-11 lg:py-14">
      <div className="grid min-w-0 items-center gap-5 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <Image src="/images/profile.jpg" alt={l("Ảnh chân dung Trần Việt Anh", "Portrait of Trần Việt Anh")} width={300} height={300} unoptimized preload className="aspect-square w-28 rounded-2xl border border-neutral-200 object-cover dark:border-neutral-700 sm:w-full"/>
        <div className="min-w-0">
          <h1 id="home-intro" className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-2 text-xl font-semibold text-[var(--accent)] sm:text-2xl">{profile.role}</p>
          <p className="mt-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">{l("Hà Nội, Việt Nam · 2,5+ năm kinh nghiệm", "Hanoi, Vietnam · 2.5+ years of experience")}</p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-neutral-700 dark:text-neutral-300 sm:text-base">{l("Business Analyst có kinh nghiệm phân tích và thiết kế giải pháp phần mềm trong ERP, HRM, Payroll, quản lý đào tạo và tài sản. Tham gia từ khảo sát, đặc tả yêu cầu đến quản lý thay đổi, UAT và triển khai; có nền tảng phát triển, kiểm thử tự động và chuyển đổi dữ liệu.", "Business Analyst experienced in analyzing and designing software solutions for ERP, HRM, payroll, education and asset management. Involved from requirements discovery and specifications to change management, UAT and delivery, with a background in software development, automated testing and data migration.")}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200" href="/cv-tran-viet-anh.pdf" download><Icon name="document" className="h-4 w-4 shrink-0"/>{l("Tải CV", "Download CV")}</a>
            <Button href={withLocale(locale,"/contact")} variant="secondary">{l("Liên hệ", "Contact")}</Button>
            <a className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href="/cv-tran-viet-anh.pdf" target="_blank" rel="noopener noreferrer">{l("Xem CV (PDF tiếng Việt)", "View CV (Vietnamese PDF)")}</a>
          </div>
        </div>
      </div>
    </Container>
  </section>;
}

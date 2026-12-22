import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";
import type { Locale } from "@/types/content";

export function ContactCTA({ locale }: { locale: Locale }) {
  const l = (vi: string, en: string) => label(locale, vi, en);
  return <section aria-labelledby="home-contact" className="py-8 sm:py-12">
    <Container>
      <div className="rounded-2xl bg-[#235a55] p-6 text-white sm:p-9 lg:p-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="home-contact" className="font-serif text-2xl leading-tight sm:text-4xl">{l("Cùng trao đổi về cơ hội công việc", "Let's discuss a work opportunity")}</h2>
            <p className="mt-3 text-sm leading-7 text-[#e2f1ed] sm:text-base">{l("Bạn đang tìm Business Analyst cho sản phẩm số hoặc hệ thống doanh nghiệp? Hãy kết nối với tôi.", "Looking for a Business Analyst for a digital product or enterprise system? Let’s connect.")}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href={withLocale(locale, "/contact")} variant="secondary" className="border-white! bg-white! text-[#235a55]! hover:bg-[#e2f1ed]! focus-visible:ring-white! focus-visible:ring-offset-[#235a55]! gap-2">{l("Liên hệ với Alex", "Contact Alex")}<Icon name="arrow" className="h-4 w-4"/></Button>
            <a href="/cv-tran-viet-anh.pdf" download className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/70 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><Icon name="document" className="h-4 w-4"/>{l("Tải CV", "Download CV")}</a>
          </div>
        </div>
      </div>
    </Container>
  </section>;
}

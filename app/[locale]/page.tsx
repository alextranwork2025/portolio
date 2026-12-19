import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { ExampleList } from "@/components/project/ExampleList";
import { getLocale,withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";
type Props={params:Promise<{locale:string}>};
export default async function Home({params}:Props){const locale=getLocale((await params).locale);const l=(vi:string,en:string)=>label(locale,vi,en);return <><Hero locale={locale}/><AboutPreview locale={locale}/><section className="border-y border-neutral-200 py-16 dark:border-neutral-800"><Container><SectionTitle eyebrow={l("Bài toán minh họa","Selected work")} title={l("Từ yêu cầu đến giải pháp","From requirements to solutions")} description={l("Ba case study mô phỏng, với quy trình, business rules và tiêu chí nghiệm thu.","Three simulated case studies with processes, business rules and acceptance criteria.")}/><div className="mt-8"><ExampleList locale={locale} kind="case-studies"/></div><div className="mt-8"><Button href={withLocale(locale,"/skills")} variant="secondary">{l("Xem kỹ năng","Explore skills")}</Button></div></Container></section><ContactCTA locale={locale}/></>;}

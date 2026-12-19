import { PageContainer } from "@/components/layout/PageContainer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ExampleList } from "@/components/project/ExampleList";
import { getLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";
type Props={params:Promise<{locale:string}>};
export default async function Page({params}:Props){const locale=getLocale((await params).locale);return <PageContainer><SectionTitle as="h1" eyebrow="Case Study" title={label(locale,"Case Study nghiệp vụ","Business analysis case studies")} description={label(locale,"Ba bài toán giả lập thể hiện phương pháp phân tích; không phải kết quả triển khai thực tế.","Three simulated scenarios demonstrating analysis methods; not claims of production outcomes.")}/><div className="mt-10"><ExampleList locale={locale} kind="case-studies"/></div></PageContainer>;}

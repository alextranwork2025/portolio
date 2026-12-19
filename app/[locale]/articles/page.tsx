import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ArticleGrid } from "@/components/sections/Articles";
import { getVisibleArticles } from "@/data/articles";
import { getLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { label } from "@/data/mvp";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props) {
  const locale=getLocale((await params).locale);
  if(!getVisibleArticles(locale).length)return {};
  return pageMetadata(locale,"/articles",label(locale,"Bài viết chuyên môn","Knowledge hub"),label(locale,"Bài viết thực hành về Business Analysis, ERP và AI.","Practical writing about business analysis, ERP and AI."));
}
export default async function Page({params}:Props) {
  const locale=getLocale((await params).locale);
  const articles=getVisibleArticles(locale);
  if(!articles.length)notFound();
  const l=(vi:string,en:string)=>label(locale,vi,en);
  return <PageContainer>
    <SectionTitle as="h1" title={l("Knowledge Hub","Knowledge hub")} description={l("Chia sẻ phương pháp, kinh nghiệm và bài toán minh họa về phân tích nghiệp vụ, ERP và AI.","Methods, perspectives and illustrative scenarios from business analysis, ERP and AI.")}/>
    {articles.some(a=>a.status==="draft")&&<p className="mt-5 rounded-xl border border-neutral-200 bg-white p-4 text-sm leading-6 dark:border-neutral-800 dark:bg-neutral-950">{l("Bản xem trước nội dung: các bài có nhãn Bản nháp chưa được duyệt xuất bản trên website.","Content preview: articles marked Draft are not yet approved for publication on the website.")}</p>}
    <div className="mt-6"><ArticleGrid locale={locale}/></div>
  </PageContainer>;
}

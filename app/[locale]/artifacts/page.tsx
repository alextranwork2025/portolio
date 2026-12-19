import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArtifactCatalog } from "@/components/artifact/ArtifactCatalog";
import { listArtifacts } from "@/lib/artifact/catalog";
import { showArtifactLibrary,isArtifactLibraryPublished } from "@/lib/artifact/visibility";
import { getLocale,withLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props){
 const locale=getLocale((await params).locale);if(!showArtifactLibrary())return {};
 const m=pageMetadata(locale,"/artifacts",locale==="vi"?"Thư viện tài liệu BA":"BA Artifact Library",locale==="vi"?"10 mẫu tài liệu Business Analysis liên kết với Payroll Lab.":"10 worked Business Analysis samples linked to Payroll Lab.");
 return isArtifactLibraryPublished()?m:{...m,robots:{index:false,follow:false}};
}
export default async function Page({params}:Props){
 if(!showArtifactLibrary())notFound();
 const locale=getLocale((await params).locale);const l=(vi:string,en:string)=>locale==="vi"?vi:en;
 return <PageContainer>
  <div className="mb-4 flex flex-wrap gap-2"><Badge>{l("Payroll Lab · Mẫu giả lập","Payroll Lab · Synthetic samples")}</Badge>{!isArtifactLibraryPublished()&&<Badge>{l("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}</div>
  <SectionTitle as="h1" title={l("Thư viện tài liệu BA","BA Artifact Library")} description={l("Khám phá 10 sản phẩm phân tích nghiệp vụ từ yêu cầu, mô hình hóa đến nghiệm thu. Tất cả sử dụng cùng một bài toán Payroll giả lập, có nội dung xem trực tiếp và bản Markdown tải xuống.","Explore 10 business analysis deliverables from requirements and modeling to acceptance. All use one synthetic payroll example, with readable previews and downloadable Markdown.")}/>
  <div className="mt-6 flex flex-wrap items-center gap-3"><Button href={withLocale(locale,"/case-studies/payroll-validation/demo")}>{l("Thử Payroll Lab","Try Payroll Lab")}</Button><Button href={withLocale(locale,"/case-studies/payroll-validation")} variant="secondary">{l("Xem Case Study","View case study")}</Button></div>
  <div className="mt-8"><ArtifactCatalog locale={locale} items={listArtifacts(locale)}/></div>
 </PageContainer>;
}

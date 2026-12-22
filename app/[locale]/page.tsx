import { JsonLd } from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/structured-data";
import { getBaseUrl } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { ResumeContactEducation, ResumeWorkExperience, ResumeProjects, ResumeCompetencies } from "@/components/sections/ResumeSections";
import { getLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";

type Props = { params: Promise<{locale:string}> };
export default async function Home({params}: Props) {
  const locale = getLocale((await params).locale);
  return <>
    <JsonLd data={websiteSchema(getBaseUrl(),locale)}/>
    <Hero locale={locale}/>
    <ResumeContactEducation locale={locale}/>
    <ResumeWorkExperience locale={locale}/>
    <ResumeProjects locale={locale}/>
    <ResumeCompetencies locale={locale}/>
  </>;
}

export async function generateMetadata({params}: Props) {
  const locale=getLocale((await params).locale);
  return pageMetadata(locale,"",label(locale,"Trần Việt Anh | Business Analyst tại Hà Nội","Trần Việt Anh | Business Analyst in Hanoi"),label(locale,"CV trực tuyến của Trần Việt Anh (Alex), Business Analyst tại Hà Nội: hồ sơ, học vấn, kinh nghiệm ERP, HRM, Payroll, dự án và kỹ năng.","Online resume of Trần Việt Anh (Alex), Business Analyst in Hanoi: profile, education, ERP, HRM and payroll experience, projects and skills."));
}

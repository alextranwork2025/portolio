import { pageMetadata } from "@/lib/seo";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { profile } from "@/data/profile";
import { getLocale, withLocale } from "@/lib/i18n";
import { label } from "@/data/mvp";
type Props = { params: Promise<{ locale: string }> };
export default async function ContactPage({params}: Props) {
 const locale=getLocale((await params).locale); const l=(vi:string,en:string)=>label(locale,vi,en);
 return <PageContainer><SectionTitle as="h1" eyebrow={l("Liên hệ","Contact")} title={l("Kết nối với Việt Anh","Connect with Viet Anh")} description={l("Tìm hiểu thêm về năng lực phân tích nghiệp vụ và các bài toán minh họa.","Explore business analysis capabilities and sample work.")}/>
 <div className="mt-10 grid gap-5 sm:grid-cols-2"><div className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800"><h2 className="font-serif text-2xl">GitHub</h2><p className="my-4 text-neutral-600 dark:text-neutral-400">{l("Xem repository và hoạt động công khai.","View public repositories and activity.")}</p><Button href={profile.github}>GitHub</Button></div><div className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800"><h2 className="font-serif text-2xl">{l("Hồ sơ trực tuyến","Online profile")}</h2><p className="my-4 text-neutral-600 dark:text-neutral-400">{l("Xem hồ sơ nghề nghiệp và nhóm kỹ năng.","View professional profile and skills.")}</p><Button href={withLocale(locale,"/about")} variant="secondary">{l("Xem hồ sơ","View profile")}</Button></div>{profile.email && <div className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800"><h2 className="font-serif text-2xl">Email</h2><p className="my-4 break-all">{profile.email}</p><Button href={`mailto:${profile.email}`}>{l("Mở ứng dụng email","Open email app")}</Button></div>}<div className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800"><h2 className="font-serif text-2xl">CV</h2><p className="my-4">{l("Tải CV tiếng Việt (PDF).","Download the Vietnamese CV (PDF).")}</p><a href="/cv-tran-viet-anh.pdf" download className="inline-block rounded-xl border px-5 py-3 text-sm font-semibold">{l("Tải CV","Download CV")}</a></div></div></PageContainer>;
}
export async function generateMetadata({params}: Props) { const locale=getLocale((await params).locale); return pageMetadata(locale,"/contact",label(locale,"Liên hệ","Contact"),label(locale,"Thông tin liên hệ nghề nghiệp, hồ sơ và CV của Trần Việt Anh.","Professional contact information, profile and CV of Trần Việt Anh.")); }

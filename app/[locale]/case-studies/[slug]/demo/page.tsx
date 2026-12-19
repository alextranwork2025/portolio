import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PayrollLab } from "@/components/demo/PayrollLab";
import { getLocale, withLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isPayrollLabPublished, showPayrollLab } from "@/lib/demo/visibility";
type Props={params:Promise<{locale:string;slug:string}>};
export async function generateMetadata({params}:Props) {
  const {locale:raw,slug}=await params; const locale=getLocale(raw);
  if(slug!=="payroll-validation"||!showPayrollLab())return {};
  const vi=locale==="vi";
  const m=pageMetadata(locale,"/case-studies/payroll-validation/demo",vi?"Demo kiểm soát đầu vào Payroll":"Payroll input validation lab",vi?"Tương tác với luồng kiểm tra, xử lý lỗi và khóa kỳ bằng dữ liệu giả lập.":"Interact with validation, issue resolution and period locking using synthetic data.");
  return isPayrollLabPublished()?m:{...m,robots:{index:false,follow:false}};
}
export default async function Page({params}:Props) {
  const {locale:raw,slug}=await params;
  if(slug!=="payroll-validation"||!showPayrollLab())notFound();
  const locale=getLocale(raw);const l=(vi:string,en:string)=>locale==="vi"?vi:en;
  const trace=[
    {id:"REQ-01",rule:"BR-01",ac:"AC-01",requirement:l("Phát hiện trùng trong cùng kỳ, nguồn và mã nhân viên","Detect duplicate employee keys within a period and source"),scenario:l("Nạp dữ liệu có lỗi → Kiểm tra → loại dòng trùng → kiểm tra lại. Kỳ không khóa khi còn lỗi.","Load mixed inputs → validate → remove duplicate → revalidate. Locking is blocked while errors remain.")},
    {id:"REQ-02",rule:"BR-02",ac:"AC-02",requirement:l("Đối soát ngày công và kiểm tra điều kiện khóa","Reconcile working days and enforce lock prerequisites"),scenario:l("Khi ngày công lệch, yêu cầu khóa bị từ chối. Khớp nguồn, kiểm tra lại và phê duyệt trước khóa.","When days mismatch, locking is denied. Match source, revalidate and approve before lock.")},
    {id:"REQ-03",rule:"BR-03",ac:"AC-03",requirement:l("Bảo vệ dữ liệu kỳ đã khóa","Protect locked period inputs"),scenario:l("Khi kỳ đã khóa, chọn thử sửa: hệ thống từ chối và giữ nguyên dữ liệu.","Once locked, try editing: the system refuses and preserves the dataset.")},
    {id:"LAB-REQ-01",rule:"LAB-W01",ac:"LAB-AC-01",requirement:l("Cảnh báo đối soát phải được xác nhận (quy tắc mở rộng của demo)","Reconciliation warning requires acknowledgement (demo extension)"),scenario:l("Chọn chỉ cảnh báo → kiểm tra → thử duyệt (bị chặn) → xác nhận cảnh báo → phê duyệt và khóa.","Choose warning only → validate → try approval (blocked) → acknowledge → approve and lock.")},
  ];
  return <PageContainer>
    <Button href={withLocale(locale,"/case-studies/payroll-validation")} variant="secondary">{l("← Quay lại Case Study","← Back to case study")}</Button>
    <header className="mt-6 max-w-4xl">
      <div className="flex flex-wrap gap-2"><Badge>{l("Dữ liệu giả lập","Synthetic data")}</Badge>{!isPayrollLabPublished()&&<Badge>{l("Preview — chờ duyệt","Preview — awaiting approval")}</Badge>}</div>
      <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{l("Payroll Validation Lab","Payroll Validation Lab")}</h1>
      <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400 sm:text-lg">{l("Thử nghiệm quy trình kiểm soát đầu vào trước khi tính lương. Phát hiện và xử lý lỗi, xác nhận dữ liệu, phê duyệt rồi khóa kỳ.","Explore input controls before payroll calculation. Resolve issues, acknowledge warnings, approve and lock a simulated period.")}</p>
      <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Mô phỏng độc lập, một kỳ và một nguồn ngày công; không tính lương, không nhập hoặc lưu hồ sơ nhân sự. Tất cả thao tác chỉ có hiệu lực trong phiên demo.","Standalone simulation with one period and attendance source. No payroll calculation, employee upload or storage. Actions apply only within this demo session.")}</p>
    </header>
    <div className="mt-8"><PayrollLab locale={locale}/></div>
    <section className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800" aria-labelledby="brd-heading">
      <SectionTitle title={l("Minh chứng phân tích nghiệp vụ","Business analysis evidence")} description={l("BRD rút gọn và ma trận truy vết yêu cầu – quy tắc – tiêu chí nghiệm thu.","Compact BRD and a requirement-to-rule-to-acceptance traceability matrix.")}/>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800"><h3 id="brd-heading" className="font-semibold">{l("BRD · Mục tiêu & phạm vi","BRD · Goal & scope")}</h3><p className="mt-2 text-sm leading-7 text-neutral-700 dark:text-neutral-300">{l("GOAL-01: đảm bảo dữ liệu đủ điều kiện trước khóa kỳ. Người dùng giả lập: chuyên viên Payroll xử lý dữ liệu, người phê duyệt xác nhận. Khóa nghiệp vụ = kỳ + nguồn ngày công + mã nhân viên; kỳ và nguồn cố định trong demo.","GOAL-01: ensure eligible inputs before period locking. Simulated roles: payroll specialist resolves inputs; approver confirms. Business key = period + attendance source + employee ID; period and source are fixed in the demo.")}</p></div>
        <div className="rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800"><h3 className="font-semibold">{l("Ngoài phạm vi","Out of scope")}</h3><p className="mt-2 text-sm leading-7 text-neutral-700 dark:text-neutral-300">{l("BR-04/AC-04 (độ chính xác tính lương), upload, xác thực/phân quyền thật, tính toán thuế, điều chỉnh sau khóa và audit log bất biến là phạm vi riêng. Demo chỉ minh họa kiểm soát đầu vào; không tuyên bố đã triển khai thật.","BR-04/AC-04 (calculation precision), upload, real access control, tax, post-lock adjustments and immutable audit logs are separate scope. This demonstrates input controls, not an actual deployed payroll system.")}</p></div>
      </div>
      <h3 className="mt-7 text-lg font-semibold">{l("Requirements Traceability Matrix","Requirements Traceability Matrix")}</h3>
      <div className="mt-3 grid gap-3 md:grid-cols-2">{trace.map(t=><article key={t.id} className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"><div className="flex flex-wrap gap-2"><Badge>{t.id}</Badge><Badge>{t.rule}</Badge><Badge>{t.ac}</Badge></div><h4 className="mt-3 font-semibold leading-6">{t.requirement}</h4><p className="mt-2 text-sm leading-7 text-neutral-700 dark:text-neutral-300">{t.scenario}</p></article>)}</div>
      <div className="mt-6 flex flex-wrap gap-3"><Button href={withLocale(locale,"/case-studies/payroll-validation")} variant="secondary">{l("Xem Case Study đầy đủ","Full case study")}</Button><Button href={withLocale(locale,"/articles/payroll-input-validation")} variant="secondary">{l("Đọc bài chuyên môn","Read the article")}</Button></div>
    </section>
  </PageContainer>;
}

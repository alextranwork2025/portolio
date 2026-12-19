"use client";

import { useReducer } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { createState, reduce, validate, gate, type Scenario, type EventCode, type Issue } from "@/lib/demo/payroll";
import type { Locale } from "@/types/content";

const panel="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6";
const errorStyle="text-red-700 dark:text-red-300";
const warningStyle="text-amber-800 dark:text-amber-300";
export function PayrollLab({locale}:{locale:Locale}) {
  const l=(vi:string,en:string)=>locale==="vi"?vi:en;
  const [s,dispatch]=useReducer(reduce, "mixed", createState);
  const issues=s.validated?validate(s.rows):[];
  const errors=issues.filter(i=>i.severity==="error");
  const warnings=issues.filter(i=>i.severity==="warning");
  const descriptions:Record<EventCode,string>={
    loaded:l("Đã nạp bộ dữ liệu giả lập.","Synthetic dataset loaded."),
    validated:l("Đã kiểm tra dữ liệu. Xem kết quả theo dòng.","Validation complete. Review row-level results."),
    corrected:l("Đã xử lý lỗi. Cần kiểm tra lại trước khi duyệt.","Issue resolved. Revalidate before approval."),
    acknowledged:l("Đã xác nhận cảnh báo đối soát.","Reconciliation warning acknowledged."),
    approved:l("Đã phê duyệt trong vai trò giả lập.","Approved in the simulated role."),
    locked:l("Đã khóa kỳ giả lập; dữ liệu không còn được sửa trực tiếp.","Simulated period locked; direct edits are now disabled."),
    "blocked-validation":l("Chưa kiểm tra phiên bản dữ liệu hiện tại.","Validate the current dataset first."),
    "blocked-errors":l("Không thể tiếp tục: còn lỗi chặn cần xử lý.","Cannot proceed: blocking errors remain."),
    "blocked-warnings":l("Không thể tiếp tục: cần xác nhận cảnh báo.","Cannot proceed: acknowledge the warning."),
    "blocked-approval":l("Không thể khóa: chưa phê duyệt.","Cannot lock: approval is missing."),
    "blocked-locked":l("Từ chối sửa: kỳ đã khóa. Điều chỉnh phải qua quy trình riêng (ngoài demo).","Edit refused: period locked. Adjustments require a separate workflow (out of scope)."),
  };
  const issueText=(i:Issue)=>i.rule==="BR-01"?l("Trùng khóa nhân viên","Duplicate employee key"):i.rule==="BR-02"?l("Ngày công không khớp nguồn","Working days mismatch"):l("Chưa xác nhận đối soát phụ cấp","Allowance reconciliation pending");
  const last=s.log.at(-1)!;
  const scenarios:{id:Scenario;name:string;description:string}[]=[
    {id:"mixed",name:l("Có lỗi chặn","Blocking errors"),description:l("Trùng khóa, lệch ngày công và cảnh báo","Duplicate, day mismatch and a warning")},
    {id:"warning",name:l("Chỉ cảnh báo","Warning only"),description:l("Cần xác nhận đối soát","Reconciliation acknowledgement needed")},
    {id:"clean",name:l("Dữ liệu hợp lệ","Clean input"),description:l("Kiểm tra, phê duyệt, khóa","Validate, approve, lock")},
  ];
  const stage=s.locked?4:s.approved?3:s.validated?2:1;
  const steps=[l("Nạp dữ liệu","Load inputs"),l("Kiểm tra & xử lý","Validate & resolve"),l("Phê duyệt","Approve"),l("Khóa kỳ","Lock period")];
  const status=s.locked?l("Đã khóa","Locked"):s.approved?l("Đã duyệt","Approved"):s.validated&&gate(s)===null?l("Sẵn sàng duyệt","Ready for approval"):s.validated?l("Cần xử lý","Needs review"):l("Chưa kiểm tra","Not validated");
  return <div className="space-y-5">
    <section className={panel} aria-labelledby="scenario-heading">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="scenario-heading" className="font-serif text-2xl">{l("1. Chọn tình huống","1. Choose a scenario")}</h2><Button type="button" variant="secondary" onClick={()=>dispatch({type:"load",scenario:s.scenario})}>{l("Đặt lại demo","Reset demo")}</Button></div>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{l("Đổi tình huống hoặc đặt lại sẽ bắt đầu phiên mới và xóa nhật ký phiên hiện tại.","Changing the scenario or resetting starts a fresh session and clears the current session log.")}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">{scenarios.map(x=><button type="button" key={x.id} onClick={()=>dispatch({type:"load",scenario:x.id})} aria-pressed={s.scenario===x.id} className={`min-h-20 rounded-xl border p-4 text-left transition focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${s.scenario===x.id?"border-[var(--accent)] bg-[var(--accent-soft)]":"border-neutral-200 dark:border-neutral-800"}`}><span className="block font-semibold">{x.name}</span><span className="mt-1 block text-sm leading-6 text-neutral-600 dark:text-neutral-300">{x.description}</span></button>)}</div>
    </section>
    <section className={panel} aria-labelledby="workflow-heading">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="workflow-heading" className="font-serif text-2xl">{l("2. Vận hành quy trình","2. Run the workflow")}</h2><Badge className="font-semibold">{status}</Badge></div>
      <ol className="mt-4 grid gap-2 sm:grid-cols-4">{steps.map((step,i)=><li key={step} aria-current={stage===i+1?"step":undefined} className={`rounded-xl border p-3 text-sm font-semibold ${stage===i+1?"border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]":"border-neutral-200 dark:border-neutral-800"}`}>{i+1}. {step}</li>)}</ol>
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[[l("Dòng dữ liệu","Input rows"),s.rows.length],[l("Lỗi chặn","Blocking errors"),s.validated?errors.length:"—"],[s.acknowledged?l("Cảnh báo đã xác nhận","Acknowledged warnings"):l("Cảnh báo","Warnings"),s.validated?warnings.length:"—"],[l("Phê duyệt","Approval"),s.approved?l("Đã duyệt","Approved"):l("Chưa duyệt","Pending")]].map(([name,value])=><div className="min-w-0 rounded-xl border border-neutral-200 p-3 dark:border-neutral-800" key={name}><p className="text-xs text-neutral-600 dark:text-neutral-400">{name}</p><p className="mt-1 break-words text-lg font-semibold">{value}</p></div>)}
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4" aria-label={l("Dữ liệu ngày công giả lập","Synthetic attendance records")}>{s.rows.map(r=>{
        const found=issues.filter(i=>i.row===r.id);
        return <div key={r.id} className="min-w-0 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <div className="flex flex-wrap items-baseline justify-between gap-1"><p className="font-semibold">{r.employee}</p><span className="text-xs text-neutral-600 dark:text-neutral-400">#{r.id}</span></div>
          <dl className="mt-3 space-y-2 text-sm"><div className="flex justify-between gap-2"><dt>{l("Ngày nhập","Reported days")}</dt><dd className="font-semibold">{r.reported}</dd></div><div className="flex justify-between gap-2"><dt>{l("Ngày đối soát","Expected days")}</dt><dd className="font-semibold">{r.expected}</dd></div><div className="flex justify-between gap-2"><dt>{l("Đối soát phụ cấp","Allowance check")}</dt><dd>{r.reconciliation?l("Khớp","Matched"):l("Chờ","Pending")}</dd></div></dl>
          <div className="mt-4 border-t border-neutral-200 pt-3 dark:border-neutral-800">
            {!s.validated?<p className="text-sm text-neutral-600 dark:text-neutral-400">{l("Chưa kiểm tra","Not validated")}</p>:found.length===0?<p className="text-sm font-semibold text-[var(--accent)]">{l("Hợp lệ","Valid")}</p>:found.map(i=><div key={i.rule} className="mb-2"><p className={`text-xs font-semibold leading-5 ${i.severity==="error"?errorStyle:warningStyle}`}>{i.rule} · {i.severity==="warning"&&s.acknowledged?l("Đã xác nhận cảnh báo; phụ cấp chờ đối soát","Warning acknowledged; allowance reconciliation pending"):issueText(i)}</p>{i.severity==="error"&&!s.locked&&<Button type="button" variant="secondary" className="mt-2 w-full px-2" onClick={()=>dispatch({type:"correct",issue:i})}>{i.rule==="BR-01"?l("Loại dòng trùng","Remove duplicate"):l("Khớp ngày đối soát","Match expected days")}</Button>}</div>)}
          </div>
        </div>;
      })}</div>
      <div className="mt-5 flex flex-wrap gap-2">
        {!s.locked?<><Button type="button" onClick={()=>dispatch({type:"validate"})}>{l("Kiểm tra dữ liệu","Validate inputs")}</Button>{warnings.length>0&&!s.acknowledged&&<Button type="button" variant="secondary" onClick={()=>dispatch({type:"acknowledge"})}>{l("Xác nhận cảnh báo","Acknowledge warning")}</Button>}<Button type="button" variant="secondary" onClick={()=>dispatch({type:"approve"})}>{l("Phê duyệt giả lập","Simulate approval")}</Button><Button type="button" variant="secondary" onClick={()=>dispatch({type:"lock"})}>{l("Khóa kỳ","Lock period")}</Button></>:<Button type="button" variant="secondary" onClick={()=>dispatch({type:"attempt-edit"})}>{l("Thử sửa kỳ đã khóa","Try editing locked period")}</Button>}
      </div>
      <p role="status" aria-live="polite" className={`mt-4 rounded-xl border border-neutral-200 p-3 text-sm leading-6 dark:border-neutral-800 ${last.startsWith("blocked")?"font-semibold "+errorStyle:"text-neutral-700 dark:text-neutral-300"}`}>{descriptions[last]}</p>
      <p className="mt-3 text-xs leading-5 text-neutral-600 dark:text-neutral-400">{l("Bạn có thể thử khóa khi chưa đủ điều kiện để quan sát Business Rule. Phê duyệt chỉ là mô phỏng vai trò, không phải kiểm soát phân quyền thực tế.","Try locking before prerequisites are met to observe the business rule. Approval only simulates a role; it is not real authorization.")}</p>
    </section>
    <section className={panel} aria-labelledby="log-heading">
      <h2 id="log-heading" className="font-serif text-2xl">{l("3. Nhật ký phiên demo","3. Session event log")}</h2>
      <ol className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1" tabIndex={0} aria-label={l("Nhật ký thao tác","Action history")}>{[...s.log].reverse().map((code,i)=><li key={s.log.length-i} className="flex gap-3 rounded-lg border border-neutral-200 p-3 text-sm dark:border-neutral-800"><span className="shrink-0 font-mono text-xs text-neutral-600 dark:text-neutral-400">#{s.log.length-i}</span><span className={code.startsWith("blocked")?errorStyle:undefined}>{descriptions[code]}</span></li>)}</ol>
      <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">{l("Chỉ tồn tại trong bộ nhớ trang; không phải audit log bất biến.","In page memory only; not an immutable audit log.")}</p>
    </section>
  </div>;
}

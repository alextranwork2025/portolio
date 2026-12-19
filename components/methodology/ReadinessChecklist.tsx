"use client";
import {useState} from "react";
import {Button} from "@/components/ui/Button";
import {toggleCheck,completedCount,checklistText} from "@/lib/methodology/checklist";
import type {Locale} from "@/types/content";
export function ReadinessChecklist({locale,title,items}:{locale:Locale;title:string;items:string[]}){
 const l=(vi:string,en:string)=>locale==="vi"?vi:en;
 const [checked,setChecked]=useState<number[]>([]);const [feedback,setFeedback]=useState("");const [showText,setShowText]=useState(false);
 const count=completedCount(checked,items.length);const copy=checklistText(title,items,checked);
 const reset=()=>{setChecked([]);setFeedback("");setShowText(false)};
 async function copyChecklist(){
  try{await navigator.clipboard.writeText(copy);setFeedback(l("Đã sao chép checklist.","Checklist copied."));}
  catch{setShowText(true);setFeedback(l("Không thể sao chép tự động. Hãy chọn và sao chép nội dung bên dưới.","Automatic copy unavailable. Select and copy the text below."));}
 }
 return <section aria-labelledby="checklist-title" className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6">
 <h2 id="checklist-title" className="scroll-mt-24 font-serif text-2xl">{l("Checklist sẵn sàng","Readiness checklist")}</h2><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{l("Tự rà soát và sao chép để tùy chỉnh cho dự án. Trạng thái chỉ tồn tại trong lần mở trang này; không phải chứng nhận hoàn thành.","Use for self-review and copy to adapt to a project. State lasts only while this page is open; it is not a certification.")}</p>
 <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><p role="status" className="text-sm font-semibold">{count}/{items.length} {l("mục đã kiểm tra","items checked")}</p><span className="text-sm tabular-nums text-neutral-600 dark:text-neutral-400">{Math.round(count/items.length*100)}%</span></div>
 <progress className="mt-2 h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-neutral-200 [&::-webkit-progress-value]:bg-[var(--accent)] [&::-moz-progress-bar]:bg-[var(--accent)] dark:[&::-webkit-progress-bar]:bg-neutral-800" max={items.length} value={count} aria-label={l("Tiến độ tự rà soát","Self-review progress")}/>
 <fieldset className="mt-4 space-y-2"><legend className="sr-only">{title}</legend>{items.map((item,i)=><label key={item} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 p-3 text-sm leading-6 hover:border-[var(--accent)] dark:border-neutral-800"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]" checked={checked.includes(i)} onChange={()=>{setChecked(x=>toggleCheck(x,i,items.length));setFeedback("")}}/><span>{item}</span></label>)}</fieldset>
 <div className="mt-4 flex flex-wrap gap-2"><Button onClick={copyChecklist}>{l("Sao chép checklist","Copy checklist")}</Button><Button variant="secondary" onClick={reset}>{l("Đặt lại","Reset")}</Button><Button variant="ghost" onClick={()=>setShowText(x=>!x)} aria-expanded={showText} aria-controls={showText?"checklist-text":undefined}>{showText?l("Ẩn văn bản","Hide text"):l("Xem văn bản","View text")}</Button></div>
 <p role="status" className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{feedback}</p>
 {showText&&<label className="mt-3 block text-sm font-semibold" htmlFor="checklist-text">{l("Checklist Markdown có thể sao chép","Copyable Markdown checklist")}<textarea id="checklist-text" readOnly value={copy} rows={8} className="mt-2 w-full rounded-xl border border-neutral-300 bg-[var(--background)] p-3 font-mono text-sm leading-6 dark:border-neutral-700" onFocus={e=>e.target.select()}/></label>}
 </section>
}

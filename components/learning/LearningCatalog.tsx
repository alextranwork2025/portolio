"use client";
import {useState,useSyncExternalStore} from "react";
import {Button} from "@/components/ui/Button";
import {Badge} from "@/components/ui/Badge";
import {withLocale} from "@/lib/i18n";
import {filterItems,parseProgress,toggleProgress,type LearningItem,type LearningCategory} from "@/lib/learning/model";
import type {Locale} from "@/types/content";
const key="alex-portfolio-learning-v1";
const eventName="portfolio-learning-progress";
let memory:string|null=null;
function subscribe(fn:()=>void){window.addEventListener("storage",fn);window.addEventListener(eventName,fn);return()=>{window.removeEventListener("storage",fn);window.removeEventListener(eventName,fn)}}
function snapshot(){try{return window.localStorage.getItem(key)??memory??"[]"}catch{return memory??"[]"}}
function write(ids:string[]){memory=JSON.stringify(ids);try{window.localStorage.setItem(key,memory)}catch{/* session-only fallback */}window.dispatchEvent(new Event(eventName))}
function useProgress(){return parseProgress(useSyncExternalStore(subscribe,snapshot,()=>"[]"))}
export function LearningProgress({locale,ids}:{locale:Locale;ids:string[]}){
 const t=(vi:string,en:string)=>locale==="vi"?vi:en;
 const completed=useProgress();const count=ids.filter(id=>completed.includes(id)).length;
 const [confirmReset,setConfirmReset]=useState(false);
 return <section className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950" aria-label={t("Tiến độ học tập","Learning progress")}>
  <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-semibold">{t("Tiến độ học tập","Learning progress")}</h2><span role="status" className="text-sm font-semibold text-[var(--accent)]">{count}/{ids.length} {t("hoàn thành","completed")}</span></div>
  <progress className="mt-3 h-3 w-full accent-[var(--accent)]" value={count} max={ids.length} aria-label={t("Tiến độ","Progress")}/>
  <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{t("Tiến độ chỉ lưu trong trình duyệt này nếu được phép; không gửi dữ liệu lên máy chủ. Khi bộ nhớ bị chặn, tiến độ chỉ tồn tại trong phiên.","Progress stays in this browser when storage is available; nothing is sent to a server. If storage is blocked, progress lasts only for the session.")}</p>
  {confirmReset?<div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-sm">{t("Đặt lại toàn bộ tiến độ?","Reset all progress?")}</span><Button variant="secondary" onClick={()=>{write([]);setConfirmReset(false)}}>{t("Xác nhận","Confirm")}</Button><Button variant="ghost" onClick={()=>setConfirmReset(false)}>{t("Hủy","Cancel")}</Button></div>:<Button className="mt-3" variant="ghost" disabled={!count} onClick={()=>setConfirmReset(true)}>{t("Đặt lại tiến độ","Reset progress")}</Button>}
 </section>
}
function Quiz({item,locale}:{item:LearningItem;locale:Locale}){
 const q=item.quiz!;const t=(vi:string,en:string)=>locale==="vi"?vi:en;
 const [selected,setSelected]=useState<number|null>(null);const [checked,setChecked]=useState(false);
 return <div className="mt-4"><fieldset><legend className="font-semibold text-sm">{t("Chọn cách xử lý phù hợp nhất","Choose the most appropriate response")}</legend><div className="mt-2 space-y-2">{q.options.map((option,i)=><label key={i} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-neutral-200 p-3 text-sm dark:border-neutral-700"><input type="radio" className="mt-1 accent-[var(--accent)]" name={item.id} checked={selected===i} disabled={checked} onChange={()=>setSelected(i)}/><span>{option}</span></label>)}</div></fieldset>
 <div className="mt-3 flex flex-wrap gap-2"><Button disabled={selected===null||checked} onClick={()=>setChecked(true)}>{t("Kiểm tra đáp án","Check answer")}</Button><Button variant="secondary" onClick={()=>{setSelected(null);setChecked(false)}}>{t("Thử lại","Try again")}</Button></div>
 {checked&&<div role="status" className="mt-3 rounded-lg bg-[var(--accent-soft)] p-4 text-sm leading-6"><p className="font-semibold">{selected===q.correct?t("Chính xác","Correct"):t("Chưa đúng","Not quite")}</p><p>{t("Đáp án phù hợp: ","Recommended response: ")}{q.options[q.correct]}</p><p className="mt-2">{q.explanation}</p></div>}
 </div>
}
export function LearningCatalog({locale,items,categories}:{locale:Locale;items:LearningItem[];categories:LearningCategory[]}){
 const t=(vi:string,en:string)=>locale==="vi"?vi:en;
 const completed=useProgress();const [query,setQuery]=useState("");const [category,setCategory]=useState("all");const [remaining,setRemaining]=useState(false);
 const result=filterItems(items,query,category,completed,remaining);
 function reset(){setQuery("");setCategory("all");setRemaining(false)}
 return <section className="mt-8" aria-label={t("Danh sách học tập","Learning catalog")}>
  <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
   <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">{t("Tìm kiếm","Search")}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("Nhập từ khóa...","Enter keywords...")} className="mt-2 min-h-11 w-full rounded-lg border border-neutral-300 bg-transparent px-3 dark:border-neutral-700"/></label>
   {categories.length>0&&<label className="text-sm font-medium">{t("Chủ đề / cấp độ","Topic / level")}<select value={category} onChange={e=>setCategory(e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-neutral-300 bg-[var(--background)] px-3 dark:border-neutral-700"><option value="all">{t("Tất cả","All")}</option>{categories.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label>}</div>
   <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={remaining} onChange={e=>setRemaining(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]"/>{t("Chỉ mục chưa hoàn thành","Only incomplete items")}</label><Button variant="ghost" onClick={reset}>{t("Xóa bộ lọc","Clear filters")}</Button></div>
  </div>
  <p className="my-4 text-sm text-neutral-600 dark:text-neutral-400" role="status">{result.length}/{items.length} {t("kết quả","results")}</p>
  {result.length===0?<div className="rounded-xl border border-dashed border-neutral-300 p-6 dark:border-neutral-700"><p>{t("Không tìm thấy nội dung phù hợp.","No matching items found.")}</p><Button className="mt-3" variant="secondary" onClick={reset}>{t("Xóa bộ lọc","Clear filters")}</Button></div>:<div className="space-y-3">{result.map(item=>{
   const done=completed.includes(item.id);const cat=categories.find(c=>c.id===item.category);
   return <article id={item.id} key={item.id} className="scroll-mt-24 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 dark:border-neutral-800 dark:bg-neutral-950">
    <div className="flex flex-wrap items-center gap-2">{cat&&<Badge>{cat.title}</Badge>}{done&&<Badge className="text-[var(--accent)]">{t("Đã học","Completed")}</Badge>}</div>
    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
    <details className="mt-2"><summary className="min-h-11 cursor-pointer py-3 text-sm font-medium text-[var(--accent)] [overflow-wrap:anywhere]">{item.answer?t("Xem gợi ý trả lời","Show answer guidance"):t("Mở nội dung","Open content")}</summary>
      {item.fields.map(f=><div className="mb-4" key={f.label}><h4 className="text-sm font-semibold">{f.label}</h4><p className="mt-1 text-sm leading-7 text-neutral-700 dark:text-neutral-300">{f.value}</p></div>)}
      {item.answer&&<p className="text-sm leading-7 text-neutral-700 dark:text-neutral-300">{item.answer}</p>}
      {item.quiz&&<Quiz item={item} locale={locale}/>}
      {item.link&&<Button className="mt-4" variant="secondary" href={withLocale(locale,item.link)}>{t("Xem minh chứng liên quan","View related evidence")}</Button>}
      <div className="mt-4 border-t border-neutral-200 pt-3 dark:border-neutral-800"><button type="button" aria-pressed={done} onClick={()=>write(toggleProgress(completed,item.id))} className="min-h-11 rounded-lg border border-neutral-300 px-3 text-sm font-semibold dark:border-neutral-700">{done?t("Bỏ đánh dấu hoàn thành","Mark incomplete"):t("Đánh dấu đã học","Mark complete")}</button></div>
    </details>
   </article>
  })}</div>}
 </section>
}

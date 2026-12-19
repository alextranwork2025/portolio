"use client";

import { useState } from "react";
import type { ReactNode } from "react";
export type ExampleCard = {slug:string;domain:string;node:ReactNode};
export function ExampleFilter({cards,allLabel,groupLabel}:{cards:ExampleCard[];allLabel:string;groupLabel:string}) {
  const [active,setActive]=useState("all");
  const options=["all",...new Set(cards.map(x=>x.domain))];
  return <div>
    <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-2">{options.map(x=><button key={x} type="button" aria-pressed={active===x} onClick={()=>setActive(x)} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium ${active===x?"bg-neutral-950 text-white dark:bg-white dark:text-neutral-950":"border-neutral-300 dark:border-neutral-700"}`}>{x==="all"?allLabel:x}</button>)}</div>
    <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{cards.filter(x=>active==="all"||x.domain===active).map(x=>x.node)}</div>
  </div>;
}

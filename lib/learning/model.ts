export type LearningField={label:string;value:string};
export type LearningItem={id:string;title:string;category:string;fields:LearningField[];link?:string;quiz?:{options:string[];correct:number;explanation:string};answer?:string};
export type LearningCategory={id:string;title:string};
export const sections=["roadmap","lessons","domains","practice","interview"] as const;
export type LearningSection=typeof sections[number];
export const isSection=(s:string):s is LearningSection=>sections.includes(s as LearningSection);
export const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim();
export function filterItems(items:LearningItem[],query:string,category:string,completed:readonly string[],onlyRemaining:boolean) {
 const q=normalize(query); return items.filter(i=>(category==="all"||i.category===category)&&(!onlyRemaining||!completed.includes(i.id))&&normalize([i.title,...i.fields.map(f=>f.value),i.answer||"",i.quiz?.explanation||""].join(" ")).includes(q));
}
export function parseProgress(raw:string|null):string[]{
 try{const v:unknown=JSON.parse(raw||"[]");return Array.isArray(v)?[...new Set(v.filter((x):x is string=>typeof x==="string"&&/^(lesson|domain|practice|interview)-[a-z0-9-]+$/.test(x)))]:[]}catch{return []}
}
export function toggleProgress(ids:readonly string[],id:string):string[]{return ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]}

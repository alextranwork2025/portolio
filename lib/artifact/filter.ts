import type { listArtifacts } from "./catalog";
type Summary=ReturnType<typeof listArtifacts>[number];
const normalize=(v:string)=>v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
export function filterArtifacts(items:Summary[],group:string,search:string) {
 return items.filter(a=>(group==="all"||a.group===group)&&normalize([a.title,a.acronym,a.description,a.category].join(" ")).includes(normalize(search.trim())));
}

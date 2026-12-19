import type { MetadataRoute } from "next";
import { exampleSlugs } from "@/data/mvp";
import { getBaseUrl } from "@/lib/utils";
export default function sitemap(): MetadataRoute.Sitemap {const base=getBaseUrl();const routes=["","/about","/skills","/projects","/case-studies","/contact",...exampleSlugs.flatMap(s=>[`/projects/${s}`,`/case-studies/${s}`])];return ["vi","en"].flatMap(locale=>routes.map(route=>({url:`${base}/${locale}${route}`})));}
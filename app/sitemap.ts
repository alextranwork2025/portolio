import { isLearningPublished } from "@/lib/learning/visibility";
import { sections } from "@/lib/learning/model";
import { isMethodologyPublished } from "@/lib/methodology/visibility";
import { methodologySlugs } from "@/lib/methodology/catalog";
import { isDemoCenterPublished } from "@/lib/demo-center/visibility";
import { demoSlugs } from "@/lib/demo-center/catalog";
import { isArtifactLibraryPublished } from "@/lib/artifact/visibility";
import { artifactSlugs } from "@/lib/artifact/catalog";
import { isPayrollLabPublished } from "@/lib/demo/visibility";
import { getPublishedArticles } from "@/data/articles";
import type { MetadataRoute } from "next";
import { experienceSlugs } from "@/data/experience";
import { exampleSlugs } from "@/data/mvp";
import { getBaseUrl } from "@/lib/utils";
export default function sitemap(): MetadataRoute.Sitemap {
  const base=getBaseUrl();
  const routes=["","/about","/skills","/projects","/case-studies","/contact",...experienceSlugs.map(s=>`/projects/${s}`),...exampleSlugs.map(s=>`/case-studies/${s}`)];
  if(isLearningPublished())routes.push("/learning",...sections.map(s=>`/learning/${s}`));
  if(isPayrollLabPublished())routes.push("/case-studies/payroll-validation/demo");
  if(isMethodologyPublished())routes.push("/methodology",...methodologySlugs.map(s=>`/methodology/${s}`));
  if(isDemoCenterPublished())routes.push("/demos",...demoSlugs.map(s=>`/demos/${s}`));
  if(isArtifactLibraryPublished())routes.push("/artifacts",...artifactSlugs.map(s=>`/artifacts/${s}`));
  const published=getPublishedArticles();
  if(published.length)routes.push("/articles",...published.map(a=>`/articles/${a.slug}`));
  return ["vi","en"].flatMap(locale=>routes.map(route=>({url:`${base}/${locale}${route}`,alternates:{languages:{vi:`${base}/vi${route}`,en:`${base}/en${route}`}}})));
}

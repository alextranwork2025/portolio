import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { caseStudies } from "@/data/case-studies";
import { projects } from "@/data/projects";
import { getBaseUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getBaseUrl();
  const staticRoutes = ["", "/about", "/projects", "/skills", "/case-studies", "/articles", "/contact"];
  const dynamicRoutes = [
    ...projects.map((project) => `/projects/${project.slug}`),
    ...caseStudies.map((item) => `/case-studies/${item.slug}`),
    ...articles.map((article) => `/articles/${article.slug}`),
  ];

  return ["vi", "en"].flatMap((locale) => [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${base}/${locale}${route}`,
    lastModified: new Date(),
  })));
}

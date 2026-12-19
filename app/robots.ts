import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/utils";
import { isIndexableProduction } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  // Production crawler must be allowed to read the CV's X-Robots-Tag header.
  return isIndexableProduction() ? {rules:{userAgent:"*",allow:"/"},sitemap:`${getBaseUrl()}/sitemap.xml`} : {rules:{userAgent:"*",disallow:"/"}};
}

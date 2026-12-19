import { artifactMarkdown } from "@/lib/artifact/catalog";
import { showArtifactLibrary } from "@/lib/artifact/visibility";
import { isLocale } from "@/lib/i18n";
type Props={params:Promise<{locale:string;slug:string}>};
export async function GET(_request:Request,{params}:Props) {
 const {locale,slug}=await params;
 if(!isLocale(locale)||!showArtifactLibrary())return new Response("Not found",{status:404});
 const content=artifactMarkdown(locale,slug);
 if(!content)return new Response("Not found",{status:404});
 return new Response(content,{headers:{"Content-Type":"text/markdown; charset=utf-8","Content-Disposition":`attachment; filename="payroll-${slug}-${locale}.md"`,"X-Robots-Tag":"noindex, nofollow","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}

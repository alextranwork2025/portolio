import { redirect } from "next/navigation";
import { getLocale } from "@/lib/i18n";
export default async function Page({params}:{params:Promise<{locale:string}>}){redirect(`/${getLocale((await params).locale)}`);}

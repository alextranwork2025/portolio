import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getLocale } from "@/lib/i18n";

export default async function RootPage() {
  const preference = (await cookies()).get("NEXT_LOCALE")?.value;
  const browserLanguage = (await headers()).get("accept-language")?.toLowerCase() ?? "";
  const locale = preference ? getLocale(preference) : browserLanguage.startsWith("en") ? "en" : "vi";
  redirect(`/${locale}`);
}

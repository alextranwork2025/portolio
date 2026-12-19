import type { ReactNode } from "react";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource-variable/noto-serif/wght.css";
import "@/app/globals.css";

export function RootDocument({lang, children}: {lang: "vi" | "en"; children: ReactNode}) {
  return <html lang={lang} suppressHydrationWarning>
    {/* Theme bootstrap only: execute before paint; page metadata stays in the Next Metadata API. */}
    {/* eslint-disable-next-line @next/next/no-head-element */}
    <head><script dangerouslySetInnerHTML={{__html:"try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}"}}/></head>
    <body className="flex min-h-screen flex-col">{children}</body>
  </html>;
}

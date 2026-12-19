import type { Metadata } from "next";
import { getBaseUrl } from "@/lib/utils";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "Alex - Business Analyst",
    template: "%s | Alex - Business Analyst",
  },
  description: "Business Analyst portfolio showcasing projects, case studies, business analysis skills and product thinking.",
  openGraph: {
    title: "Alex - Business Analyst",
    description: "Business Analyst portfolio showcasing projects, case studies, business analysis skills and product thinking.",
    type: "website",
    url: getBaseUrl(),
  },
  twitter: {
    card: "summary",
    title: "Alex - Business Analyst",
    description: "Business Analyst portfolio showcasing projects, case studies, business analysis skills and product thinking.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi"  suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}

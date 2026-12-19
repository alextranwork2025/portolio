import { RootDocument } from "@/components/layout/RootDocument";
import type { ReactNode } from "react";
export default function Layout({children}:{children:ReactNode}) {
  return <RootDocument lang="vi">{children}</RootDocument>;
}

import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageContainer({ children }: { children: ReactNode }) {
  return <Container className="py-12 sm:py-16 lg:py-20">{children}</Container>;
}

import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Fertility Services in Bhopal",
  description:
    "Explore IVF, ICSI, IUI, fertility preservation, PCOS care, laparoscopic surgery, and other fertility services at Hajela Hospital in Bhopal.",
  path: "/services",
});

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children;
}

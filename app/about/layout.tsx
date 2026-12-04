import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Dr. Supriya Hajela",
  description:
    "Learn about Dr. Supriya Hajela, her qualifications, experience, and fertility care practice at Hajela Hospital in Bhopal.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}

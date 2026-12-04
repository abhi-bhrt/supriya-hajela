import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Patient Testimonials",
  description:
    "Read patient testimonials about fertility care and experiences at Hajela Hospital with Dr. Supriya Hajela.",
  path: "/testimonials",
});

export default function TestimonialsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

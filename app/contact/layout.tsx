import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Hajela Hospital",
  description:
    "Find Hajela Hospital in Kotra Sultanabad, Bhopal, or contact the clinic by phone or email for fertility care enquiries.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}

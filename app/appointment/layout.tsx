import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Book a Fertility Consultation",
  description:
    "Request an appointment with Dr. Supriya Hajela at Hajela Hospital in Bhopal. Choose a consultation type and preferred date.",
  path: "/appointment",
});

export default function AppointmentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

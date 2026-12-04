import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Awards & Achievements",
  description:
    "Explore Dr. Supriya Hajela's professional achievements, qualifications, and recognition in fertility care and reproductive medicine.",
  path: "/achievements",
});

export default function AchievementsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

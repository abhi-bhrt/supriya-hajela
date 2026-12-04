import type { MetadataRoute } from "next";
import { canonicalUrl, TREATMENT_SLUGS } from "@/lib/seo";

const publicPaths = [
  "/",
  "/about",
  "/services",
  "/testimonials",
  "/achievements",
  "/appointment",
  "/contact",
  ...TREATMENT_SLUGS.map((slug) => `/info/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: canonicalUrl(path) }));
}

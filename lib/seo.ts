import type { Metadata } from "next";

export const SITE_URL = "https://www.supriyahajela.in";
export const SITE_NAME = "Dr. Supriya Hajela | Hajela Hospital";
export const TREATMENT_SLUGS = [
  "ivf-treatment",
  "icsi-iui",
  "pgt-genetic-testing",
  "fertility-preservation",
  "ai-semen-analysis",
  "pcos-treatment",
  "laparoscopic-surgery",
  "high-risk-pregnancy",
] as const;

export function canonicalUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = canonicalUrl(path);
  const socialTitle = `${title} | Hajela Hospital Bhopal`;
  const socialImage = `${SITE_URL}/dr-prof.png`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [
        {
          url: socialImage,
          alt: "Dr. Supriya Hajela, fertility specialist in Bhopal",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://drsupriyahajela.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dr. Supriya Hajela | Best IVF & Fertility Specialist in Bhopal",
    template: "%s | Dr. Supriya Hajela — Hajela Hospital Bhopal",
  },
  description:
    "Dr. Supriya Hajela (MBBS, MS, FICOG) — Award-winning IVF, ICSI, IUI, PCOS, and fertility specialist with 14+ years of experience at NABH accredited Hajela Hospital in Bhopal.",
  keywords: [
    "Dr. Supriya Hajela",
    "Best IVF Specialist in Bhopal",
    "NABH Accredited IVF Centre Bhopal",
    "Hajela Hospital Bhopal",
    "IVF Treatment Bhopal",
    "ICSI IUI Treatment Bhopal",
    "PCOS Treatment Bhopal",
    "Fertility Preservation Bhopal",
    "High Risk Pregnancy Care Bhopal",
  ],
  applicationName: "Dr. Supriya Hajela Fertility Care",
  authors: [{ name: "Dr. Supriya Hajela", url: siteUrl }],
  creator: "Dr. Supriya Hajela",
  publisher: "Hajela Hospital, Bhopal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Dr. Supriya Hajela — Hajela Hospital Bhopal",
    title: "Dr. Supriya Hajela | Best IVF & Fertility Specialist in Bhopal",
    description:
      "17,000+ IVF cycles, 85% IVF success rate, and 14+ years of experience at NABH accredited Hajela Hospital, Bhopal.",
    images: [
      {
        url: "/logo.avif",
        width: 512,
        height: 512,
        alt: "Dr. Supriya Hajela — Hajela Hospital Bhopal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Supriya Hajela | Best IVF & Fertility Specialist in Bhopal",
    description:
      "Trusted IVF & fertility care with 14+ years of experience at NABH accredited Hajela Hospital, Bhopal.",
    images: ["/logo.avif"],
  },
  icons: {
    icon: "/logo.avif",
    shortcut: "/logo.avif",
    apple: "/logo.avif",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0070c0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const medicalClinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Dr. Supriya Hajela — Hajela Hospital IVF & Fertility Centre",
    url: siteUrl,
    logo: `${siteUrl}/logo.avif`,
    image: `${siteUrl}/logo.avif`,
    telephone: "+91-7777802361",
    email: "hajelahospital@gmail.com",
    medicalSpecialty: ["Reproductive", "Obstetric", "Gynecologic"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Geetanjali Complex, Kotra Sultanabad",
      addressLocality: "Bhopal",
      addressRegion: "Madhya Pradesh",
      postalCode: "462001",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(medicalClinicJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dr. Supriya Hajela | IVF & Fertility Care in Bhopal",
    template: "%s | Hajela Hospital Bhopal",
  },
  description:
    "Explore IVF, ICSI, IUI, PCOS, and fertility care at Hajela Hospital in Bhopal. Learn about Dr. Supriya Hajela and request an appointment.",
  applicationName: "Dr. Supriya Hajela Fertility Care",
  authors: [{ name: "Dr. Supriya Hajela", url: SITE_URL }],
  creator: "Dr. Supriya Hajela",
  publisher: "Hajela Hospital, Bhopal",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Dr. Supriya Hajela | IVF & Fertility Care in Bhopal",
    description:
      "Explore fertility services and learn about Dr. Supriya Hajela at Hajela Hospital in Bhopal.",
    images: [
      {
        url: "/dr-prof.png",
        alt: "Dr. Supriya Hajela, fertility specialist in Bhopal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Supriya Hajela | IVF & Fertility Care in Bhopal",
    description:
      "Explore fertility services and learn about Dr. Supriya Hajela at Hajela Hospital in Bhopal.",
    images: ["/dr-prof.png"],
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
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${SITE_URL}/#clinic`,
        name: "Hajela Hospital — IVF & Fertility Centre",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.avif`,
        image: `${SITE_URL}/logo.avif`,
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
      },
      {
        "@type": "Physician",
        "@id": `${SITE_URL}/#physician`,
        name: "Dr. Supriya Hajela",
        url: `${SITE_URL}/about`,
        image: `${SITE_URL}/dr-prof.png`,
        medicalSpecialty: ["Reproductive Medicine", "Obstetrics and Gynecology"],
        worksFor: { "@id": `${SITE_URL}/#clinic` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#clinic` },
      },
    ],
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
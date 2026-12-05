import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createPageMetadata, TREATMENT_SLUGS } from "@/lib/seo";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Heart,
  Info,
  Phone,
  Shield,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";

interface TreatmentConfig {
  slug: string;
  pageTitle: string;
  badge: string;
  subtitle: string;
  wikiTitles: string[];
  hospitalHighlights: string[];
}

const TREATMENT_CONFIGS: Record<
  (typeof TREATMENT_SLUGS)[number],
  TreatmentConfig
> = {
  "ivf-treatment": {
    slug: "ivf-treatment",
    pageTitle: "Best IVF Treatment in Bhopal",
    badge: "ASSISTED REPRODUCTIVE TECHNOLOGY",
    subtitle:
      "In Vitro Fertilization (IVF) at NABH Accredited Hajela Hospital led by Dr. Supriya Hajela with an 85% success rate.",
    wikiTitles: ["In_vitro_fertilisation"],
    hospitalHighlights: [
      "NABH Accredited Advanced Embryology Laboratory",
      "Personalized Ovarian Stimulation Protocols",
      "85% Success Rate Across 17,000+ Cycles",
      "24/7 Clinical & Embryology Support in Bhopal",
    ],
  },
  "icsi-iui": {
    slug: "icsi-iui",
    pageTitle: "ICSI & IUI Treatment in Bhopal",
    badge: "PRECISION FERTILITY PROCEDURES",
    subtitle:
      "Intracytoplasmic Sperm Injection (ICSI) & Intrauterine Insemination (IUI) tailored for male and unexplained infertility.",
    wikiTitles: [
      "Intracytoplasmic_sperm_injection",
      "Artificial_insemination",
    ],
    hospitalHighlights: [
      "High-Precision Micromanipulation Systems",
      "Specialized Male Infertility & Sperm Selection Protocols",
      "Cycle Monitoring with High-Resolution Ultrasound",
      "Experienced Senior Embryology Team in Bhopal",
    ],
  },
  "pgt-genetic-testing": {
    slug: "pgt-genetic-testing",
    pageTitle: "PGT Genetic Testing in Bhopal",
    badge: "EMBRYO GENETIC SCREENING",
    subtitle:
      "Preimplantation Genetic Diagnosis & Screening (PGT/PGD) to identify healthy embryos before implantation.",
    wikiTitles: ["Preimplantation_genetic_diagnosis"],
    hospitalHighlights: [
      "Chromosomal & Single-Gene Disorder Screening",
      "Reduces Miscarriage & Inherited Condition Risks",
      "Safe Trophectoderm Biopsy by Trained Embryologists",
      "Higher Implantation & Live Birth Outcomes",
    ],
  },
  "fertility-preservation": {
    slug: "fertility-preservation",
    pageTitle: "Fertility Preservation in Bhopal",
    badge: "EGG & EMBRYO VITRIFICATION",
    subtitle:
      "Oocyte cryopreservation and embryo banking using ultra-rapid vitrification technology for future family planning.",
    wikiTitles: ["Fertility_preservation", "Oocyte_cryopreservation"],
    hospitalHighlights: [
      "Ultra-Rapid Vitrification for High Post-Thaw Survival",
      "Medical & Elective Egg Freezing Programs",
      "Dedicated Cryostorage Tanks with 24/7 Monitoring",
      "Confidential Fertility Counseling by Dr. Supriya Hajela",
    ],
  },
  "ai-semen-analysis": {
    slug: "ai-semen-analysis",
    pageTitle: "AI Semen Analysis in Bhopal",
    badge: "MALE FERTILITY DIAGNOSTICS",
    subtitle:
      "Computer-assisted and AI-powered semen analysis evaluating motility, morphology, and DNA integrity.",
    wikiTitles: ["Semen_analysis", "Male_infertility"],
    hospitalHighlights: [
      "WHO-Compliant Automated & AI-Assisted Semen Evaluation",
      "Detailed Motility, Concentration & Morphology Mapping",
      "Same-Day Diagnostic Reporting & Andrology Review",
      "Targeted Treatment Plans for Male Factor Infertility",
    ],
  },
  "pcos-treatment": {
    slug: "pcos-treatment",
    pageTitle: "PCOS Treatment in Bhopal",
    badge: "HORMONAL & OVULATION CARE",
    subtitle:
      "Holistic Polycystic Ovary Syndrome (PCOS) management by Dr. Supriya Hajela, Committee Member of PCOS Society of India.",
    wikiTitles: ["Polycystic_ovary_syndrome"],
    hospitalHighlights: [
      "Evidence-Based Hormonal & Metabolic Balancing",
      "Individualized Ovulation Induction Protocols",
      "Structured Nutrition & Lifestyle Guidance",
      "Fertility-Focused Care for Women with PCOS",
    ],
  },
  "laparoscopic-surgery": {
    slug: "laparoscopic-surgery",
    pageTitle: "Laparoscopic Surgery in Bhopal",
    badge: "MINIMALLY INVASIVE GYNECOLOGY",
    subtitle:
      "Keyhole fertility-enhancing laparoscopy and hysteroscopy for fibroids, endometriosis, and tubal evaluation.",
    wikiTitles: ["Laparoscopy", "Hysteroscopy"],
    hospitalHighlights: [
      "Minimally Invasive Keyhole Surgery with Faster Recovery",
      "Fertility-Preserving Fibroid & Endometriosis Treatment",
      "High-Definition Laparoscopic Operating Suite",
      "Minimal Post-Operative Discomfort & Scarring",
    ],
  },
  "high-risk-pregnancy": {
    slug: "high-risk-pregnancy",
    pageTitle: "High Risk Pregnancy Care in Bhopal",
    badge: "MATERNAL & FETAL MEDICINE",
    subtitle:
      "Specialized antenatal monitoring, fetal medicine, and 24/7 emergency obstetric care at Hajela Hospital.",
    wikiTitles: ["High-risk_pregnancy", "Maternal–fetal_medicine"],
    hospitalHighlights: [
      "Continuous Maternal & Fetal Ultrasound Surveillance",
      "Management of Twins, IVF Pregnancies & Medical Conditions",
      "24/7 Emergency Obstetric & NICU Support",
      "Dedicated Multidisciplinary Maternity Care Team",
    ],
  },
};

function isTreatmentSlug(
  slug: string,
): slug is (typeof TREATMENT_SLUGS)[number] {
  return TREATMENT_SLUGS.some((treatmentSlug) => treatmentSlug === slug);
}

interface WikiArticleData {
  title: string;
  description?: string;
  extract: string;
  fullExtractParagraphs: string[];
  thumbnailUrl?: string;
  originalImageUrl?: string;
  pageUrl: string;
}

async function fetchWikipediaArticle(
  wikiTitle: string
): Promise<WikiArticleData | null> {
  const headers = {
    "User-Agent": "HajelaHospitalIVFWeb/1.0 (https://hajelahospital.example.com)",
    Accept: "application/json",
  };

  try {
    const summaryRes = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
        wikiTitle
      )}`,
      {
        headers,
        next: { revalidate: 86400 },
      }
    );

    if (!summaryRes.ok) {
      return null;
    }

    const summaryJson = await summaryRes.json();

    // Fetch longer plain-text extract + high-resolution pageimage via MediaWiki Action API
    const actionUrl = new URL("https://en.wikipedia.org/w/api.php");
    actionUrl.searchParams.set("action", "query");
    actionUrl.searchParams.set("format", "json");
    actionUrl.searchParams.set("prop", "extracts|pageimages");
    actionUrl.searchParams.set("exintro", "1");
    actionUrl.searchParams.set("explaintext", "1");
    actionUrl.searchParams.set("piprop", "original|thumbnail");
    actionUrl.searchParams.set("pithumbsize", "900");
    actionUrl.searchParams.set("redirects", "1");
    actionUrl.searchParams.set("titles", wikiTitle);

    let fullExtractParagraphs: string[] = summaryJson.extract
      ? [summaryJson.extract]
      : [];
    let highResImage: string | undefined =
      summaryJson.originalimage?.source || summaryJson.thumbnail?.source;

    const actionRes = await fetch(actionUrl.toString(), {
      headers,
      next: { revalidate: 86400 },
    });

    if (actionRes.ok) {
      const actionJson = await actionRes.json();
      const pages = actionJson?.query?.pages;
      if (pages) {
        const firstPageKey = Object.keys(pages)[0];
        const pageObj = pages[firstPageKey];
        if (pageObj?.extract) {
          const paragraphs = pageObj.extract
            .split("\n")
            .map((p: string) => p.trim())
            .filter((p: string) => p.length > 0);
          if (paragraphs.length > 0) {
            fullExtractParagraphs = paragraphs;
          }
        }
        if (pageObj?.original?.source) {
          highResImage = pageObj.original.source;
        } else if (pageObj?.thumbnail?.source) {
          highResImage = pageObj.thumbnail.source;
        }
      }
    }

    return {
      title: summaryJson.title || wikiTitle.replace(/_/g, " "),
      description: summaryJson.description,
      extract: summaryJson.extract || "",
      fullExtractParagraphs,
      thumbnailUrl: summaryJson.thumbnail?.source,
      originalImageUrl: highResImage,
      pageUrl:
        summaryJson.content_urls?.desktop?.page ||
        `https://en.wikipedia.org/wiki/${encodeURIComponent(wikiTitle)}`,
    };
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  return TREATMENT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const config = isTreatmentSlug(slug) ? TREATMENT_CONFIGS[slug] : undefined;

  if (!config) {
    return {
      title: "Treatment information not found",
      robots: { index: false, follow: true },
    };
  }

  return createPageMetadata({
    title: config.pageTitle,
    description: config.subtitle,
    path: `/info/${config.slug}`,
  });
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = isTreatmentSlug(slug) ? TREATMENT_CONFIGS[slug] : undefined;

  if (!config) {
    notFound();
  }

  const fetchedArticles = await Promise.all(
    config.wikiTitles.map((title) => fetchWikipediaArticle(title))
  );
  const articles = fetchedArticles.filter(
    (item): item is WikiArticleData => item !== null
  );

  const primaryArticle = articles[0];
  const secondaryArticles = articles.slice(1);

  const relatedTreatments = Object.values(TREATMENT_CONFIGS)
    .filter((item) => item.slug !== slug)
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      <Navbar />

      {/* Top Hero Band */}
      <section className="w-full bg-gradient-to-br from-[#f3f6ff] via-[#faf5ff] to-[#fdf2f8] border-b border-slate-100 pt-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fce7f3] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#be185d]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{config.badge}</span>
            </span>
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] max-w-3xl">
            {config.pageTitle}
          </h1>

          <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
            {config.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content: Wikipedia Medical Overview + Image + Clinic Care Sidebar */}
      <section className="w-full bg-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 8 Columns: Wikipedia Medical Article & Image */}
            <div className="lg:col-span-8 space-y-8">
              {primaryArticle ? (
                <article className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] overflow-hidden">
                  {/* Wikipedia Image Banner */}
                  {primaryArticle.originalImageUrl && (
                    <div className="w-full bg-slate-50 border-b border-slate-100 p-4 sm:p-6 flex flex-col items-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={primaryArticle.originalImageUrl}
                        alt={primaryArticle.title}
                        className="max-h-[380px] w-auto rounded-xl object-contain shadow-sm"
                      />
                      <span className="mt-2.5 text-[11px] text-slate-400">
                        Medical Illustration / Reference Image via Wikimedia
                        Commons ({primaryArticle.title})
                      </span>
                    </div>
                  )}

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold text-[#0284c7]">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Medical Reference Overview</span>
                      </span>

                      <a
                        href={primaryArticle.pageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0284c7] transition-colors"
                      >
                        <span>Read full article on Wikipedia</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                      {primaryArticle.title}
                    </h2>

                    {primaryArticle.description && (
                      <p className="mt-1 text-xs sm:text-sm font-medium text-[#db2777]">
                        {primaryArticle.description}
                      </p>
                    )}

                    <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {primaryArticle.fullExtractParagraphs.map(
                        (paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        )
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-400">
                      <Info className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Source: Wikipedia ({primaryArticle.title}) — Licensed
                        under CC BY-SA 4.0. Consult Dr. Supriya Hajela for
                        personalized medical guidance.
                      </span>
                    </div>
                  </div>
                </article>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
                  <p className="text-sm text-slate-600">
                    Unable to load Wikipedia medical overview right now. Please
                    book a consultation with Dr. Supriya Hajela for detailed
                    information.
                  </p>
                </div>
              )}

              {/* Additional Combined Topic Cards (e.g. IUI alongside ICSI, or Hysteroscopy alongside Laparoscopy) */}
              {secondaryArticles.map((secArticle) => (
                <article
                  key={secArticle.title}
                  className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] overflow-hidden"
                >
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="flex-1">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1 text-[11px] font-bold text-[#db2777]">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Related Procedure</span>
                        </span>

                        <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                          {secArticle.title}
                        </h3>

                        {secArticle.description && (
                          <p className="mt-1 text-xs font-medium text-slate-500">
                            {secArticle.description}
                          </p>
                        )}

                        <div className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {secArticle.fullExtractParagraphs.map(
                            (paragraph, idx) => (
                              <p key={idx}>{paragraph}</p>
                            )
                          )}
                        </div>

                        <a
                          href={secArticle.pageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] hover:underline"
                        >
                          <span>Read full {secArticle.title} article</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {secArticle.originalImageUrl && (
                        <div className="w-full md:w-64 shrink-0 rounded-xl border border-slate-100 bg-slate-50 p-3 flex flex-col items-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={secArticle.originalImageUrl}
                            alt={secArticle.title}
                            className="max-h-52 w-auto rounded-lg object-contain"
                          />
                          <span className="mt-2 text-[10px] text-slate-400 text-center">
                            {secArticle.title}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right 4 Columns: Hajela Hospital Care Highlights & CTA */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Why Choose Hajela Hospital Card */}
              <div className="rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-[#2563eb] via-[#0284c7] to-[#0d9488] text-white shadow-[0_10px_28px_rgba(2,132,199,0.22)]">
                <div className="flex items-center gap-2 text-base sm:text-lg font-extrabold">
                  <Shield className="w-5 h-5 shrink-0" />
                  <span>Why Hajela Hospital?</span>
                </div>

                <ul className="mt-4 space-y-3 text-xs sm:text-[13px] font-medium text-white/95">
                  {config.hospitalHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/appointment"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 text-[#0f172a] py-3 px-4 text-xs sm:text-sm font-bold shadow-sm transition"
                >
                  <Calendar className="w-4 h-4 text-[#0284c7]" />
                  <span>Schedule Appointment</span>
                </Link>
              </div>

              {/* Other Treatments Quick Links */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)]">
                <div className="flex items-center gap-2 text-base font-extrabold text-[#0f172a]">
                  <Heart className="w-4 h-4 text-[#db2777]" />
                  <span>Explore Other Treatments</span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {relatedTreatments.map((treatment) => (
                    <Link
                      key={treatment.slug}
                      href={`/info/${treatment.slug}`}
                      className="block rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-sky-50/70 hover:border-sky-200 px-4 py-3 transition"
                    >
                      <p className="text-xs font-bold text-[#0f172a]">
                        {treatment.pageTitle}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-1">
                        {treatment.badge}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, type Variants, AnimatePresence } from "framer-motion";
import {
  Award,
  Heart,
  Star,
  Shield,
  Phone,
  MapPin,
  Baby,
  Syringe,
  Dna,
  Snowflake,
  Bot,
  HeartPulse,
  UserRoundCheck,
  Stethoscope,
  ChevronRight,
  ChevronLeft,
  Users,
  X,
  CalendarCheck
} from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const scaleInVariant: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: React.ElementType;
  iconColor: string;
  fillIcon?: boolean;
}

const statsData: StatItem[] = [
  {
    id: "cycles",
    value: "17000+",
    label: "IVF Cycles in Bhopal",
    icon: Heart,
    iconColor: "text-rose-500",
    fillIcon: true,
  },
  {
    id: "success-rate",
    value: "85%",
    label: "IVF Success Rate Bhopal",
    icon: Star,
    iconColor: "text-amber-400",
    fillIcon: true,
  },
  {
    id: "experience",
    value: "14+",
    label: "Years IVF Experience Bhopal",
    icon: Award,
    iconColor: "text-amber-500",
  },
  {
    id: "nabh",
    value: "NABH",
    label: "Best Accredited IVF Centre Bhopal",
    icon: Shield,
    iconColor: "text-emerald-500",
  },
];

interface TreatmentItem {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  href: string;
}

const treatmentsData: TreatmentItem[] = [
  {
    id: "ivf-treatment",
    title: "Best IVF Treatment in Bhopal",
    description:
      "Advanced In Vitro Fertilization with 85% success rates under NABH accredited setup at Hajela Hospital - Best IVF Center Bhopal.",
    icon: Baby,
    href: "/info/ivf-treatment",
  },
  {
    id: "icsi-iui",
    title: "ICSI & IUI Treatment in Bhopal",
    description:
      "Male infertility focused precision treatments with top embryology expertise at Hajela Hospital - Best Fertility Center Bhopal.",
    icon: Syringe,
    href: "/info/icsi-iui",
  },
  {
    id: "pgt-genetic",
    title: "PGT Genetic Testing in Bhopal",
    description:
      "Best Genetic screening for embryos in Bhopal to prevent chromosomal and hereditary disorders at Hajela Hospital IVF Center.",
    icon: Dna,
    href: "/info/pgt-genetic-testing",
  },
  {
    id: "fertility-preservation",
    title: "Fertility Preservation in Bhopal",
    description:
      "Best Egg & embryo freezing services in Bhopal using vitrification technology for future family planning at Hajela Hospital.",
    icon: Snowflake,
    href: "/info/fertility-preservation",
  },
  {
    id: "ai-semen-analysis",
    title: "AI Semen Analysis in Bhopal",
    description:
      "Best AI-powered semen analysis in Bhopal for accurate fertility assessment at Hajela Hospital - Advanced Male Infertility Treatment.",
    icon: Bot,
    href: "/info/ai-semen-analysis",
  },
  {
    id: "pcos-treatment",
    title: "PCOS Treatment in Bhopal",
    description:
      "Best PCOS care in Bhopal by expert Dr. Supriya Hajela - Committee member of PCOS Society of India at Hajela Hospital.",
    icon: HeartPulse,
    href: "/info/pcos-treatment",
  },
  {
    id: "laparoscopic-surgery",
    title: "Laparoscopic Surgery in Bhopal",
    description:
      "Best Minimal invasive procedures in Bhopal with faster recovery and precision at Hajela Hospital - Advanced IVF Surgery Center.",
    icon: UserRoundCheck,
    href: "/info/laparoscopic-surgery",
  },
  {
    id: "high-risk-pregnancy",
    title: "High Risk Pregnancy Care in Bhopal",
    description:
      "Best Specialized care for high-risk pregnancies in Bhopal with advanced fetal monitoring at Hajela Hospital - Top Maternity Center.",
    icon: Stethoscope,
    href: "/info/high-risk-pregnancy",
  },
];

interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const pillarsData: PillarItem[] = [
  {
    id: "nabh-lab",
    title: "Best IVF Lab in Bhopal - NABH Accredited",
    description:
      "First IVF centre in Central India with NABH accreditation ensuring highest quality standards and safety protocols for IVF treatment in Bhopal.",
    icon: Shield,
  },
  {
    id: "ivf-tech",
    title: "Advanced IVF Technology in Bhopal",
    description:
      "Best IVF Center in Bhopal equipped with latest AI-powered diagnostic tools and genetic testing facilities for accurate fertility treatments.",
    icon: Bot,
  },
  {
    id: "ivf-team",
    title: "Expert IVF Team in Bhopal",
    description:
      "Led by Dr. Supriya Hajela - Best IVF Specialist in Bhopal with 14+ years experience in reproductive medicine and award-winning expertise.",
    icon: Users,
  },
];

export interface GalleryRecord {
  _id?: string;
  id?: string;
  url?: string;
  public_id?: string;
  caption?: string;
  category?: string;
  description?: string;
}

export default function HomePage() {
  // Keep empty or replace with your doctor portrait URL
  const doctorImageUrl = "/dr-prof.png";

  const [galleryItems, setGalleryItems] = useState<GalleryRecord[]>([]);
  const [loadingGallery, setLoadingGallery] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchGallery() {
      try {
        const res = await fetch("/api/gallery", { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`Failed to load gallery (${res.status})`);
        }
        const data = await res.json();
        const records: GalleryRecord[] = Array.isArray(data)
          ? data
          : Array.isArray(data?.items)
          ? data.items
          : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.gallery)
          ? data.gallery
          : [];

        if (active) {
          setGalleryItems(records);
        }
      } catch (err) {
        console.error("Error fetching /api/gallery:", err);
        if (active) {
          setGalleryItems([]);
        }
      } finally {
        if (active) {
          setLoadingGallery(false);
        }
      }
    }

    fetchGallery();
    return () => {
      active = false;
    };
  }, []);

  const categories = React.useMemo(() => {
    const unique = new Set<string>();
    galleryItems.forEach((item) => {
      if (item.category?.trim()) {
        unique.add(item.category.trim());
      }
    });
    return ["All", ...Array.from(unique)];
  }, [galleryItems]);

  const filteredGallery = React.useMemo(() => {
    if (selectedCategory === "All") return galleryItems;
    return galleryItems.filter(
      (item) =>
        (item.category || "").toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [galleryItems, selectedCategory]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevImage = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredGallery.length === 0) return null;
      return (prev - 1 + filteredGallery.length) % filteredGallery.length;
    });
  }, [filteredGallery.length]);

  const showNextImage = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredGallery.length === 0) return null;
      return (prev + 1) % filteredGallery.length;
    });
  }, [filteredGallery.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevImage();
      if (e.key === "ArrowRight") showNextImage();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrevImage, showNextImage]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#f2f8ff] via-[#f8fbff] to-[#eef6fd] text-slate-900 overflow-x-hidden">
      <Navbar />

      {/* Main Hero Section */}
      <main className="home-main relative flex-1 flex items-center py-10 sm:py-14 lg:py-16">
        {/* Subtle Decorative Background Circles matching the design */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-10 w-6 h-6 rounded-full bg-blue-200/40 blur-[1px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-32 left-44 w-4 h-4 rounded-full bg-slate-300/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-28 right-16 w-8 h-8 rounded-full bg-teal-200/30"
        />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN: Circular Portrait, Floating Badges & Caption */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={scaleInVariant}
              custom={0.1}
              className="lg:col-span-5 flex flex-col items-center text-center"
            >
              <div className="relative inline-flex items-center justify-center">
                {/* Floating Gold Pill Badge (Top-Right) with Jumping Animation */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 1.9,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-3 -right-4 sm:-right-12 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#eab308] text-white text-xs font-semibold shadow-lg shadow-amber-500/25"
                >
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>17000+ IVF Success</span>
                </motion.div>

                {/* Circular Image Container with Gradient Border */}
                <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-[6px] bg-gradient-to-b from-[#0ea5e9] via-[#0284c7] to-[#10b981] shadow-xl shadow-blue-900/10">
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 flex items-center justify-center relative">
                    {doctorImageUrl ? (
                      <Image
                        src={doctorImageUrl}
                        alt="Dr. Supriya Hajela with baby"
                        width={640}
                        height={640}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-sky-50 to-slate-100 text-slate-400 p-6">
                        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                          Doctor Portrait
                        </span>
                        <span className="text-[11px] text-slate-400 mt-1">
                          Add image URL in doctorImageUrl
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Floating Green Circular Badge (Bottom-Right) with Scale Animation */}
                <motion.div
                  animate={{ scale: [1, 1.14, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 w-12 h-12 rounded-full bg-[#10b981] text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 border-2 border-white"
                >
                  <Award className="w-5 h-5" />
                </motion.div>
              </div>

              {/* Caption Below Portrait */}
              <motion.div
                variants={fadeUpVariant}
                custom={0.25}
                className="mt-6 space-y-1.5"
              >
                <h2 className="text-lg sm:text-xl font-bold text-[#0066b2]">
                  Your Journey to Parenthood Starts Here
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  Trusted IVF Care in Bhopal
                </p>
              </motion.div>

              {/* Bottom-Left Purple Pill Badge with Opacity Animation */}
              <motion.div
                animate={{ opacity: [1, 0.45, 1] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-4 self-center sm:self-start sm:ml-6"
              >
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#a855f7] to-[#9333ea] text-white text-xs font-semibold shadow-md shadow-purple-500/20">
                  <Award className="w-3.5 h-3.5" />
                  <span>NABH Certified</span>
                </span>
              </motion.div>
            </motion.div>

            {/* RIGHT COLUMN: Top Banner, Headings, Stat Cards, Action Button */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Full-Width Green Accreditation Banner */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.1}
                className="w-full mb-5"
              >
                <div className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#059669] to-[#10b981] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>NABH Accredited IVF Centre Bhopal</span>
                </div>
              </motion.div>

              {/* Main Doctor Name Heading */}
              <motion.h1
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.18}
                className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0070c0] tracking-tight leading-[1.12]"
              >
                Dr. Supriya Hajela
              </motion.h1>

              {/* Subtitle / Qualifications */}
              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.24}
                className="mt-3 text-lg sm:text-xl font-medium text-slate-700 leading-snug"
              >
                MBBS, MS, FICOG - Best IVF Specialist in Bhopal
              </motion.p>

              {/* Description Paragraph */}
              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.3}
                className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl"
              >
                award-winning ivf &amp; fertility specialist with over{" "}
                <strong className="font-semibold text-slate-800">
                  14 years of experience
                </strong>{" "}
                at nabh accredited hajela hospital, bhopal.
              </motion.p>

              {/* 4 Metric Cards Grid */}
              <div className="mt-7 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {statsData.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.id}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      variants={fadeUpVariant}
                      custom={0.32 + idx * 0.08}
                      whileHover={{ y: -4 }}
                      className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center justify-center"
                    >
                      <Icon
                        className={`w-5 h-5 mb-2 ${stat.iconColor} ${
                          stat.fillIcon ? "fill-current" : ""
                        }`}
                      />
                      <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                        {stat.value}
                      </span>
                      <span className="mt-1 text-[11px] font-medium text-slate-500 leading-tight">
                        {stat.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Action Button Row (Appointment button removed) */}
              {/* Action Buttons Row */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.55}
                className="mt-7 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
              >
                <Link
                  href="/appointment"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0070c0] to-[#00a896] hover:from-[#005ea3] hover:to-[#008f80] text-white text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book IVF Consultation</span>
                </Link>

                <a
                  href="tel:+917777802361"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-emerald-50/60 text-[#059669] border border-[#10b981]/50 text-sm font-semibold shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              </motion.div>

              {/* Bottom Location Link */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.62}
                className="mt-5"
              >
                <a
                  href="https://www.google.com/maps?cid=7815967154341322168&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0070c0] hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#0070c0]" />
                  <span>Bhopal Location</span>
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Advanced Fertility Treatments Section */}
      <section
        id="treatments"
        className="bg-white py-16 sm:py-20 lg:py-24 border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.1}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Advanced{" "}
              <span className="bg-gradient-to-r from-[#0070c0] to-[#00a896] bg-clip-text text-transparent">
                Fertility Treatments in Bhopal
              </span>
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              comprehensive reproductive solutions with cutting-edge technology
              and compassionate care at{" "}
              <strong className="font-semibold text-slate-800">
                hajela hospital bhopal
              </strong>
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatmentsData.map((treatment, idx) => {
              const Icon = treatment.icon;
              return (
                <motion.div
                  key={treatment.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUpVariant}
                  custom={0.1 + idx * 0.06}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_6px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.09)] transition-all flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#eef8f9] flex items-center justify-center text-slate-900 mb-5">
                    <Icon className="w-7 h-7 stroke-[2]" />
                  </div>

                  <h3 className="text-base sm:text-[17px] font-bold text-slate-950 leading-snug">
                    {treatment.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-[13px] text-slate-500 leading-relaxed flex-1">
                    {treatment.description}
                  </p>

                  <Link
                    href={treatment.href}
                    className="mt-5 inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#0070c0] hover:text-[#005ea3] transition-colors group"
                  >
                    <span>know more</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lab, Technology & Team Pillars + Gallery Section */}
      <section
        id="gallery"
        className="bg-gradient-to-b from-[#f5f9ff] to-[#f9fbff] py-16 sm:py-20 lg:py-24 border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.08}
            className="text-center max-w-2xl mx-auto"
          >
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              comprehensive reproductive solutions with cutting-edge technology
              and compassionate care at{" "}
              <strong className="font-semibold text-slate-800">
                hajela hospital bhopal
              </strong>
            </p>
          </motion.div>

          {/* 3 Pillar Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillarsData.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUpVariant}
                  custom={0.12 + idx * 0.08}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-100 shadow-[0_6px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] transition-all flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#eef8f9] flex items-center justify-center text-[#0070c0] mb-5">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* State of the Art Medical Facilities Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.15}
            className="mt-20 text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#e6f2fc] text-[#0070c0] text-xs font-semibold">
              Our World-Class Facility in Bhopal
            </span>

            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              State of the Art{" "}
              <span className="bg-gradient-to-r from-[#0070c0] to-[#00a896] bg-clip-text text-transparent">
                Medical Facilities
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Experience advanced fertility treatments at our{" "}
              <strong className="font-semibold text-slate-800">
                NABH accredited center in Bhopal.
              </strong>
            </p>

            {/* Category Filter Pills (from DB categories) */}
            {categories.length > 1 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                {categories.map((cat) => {
                  const isActive =
                    selectedCategory.toLowerCase() === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setLightboxIndex(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                        isActive
                          ? "bg-[#0070c0] text-white shadow-sm"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-[#0070c0]/40 hover:text-[#0070c0]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Gallery Cards Grid from /api/gallery */}
          {loadingGallery ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm animate-pulse"
                >
                  <div className="h-56 w-full bg-slate-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-5 w-2/3 bg-slate-200 rounded" />
                    <div className="h-4 w-full bg-slate-100 rounded" />
                    <div className="h-4 w-4/5 bg-slate-100 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredGallery.length === 0 ? (
            <div className="mt-12 text-center py-12 bg-white rounded-2xl border border-slate-100 text-sm text-slate-500">
              No gallery items available from the server.
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredGallery.map((item, idx) => {
                const key = item._id || item.id || `${item.caption}-${idx}`;
                const title = item.caption || "Clinic Highlight";
                const categoryLabel = item.category || "Facility";
                const desc = item.description || "";
                const imageSrc = item.url || "";

                return (
                  <motion.article
                    key={key}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={fadeUpVariant}
                    custom={0.1 + (idx % 3) * 0.07}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-[0_6px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.09)] transition-all flex flex-col"
                  >
                    {/* Top Image with Category Pill */}
                    <div
                      onClick={() => imageSrc && setLightboxIndex(idx)}
                      className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-100 cursor-pointer group"
                    >
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                          No image URL
                        </div>
                      )}
                      <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-[#1d70eb] text-white text-[11px] font-semibold shadow-sm">
                        {categoryLabel}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-lg font-bold text-slate-950 leading-snug">
                        {title}
                      </h3>

                      {desc && (
                        <p className="mt-2.5 text-xs sm:text-[13px] text-slate-500 leading-relaxed line-clamp-2 flex-1">
                          {desc}
                        </p>
                      )}

                      {imageSrc && (
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="mt-4 inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#1d70eb] hover:text-[#1558bd] transition-colors self-start group"
                        >
                          <span>View Image</span>
                          <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem &&
          lightboxIndex !== null &&
          activeLightboxItem.url && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
            >
              {/* Previous Button */}
              {filteredGallery.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrevImage();
                  }}
                  className="hidden sm:flex absolute left-4 lg:left-8 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white items-center justify-center transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {/* Modal Card */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl rounded-2xl bg-white overflow-hidden shadow-2xl"
              >
                {/* Close Button */}
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={closeLightbox}
                  className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Large Image */}
                <div className="relative w-full h-64 sm:h-[420px] md:h-[460px] bg-slate-950">
                  <Image
                    src={activeLightboxItem.url}
                    alt={activeLightboxItem.caption || "Gallery image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                </div>

                {/* Caption, Description, Category Pill & Counter */}
                <div className="p-5 sm:p-6 bg-white">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                    {activeLightboxItem.caption || "Clinic Highlight"}
                  </h3>
                  {activeLightboxItem.description && (
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activeLightboxItem.description}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="px-3 py-1 rounded-full bg-[#e6f0ff] text-[#1d70eb] text-xs font-medium">
                      {(activeLightboxItem.category || "facility").toLowerCase()}
                    </span>

                    <div className="flex items-center gap-3">
                      {filteredGallery.length > 1 && (
                        <div className="flex sm:hidden items-center gap-1.5">
                          <button
                            type="button"
                            onClick={showPrevImage}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-700"
                            aria-label="Previous"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={showNextImage}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-700"
                            aria-label="Next"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      <span className="text-xs font-medium text-slate-400">
                        {lightboxIndex + 1} / {filteredGallery.length}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Next Button */}
              {filteredGallery.length > 1 && (
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNextImage();
                  }}
                  className="hidden sm:flex absolute right-4 lg:right-8 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white items-center justify-center transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          )}
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </div>
  );
}
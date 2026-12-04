"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  Building2,
  Heart,
  Star,
  Award,
  Shield,
  Baby,
  Syringe,
  Dna,
  Snowflake,
  Bot,
  HeartPulse,
  UserRoundCheck,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 22 },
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

interface HeroStat {
  id: string;
  value: string;
  label: string;
  icon: React.ElementType;
  boxClass: string;
}

const heroStats: HeroStat[] = [
  {
    id: "cycles",
    value: "17000+",
    label: "IVF CYCLES IN BHOPAL",
    icon: Heart,
    boxClass: "bg-[#2563eb] text-white fill-white",
  },
  {
    id: "success",
    value: "85%",
    label: "IVF SUCCESS RATE BHOPAL",
    icon: Star,
    boxClass: "bg-[#0f172a] text-white fill-white",
  },
  {
    id: "experience",
    value: "14+",
    label: "YEARS IVF EXPERIENCE BHOPAL",
    icon: Award,
    boxClass: "bg-[#0f172a] text-white",
  },
  {
    id: "nabh",
    value: "NABH",
    label: "BEST ACCREDITED IVF CENTRE BHOPAL",
    icon: Shield,
    boxClass: "bg-[#0f172a] text-white fill-white",
  },
];

interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

const whyChooseData: WhyChooseItem[] = [
  {
    id: "lab",
    title: "Best IVF Lab in Bhopal - NABH Accredited",
    description:
      "First IVF centre in Central India with NABH accreditation ensuring highest quality standards and safety protocols for IVF treatment in Bhopal.",
  },
  {
    id: "technology",
    title: "Advanced IVF Technology in Bhopal",
    description:
      "Best IVF Center in Bhopal equipped with latest AI-powered diagnostic tools and genetic testing facilities for accurate fertility treatments.",
  },
  {
    id: "team",
    title: "Expert IVF Team in Bhopal",
    description:
      "Led by Dr. Supriya Hajela - Best IVF Specialist in Bhopal with 14+ years experience in reproductive medicine and award-winning expertise.",
  },
];

interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  linkText: string;
  href: string;
  icon: React.ElementType;
  blobBg: string;
}

const servicesData: ServiceCardItem[] = [
  {
    id: "ivf",
    title: "Best IVF Treatment in Bhopal",
    description:
      "Advanced In Vitro Fertilization with 85% success rates under NABH accredited setup at Hajela Hospital - Best IVF Center Bhopal.",
    highlights: [
      "Advanced Lab Technology",
      "High Success Rates",
      "Personalized Protocols",
      "NABH Standards",
    ],
    linkText: "Learn More About Best IVF Treatment in Bhopal",
    href: "/info/ivf-treatment",
    icon: Baby,
    blobBg: "bg-[#fce7f3] text-white",
  },
  {
    id: "icsi-iui",
    title: "ICSI & IUI Treatment in Bhopal",
    description:
      "Male infertility focused precision treatments with top embryology expertise at Hajela Hospital - Best Fertility Center Bhopal.",
    highlights: [
      "High Precision",
      "Expert Embryologists",
      "Quality Control",
    ],
    linkText: "Learn More About ICSI & IUI Treatment in Bhopal",
    href: "/info/icsi-iui",
    icon: Syringe,
    blobBg: "bg-[#dbeafe] text-white",
  },
  {
    id: "pgt",
    title: "PGT Genetic Testing in Bhopal",
    description:
      "Best Genetic screening for embryos in Bhopal to prevent chromosomal and hereditary disorders at Hajela Hospital IVF Center.",
    highlights: [
      "Genetic Screening",
      "Healthy Embryo Selection",
      "Higher Success",
    ],
    linkText: "Learn More About PGT Genetic Testing in Bhopal",
    href: "/info/pgt-genetic-testing",
    icon: Dna,
    blobBg: "bg-[#ede9fe] text-white",
  },
  {
    id: "preservation",
    title: "Fertility Preservation in Bhopal",
    description:
      "Best Egg & embryo freezing services in Bhopal using vitrification technology for future family planning at Hajela Hospital.",
    highlights: [
      "Egg Freezing Bhopal",
      "Embryo Banking",
      "Long-term Storage",
    ],
    linkText: "Learn More About Fertility Preservation in Bhopal",
    href: "/info/fertility-preservation",
    icon: Snowflake,
    blobBg: "bg-[#cffafe] text-white",
  },
  {
    id: "ai-semen",
    title: "AI Semen Analysis in Bhopal",
    description:
      "Best AI-powered semen analysis in Bhopal for accurate fertility assessment at Hajela Hospital - Advanced Male Infertility Treatment.",
    highlights: [
      "AI Technology",
      "High Accuracy",
      "Personalized Reports",
    ],
    linkText: "Learn More About AI Semen Analysis in Bhopal",
    href: "/info/ai-semen-analysis",
    icon: Bot,
    blobBg: "bg-[#ccfbf1] text-white",
  },
  {
    id: "pcos",
    title: "PCOS Treatment in Bhopal",
    description:
      "Best PCOS care in Bhopal by expert Dr. Supriya Hajela - Committee member of PCOS Society of India at Hajela Hospital.",
    highlights: [
      "Hormonal Balance",
      "Lifestyle Guidance",
      "Long-term Care",
    ],
    linkText: "Learn More About PCOS Treatment in Bhopal",
    href: "/info/pcos-treatment",
    icon: HeartPulse,
    blobBg: "bg-[#f3e8ff] text-white",
  },
  {
    id: "laparoscopy",
    title: "Laparoscopic Surgery in Bhopal",
    description:
      "Best Minimal invasive procedures in Bhopal with faster recovery and precision at Hajela Hospital - Advanced IVF Surgery Center.",
    highlights: [
      "Minimal Scarring",
      "High Precision",
      "Advanced Equipment",
    ],
    linkText: "Learn More About Laparoscopic Surgery in Bhopal",
    href: "/info/laparoscopic-surgery",
    icon: UserRoundCheck,
    blobBg: "bg-[#d1fae5] text-white",
  },
  {
    id: "high-risk",
    title: "High Risk Pregnancy Care in Bhopal",
    description:
      "Best Specialized care for high-risk pregnancies in Bhopal with advanced fetal monitoring at Hajela Hospital - Top Maternity Center.",
    highlights: [
      "High Risk Management",
      "24/7 Emergency Support",
    ],
    linkText: "Learn More About High Risk Pregnancy Care in Bhopal",
    href: "/info/high-risk-pregnancy",
    icon: Stethoscope,
    blobBg: "bg-[#ffe4e6] text-white",
  },
];

export default function ServicesPage() {
  return (
    <div className="public-route-shell min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      <Navbar />

      {/* Top Hero & Metrics Band */}
      <section className="w-full bg-gradient-to-br from-[#f3f6ff] via-[#faf5ff] to-[#fdf2f8] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          {/* Pill Badge */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.05}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fce7f3] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#be185d]">
              <Building2 className="w-3.5 h-3.5" />
              <span>BEST FERTILITY CENTRE IN BHOPAL</span>
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.12}
            className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] max-w-4xl"
          >
            Best IVF Treatment in Bhopal | 85% Success Rate | Dr. Supriya Hajela
          </motion.h1>

          {/* Hero Subcopy */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.18}
            className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl"
          >
            Best IVF Treatment in Bhopal with 85% success rate at Hajela
            Hospital. Dr. Supriya Hajela - Best IVF Specialist in Bhopal offers
            advanced IVF, ICSI, IUI, Egg Freezing with NABH accreditation.
            17000+ successful IVF cycles in Madhya Pradesh.
          </motion.p>
        </div>

        {/* 4 Stats Row */}
        <div className="w-full bg-[#f8f9fc] border-t border-slate-200/60 py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {heroStats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUpVariant}
                    custom={0.1 + idx * 0.08}
                    whileHover={{ y: -4 }}
                    className="flex flex-col items-center"
                  >
                    <motion.div
                      animate={
                        stat.id === "cycles"
                          ? { scale: [1, 1.08, 1] }
                          : undefined
                      }
                      transition={
                        stat.id === "cycles"
                          ? {
                              duration: 2.2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                          : undefined
                      }
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-xs mb-3 ${stat.boxClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <span className="text-lg sm:text-xl font-extrabold text-[#0f172a] tracking-tight">
                      {stat.value}
                    </span>
                    <span className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Hajela Hospital Section */}
      <section className="w-full bg-gradient-to-b from-[#faf5ff]/60 via-[#fdf4ff]/50 to-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.08}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#0f172a] tracking-tight">
              Why Choose Hajela Hospital - Best IVF Center in Bhopal | 85%
              Success Rate
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
              Hajela Hospital - Best IVF Center in Bhopal with 85% success rate.
              Advanced fertility treatments by Dr. Supriya Hajela, Best IVF
              Specialist in Madhya Pradesh with NABH accreditation.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {whyChooseData.map((item, idx) => (
              <motion.div
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUpVariant}
                custom={0.12 + idx * 0.08}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)] transition-all flex flex-col items-center text-center"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    repeatDelay: 0.8,
                    ease: "easeInOut",
                    delay: idx * 0.25,
                  }}
                  className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#ec4899] via-[#a855f7] to-[#6366f1] text-white flex items-center justify-center shadow-md shadow-purple-500/20 mb-5"
                >
                  <Shield className="w-5 h-5 fill-white" />
                </motion.div>

                <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best IVF & Fertility Treatments Grid Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.08}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0f172a] tracking-tight leading-snug">
              Best IVF &amp; Fertility Treatments in Bhopal | 85% Success Rate |
              Hajela Hospital
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-2xl mx-auto">
              Best IVF &amp; Fertility Treatments in Bhopal by Dr. Supriya
              Hajela. Advanced reproductive medicine with 85% success rate at
              NABH accredited Hajela Hospital - Top IVF Center in Madhya
              Pradesh.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {servicesData.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUpVariant}
                  custom={0.1 + (idx % 3) * 0.07}
                  whileHover={{ y: -5 }}
                  className="relative overflow-hidden bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col justify-between"
                >
                  {/* Top-Right Soft Pastel Blob & Icon Watermark */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-6 -right-6 w-36 h-36 rounded-bl-[72px] rounded-full flex items-center justify-center ${service.blobBg}`}
                  >
                    <Icon className="w-14 h-14 translate-x-2 -translate-y-1 opacity-95" />
                  </div>

                  <div className="relative z-10 pr-12">
                    <h3 className="text-lg sm:text-[19px] font-extrabold text-[#0f172a] leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-700 font-medium">
                      {service.highlights.map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={service.href}
                      className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#db2777] hover:text-[#be185d] transition-colors group leading-snug"
                    >
                      <span>{service.linkText}</span>
                      <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
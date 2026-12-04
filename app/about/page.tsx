"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  Stethoscope,
  Heart,
  Star,
  Award,
  Shield,
  GraduationCap,
  UserCheck,
  Medal,
  Microscope,
  Syringe,
  Snowflake,
  UserRoundCheck,
  HeartPulse,
  Trophy,
  Crown,
  Ribbon,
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

interface AboutStat {
  id: string;
  value: string;
  label: string;
  icon: React.ElementType;
  boxClass: string;
}

const aboutStats: AboutStat[] = [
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

interface QualificationItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  icon: React.ElementType;
}

const qualificationsData: QualificationItem[] = [
  {
    id: "mbbs",
    title: "MBBS - Medical Degree",
    subtitle: "Medical College - Best IVF Doctor Education",
    year: "2005",
    icon: GraduationCap,
  },
  {
    id: "ms",
    title: "MS - Obstetrics & Gynecology",
    subtitle: "Specialization - Best IVF Specialist Training Bhopal",
    year: "2009",
    icon: UserCheck,
  },
  {
    id: "ficog",
    title: "FICOG - Reproductive Medicine",
    subtitle: "Fellowship - Best Fertility Specialist Certification",
    year: "2012",
    icon: Medal,
  },
  {
    id: "ivf-training",
    title: "IVF TRAINING - International",
    subtitle: "International Fertility Center - Best IVF Doctor Skills",
    year: "2013",
    icon: Star,
  },
];

interface AboutTreatmentItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
}

const aboutTreatmentsData: AboutTreatmentItem[] = [
  {
    id: "ivf-icsi",
    title: "BEST IVF & ICSI TREATMENT IN BHOPAL",
    description:
      "Advanced in vitro fertilization techniques with 85% success rates at NABH accredited Hajela Hospital - Best IVF Center Bhopal.",
    href: "/info/ivf-treatment",
    icon: Microscope,
  },
  {
    id: "iui",
    title: "IUI TREATMENT IN BHOPAL",
    description:
      "Best Intrauterine insemination procedures in Bhopal with precision timing for optimal results at Hajela Hospital Fertility Center.",
    href: "/info/icsi-iui",
    icon: Syringe,
  },
  {
    id: "preservation",
    title: "FERTILITY PRESERVATION IN BHOPAL",
    description:
      "Best Egg & embryo freezing services in Bhopal using vitrification technology for future family planning at Hajela Hospital - Top Fertility Center MP.",
    href: "/info/fertility-preservation",
    icon: Snowflake,
  },
  {
    id: "laparoscopy",
    title: "LAPAROSCOPIC SURGERY IN BHOPAL",
    description:
      "Best Minimally invasive procedures in Bhopal for fibroids and cysts with faster recovery at Hajela Hospital IVF Center.",
    href: "/info/laparoscopic-surgery",
    icon: UserRoundCheck,
  },
  {
    id: "pcos",
    title: "PCOS TREATMENT IN BHOPAL",
    description:
      "Best Comprehensive PCOS treatment in Bhopal including lifestyle modification and ovulation induction by Dr. Supriya Hajela.",
    href: "/info/pcos-treatment",
    icon: HeartPulse,
  },
  {
    id: "male-infertility",
    title: "MALE INFERTILITY TREATMENT IN BHOPAL",
    description:
      "Best Complete male fertility evaluation in Bhopal with advanced semen analysis and treatment at Hajela Hospital.",
    href: "/info/ai-semen-analysis",
    icon: UserRoundCheck,
  },
];

interface AwardItem {
  id: string;
  year: string;
  title: string;
  icon: React.ElementType;
}

const awardsData: AwardItem[] = [
  {
    id: "young-achiever-2025",
    year: "2025",
    title: "BEST IVF DOCTOR IN BHOPAL - YOUNG ACHIEVER AWARD",
    icon: Award,
  },
  {
    id: "satya-paul-2024-25",
    year: "2024-25",
    title: "BEST IVF SPECIALIST - Dr. STYA PAUL AWARD",
    icon: Trophy,
  },
  {
    id: "researcher-2024",
    year: "2024",
    title: "TOP IVF DOCTOR BHOPAL - INTERNATIONAL RESEARCHER AWARD",
    icon: Medal,
  },
  {
    id: "mukopadhaya-2024",
    year: "2024",
    title: "BEST FERTILITY SPECIALIST - DR SUBHASH MUKOPADHAYA AWARD",
    icon: Crown,
  },
  {
    id: "six-sigma-2024",
    year: "2024",
    title: "BEST IVF CENTER IN BHOPAL - SIX SIGMA AWARD",
    icon: Ribbon,
  },
];

export default function AboutPage() {
  return (
    <div
      id="about"
      className="public-route-shell min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden"
    >
      <Navbar />

      {/* Hero Profile & Metrics Section */}
      <section className="w-full bg-gradient-to-br from-[#f3f6ff] via-[#faf5ff] to-[#fdf2f8] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Badge, Heading, Intro & Stats Card */}
            <div className="lg:col-span-7">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                custom={0.05}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dcfce7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#15803d]">
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>BEST IVF SPECIALIST IN BHOPAL</span>
                </span>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                custom={0.12}
                className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15]"
              >
                Dr. Supriya Hajela - Best IVF Specialist in Bhopal | 14+ Years
                Experience | Hajela Hospital
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                custom={0.18}
                className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl"
              >
                Dr. Supriya Hajela - Best IVF Specialist in Bhopal with 14+
                years experience. Leading IVF Doctor at NABH Accredited Hajela
                Hospital offering advanced IVF, ICSI, IUI, Egg Freezing
                treatments with 85% success rate. Top Fertility Expert in
                Madhya Pradesh.
              </motion.p>

              {/* 4 Metrics Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.24}
                className="mt-8 bg-white/95 rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.04)]"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                  {aboutStats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.id}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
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
                                  delay: idx * 0.1,
                                }
                              : undefined
                          }
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-xs mb-2.5 ${stat.boxClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </motion.div>
                        <span className="text-lg sm:text-xl font-extrabold text-[#0f172a] tracking-tight">
                          {stat.value}
                        </span>
                        <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 leading-tight">
                          {stat.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Circular Portrait & Doctor Details */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={scaleInVariant}
              custom={0.18}
              className="lg:col-span-5 flex flex-col items-center text-center"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-44 h-44 sm:w-52 sm:h-52 rounded-full p-[5px] bg-gradient-to-tr from-[#0284c7] via-[#0ea5e9] to-[#10b981] shadow-xl shadow-blue-900/10"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 relative">
                  <Image
                    src="/dr-image.avif"
                    alt="Dr. Supriya Hajela - MBBS, MS, FICOG"
                    fill
                    sizes="(max-width: 640px) 176px, 208px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </motion.div>

              <h2 className="mt-5 text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                Dr. Supriya Hajela
              </h2>
              <p className="mt-1 text-xs sm:text-sm font-medium text-slate-500">
                MBBS, MS, FICOG
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-[#2563eb]">
                Director &amp; IVF Coordinator - NABH Hospital
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Qualifications & Education Section */}
      <section className="w-full bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.08}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#0f172a] tracking-tight leading-snug">
              Dr. Supriya Hajela Qualifications | Best IVF Specialist Education
              &amp; Training
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
              Dr. Supriya Hajela&apos;s medical qualifications - MBBS, MS, FICOG
              with specialized training in IVF and Reproductive Medicine. Best
              qualified IVF doctor in Bhopal with international certifications.
            </p>
          </motion.div>

          <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualificationsData.map((qual, idx) => {
              const Icon = qual.icon;
              return (
                <motion.div
                  key={qual.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUpVariant}
                  custom={0.1 + idx * 0.07}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col items-center text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.25,
                    }}
                    className="text-[#2563eb] mb-4"
                  >
                    <Icon className="w-7 h-7 stroke-[2.2]" />
                  </motion.div>

                  <h3 className="text-sm sm:text-base font-extrabold text-[#0f172a] leading-snug">
                    {qual.title}
                  </h3>

                  <p className="mt-2.5 text-xs text-slate-500 leading-relaxed flex-1">
                    {qual.subtitle}
                  </p>

                  <span className="mt-4 text-xs sm:text-sm font-bold text-[#2563eb]">
                    {qual.year}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IVF Treatments in Bhopal Section */}
      <section className="w-full bg-gradient-to-b from-[#f0f9ff]/60 via-[#f8fafc] to-[#f4f7fb] py-16 sm:py-20 border-t border-slate-100">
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
              IVF Treatments in Bhopal | Fertility Services by Dr. Supriya
              Hajela
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
              Best IVF treatments in Bhopal by Dr. Supriya Hajela - Advanced
              Fertility Services including IVF, ICSI, IUI, Egg Freezing, PGT and
              Reproductive Medicine at Hajela Hospital.
            </p>
          </motion.div>

          <div className="mt-11 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {aboutTreatmentsData.map((treatment, idx) => {
              const Icon = treatment.icon;
              return (
                <motion.article
                  key={treatment.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUpVariant}
                  custom={0.1 + (idx % 3) * 0.07}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col items-center text-center justify-between"
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 2.3,
                        repeat: Infinity,
                        repeatDelay: 0.7,
                        ease: "easeInOut",
                        delay: (idx % 3) * 0.2,
                      }}
                      className="text-[#0f172a] mb-4"
                    >
                      <Icon className="w-7 h-7 stroke-[2.2]" />
                    </motion.div>

                    <h3 className="text-sm sm:text-base font-extrabold text-[#0f172a] uppercase tracking-tight leading-snug">
                      {treatment.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                      {treatment.description}
                    </p>
                  </div>

                  <div className="w-full mt-6 pt-4 border-t border-slate-100 flex justify-center">
                    <Link
                      href={treatment.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8] transition-colors group"
                    >
                      <span>learn more</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className="w-full bg-[#f8fafc] py-16 sm:py-20 border-t border-slate-100">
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
              Dr. Supriya Hajela Awards | Best IVF Doctor Recognition in Bhopal
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
              Dr. Supriya Hajela - Award winning IVF Specialist in Bhopal
              recognized nationally for excellence in Fertility Treatments and
              Reproductive Medicine at Hajela Hospital.
            </p>
          </motion.div>

          <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-6">
            {awardsData.map((award, idx) => {
              const Icon = award.icon;
              return (
                <motion.div
                  key={award.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUpVariant}
                  custom={0.1 + idx * 0.06}
                  whileHover={{ y: -4 }}
                  className="bg-[#f0f9ff] rounded-2xl p-6 border border-sky-100/90 border-l-4 border-l-[#2563eb] shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-all flex items-center gap-4 sm:gap-5"
                >
                  <motion.div
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.2,
                    }}
                    className="w-11 h-11 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 shadow-sm"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>

                  <div>
                    <span className="block text-xs sm:text-sm font-extrabold text-[#2563eb]">
                      {award.year}
                    </span>
                    <h3 className="mt-0.5 text-xs sm:text-sm font-extrabold text-[#0f172a] uppercase tracking-tight leading-snug">
                      {award.title}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* My Mission & Treatment Philosophy Section */}
      <section className="w-full bg-[#f8fafc] pb-20 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.12}
            className="bg-white rounded-2xl p-8 sm:p-10 lg:p-12 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] text-center"
          >
            <motion.div
              animate={{ opacity: [1, 0.55, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex items-center justify-center text-[#2563eb] mb-4"
            >
              <Heart className="w-8 h-8 fill-[#2563eb]" />
            </motion.div>

            <h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0f172a] tracking-tight">
              My Mission &amp; Treatment Philosophy
            </h2>

            <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Dr. Supriya Hajela&apos;s mission - Every couple deserves
              parenthood. As the Best IVF Specialist in Bhopal, I provide
              compassionate fertility care with latest IVF technology at Hajela
              Hospital. Medical excellence with emotional support for your
              parenthood journey in Madhya Pradesh.
            </p>

            <p className="mt-6 text-right text-xs font-semibold text-[#2563eb]">
              - Dr. Supriya Hajela, IVF Specialist Bhopal
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
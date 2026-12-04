"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  Award,
  Heart,
  Star,
  Shield,
  Trophy,
  Medal,
  Crown,
  Ribbon,
  Stethoscope,
  GraduationCap,
  Landmark,
  Globe,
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

interface AchievementStat {
  id: string;
  value: string;
  label: string;
  icon: React.ElementType;
  boxClass: string;
}

const achievementStats: AchievementStat[] = [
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

interface AwardRecord {
  id: string;
  year: string;
  badge: string;
  title: string;
  description: string;
  icon: React.ElementType;
  badgeBg: string;
  yearColor: string;
  side: "left" | "right";
}

const awardsData: AwardRecord[] = [
  {
    id: "young-achiever-2025",
    year: "2025",
    badge: "International Excellence",
    title: "BEST IVF DOCTOR IN BHOPAL - YOUNG ACHIEVER AWARD",
    description:
      "Dr. Supriya Hajela recognized as Best IVF Specialist in Bhopal by Global Medical Excellence Forum for outstanding contributions in reproductive medicine and IVF advancements at Hajela Hospital.",
    icon: Award,
    badgeBg: "bg-[#eab308] text-white",
    yearColor: "text-[#ca8a04]",
    side: "left",
  },
  {
    id: "satya-paul-2024-25",
    year: "2024-25",
    badge: "National Excellence",
    title: "BEST IVF SPECIALIST - Dr. STYA PAUL AWARD",
    description:
      "Dr. Supriya Hajela awarded Best IVF Specialist in Bhopal by Indian Obstetrics & Gynecology - Emerging Star in Obstetrics & Gynecology at Hajela Hospital Fertility Center.",
    icon: Trophy,
    badgeBg: "bg-[#eab308] text-white",
    yearColor: "text-[#ca8a04]",
    side: "right",
  },
  {
    id: "international-researcher-2024",
    year: "2024",
    badge: "International Research",
    title: "TOP IVF DOCTOR BHOPAL - INTERNATIONAL RESEARCHER AWARD",
    description:
      "Dr. Supriya Hajela - Top IVF Doctor in Bhopal awarded International Best Researcher by American Chamber of Research for excellence in fertility treatments at Hajela Hospital.",
    icon: Medal,
    badgeBg: "bg-[#2563eb] text-white",
    yearColor: "text-[#2563eb]",
    side: "left",
  },
  {
    id: "subhash-mukopadhaya-2024",
    year: "2024",
    badge: "National Recognition",
    title: "BEST FERTILITY SPECIALIST - DR SUBHASH MUKOPADHAYA AWARD",
    description:
      "Dr. Supriya Hajela - Best Fertility Specialist in Bhopal awarded by Indian Fertility Society for Outstanding Contribution in Field of Infertility at Hajela Hospital.",
    icon: Crown,
    badgeBg: "bg-[#9333ea] text-white",
    yearColor: "text-[#9333ea]",
    side: "right",
  },
  {
    id: "six-sigma-2024",
    year: "2024",
    badge: "Regional Excellence",
    title: "BEST IVF CENTER IN BHOPAL - SIX SIGMA AWARD",
    description:
      "Hajela Hospital recognized as Best IVF Center in Bhopal - Best Upcoming IVF Center in Central India with Quality Excellence Recognition by Six Sigma.",
    icon: Ribbon,
    badgeBg: "bg-[#10b981] text-white",
    yearColor: "text-[#059669]",
    side: "left",
  },
];

interface LeadershipRole {
  id: string;
  title: string;
  organization: string;
  period: string;
  icon: React.ElementType;
}

const leadershipRoles: LeadershipRole[] = [
  {
    id: "director-ivf",
    title: "Best IVF Doctor in Bhopal - Director & IVF Coordinator",
    organization: "ART & Reproductive Center, Hajela Hospital Bhopal",
    period: "Present",
    icon: Stethoscope,
  },
  {
    id: "treasurer-bms",
    title: "IVF Specialist - Treasurer",
    organization: "Bhopal Menopause Society - Fertility Care Bhopal",
    period: "2024-2026",
    icon: Medal,
  },
  {
    id: "lecturer-seart",
    title: "Senior IVF Lecturer & Trainer",
    organization:
      "School of Embryology & Assisted Reproduction (SEART) Bhopal",
    period: "Present",
    icon: GraduationCap,
  },
];

interface CertificationItem {
  id: string;
  title: string;
  institution: string;
  icon: React.ElementType;
}

const certificationsList: CertificationItem[] = [
  {
    id: "pgd-art",
    title: "Best IVF Doctor Certification - Post Graduate Diploma in ART",
    institution:
      "University of Schleswig Holstein, Germany - International IVF Training",
    icon: Landmark,
  },
  {
    id: "fmf-certified",
    title:
      "Top Fertility Specialist - Fetal Medicine Foundation Certified",
    institution: "Fetal Medicine Foundation, UK - International Standards Bhopal",
    icon: Globe,
  },
  {
    id: "sonologist-certified",
    title: "IVF Sonologist Certified - Advanced Ultrasound Training",
    institution:
      "Thomas Jefferson University Hospital, USA - Best IVF Scanning Bhopal",
    icon: Award,
  },
  {
    id: "surgery-fellowship",
    title:
      "IVF Surgery Specialist - Fellowship in Minimal Invasive Surgery",
    institution: "Max Institute, New Delhi - Advanced IVF Procedures Bhopal",
    icon: Medal,
  },
];

export default function AchievementsPage() {
  return (
    <div
      id="achievements"
      className="public-route-shell min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden"
    >
      <Navbar />

      {/* Hero & Key Metrics Band */}
      <section className="w-full bg-gradient-to-br from-[#f3f6ff] via-[#faf5ff] to-[#fdf2f8] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.05}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef9c3] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#a16207]">
              <Trophy className="w-3.5 h-3.5 text-[#ca8a04]" />
              <span>AWARD-WINNING IVF SPECIALIST</span>
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.12}
            className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] max-w-2xl"
          >
            Dr. Supriya Hajela Awards - Best IVF Specialist in Bhopal |
            Award-Winning Excellence
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.18}
            className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl"
          >
            Dr. Supriya Hajela - Best IVF Specialist in Bhopal awarded nationally
            and internationally for IVF treatment excellence at Hajela Hospital.
            14+ years experience with 17000+ successful IVF cycles in Madhya
            Pradesh.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.24}
            className="mt-6"
          >
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 rounded-lg bg-[#eab308] hover:bg-[#ca8a04] text-white px-5 py-3 text-xs sm:text-sm font-bold shadow-md shadow-amber-500/20 transition"
            >
              <Award className="w-4 h-4" />
              <span>Consult Best IVF Specialist in Bhopal</span>
            </Link>
          </motion.div>
        </div>

        {/* 4 Stats Row */}
        <div className="w-full bg-[#f8f9fc] border-t border-slate-200/60 py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {achievementStats.map((stat, idx) => {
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

      {/* Awards Recognition Cards Band */}
      <section className="w-full bg-[#fefce8]/75 py-16 sm:py-20 border-b border-amber-100/60">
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
              Dr. Supriya Hajela Awards - Best IVF Doctor Recognition in Bhopal
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
              Dr. Supriya Hajela - Award winning IVF Specialist in Bhopal
              recognized nationally and internationally for medical excellence in
              fertility treatments at Hajela Hospital.
            </p>
          </motion.div>

          <div className="mt-11 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {awardsData.slice(0, 3).map((award, idx) => {
              const Icon = award.icon;
              return (
                <motion.article
                  key={award.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUpVariant}
                  custom={0.1 + idx * 0.08}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-amber-100/80 shadow-[0_8px_28px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)] transition-all flex flex-col"
                >
                  <div className="flex items-start gap-3.5">
                    <motion.div
                      animate={{ scale: [1, 1.07, 1] }}
                      transition={{
                        duration: 2.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.25,
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-xs ${award.badgeBg}`}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.div>

                    <div>
                      <span
                        className={`block text-xs sm:text-sm font-bold leading-tight ${award.yearColor}`}
                      >
                        {award.year}
                      </span>
                      <span className="mt-1 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                        {award.badge}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-sm sm:text-[15px] font-extrabold text-[#0f172a] uppercase tracking-tight leading-snug">
                    {award.title}
                  </h3>

                  <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                    {award.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.08}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#0f172a] tracking-tight">
              Dr. Supriya Hajela Journey - Best IVF Specialist Career in Bhopal
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
              Dr. Supriya Hajela - Best IVF Specialist in Bhopal journey from
              medical education to becoming award-winning fertility doctor at
              Hajela Hospital.
            </p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Gold Timeline Line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#fde047]"
            />

            <div className="space-y-10 md:space-y-12">
              {awardsData.map((milestone, idx) => {
                const Icon = milestone.icon;
                const isLeft = milestone.side === "left";

                return (
                  <div
                    key={milestone.id}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
                  >
                    {/* Center Timeline Node */}
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.2,
                      }}
                      aria-hidden="true"
                      className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 w-5 h-5 rounded-full bg-[#eab308] ring-4 ring-[#fef08a]/60 shadow-xs"
                    />

                    {/* Left Slot */}
                    <div className={isLeft ? "md:pr-4" : "hidden md:block"}>
                      {isLeft && (
                        <motion.article
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true, amount: 0.2 }}
                          variants={fadeUpVariant}
                          custom={0.1}
                          whileHover={{ y: -4 }}
                          className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all"
                        >
                          <div className="flex items-start gap-3.5">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-xs ${milestone.badgeBg}`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <span
                                className={`block text-xs sm:text-sm font-bold leading-tight ${milestone.yearColor}`}
                              >
                                {milestone.year}
                              </span>
                              <span className="mt-1 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                                {milestone.badge}
                              </span>
                            </div>
                          </div>

                          <h3 className="mt-4 text-sm sm:text-[15px] font-extrabold text-[#0f172a] uppercase tracking-tight leading-snug">
                            {milestone.title}
                          </h3>

                          <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                            {milestone.description}
                          </p>
                        </motion.article>
                      )}
                    </div>

                    {/* Right Slot */}
                    <div className={!isLeft ? "md:pl-4" : "hidden md:block"}>
                      {!isLeft && (
                        <motion.article
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true, amount: 0.2 }}
                          variants={fadeUpVariant}
                          custom={0.1}
                          whileHover={{ y: -4 }}
                          className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all"
                        >
                          <div className="flex items-start gap-3.5">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-xs ${milestone.badgeBg}`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <span
                                className={`block text-xs sm:text-sm font-bold leading-tight ${milestone.yearColor}`}
                              >
                                {milestone.year}
                              </span>
                              <span className="mt-1 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                                {milestone.badge}
                              </span>
                            </div>
                          </div>

                          <h3 className="mt-4 text-sm sm:text-[15px] font-extrabold text-[#0f172a] uppercase tracking-tight leading-snug">
                            {milestone.title}
                          </h3>

                          <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                            {milestone.description}
                          </p>
                        </motion.article>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Roles & Certifications Section */}
      <section className="w-full bg-[#f8fafc] py-16 sm:py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Left Column: Leadership Roles */}
            <div>
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.08}
                className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0f172a] text-center leading-snug mb-8"
              >
                Dr. Supriya Hajela Leadership - Best IVF Specialist Roles in
                Bhopal
              </motion.h2>

              <div className="space-y-5">
                {leadershipRoles.map((role, idx) => {
                  const Icon = role.icon;
                  return (
                    <motion.div
                      key={role.id}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.15 }}
                      variants={fadeUpVariant}
                      custom={0.1 + idx * 0.08}
                      whileHover={{ y: -3 }}
                      className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-all flex items-start gap-4"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.07, 1] }}
                        transition={{
                          duration: 2.3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.2,
                        }}
                        className="w-10 h-10 rounded-full bg-[#fef9c3] text-[#ca8a04] flex items-center justify-center shrink-0 mt-0.5"
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>

                      <div>
                        <h3 className="text-sm sm:text-[15px] font-bold text-[#0f172a] leading-snug">
                          {role.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {role.organization}
                        </p>
                        <span className="mt-2 block text-xs font-semibold text-[#ca8a04]">
                          {role.period}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Certifications */}
            <div>
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                custom={0.08}
                className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0f172a] text-center leading-snug mb-8"
              >
                Best IVF Doctor Certifications - International Training &amp;
                Qualifications
              </motion.h2>

              <div className="space-y-5">
                {certificationsList.map((cert, idx) => {
                  const Icon = cert.icon;
                  return (
                    <motion.div
                      key={cert.id}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.15 }}
                      variants={fadeUpVariant}
                      custom={0.1 + idx * 0.08}
                      whileHover={{ y: -3 }}
                      className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-all flex items-start gap-4"
                    >
                      <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 2.3,
                          repeat: Infinity,
                          repeatDelay: 0.7,
                          ease: "easeInOut",
                          delay: idx * 0.2,
                        }}
                        className="w-10 h-10 rounded-full bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5"
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>

                      <div>
                        <h3 className="text-sm sm:text-[15px] font-bold text-[#0f172a] leading-snug">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {cert.institution}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
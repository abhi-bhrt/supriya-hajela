"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { Heart, Star, Award, Shield, User } from "lucide-react";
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

interface TestimonialItem {
  id: string;
  rating: number;
  quote: string;
  author: string;
  city: string;
  timeAgo: string;
  treatment: string;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: "pooja-amit",
    rating: 5,
    quote:
      '"after years of trying, we finally conceived through ivf under dr. supriya hajela\'s guidance. exceptional care throughout our journey."',
    author: "Pooja & Amit",
    city: "Bhopal",
    timeAgo: "2 years ago",
    treatment: "IVF Treatment",
  },
  {
    id: "priya-sameer",
    rating: 5,
    quote:
      '"after multiple failed attempts elsewhere, dr. hajela\'s approach gave us our twins. truly grateful."',
    author: "Priya & Sameer",
    city: "Jabalpur",
    timeAgo: "8 months ago",
    treatment: "IUI Treatment",
  },
  {
    id: "meera-ankit",
    rating: 5,
    quote:
      '"combination of laparoscopy and ivf under dr. hajela\'s care was life-changing. we\'re now proud parents."',
    author: "Meera & Ankit",
    city: "Ujjain",
    timeAgo: "6 months ago",
    treatment: "Laparoscopic Surgery + IVF",
  },
  {
    id: "ritu-manish",
    rating: 5,
    quote:
      '"the entire process was smooth and transparent. we felt supported every step."',
    author: "Ritu & Manish",
    city: "Indore",
    timeAgo: "1 year ago",
    treatment: "IVF Treatment",
  },
  {
    id: "neha-rajesh",
    rating: 4,
    quote:
      '"staff was caring and professional. dr. hajela explained everything clearly."',
    author: "Neha & Rajesh",
    city: "Bhopal",
    timeAgo: "9 months ago",
    treatment: "IUI Treatment",
  },
  {
    id: "kavita-arjun",
    rating: 5,
    quote:
      '"we had lost hope earlier, but this team made our dream possible. thank you."',
    author: "Kavita & Arjun",
    city: "Sagar",
    timeAgo: "1 year ago",
    treatment: "IVF + Donor Program",
  },
  {
    id: "sneha-vivek",
    rating: 5,
    quote:
      '"the counseling sessions were so helpful and reassuring. great experience."',
    author: "Sneha & Vivek",
    city: "Hoshangabad",
    timeAgo: "4 months ago",
    treatment: "Fertility Counseling",
  },
  {
    id: "anita-rohit",
    rating: 5,
    quote:
      '"dr. hajela and her team made us feel confident and hopeful throughout."',
    author: "Anita & Rohit",
    city: "Bhopal",
    timeAgo: "3 months ago",
    treatment: "IVF Treatment",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="public-route-shell min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      <Navbar />

      {/* Hero & Key Metrics Band */}
      <section className="w-full bg-gradient-to-br from-[#f3f6ff] via-[#faf5ff] to-[#fdf2f8] border-b border-slate-100 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.05}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fce7f3] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#be185d]">
              <Heart className="w-3.5 h-3.5 fill-[#be185d]" />
              <span>REAL STORIES, REAL SUCCESS</span>
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.12}
            className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] max-w-2xl"
          >
            IVF Success Stories - Patient Testimonials for Dr. Supriya Hajela in
            Bhopal
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.18}
            className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl"
          >
            Read IVF success stories from 17000+ happy patients treated by Dr.
            Supriya Hajela - Best IVF Specialist in Bhopal at Hajela Hospital.
            Real patient testimonials with 85% success rate.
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

      {/* Testimonials Grid Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.08}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0f172a] tracking-tight">
              IVF Success Stories - Real Patient Experiences in Bhopal
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
              17000+ IVF success stories from patients treated by Dr. Supriya
              Hajela - Best IVF Specialist in Bhopal at Hajela Hospital with 85%
              success rate.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {testimonialsData.map((item, idx) => (
              <motion.article
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUpVariant}
                custom={0.1 + (idx % 3) * 0.07}
                whileHover={{ y: -5 }}
                className="relative bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 border-l-4 border-l-[#ec4899] shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col justify-between"
              >
                {/* Top-Left Pink Quote Badge */}
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (idx % 3) * 0.3,
                  }}
                  aria-hidden="true"
                  className="absolute -top-4 -left-4 w-9 h-9 rounded-full bg-[#db2777] text-white flex items-center justify-center shadow-md shadow-pink-500/25 font-serif text-lg font-bold leading-none select-none"
                >
                  “
                </motion.div>

                <div>
                  {/* Star Rating */}
                  <div
                    aria-label={`${item.rating} out of 5 stars`}
                    className="flex items-center gap-1 mb-3.5"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-4 h-4 ${
                          starIdx < item.rating
                            ? "text-amber-400 fill-amber-400"
                            : "text-slate-200 fill-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Quote Copy */}
                  <p className="text-xs sm:text-[13px] italic text-slate-600 leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                {/* Patient Footer */}
                <div className="mt-6 pt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#fce7f3] text-[#0f172a] flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 fill-current" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-[#0f172a] truncate">
                        {item.author}
                      </h3>
                      <p className="text-[11px] text-slate-400 truncate">
                        {item.city}
                      </p>
                      <p className="text-[11px] font-medium text-[#db2777] truncate">
                        {item.treatment}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] text-slate-400 shrink-0">
                    {item.timeAgo}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
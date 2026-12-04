"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  AlertCircle,
  ExternalLink,
  Heart,
  Star,
  Award,
  Shield,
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

interface ContactStat {
  id: string;
  value: string;
  label: string;
  icon: React.ElementType;
  boxClass: string;
}

const contactStats: ContactStat[] = [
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

const GOOGLE_MAPS_SHARE_URL = "https://maps.app.goo.gl/qy7LW5WYy2y9GMrz5";
const SATELLITE_MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Geetanjali+Complex,+Kotra+Sultanabad,+Bhopal,+Madhya+Pradesh+462001&t=k&z=17&ie=UTF8&iwloc=&output=embed";

export default function ContactPage() {
  return (
    <div
      id="contact"
      className="public-route-shell min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden"
    >
      <Navbar />

      {/* Top Hero & Key Metrics Band */}
      <section className="w-full bg-gradient-to-br from-[#f3f6ff] via-[#faf5ff] to-[#fdf2f8] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.05}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fce7f3] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#be185d]">
              <Phone className="w-3.5 h-3.5" />
              <span>HAJELA HOSPITAL • BHOPAL</span>
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.12}
            className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] max-w-3xl"
          >
            Get In Touch With Best IVF Specialist
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            custom={0.18}
            className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl"
          >
            Connect with Dr. Supriya Hajela and our fertility care team at NABH
            accredited Hajela Hospital in Bhopal for consultations, guidance,
            and 24/7 emergency assistance.
          </motion.p>
        </div>

        {/* 4 Stats Row */}
        <div className="w-full bg-[#f8f9fc] border-t border-slate-200/60 py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {contactStats.map((stat, idx) => {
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

      {/* Contact Details Cards Section */}
      <section className="w-full bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {/* Phone Number Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUpVariant}
              custom={0.08}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 border-t-4 border-t-[#2563eb] shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col justify-between"
            >
              <div>
                <motion.div
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-12 h-12 rounded-full bg-blue-50 text-[#2563eb] flex items-center justify-center mb-5"
                >
                  <Phone className="w-5 h-5" />
                </motion.div>

                <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                  Phone Number
                </h2>

                <a
                  href="tel:+917777802361"
                  className="mt-3 block text-base sm:text-lg font-bold text-[#0070c0] hover:underline"
                >
                  +91-7777802361
                </a>
              </div>

              <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700">
                24/7 Emergency Support
              </p>
            </motion.div>

            {/* Hospital Address Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUpVariant}
              custom={0.14}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 border-t-4 border-t-[#ec4899] shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col justify-between"
            >
              <div>
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 2.3,
                    repeat: Infinity,
                    repeatDelay: 0.6,
                    ease: "easeInOut",
                  }}
                  className="w-12 h-12 rounded-full bg-pink-50 text-[#db2777] flex items-center justify-center mb-5"
                >
                  <MapPin className="w-5 h-5" />
                </motion.div>

                <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                  Hospital Address
                </h2>

                <p className="mt-3 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  Geetanjali Complex, near Mata Mandir Square, Kotra Sultanabad.
                  <br />
                  <strong className="font-semibold text-slate-800">
                    Bhopal, Madhya Pradesh - 462001
                  </strong>
                </p>
              </div>

              <a
                href="#location"
                className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-semibold text-[#db2777] hover:underline"
              >
                <span>View Satellite Map</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>

            {/* Working Hours Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUpVariant}
              custom={0.2}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 border-t-4 border-t-[#0ea5e9] shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-full bg-sky-50 text-[#0284c7] flex items-center justify-center mb-5">
                  <Clock className="w-5 h-5" />
                </div>

                <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                  Working Hours
                </h2>

                <p className="mt-3 text-xs sm:text-[13px] font-semibold text-slate-700 leading-relaxed">
                  Monday - Saturday: 12:00 PM - 6:00 PM
                </p>
              </div>

              <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                Emergency services available 24/7
              </p>
            </motion.div>

            {/* WhatsApp Consultation Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUpVariant}
              custom={0.26}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 border-t-4 border-t-[#10b981] shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] transition-all flex flex-col justify-between"
            >
              <div>
                <motion.div
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                  className="w-12 h-12 rounded-full bg-emerald-50 text-[#059669] flex items-center justify-center mb-5"
                >
                  <MessageCircle className="w-5 h-5" />
                </motion.div>

                <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                  WhatsApp Consultation
                </h2>

                <a
                  href="https://wa.me/917777802361"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-base sm:text-lg font-bold text-[#059669] hover:underline"
                >
                  +91-7777802361
                </a>
              </div>

              <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                Quick responses for queries
              </p>
            </motion.div>
          </div>

          {/* Emergency IVF & Fertility Care Banner */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.2}
            className="mt-10 rounded-2xl bg-gradient-to-r from-[#d91b6b] via-[#9d174d] to-[#0f172a] p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center shrink-0 mt-0.5"
              >
                <AlertCircle className="w-6 h-6 text-white" />
              </motion.div>

              <div>
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                  Emergency IVF &amp; Fertility Care
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/90 leading-relaxed">
                  Available 24/7 for urgent fertility consultations and
                  treatments
                </p>
              </div>
            </div>

            <a
              href="tel:7777802361"
              className="inline-flex items-center gap-2.5 rounded-xl bg-white hover:bg-slate-100 text-[#be185d] px-6 py-3.5 text-sm font-bold shadow-md transition shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now: 7777802361</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Satellite Map Embed Section */}
      <section
        id="location"
        className="w-full bg-gradient-to-b from-[#f5f9ff] to-[#f9fbff] py-16 sm:py-20 border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            custom={0.08}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f2fc] px-3.5 py-1 text-xs font-semibold text-[#0070c0]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Satellite View • Bhopal</span>
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                Visit Hajela Hospital
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Geetanjali Complex, near Mata Mandir Square, Kotra Sultanabad.
                Bhopal, Madhya Pradesh - 462001
              </p>
            </div>

            <a
              href={GOOGLE_MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0070c0] hover:bg-[#005ea3] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition self-start sm:self-auto"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUpVariant}
            custom={0.14}
            className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_32px_rgba(15,23,42,0.08)]"
          >
            <iframe
              title="Hajela Hospital Bhopal Satellite Location Map"
              src={SATELLITE_MAP_EMBED_URL}
              className="w-full h-[380px] sm:h-[460px] lg:h-[520px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
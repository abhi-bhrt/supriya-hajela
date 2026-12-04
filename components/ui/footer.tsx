"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Stethoscope,
  Award,
  Mail,
  MapPin,
  Phone,
  Shield,
  CalendarCheck,
} from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full text-slate-300">
      {/* Top Emergency Assistance Banner */}
      <div className="bg-gradient-to-r from-[#d91b6b] via-[#6d1246] to-[#060913] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Need Immediate Fertility Assistance?
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-white/90">
              24/7 Emergency Consultation &amp; Support Available at Hajela
              Hospital Bhopal
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-slate-100 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#d91b6b] shadow-sm transition"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>

            <a
              href="tel:+917777802361"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-black/25 hover:bg-black/40 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <div className="relative bg-[#050811] pt-14 pb-8 overflow-hidden">
        {/* Subtle decorative shapes matching the footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 right-[26%] w-14 h-14 rounded-full bg-purple-950/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-20 right-[8%] w-24 h-24 rounded-full bg-slate-900/60"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
            {/* Brand & Accreditation Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <motion.div
                  animate={{ opacity: [1, 0.35, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-12 h-12 rounded-full bg-sky-950/80 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0"
                >
                  <Heart className="w-5 h-5 fill-sky-400/30" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#1da1f2] leading-tight">
                    Dr. Supriya
                    <br />
                    Hajela
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    IVF &amp; Fertility Specialist
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                Award-winning ivf &amp; fertility specialist with 14+ years of
                experience. director &amp; ivf coordinator at nabh accredited
                hajela hospital, Bhopal.
              </p>

              {/* Social Icons from react-icons */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition"
                >
                  <FaFacebookF className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Twitter"
                  className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition"
                >
                  <FaTwitter className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition"
                >
                  <FaLinkedinIn className="w-4 h-4" />
                </a>
              </div>

              {/* NABH Box */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-3">
                  <Shield className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-emerald-400">
                      NABH Accredited
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Art &amp; Reproductive Centre
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="flex items-center gap-2 text-sm font-bold text-white mb-5">
                <Stethoscope className="w-4 h-4 text-sky-400" />
                <span>Quick Links</span>
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
                <li>
                  <Link href="/" className="hover:text-white transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#treatments"
                    className="hover:text-white transition"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-white transition">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#gallery" className="hover:text-white transition">
                    Achievements
                  </Link>
                </li>
                <li>
                  <Link href="/#gallery" className="hover:text-white transition">
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-white transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="lg:col-span-3">
              <h4 className="flex items-center gap-2 text-sm font-bold text-white mb-5">
                <Award className="w-4 h-4 text-teal-400" />
                <span>Our Services</span>
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
                <li>
                  <Link
                    href="/treatments/ivf-treatment"
                    className="hover:text-white transition"
                  >
                    IVF Treatment
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/ai-semen-analysis"
                    className="hover:text-white transition"
                  >
                    Fertility Assessment
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/icsi-iui"
                    className="hover:text-white transition"
                  >
                    IUI Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/fertility-preservation"
                    className="hover:text-white transition"
                  >
                    Embryo Freezing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/pcos-treatment"
                    className="hover:text-white transition"
                  >
                    PCOS Treatment
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/icsi-iui"
                    className="hover:text-white transition"
                  >
                    Male Infertility
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div id="contact" className="lg:col-span-3">
              <h4 className="flex items-center gap-2 text-sm font-bold text-white mb-5">
                <Mail className="w-4 h-4 text-fuchsia-400" />
                <span>Contact Info</span>
              </h4>
              <div
                id="location"
                className="space-y-4 text-xs sm:text-sm text-slate-400"
              >
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                  <p className="leading-relaxed">
                    hajela hospital geetanjali complex kotra sultanabad bhopal,
                    madhya pradesh
                    <br />
                    india - 462001
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                  <a
                    href="tel:+917777802361"
                    className="hover:text-white transition"
                  >
                    +91 7777802361
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-fuchsia-400 shrink-0" />
                  <a
                    href="mailto:hajelahospital@gmail.com"
                    className="hover:text-white transition"
                  >
                    hajelahospital@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright & Legal Links */}
          <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 border-b border-slate-800/80">
            <p>© 2025 Dr. Supriya Hajela | all rights reserved</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition">
                Terms of Service
              </Link>
              <Link href="/sitemap.xml" className="hover:text-white transition">
                Sitemap
              </Link>
            </div>
          </div>

          {/* Bottom Trust Badges with Jumping Animation */}
          <div className="pt-5 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-300">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 0.6,
                ease: "easeInOut",
                delay: 0,
              }}
              className="inline-flex items-center gap-2"
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>NABH Accredited</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 0.6,
                ease: "easeInOut",
                delay: 0.25,
              }}
              className="inline-flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>14+ Years Experience</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 0.6,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="inline-flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>17000+ Happy Families</span>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
"use client";

import React, { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import {
  Calendar,
  Star,
  Heart,
  Award,
  Shield,
  Syringe,
  Dna,
  MessageSquare,
  ClipboardList,
  User,
  Phone,
  Mail,
  Building2,
  Stethoscope,
  Globe,
  Trophy,
  CheckCircle2,
  ExternalLink,
  Printer,
  X,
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

interface SuccessMetric {
  id: string;
  value: string;
  label: string;
  icon: React.ElementType;
  boxClass: string;
}

const successMetrics: SuccessMetric[] = [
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

interface ConsultationOption {
  id: BookingType;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

type BookingType = "ivf" | "iui" | "consultation" | "followup";

const consultationOptions: ConsultationOption[] = [
  {
    id: "ivf",
    title: "IVF",
    subtitle: "full fertility treatment",
    icon: Syringe,
  },
  {
    id: "iui",
    title: "IUI",
    subtitle: "intrauterine insemination",
    icon: Dna,
  },
  {
    id: "consultation",
    title: "Consultation",
    subtitle: "general fertility advice",
    icon: MessageSquare,
  },
  {
    id: "followup",
    title: "Follow-up",
    subtitle: "existing patient review",
    icon: ClipboardList,
  },
];

interface AppointmentConfirmation {
  _id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  type: BookingType;
  message?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBookingType(value: unknown): value is BookingType {
  return (
    value === "ivf" ||
    value === "iui" ||
    value === "consultation" ||
    value === "followup"
  );
}

function isAppointmentConfirmation(
  value: unknown,
): value is AppointmentConfirmation {
  return (
    isRecord(value) &&
    typeof value._id === "string" &&
    typeof value.name === "string" &&
    typeof value.phone === "string" &&
    typeof value.email === "string" &&
    typeof value.date === "string" &&
    isBookingType(value.type) &&
    (value.message === undefined || typeof value.message === "string")
  );
}

const bookingTypeLabels: Record<BookingType, string> = {
  ivf: "IVF",
  iui: "IUI",
  consultation: "Consultation",
  followup: "Follow-up",
};

const whyChoosePoints = [
  { text: "14+ years ivf experience", icon: Award },
  { text: "mbbs, ms, ficog qualified", icon: Stethoscope },
  { text: "international training", icon: Globe },
  { text: "award-winning specialist", icon: Trophy },
  { text: "personalized care", icon: Heart },
];

const consultationIncludesPoints = [
  "fertility assessment",
  "treatment options discussion",
  "cost & timeline explanation",
  "next steps guidance",
];

const GOOGLE_MAPS_SHARE_URL = "https://maps.app.goo.gl/qy7LW5WYy2y9GMrz5";
const SATELLITE_MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Geetanjali+Complex,+Kotra+Sultanabad,+Bhopal,+Madhya+Pradesh+462001&t=k&z=17&ie=UTF8&iwloc=&output=embed";
const appointmentStorageKey = "hajela:last-appointment-booking";

export default function AppointmentPage() {
  const [consultationType, setConsultationType] = useState<BookingType>("ivf");
  const [fullName, setFullName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [medicalConcerns, setMedicalConcerns] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [booking, setBooking] = useState<AppointmentConfirmation | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedBooking = window.localStorage.getItem(appointmentStorageKey);
        if (!savedBooking) {
          return;
        }

        const parsed: unknown = JSON.parse(savedBooking);
        if (!isAppointmentConfirmation(parsed)) {
          setStorageWarning(
            "The saved booking details are invalid and could not be restored.",
          );
          return;
        }

        setBooking(parsed);
      } catch (error) {
        console.error("Could not restore the saved appointment request:", error);
        setStorageWarning(
          "The saved booking details could not be read. You can still submit a new request.",
        );
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReceiptOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsReceiptOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isReceiptOpen]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSubmittedMessage(null);

    if (!fullName.trim() || !phoneNumber.trim()) {
      setErrorMessage("Please enter your full name and phone number.");
      return;
    }
    if (!email.trim() || !preferredDate) {
      setErrorMessage("Please enter your email address and preferred date.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: consultationType,
          name: fullName.trim(),
          phone: phoneNumber.trim(),
          email: email.trim(),
          date: preferredDate,
          message: medicalConcerns.trim(),
        }),
      });

      let result: unknown;
      try {
        result = await res.json();
      } catch (error) {
        if (error instanceof SyntaxError) {
          throw new Error("The server returned an invalid booking response.");
        }
        throw error;
      }

      if (!res.ok) {
        const message =
          isRecord(result) && typeof result.error === "string"
            ? result.error
            : `Could not submit appointment request (${res.status}).`;
        throw new Error(message);
      }

      if (!isAppointmentConfirmation(result)) {
        throw new Error("The server returned an invalid booking confirmation.");
      }

      setBooking(result);
      setIsReceiptOpen(true);
      setStorageWarning(null);
      try {
        window.localStorage.setItem(
          appointmentStorageKey,
          JSON.stringify(result),
        );
      } catch (error) {
        console.error("Could not save the appointment request locally:", error);
        setStorageWarning(
          "Your request was received, but this browser could not save a copy. Print the confirmation now if you need it later.",
        );
      }
      setSubmittedMessage(
        "Your consultation request has been received. Our team at Hajela Hospital will confirm your exact timing via phone call.",
      );
      setFullName("");
      setPhoneNumber("");
      setEmail("");
      setPreferredDate("");
      setMedicalConcerns("");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not submit appointment request.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function clearSavedBooking() {
    try {
      window.localStorage.removeItem(appointmentStorageKey);
      setBooking(null);
      setIsReceiptOpen(false);
      setStorageWarning(null);
    } catch (error) {
      console.error("Could not clear the saved appointment request:", error);
      setStorageWarning(
        "The saved booking could not be cleared from this browser.",
      );
    }
  }

  return (
    <div
      className={`${isReceiptOpen && booking ? "has-booking-print" : ""} public-route-shell min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden`}
    >
      <Navbar />

      {/* Top Hero & Success Metrics Band */}
      <section className="w-full bg-gradient-to-br from-[#f3f6ff] via-[#faf5ff] to-[#fdf2f8] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Badge, Heading & Intro */}
            <div className="lg:col-span-5">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                custom={0.05}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dcfce7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#15803d]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>START YOUR PARENTHOOD JOURNEY</span>
                </span>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                custom={0.12}
                className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15]"
              >
                Book IVF Consultation{" "}
                <span className="bg-gradient-to-r from-[#0284c7] to-[#0d9488] bg-clip-text text-transparent">
                  With Dr. Supriya Hajela
                </span>
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                custom={0.18}
                className="mt-4 text-sm text-slate-600 leading-relaxed max-w-md"
              >
                consult with{" "}
                <strong className="font-semibold text-slate-800">
                  bhopal&apos;s leading ivf specialist
                </strong>{" "}
                at{" "}
                <strong className="font-semibold text-slate-800">
                  nabh accredited hajela hospital
                </strong>
                . begin your fertility treatment journey with 14+ years of
                expertise.
              </motion.p>
            </div>

            {/* Right Column: Our Success Metrics Card */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              custom={0.2}
              className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0f172a] mb-6">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>our success metrics</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                {successMetrics.map((metric, idx) => {
                  const Icon = metric.icon;
                  return (
                    <motion.div
                      key={metric.id}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-center"
                    >
                      <motion.div
                        animate={
                          metric.id === "cycles"
                            ? { scale: [1, 1.08, 1] }
                            : undefined
                        }
                        transition={
                          metric.id === "cycles"
                            ? {
                                duration: 2.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: idx * 0.1,
                              }
                            : undefined
                        }
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-xs mb-2.5 ${metric.boxClass}`}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>

                      <span className="text-base sm:text-lg font-extrabold text-[#0f172a] tracking-tight">
                        {metric.value}
                      </span>

                      <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 leading-tight">
                        {metric.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Form & Clinic Info Section */}
      <section className="w-full bg-[#f8fafc] py-12 sm:py-16 lg:py-20">
        {booking && (
          <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                  Your booking request is saved on this device
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Reference: <span className="font-mono">{booking._id}</span>
                  {" · "}Clear it before leaving a shared device.
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setIsReceiptOpen(true)}
                  className="rounded-lg bg-[#008f83] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00796f]"
                >
                  View / print booking
                </button>
                <button
                  type="button"
                  onClick={clearSavedBooking}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}
        {storageWarning && (
          <div
            role="alert"
            className="mx-auto mb-8 max-w-7xl px-4 sm:px-6 lg:px-8"
          >
            <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              {storageWarning}
            </p>
          </div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Book Your IVF Consultation Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUpVariant}
              custom={0.08}
              className="lg:col-span-6 bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-[0_10px_32px_rgba(15,23,42,0.06)]"
            >
              {/* Gradient Card Header */}
              <div className="bg-gradient-to-r from-[#2563eb] via-[#0284c7] to-[#0d9488] px-6 sm:px-8 py-6 text-white">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Book Your IVF Consultation
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/90">
                  fill your details to schedule appointment with Dr. Supriya
                  Hajela
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
                {/* Consultation Type Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-2.5">
                    consultation type
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {consultationOptions.map((option) => {
                      const Icon = option.icon;
                      const isSelected = consultationType === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setConsultationType(option.id)}
                          className={`rounded-xl p-3 border text-center transition-all flex flex-col items-center justify-center ${
                            isSelected
                              ? "border-[#0284c7] bg-sky-50/80 shadow-xs ring-1 ring-[#0284c7]/30"
                              : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 mb-1.5 ${
                              isSelected ? "text-[#0284c7]" : "text-slate-600"
                            }`}
                          />
                          <span className="text-xs font-bold text-[#0f172a]">
                            {option.title}
                          </span>
                          <span className="mt-0.5 text-[10px] text-slate-400 leading-tight">
                            {option.subtitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Full Name & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold text-slate-800 mb-1.5"
                    >
                      full name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="enter your full name"
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284c7] focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-xs font-bold text-slate-800 mb-1.5"
                    >
                      phone number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="phoneNumber"
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+91 xxxxxxxxxx"
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284c7] focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold text-slate-800 mb-1.5"
                  >
                    email address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284c7] focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                </div>

                {/* Preferred Consultation Date */}
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-xs font-bold text-slate-800 mb-1.5"
                  >
                    preferred consultation date *
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-[#0284c7] focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    our team will confirm the exact timing via phone call
                  </p>
                </div>

                {/* Medical Concerns & Questions */}
                <div>
                  <label
                    htmlFor="medicalConcerns"
                    className="block text-xs font-bold text-slate-800 mb-1.5"
                  >
                    medical concerns &amp; questions
                  </label>
                  <textarea
                    id="medicalConcerns"
                    rows={4}
                    value={medicalConcerns}
                    onChange={(e) => setMedicalConcerns(e.target.value)}
                    placeholder="please share your fertility concerns or previous treatments..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284c7] focus:outline-none focus:ring-2 focus:ring-sky-500/20 resize-y"
                  />
                </div>

                {errorMessage && (
                  <p className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs font-medium text-rose-700">
                    {errorMessage}
                  </p>
                )}

                {submittedMessage && (
                  <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-medium text-emerald-700">
                    {submittedMessage}
                  </p>
                )}

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full rounded-xl bg-gradient-to-r from-[#2563eb] via-[#0284c7] to-[#0d9488] hover:from-[#1d4ed8] hover:to-[#0f766e] disabled:opacity-60 text-white py-3.5 px-6 text-sm font-bold shadow-md shadow-sky-500/20 transition cursor-pointer"
                >
                  {submitting ? "Booking..." : "Book Now"}
                </motion.button>

                <p className="text-center text-[11px] text-slate-400">
                  by submitting, you agree to our privacy policy and consent to
                  contact via phone/email
                </p>
              </form>
            </motion.div>

            {/* Right Column: NABH Center + Why Choose + Consultation Includes */}
            <div className="lg:col-span-6 space-y-6">
              {/* NABH Accredited IVF Center Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUpVariant}
                custom={0.14}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)]"
              >
                <div className="flex items-center gap-2 text-base sm:text-lg font-extrabold text-[#0f172a]">
                  <Building2 className="w-4 h-4 text-[#0284c7]" />
                  <span>NABH Accredited IVF Center</span>
                </div>

                <div className="mt-3 text-xs sm:text-[13px] text-slate-600 space-y-0.5 leading-relaxed">
                  <p className="font-bold text-[#0f172a]">Hajela Hospital</p>
                  <p>Art &amp; Reproductive Center</p>
                  <p>NABH Accredited Facility</p>
                  <p>Bhopal, Madhya Pradesh</p>
                </div>

                {/* Satellite Map Embed */}
                <div className="mt-5 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <iframe
                    title="Hajela Hospital Satellite Map"
                    src={SATELLITE_MAP_EMBED_URL}
                    className="w-full h-52 sm:h-60 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <a
                    href={GOOGLE_MAPS_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-[#0070c0] border border-slate-200 rounded-md px-2.5 py-1.5 text-[11px] font-semibold shadow-xs absolute top-3 left-3 transition"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>

              {/* Why Choose Dr. Supriya Hajela? Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUpVariant}
                custom={0.2}
                whileHover={{ y: -3 }}
                className="rounded-2xl p-6 sm:p-7 bg-gradient-to-r from-[#2563eb] via-[#0284c7] to-[#0d9488] text-white shadow-[0_10px_28px_rgba(2,132,199,0.22)] transition-all"
              >
                <div className="flex items-center gap-2 text-base sm:text-lg font-extrabold">
                  <Award className="w-4 h-4 text-white shrink-0" />
                  <span>Why Choose Dr. Supriya Hajela?</span>
                </div>

                <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] font-medium text-white/95">
                  {whyChoosePoints.map((point) => {
                    const Icon = point.icon;
                    return (
                      <li key={point.text} className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-white shrink-0" />
                        <span>{point.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>

              {/* Consultation Includes Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUpVariant}
                custom={0.26}
                whileHover={{ y: -3 }}
                className="rounded-2xl p-6 sm:p-7 bg-gradient-to-r from-[#10b981] to-[#0d9488] text-white shadow-[0_10px_28px_rgba(16,185,129,0.22)] transition-all"
              >
                <div className="flex items-center gap-2 text-base sm:text-lg font-extrabold">
                  <Stethoscope className="w-4 h-4 text-white shrink-0" />
                  <span>Consultation Includes</span>
                </div>

                <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] font-medium text-white/95">
                  {consultationIncludesPoints.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      {booking && isReceiptOpen && (
        <div
          className="appointment-receipt-overlay fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsReceiptOpen(false);
            }
          }}
        >
          <section
            aria-labelledby="appointment-receipt-title"
            aria-modal="true"
            className="appointment-print-receipt relative my-auto w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-9"
            role="dialog"
          >
            <div className="appointment-print-actions flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Booking request received
                </p>
                <h2
                  id="appointment-receipt-title"
                  className="mt-2 text-2xl font-extrabold text-slate-900"
                >
                  Appointment confirmation
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Our team will call to confirm your appointment timing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsReceiptOpen(false)}
                aria-label="Close appointment confirmation"
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#eefbf8] to-[#f0f7ff] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Booking reference
              </p>
              <p className="mt-1 break-all font-mono text-lg font-bold text-slate-900">
                {booking._id}
              </p>
            </div>

            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Consultation type
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {bookingTypeLabels[booking.type]}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Preferred date
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {new Date(
                    `${booking.date.slice(0, 10)}T12:00:00`,
                  ).toLocaleDateString()}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Patient
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {booking.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Phone
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {booking.phone}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </dt>
                <dd className="mt-1 break-all text-sm font-semibold text-slate-900">
                  {booking.email}
                </dd>
              </div>
              {booking.message && (
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Medical concerns
                  </dt>
                  <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                    {booking.message}
                  </dd>
                </div>
              )}
            </dl>

            <div className="appointment-print-actions mt-8 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsReceiptOpen(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#0284c7] to-[#0d9488] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:from-[#1d4ed8] hover:to-[#0f766e]"
              >
                <Printer aria-hidden="true" className="h-4 w-4" />
                Print booking
              </button>
            </div>
            <p className="appointment-print-actions mt-3 text-right text-xs text-slate-500">
              Use “Save as PDF” in the browser print dialog if you want a PDF copy.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
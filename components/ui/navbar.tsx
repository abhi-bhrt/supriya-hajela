"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Heart,
  Star,
  User,
  Award,
  Calendar,
  Mail,
  LogIn,
  Phone,
  Menu,
  X,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/", icon: Home },
  { id: "services", label: "Services", href: "/services", icon: Heart },
  { id: "testimonials", label: "Testimonials", href: "/testimonials", icon: Star },
  { id: "about", label: "About Doctor", href: "/about", icon: User },
  { id: "achievements", label: "Achievements", href: "/achievements", icon: Award },
  { id: "appointment", label: "Appointment", href: "/appointment", icon: Calendar },
  { id: "contact", label: "Contact", href: "/contact", icon: Mail },
  { id: "admin", label: "Admin Dashboard", href: "/admin", icon: LogIn },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-2xs"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Brand Section */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
          <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-[#0070c0] via-[#00a896] to-[#e91e63] shadow-xs group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
              <Image
                src="/logo.avif"
                alt="Dr. Supriya Hajela Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-[15px] font-bold text-slate-900 leading-tight tracking-tight">
              Dr. Supriya Hajela
            </span>
            <span className="text-[11px] font-medium text-slate-500 leading-tight">
              Healthcare Excellence
            </span>
          </div>
        </Link>

        {/* Center Icon Navigation (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href !== "/#contact" &&
              (pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`)));

            return (
              <Link
                key={item.id}
                href={item.href}
                title={item.label}
                aria-label={item.label}
                className={`relative p-2.5 rounded-xl transition-all duration-200 flex items-center justify-center group ${
                  isActive
                    ? "bg-gradient-to-r from-[#0284c7] to-[#0d9488] text-white shadow-md shadow-sky-500/25"
                    : "text-slate-600 hover:text-[#0070c0] hover:bg-slate-100/80"
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2]" />
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 shadow-sm">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Emergency CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="tel:+917777802361"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-r from-[#ff2a5f] to-[#e11d74] hover:from-[#f41f55] hover:to-[#be185d] text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold shadow-md shadow-pink-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white/20" />
            <span>Emergency</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-xl border border-slate-200/80 bg-slate-50/70 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Quick Icon Strip */}
      <div className="md:hidden border-t border-slate-100/90 bg-[#f8fbff]/90 px-3 py-2">
        <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href !== "/#contact" &&
              (pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`)));

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.label}
                className={`p-2 rounded-xl shrink-0 transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#0284c7] to-[#0d9488] text-white shadow-sm shadow-sky-500/20"
                    : "text-slate-600 hover:bg-white hover:text-[#0070c0]"
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2]" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Full Labeled Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white border-t border-slate-100 shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href !== "/#contact" &&
                    (pathname === item.href ||
                      (item.href !== "/" &&
                        pathname?.startsWith(`${item.href}/`)));

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[#0284c7] to-[#0d9488] text-white border-transparent shadow-sm"
                          : "bg-slate-50/70 text-slate-700 border-slate-100 hover:bg-sky-50 hover:text-[#0070c0]"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <a
                href="tel:+917777802361"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff2a5f] to-[#e11d74] text-white py-2.5 px-4 text-xs font-bold shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>24/7 Emergency Call: +91 7777802361</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
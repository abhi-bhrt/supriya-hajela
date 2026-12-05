"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Heart, Home, LogOut, Star, User } from "lucide-react";
import type { PortalSection } from "../types";

const navigation = [
  { section: "home", label: "Home", icon: Home },
  { section: "appointments", label: "Appointments", icon: Calendar },
  { section: "gallery", label: "Gallery", icon: Heart },
  { section: "stories", label: "Stories", icon: Star },
] as const;

export function AdminNavigation({
  activeSection,
  onSelect,
}: {
  activeSection: PortalSection;
  onSelect: (section: PortalSection) => void;
}) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-[#111b30] text-white lg:flex">
        <div className="flex h-[84px] items-center gap-3 border-b border-white/10 px-5">
          <Image src="/logo.avif" alt="" width={42} height={42} className="h-[42px] w-[42px] rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold tracking-wide">HAJELA FERTILITY CLINIC</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.17em] text-teal-300">Admin portal</p>
          </div>
        </div>
        <nav aria-label="Admin navigation" className="flex-1 space-y-1 px-3 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
          {navigation.map(({ section, label, icon: Icon }) => (
            <button key={section} type="button" onClick={() => onSelect(section)} aria-current={activeSection === section ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition ${activeSection === section ? "bg-[#008f83] text-white shadow-lg shadow-teal-950/20" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}>
              <Icon aria-hidden="true" className="h-[18px] w-[18px]" />{label}
            </button>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-400/15 text-teal-300"><User aria-hidden="true" className="h-4 w-4" /></span>
            <div><p className="text-xs font-semibold text-white">Clinic admin</p><p className="mt-0.5 text-[10px] text-slate-400">Administrator</p></div>
          </div>
        </div>
      </aside>
    </>
  );
}

export function AdminMobileNavigation({
  activeSection,
  onSelect,
}: {
  activeSection: PortalSection;
  onSelect: (section: PortalSection) => void;
}) {
  return (
    <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-2 py-1.5 lg:hidden">
      {navigation.map(({ section, label, icon: Icon }) => (
        <button key={section} type="button" onClick={() => onSelect(section)} aria-current={activeSection === section ? "page" : undefined}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${activeSection === section ? "bg-[#008f83] text-white" : "text-slate-600 hover:bg-slate-100"}`}>
          <Icon aria-hidden="true" className="h-3.5 w-3.5" />{label}
        </button>
      ))}
    </nav>
  );
}

export function AdminHeader({
  isSaving,
  onSignOut,
}: {
  isSaving: boolean;
  onSignOut: () => void;
}) {
  return (
    <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="min-w-0">
        <p className="hidden text-xs font-medium text-slate-500 sm:block">Clinic management workspace</p>
        <p className="hidden text-sm font-bold text-slate-800 sm:mt-1 sm:block">Hajela Fertility Clinic</p>
        <p className="truncate text-sm font-bold text-slate-800 sm:hidden">Admin dashboard</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link href="/" aria-label="Exit admin dashboard to the public site" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 sm:px-3">
          <Home aria-hidden="true" className="h-4 w-4" />Exit
        </Link>
        <button type="button" onClick={onSignOut} disabled={isSaving} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-60 sm:gap-2 sm:px-3">
          <LogOut aria-hidden="true" className="h-4 w-4" />Sign out
        </button>
      </div>
    </header>
  );
}

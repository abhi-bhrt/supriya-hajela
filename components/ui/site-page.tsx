import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/ui/navbar";

interface SitePageProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export default function SitePage({
  eyebrow,
  title,
  description,
  children,
}: SitePageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#f2f8ff] via-[#f8fbff] to-[#eef6fd] text-slate-900">
      <Navbar />
      <main className="site-page-main flex-1">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0070c0] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {description}
            </p>
          </header>
          {children}
        </div>
      </main>
      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>Dr. Supriya Hajela · Fertility care in Bhopal</span>
          <Link
            href="/#contact"
            className="font-semibold text-[#0070c0] hover:underline"
          >
            Contact the clinic
          </Link>
        </div>
      </footer>
    </div>
  );
}

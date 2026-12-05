"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import type { Feedback } from "../types";

export function SignIn({
  isSaving,
  feedback,
  onSignIn,
}: {
  isSaving: boolean;
  feedback: Feedback;
  onSignIn: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const inputClassName = "mt-2 w-full rounded-lg border border-[#d3dce8] bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#008f83] focus:ring-2 focus:ring-[#00a99b]/15";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
      <section className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/10 sm:p-9">
        <div className="mb-8 flex items-center gap-3">
          <Image src="/logo.avif" alt="Dr. Supriya Hajela clinic" width={48} height={48} className="h-12 w-12 rounded-xl object-cover" />
          <div><p className="text-sm font-bold text-slate-900">HAJELA FERTILITY CLINIC</p><p className="mt-0.5 text-xs font-medium uppercase tracking-[0.16em] text-teal-700">Admin portal</p></div>
        </div>
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Secure access</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Sign in to your dashboard</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Use the single admin account provisioned in MongoDB. Public signup is disabled.</p>
        </div>
        <form onSubmit={onSignIn} className="space-y-5">
          <label className="block text-sm font-semibold text-slate-700">Username<input className={inputClassName} name="username" autoComplete="username" required /></label>
          <label className="block text-sm font-semibold text-slate-700">Password<input className={inputClassName} name="password" type="password" autoComplete="current-password" required /></label>
          <button type="submit" disabled={isSaving} className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#008f83] px-6 py-3 font-semibold text-white transition hover:bg-[#00796f] disabled:cursor-not-allowed disabled:opacity-60">{isSaving ? "Signing in..." : "Sign in"}</button>
        </form>
        {feedback && <p role="status" className={`mt-4 rounded-lg px-4 py-3 text-sm ${feedback.kind === "error" ? "bg-rose-50 text-rose-800" : "bg-emerald-50 text-emerald-800"}`}>{feedback.message}</p>}
      </section>
    </main>
  );
}

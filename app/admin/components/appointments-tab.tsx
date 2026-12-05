"use client";

import { ChevronDown, Trash2 } from "lucide-react";
import type { AppointmentRecord } from "../types";
import { displayDate } from "../admin-utils";

function appointmentDateKey(value: string): string {
  const dateKey = value.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return "unknown";
  return Number.isNaN(new Date(`${dateKey}T12:00:00`).getTime())
    ? "unknown"
    : dateKey;
}

function formatAppointmentDate(value: string): string {
  const dateKey = appointmentDateKey(value);
  if (dateKey === "unknown") return "Date unavailable";
  return new Date(`${dateKey}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatMonth(month: string): string {
  if (month === "unknown") return "Date unavailable";
  return new Date(`${month}-01T12:00:00`).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
  });
}

function appointmentTimestamp(value: string): number {
  const timestamp = new Date(value).getTime();
  return Number.isNaN(timestamp) ? Number.NEGATIVE_INFINITY : timestamp;
}

export function AppointmentsTab({
  appointments,
  onDelete,
  disabled,
}: {
  appointments: AppointmentRecord[];
  onDelete: (id: string) => void;
  disabled: boolean;
}) {
  const monthGroups = new Map<string, Map<string, AppointmentRecord[]>>();
  for (const appointment of appointments) {
    const date = appointmentDateKey(appointment.date);
    const month = date === "unknown" ? "unknown" : date.slice(0, 7);
    const days = monthGroups.get(month) ?? new Map<string, AppointmentRecord[]>();
    days.set(date, [...(days.get(date) ?? []), appointment]);
    monthGroups.set(month, days);
  }
  const sortedMonths = Array.from(monthGroups).sort(([monthA], [monthB]) => {
    if (monthA === "unknown") return 1;
    if (monthB === "unknown") return -1;
    return monthB.localeCompare(monthA);
  });

  return (
    <div className="space-y-3 sm:space-y-4">
      {sortedMonths.map(([month, days], monthIndex) => {
        const sortedDays = Array.from(days).sort(([dateA], [dateB]) => {
          if (dateA === "unknown") return 1;
          if (dateB === "unknown") return -1;
          return dateB.localeCompare(dateA);
        });
        const monthAppointmentCount = sortedDays.reduce(
          (count, [, records]) => count + records.length,
          0,
        );

        return (
          <details key={month} open={monthIndex === 0} className="group/month overflow-hidden rounded-xl border border-slate-200 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-slate-100 px-3 py-3 transition hover:bg-slate-200 sm:gap-4 sm:px-5 sm:py-4">
              <div>
                <h3 className="font-bold text-[#172238]">{formatMonth(month)}</h3>
                <p className="mt-1 text-xs text-slate-500">{monthAppointmentCount} appointment{monthAppointmentCount === 1 ? "" : "s"}</p>
              </div>
              <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open/month:rotate-180" />
            </summary>
            <div className="space-y-2 border-t border-slate-200 p-2.5 sm:space-y-3 sm:p-4">
              {sortedDays.map(([date, records], dayIndex) => (
                <details key={date} open={dayIndex === 0} className="group/day overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-slate-50 px-3 py-2.5 transition hover:bg-slate-100 sm:gap-4 sm:px-4 sm:py-3">
                    <div>
                      <h4 className="font-semibold text-[#172238]">{formatAppointmentDate(date)}</h4>
                      <p className="mt-1 text-xs text-slate-500">{records.length} appointment{records.length === 1 ? "" : "s"}</p>
                    </div>
                    <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open/day:rotate-180" />
                  </summary>
                  <div className="divide-y divide-slate-200 border-t border-slate-200">
                    {[...records]
                      .sort((recordA, recordB) => appointmentTimestamp(recordB.date) - appointmentTimestamp(recordA.date))
                      .map((record) => (
                        <article key={record._id} className="p-3 sm:p-5">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-[#00796f]">{record.type === "followup" ? "Follow-up" : record.type.toUpperCase()}</p>
                              <h5 className="mt-1 text-base font-bold text-slate-900">{record.name}</h5>
                            </div>
                            <button type="button" onClick={() => onDelete(record._id)} disabled={disabled} className="inline-flex items-center gap-1.5 self-start rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50 sm:py-2">
                              <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />Delete
                            </button>
                          </div>
                          <dl className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
                            <div><dt className="text-xs font-semibold text-slate-500">Appointment date</dt><dd className="mt-1 text-sm text-slate-800">{formatAppointmentDate(record.date)}</dd></div>
                            <div><dt className="text-xs font-semibold text-slate-500">Phone</dt><dd className="mt-1 text-sm text-slate-800"><a href={`tel:${record.phone}`} className="hover:text-[#00796f] hover:underline">{record.phone}</a></dd></div>
                            <div><dt className="text-xs font-semibold text-slate-500">Email</dt><dd className="mt-1 break-all text-sm text-slate-800"><a href={`mailto:${record.email}`} className="hover:text-[#00796f] hover:underline">{record.email}</a></dd></div>
                            <div className="sm:col-span-2 lg:col-span-3"><dt className="text-xs font-semibold text-slate-500">Medical concerns / message</dt><dd className="mt-1 whitespace-pre-wrap text-sm text-slate-800">{record.message || "No additional notes provided."}</dd></div>
                            {record.createdAt && <div><dt className="text-xs font-semibold text-slate-500">Request received</dt><dd className="mt-1 text-sm text-slate-800">{displayDate(record.createdAt)}</dd></div>}
                            <div><dt className="text-xs font-semibold text-slate-500">Booking reference</dt><dd className="mt-1 break-all font-mono text-xs text-slate-600">{record._id}</dd></div>
                          </dl>
                        </article>
                      ))}
                  </div>
                </details>
              ))}
            </div>
          </details>
        );
      })}
    </div>
  );
}

"use client";

import { Calendar, Heart, Star } from "lucide-react";
import type { DashboardRecords, PortalSection, ResourceKey } from "../types";

const resourceKeys: ResourceKey[] = ["appointments", "gallery", "stories"];
const resourceLabels: Record<ResourceKey, string> = {
  appointments: "Appointments",
  gallery: "Gallery",
  stories: "Stories",
};

export function HomeTab({
  records,
  onSelect,
}: {
  records: DashboardRecords;
  onSelect: (section: PortalSection) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {resourceKeys.map((resource) => (
        <button key={resource} type="button" onClick={() => onSelect(resource)}
          className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md sm:p-5">
          <span className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-slate-600">{resourceLabels[resource]}</span>
            {resource === "appointments" ? <Calendar aria-hidden="true" className="h-5 w-5 text-teal-700" /> :
              resource === "gallery" ? <Heart aria-hidden="true" className="h-5 w-5 text-teal-700" /> :
                <Star aria-hidden="true" className="h-5 w-5 text-teal-700" />}
          </span>
          <span className="mt-4 block text-3xl font-bold text-[#172238]">{records[resource].length}</span>
          <span className="mt-1 block text-xs text-slate-500">View and manage {resourceLabels[resource].toLowerCase()}</span>
        </button>
      ))}
    </div>
  );
}

"use client";

import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";

export function RecordCard({
  title,
  details,
  imageUrl,
  onEdit,
  onDelete,
  disabled,
}: {
  title: string;
  details: string[];
  imageUrl?: string;
  onEdit?: () => void;
  onDelete: () => void;
  disabled: boolean;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-3 transition hover:border-slate-300 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          {imageUrl && <Image src={imageUrl} alt={title} width={96} height={72} sizes="96px" className="h-[72px] w-24 shrink-0 rounded-lg bg-slate-100 object-cover" />}
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900">{title}</h3>
            <div className="mt-1.5 space-y-1 text-sm text-slate-600 sm:mt-2">
              {details.map((detail, index) => <p key={`${index}:${detail}`} className="break-words">{detail}</p>)}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          {onEdit && <button type="button" onClick={onEdit} disabled={disabled} className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9e2ec] px-2.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-[#008f83] hover:text-[#00796f] disabled:opacity-50 sm:px-3 sm:py-2"><Pencil aria-hidden="true" className="h-3.5 w-3.5" />Edit</button>}
          <button type="button" onClick={onDelete} disabled={disabled} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 px-2.5 py-1.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50 sm:px-3 sm:py-2"><Trash2 aria-hidden="true" className="h-3.5 w-3.5" />Delete</button>
        </div>
      </div>
    </article>
  );
}

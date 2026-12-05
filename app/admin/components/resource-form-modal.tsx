"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Camera, Plus, X } from "lucide-react";
import type { EditableResourceKey, ManagedRecord } from "../types";

type FieldControl = "input" | "textarea" | "select";
interface FieldDefinition {
  name: string;
  label: string;
  control?: FieldControl;
  inputType?: "text" | "url" | "tel" | "email" | "date" | "datetime-local";
  required?: boolean;
  defaultValue?: string;
  options?: { value: string; label: string }[];
}

const resourceFields: Record<EditableResourceKey, FieldDefinition[]> = {
  gallery: [
    { name: "caption", label: "Caption" },
    { name: "category", label: "Category" },
    { name: "description", label: "Description", control: "textarea" },
  ],
  stories: [
    { name: "expireAt", label: "Expiration date and time", inputType: "datetime-local", required: true },
    { name: "caption", label: "Caption", control: "textarea" },
  ],
};

const resourceItemLabels: Record<EditableResourceKey, string> = {
  gallery: "gallery item",
  stories: "story",
};

function formatInputValue(record: ManagedRecord | null, field: FieldDefinition): string {
  const value = record?.[field.name];
  if (typeof value !== "string") return field.defaultValue ?? "";
  if (field.inputType === "date" || field.inputType === "datetime-local") {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    if (field.inputType === "date") return date.toISOString().slice(0, 10);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
  }
  return value;
}

function ImageUploadField({ id, label, required }: { id: string; label: string; required: boolean }) {
  const [fileName, setFileName] = useState("");
  return (
    <div>
      <input id={id} name="image" type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/avif" required={required} className="sr-only"
        onChange={(event) => setFileName(event.currentTarget.files?.[0]?.name ?? "")} />
      <label htmlFor={id} className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#008f83] hover:bg-teal-50 hover:text-[#00796f]">
        <Camera aria-hidden="true" className="h-5 w-5" />{fileName || label}
      </label>
      <p className="mt-2 text-xs text-slate-500">JPG, PNG, GIF, WebP, or AVIF; maximum file size 10 MB.</p>
    </div>
  );
}

export function ResourceFormModal({
  resource,
  editing,
  isSaving,
  onClose,
  onSave,
}: {
  resource: EditableResourceKey;
  editing: ManagedRecord | null;
  isSaving: boolean;
  onClose: () => void;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const inputClassName = "mt-2 w-full rounded-lg border border-[#d3dce8] bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#008f83] focus:ring-2 focus:ring-[#00a99b]/15";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111b30]/65 p-4 backdrop-blur-sm"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="admin-form-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-7">
          <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00796f]">{editing ? "Update record" : "New record"}</p><h2 id="admin-form-title" className="mt-1 text-xl font-bold text-[#172238]">{editing ? "Edit" : "Create"} {resourceItemLabels[resource]}</h2></div>
          <button type="button" autoFocus onClick={onClose} aria-label="Close form" className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"><X aria-hidden="true" className="h-5 w-5" /></button>
        </header>
        <form key={`${resource}:${editing?._id ?? "new"}`} onSubmit={onSave} className="space-y-4 p-5 sm:p-7">
          <div className="space-y-3">
            {editing && typeof editing.url === "string" && (resource === "gallery" || editing.resource_type === "image") && (
              <div><p className="mb-2 text-sm font-semibold text-slate-700">Current image</p><Image src={editing.url} alt={typeof editing.caption === "string" ? editing.caption : "Current gallery image"} width={640} height={320} sizes="(max-width: 672px) 100vw, 640px" className="h-48 w-full rounded-xl bg-slate-100 object-cover" /></div>
            )}
            <ImageUploadField id={`admin-${resource}-image`} label={editing ? "Change image (optional)" : "Upload image"} required={!editing} />
          </div>
          {resourceFields[resource].map((field) => {
            const value = formatInputValue(editing, field);
            const id = `admin-${resource}-${field.name}`;
            return (
              <label key={field.name} htmlFor={id} className="block text-sm font-semibold text-slate-700">
                {field.label}
                {field.control === "textarea" ? <textarea id={id} name={field.name} rows={4} defaultValue={value} required={field.required} className={inputClassName} /> :
                  field.control === "select" ? <select id={id} name={field.name} defaultValue={value} required={field.required} className={inputClassName}>{(field.options ?? []).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select> :
                    <input id={id} name={field.name} type={field.inputType ?? "text"} defaultValue={value} required={field.required} className={inputClassName} />}
              </label>
            );
          })}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Cancel</button>
            <button type="submit" disabled={isSaving} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#008f83] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00796f] disabled:cursor-not-allowed disabled:opacity-60">
              {isSaving ? "Saving..." : <>{!editing && <Plus aria-hidden="true" className="h-4 w-4" />}{editing ? "Save changes" : "Create"} {resourceItemLabels[resource]}</>}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

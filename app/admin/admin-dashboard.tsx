"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  Calendar,
  ChevronDown,
  Heart,
  Home,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Shield,
  Star,
  Trash2,
  User,
  X,
} from "lucide-react";

type ResourceKey = "appointments" | "gallery" | "stories";
type EditableResourceKey = Exclude<ResourceKey, "appointments">;
type PortalSection = "home" | ResourceKey;
type FieldControl = "input" | "textarea" | "select";

interface ManagedRecord {
  _id: string;
  [key: string]: unknown;
}

interface AppointmentRecord extends ManagedRecord {
  name: string;
  phone: string;
  email: string;
  date: string;
  type: "ivf" | "iui" | "consultation" | "followup";
  message?: string;
  createdAt?: string;
}

interface GalleryRecord extends ManagedRecord {
  url?: string;
  public_id?: string;
  caption?: string;
  category?: string;
  description?: string;
}

interface StoryRecord extends ManagedRecord {
  url: string;
  public_id: string;
  resource_type: "image" | "video";
  expireAt: string;
  caption?: string;
}

interface FieldDefinition {
  name: string;
  label: string;
  control?: FieldControl;
  inputType?: "text" | "url" | "tel" | "email" | "date" | "datetime-local";
  required?: boolean;
  defaultValue?: string;
  options?: { value: string; label: string }[];
}

type Feedback = { kind: "success" | "error"; message: string } | null;

const resourceKeys: ResourceKey[] = ["appointments", "gallery", "stories"];

const resourceLabels: Record<ResourceKey, string> = {
  appointments: "Appointments",
  gallery: "Gallery",
  stories: "Stories",
};

const resourceItemLabels: Record<ResourceKey, string> = {
  appointments: "appointment",
  gallery: "gallery item",
  stories: "story",
};

const portalNavigation: {
  section: PortalSection;
  label: string;
  icon: typeof Home;
}[] = [
  { section: "home", label: "Home", icon: Home },
  { section: "appointments", label: "Appointments", icon: Calendar },
  { section: "gallery", label: "Gallery", icon: Heart },
  { section: "stories", label: "Stories", icon: Star },
];

const resourceFields: Record<EditableResourceKey, FieldDefinition[]> = {
  gallery: [
    { name: "caption", label: "Caption" },
    { name: "category", label: "Category" },
    { name: "description", label: "Description", control: "textarea" },
  ],
  stories: [
    {
      name: "expireAt",
      label: "Expiration date and time",
      inputType: "datetime-local",
      required: true,
    },
    { name: "caption", label: "Caption", control: "textarea" },
  ],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isManagedRecord(value: unknown): value is ManagedRecord {
  return isRecord(value) && typeof value._id === "string";
}

function isAppointmentRecord(value: unknown): value is AppointmentRecord {
  return (
    isManagedRecord(value) &&
    typeof value.name === "string" &&
    typeof value.phone === "string" &&
    typeof value.email === "string" &&
    typeof value.date === "string" &&
    ["ivf", "iui", "consultation", "followup"].includes(
      String(value.type),
    )
  );
}

function isGalleryRecord(value: unknown): value is GalleryRecord {
  return (
    isManagedRecord(value) &&
    ["url", "public_id", "caption", "category", "description"].every(
      (field) => !Object.hasOwn(value, field) || typeof value[field] === "string",
    )
  );
}

function isStoryRecord(value: unknown): value is StoryRecord {
  return (
    isManagedRecord(value) &&
    typeof value.url === "string" &&
    typeof value.public_id === "string" &&
    typeof value.expireAt === "string" &&
    (value.resource_type === "image" || value.resource_type === "video")
  );
}

async function requestApi(
  url: string,
  init?: RequestInit,
): Promise<unknown> {
  const response = await fetch(url, { ...init, cache: "no-store" });
  let result: unknown;

  try {
    result = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(`The server returned an invalid response (${response.status}).`);
    }

    throw error;
  }

  if (!response.ok) {
    const message =
      isRecord(result) && typeof result.error === "string"
        ? result.error
        : `Request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return result;
}

function formatInputValue(
  record: ManagedRecord | null,
  field: FieldDefinition,
): string {
  const value = record?.[field.name];
  if (typeof value !== "string") {
    return field.defaultValue ?? "";
  }

  if (field.inputType === "date" || field.inputType === "datetime-local") {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return "";
    }

    if (field.inputType === "date") {
      return date.toISOString().slice(0, 10);
    }

    const localDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60_000,
    );
    return localDate.toISOString().slice(0, 16);
  }

  return value;
}

function displayDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

function appointmentDateKey(value: string): string {
  const dateKey = value.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(dateKey) ? dateKey : "unknown";
}

function formatAppointmentDate(value: string): string {
  const dateKey = appointmentDateKey(value);
  if (dateKey === "unknown") {
    return "Date unavailable";
  }

  return new Date(`${dateKey}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function groupAppointmentsByDate(
  appointments: AppointmentRecord[],
): { date: string; records: AppointmentRecord[] }[] {
  const groups = new Map<string, AppointmentRecord[]>();

  for (const appointment of appointments) {
    const date = appointmentDateKey(appointment.date);
    const recordsForDate = groups.get(date) ?? [];
    recordsForDate.push(appointment);
    groups.set(date, recordsForDate);
  }

  return Array.from(groups, ([date, records]) => ({ date, records }));
}

function ImageUploadField({
  id,
  label,
  required,
}: {
  id: string;
  label: string;
  required: boolean;
}) {
  const [fileName, setFileName] = useState("");

  return (
    <div>
      <input
        id={id}
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp,image/avif"
        required={required}
        className="sr-only"
        onChange={(event) =>
          setFileName(event.currentTarget.files?.[0]?.name ?? "")
        }
      />
      <label
        htmlFor={id}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#008f83] hover:bg-teal-50 hover:text-[#00796f]"
      >
        <Camera aria-hidden="true" className="h-5 w-5" />
        {fileName || label}
      </label>
      <p className="mt-2 text-xs text-slate-500">
        JPG, PNG, GIF, WebP, or AVIF; maximum file size 10 MB.
      </p>
    </div>
  );
}

function RecordCard({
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
    <article className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={title}
              width={96}
              height={72}
              sizes="96px"
              className="h-[72px] w-24 shrink-0 rounded-lg bg-slate-100 object-cover"
            />
          )}
          <div className="min-w-0">
          <h3 className="font-bold text-slate-900">{title}</h3>
          <div className="mt-2 space-y-1 text-sm text-slate-600">
            {details.map((detail, index) => (
              <p key={`${index}:${detail}`} className="break-words">
                {detail}
              </p>
            ))}
          </div>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              disabled={disabled}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9e2ec] px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#008f83] hover:text-[#00796f] disabled:opacity-50"
            >
              <Pencil aria-hidden="true" className="h-3.5 w-3.5" />
              Edit
            </button>
          )}
          <button
            type="button"
            onClick={onDelete}
            disabled={disabled}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50"
          >
            <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

function AppointmentGroups({
  appointments,
  onDelete,
  disabled,
}: {
  appointments: AppointmentRecord[];
  onDelete: (id: string) => void;
  disabled: boolean;
}) {
  const groups = groupAppointmentsByDate(appointments);

  return (
    <div className="space-y-4">
      {groups.map(({ date, records }, index) => (
        <details
          key={date}
          open={index === 0}
          className="group overflow-hidden rounded-xl border border-slate-200 bg-white"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-slate-50 px-4 py-4 transition hover:bg-slate-100 sm:px-5">
            <div>
              <h3 className="font-bold text-[#172238]">
                {formatAppointmentDate(date)}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {records.length} appointment{records.length === 1 ? "" : "s"}
              </p>
            </div>
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="divide-y divide-slate-100 border-t border-slate-200">
            {records.map((record) => (
              <article key={record._id} className="p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#00796f]">
                      {record.type === "followup"
                        ? "Follow-up"
                        : record.type.toUpperCase()}
                    </p>
                    <h4 className="mt-1 text-base font-bold text-slate-900">
                      {record.name}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDelete(record._id)}
                    disabled={disabled}
                    className="inline-flex items-center gap-1.5 self-start rounded-lg border border-rose-200 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50"
                  >
                    <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>

                <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Appointment date
                    </dt>
                    <dd className="mt-1 text-sm text-slate-800">
                      {formatAppointmentDate(record.date)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Phone
                    </dt>
                    <dd className="mt-1 text-sm text-slate-800">
                      <a
                        href={`tel:${record.phone}`}
                        className="hover:text-[#00796f] hover:underline"
                      >
                        {record.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Email
                    </dt>
                    <dd className="mt-1 break-all text-sm text-slate-800">
                      <a
                        href={`mailto:${record.email}`}
                        className="hover:text-[#00796f] hover:underline"
                      >
                        {record.email}
                      </a>
                    </dd>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <dt className="text-xs font-semibold text-slate-500">
                      Medical concerns / message
                    </dt>
                    <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
                      {record.message || "No additional notes provided."}
                    </dd>
                  </div>
                  {record.createdAt && (
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        Request received
                      </dt>
                      <dd className="mt-1 text-sm text-slate-800">
                        {displayDate(record.createdAt)}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Booking reference
                    </dt>
                    <dd className="mt-1 break-all font-mono text-xs text-slate-600">
                      {record._id}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const [access, setAccess] = useState<"checking" | "signed-out" | "signed-in">(
    "checking",
  );
  const [activeResource, setActiveResource] =
    useState<ResourceKey>("appointments");
  const [activeSection, setActiveSection] =
    useState<PortalSection>("home");
  const [records, setRecords] = useState<{
    appointments: AppointmentRecord[];
    gallery: GalleryRecord[];
    stories: StoryRecord[];
  }>({ appointments: [], gallery: [], stories: [] });
  const [loading, setLoading] = useState<Record<ResourceKey, boolean>>({
    appointments: false,
    gallery: false,
    stories: false,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [editing, setEditing] = useState<ManagedRecord | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const loadResource = useCallback(async (resource: ResourceKey) => {
    setLoading((current) => ({ ...current, [resource]: true }));

    try {
      const result = await requestApi(`/api/${resource}`);
      if (!Array.isArray(result)) {
        throw new Error(`Unexpected ${resource} response from the server.`);
      }

      switch (resource) {
        case "appointments": {
          const items = result.filter(isAppointmentRecord);
          if (items.length !== result.length) {
            throw new Error("The server returned invalid appointment data.");
          }
          setRecords((current) => ({ ...current, appointments: items }));
          break;
        }
        case "gallery": {
          const items = result.filter(isGalleryRecord);
          if (items.length !== result.length) {
            throw new Error("The server returned invalid gallery data.");
          }
          setRecords((current) => ({ ...current, gallery: items }));
          break;
        }
        case "stories": {
          const items = result.filter(isStoryRecord);
          if (items.length !== result.length) {
            throw new Error("The server returned invalid story data.");
          }
          setRecords((current) => ({ ...current, stories: items }));
          break;
        }
      }
    } finally {
      setLoading((current) => ({ ...current, [resource]: false }));
    }
  }, []);

  const refreshAll = useCallback(async () => {
    const results = await Promise.allSettled(resourceKeys.map(loadResource));
    const failedResult = results.find(
      (result): result is PromiseRejectedResult => result.status === "rejected",
    );

    if (failedResult) {
      throw failedResult.reason;
    }
  }, [loadResource]);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const result = await requestApi("/api/auth/session");
        if (!isRecord(result) || typeof result.authenticated !== "boolean") {
          throw new Error("Unexpected session response from the server.");
        }

        if (!isMounted) {
          return;
        }

        if (!result.authenticated) {
          setAccess("signed-out");
          return;
        }

        setAccess("signed-in");
        try {
          await refreshAll();
        } catch (error) {
          if (isMounted) {
            setFeedback({
              kind: "error",
              message:
                error instanceof Error
                  ? error.message
                  : "Could not load dashboard records.",
            });
          }
        }
      } catch (error) {
        if (isMounted) {
          setAccess("signed-out");
          setFeedback({
            kind: "error",
            message:
              error instanceof Error
                ? error.message
                : "Could not restore the admin session.",
          });
        }
      }
    }

    void restoreSession();
    return () => {
      isMounted = false;
    };
  }, [refreshAll]);

  useEffect(() => {
    if (!isFormOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsFormOpen(false);
        setEditing(null);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isFormOpen]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSaving(true);
    setFeedback(null);

    try {
      const formData = new FormData(form);
      await requestApi("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      setAccess("signed-in");
      setFeedback({ kind: "success", message: "Signed in successfully." });
      form.reset();
      await refreshAll();
    } catch (error) {
      setFeedback({
        kind: "error",
        message: error instanceof Error ? error.message : "Unable to sign in.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleSignOut() {
    setIsSaving(true);
    setFeedback(null);

    try {
      await requestApi("/api/auth/signout", { method: "POST" });
      setAccess("signed-out");
      setRecords({ appointments: [], gallery: [], stories: [] });
      setEditing(null);
      setIsFormOpen(false);
      setFeedback({ kind: "success", message: "Signed out." });
    } catch (error) {
      setFeedback({
        kind: "error",
        message: error instanceof Error ? error.message : "Unable to sign out.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const resource = activeResource;
    setIsSaving(true);
    setFeedback(null);

    try {
      if (resource === "appointments") {
        throw new Error("Appointment requests are read-only in the admin portal.");
      }

      const submittedFormData = new FormData(form);
      const imageValue = submittedFormData.get("image");
      const uploadedImage =
        imageValue instanceof File && imageValue.size > 0 ? imageValue : null;
      if (!editing && !uploadedImage) {
        throw new Error(
          resource === "stories"
            ? "Choose an image to upload for this story."
            : "Choose an image to upload for this gallery item.",
        );
      }

      const body: Record<string, string> = {};
      for (const [key, value] of submittedFormData.entries()) {
        if (key === "image") {
          continue;
        }

        if (typeof value === "string") {
          body[key] =
            resource === "stories" && key === "expireAt" && value
              ? new Date(value).toISOString()
              : value;
        }
      }

      const isEditing = editing !== null;
      const endpoint = isEditing
        ? `/api/${resource}/${encodeURIComponent(editing._id)}`
        : `/api/${resource}`;
      if (uploadedImage) {
        const uploadFormData = new FormData();
        uploadFormData.append("image", uploadedImage);
        for (const [key, value] of Object.entries(body)) {
          uploadFormData.append(key, value);
        }

        await requestApi(endpoint, {
          method: isEditing ? "PUT" : "POST",
          body: uploadFormData,
        });
      } else {
        await requestApi(endpoint, {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }

      await loadResource(resource);
      setEditing(null);
      setIsFormOpen(false);
      form.reset();
      setFeedback({
        kind: "success",
        message: `${resourceItemLabels[resource]} ${
          isEditing ? "updated" : "created"
        } successfully.`,
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error ? error.message : "Unable to save this record.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(resource: ResourceKey, id: string) {
    if (!window.confirm("Delete this record? This cannot be undone.")) {
      return;
    }

    setIsSaving(true);
    setFeedback(null);

    try {
      await requestApi(`/api/${resource}/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      await loadResource(resource);
      if (activeResource === resource && editing?._id === id) {
        setEditing(null);
      }
      setFeedback({
        kind: "success",
        message: `${resourceItemLabels[resource]} deleted.`,
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error ? error.message : "Unable to delete this record.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  function startEditing(
    resource: EditableResourceKey,
    record: ManagedRecord,
  ) {
    setActiveSection(resource);
    setActiveResource(resource);
    setEditing(record);
    setIsFormOpen(true);
    setFeedback(null);
  }

  function startCreating(resource: EditableResourceKey) {
    setActiveSection(resource);
    setActiveResource(resource);
    setEditing(null);
    setIsFormOpen(true);
    setFeedback(null);
  }

  function selectSection(section: PortalSection) {
    setActiveSection(section);
    if (section !== "home") {
      setActiveResource(section);
    }
    setEditing(null);
    setIsFormOpen(false);
    setFeedback(null);
  }

  const activeTitle =
    activeSection === "home" ? "Home" : resourceLabels[activeSection];
  const inputClassName =
    "mt-2 w-full rounded-lg border border-[#d3dce8] bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#008f83] focus:ring-2 focus:ring-[#00a99b]/15";

  if (access === "checking") {
    return (
      <main
        aria-live="polite"
        className="flex min-h-screen items-center justify-center bg-[#111b30] px-4 text-slate-100"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-sm text-slate-300">
          <Shield aria-hidden="true" className="h-5 w-5 text-teal-400" />
          Checking admin session...
        </div>
      </main>
    );
  }

  if (access === "signed-out") {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#111b30] px-4 py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"
        />
        <section className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl shadow-black/20 sm:p-9">
          <div className="mb-8 flex items-center gap-3">
            <Image
              src="/logo.avif"
              alt="Dr. Supriya Hajela clinic"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <div>
              <p className="text-sm font-bold text-slate-900">
                HAJELA FERTILITY CLINIC
              </p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.16em] text-teal-700">
                Admin portal
              </p>
            </div>
          </div>
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              Secure access
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              Sign in to your dashboard
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Use the single admin account provisioned in MongoDB. Public signup
              is disabled.
            </p>
          </div>
          <form onSubmit={handleSignIn} className="space-y-5">
            <label className="block text-sm font-semibold text-slate-700">
              Username
              <input
                className={inputClassName}
                name="username"
                autoComplete="username"
                required
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Password
              <input
                className={inputClassName}
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#008f83] px-6 py-3 font-semibold text-white transition hover:bg-[#00796f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Signing in..." : "Sign in"}
            </button>
          </form>
          {feedback && (
            <p
              role="status"
              className={`mt-4 rounded-lg px-4 py-3 text-sm ${
                feedback.kind === "error"
                  ? "bg-rose-50 text-rose-800"
                  : "bg-emerald-50 text-emerald-800"
              }`}
            >
              {feedback.message}
            </p>
          )}
        </section>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f6fa] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-[#111b30] text-white lg:flex">
        <div className="flex h-[84px] items-center gap-3 border-b border-white/10 px-5">
          <Image
            src="/logo.avif"
            alt=""
            width={42}
            height={42}
            className="h-[42px] w-[42px] rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold tracking-wide">
              HAJELA FERTILITY CLINIC
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.17em] text-teal-300">
              Admin portal
            </p>
          </div>
        </div>
        <nav aria-label="Admin navigation" className="flex-1 space-y-1 px-3 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Workspace
          </p>
          {portalNavigation.map(({ section, label, icon: Icon }) => (
            <button
              key={section}
              type="button"
              onClick={() => selectSection(section)}
              aria-current={activeSection === section ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition ${
                activeSection === section
                  ? "bg-[#008f83] text-white shadow-lg shadow-teal-950/20"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
              {label}
            </button>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-400/15 text-teal-300">
              <User aria-hidden="true" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Clinic admin</p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-64">
        <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="hidden text-xs font-medium text-slate-500 sm:block">
              Clinic management workspace
            </p>
            <p className="hidden text-sm font-bold text-slate-800 sm:mt-1 sm:block">
              Hajela Fertility Clinic
            </p>
            <p className="truncate text-sm font-bold text-slate-800 sm:hidden">
              Admin dashboard
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              aria-label="Exit admin dashboard to the public site"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 sm:px-3"
            >
              <Home aria-hidden="true" className="h-4 w-4" />
              Exit
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-60 sm:gap-2 sm:px-3"
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </header>

        <nav
          aria-label="Admin navigation"
          className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-2 py-1.5 lg:hidden"
        >
          {portalNavigation.map(({ section, label, icon: Icon }) => (
            <button
              key={section}
              type="button"
              onClick={() => selectSection(section)}
              aria-current={activeSection === section ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                activeSection === section
                  ? "bg-[#008f83] text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </nav>

        <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#008f83]">
              Clinic administration
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#172238] sm:text-3xl">
              {activeTitle}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {activeSection === "home"
                ? "Manage appointments and keep clinic content up to date."
                : `Manage ${activeTitle.toLowerCase()} records.`}
            </p>
          </div>

          {feedback && (
            <p
              role="status"
              className={`mb-5 rounded-lg px-4 py-3 text-sm ${
                feedback.kind === "error"
                  ? "bg-rose-50 text-rose-800"
                  : "bg-emerald-50 text-emerald-800"
              }`}
            >
              {feedback.message}
            </p>
          )}

          {activeSection === "home" && (
            <div className="grid gap-4 sm:grid-cols-3">
              {resourceKeys.map((resource) => (
                <button
                  key={resource}
                  type="button"
                  onClick={() => selectSection(resource)}
                  className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-slate-600">
                      {resourceLabels[resource]}
                    </span>
                    {resource === "appointments" ? (
                      <Calendar
                        aria-hidden="true"
                        className="h-5 w-5 text-teal-700"
                      />
                    ) : resource === "gallery" ? (
                      <Heart
                        aria-hidden="true"
                        className="h-5 w-5 text-teal-700"
                      />
                    ) : (
                      <Star
                        aria-hidden="true"
                        className="h-5 w-5 text-teal-700"
                      />
                    )}
                  </span>
                  <span className="mt-4 block text-3xl font-bold text-[#172238]">
                    {records[resource].length}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    View and manage {resourceLabels[resource].toLowerCase()}
                  </span>
                </button>
              ))}
            </div>
          )}

          {activeSection !== "home" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  {resourceLabels[activeResource]}
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  {activeResource !== "appointments" && (
                    <button
                      type="button"
                      onClick={() => startCreating(activeResource)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#008f83] px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00796f]"
                    >
                      <Plus aria-hidden="true" className="h-4 w-4" />
                      Add {resourceItemLabels[activeResource]}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      loadResource(activeResource).catch((error: unknown) =>
                        setFeedback({
                          kind: "error",
                          message:
                            error instanceof Error
                              ? error.message
                              : "Unable to refresh records.",
                        }),
                      )
                    }
                    disabled={loading[activeResource] || isSaving}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-[#00796f] transition hover:bg-teal-50 disabled:opacity-60"
                  >
                    <RefreshCw
                      aria-hidden="true"
                      className={`h-4 w-4 ${loading[activeResource] ? "animate-spin" : ""}`}
                    />
                    {loading[activeResource] ? "Loading..." : "Refresh"}
                  </button>
                </div>
              </div>

              <div className="mt-5">
                {loading[activeResource] &&
                records[activeResource].length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">
                    Loading records...
                  </p>
                ) : null}

                {activeResource === "appointments" && (
                  <AppointmentGroups
                    appointments={records.appointments}
                    onDelete={(id) => handleDelete("appointments", id)}
                    disabled={isSaving}
                  />
                )}

                {activeResource === "gallery" && (
                  <div className="space-y-3">
                    {records.gallery.map((record) => (
                      <RecordCard
                        key={record._id}
                        title={record.caption || record.category || "Gallery item"}
                        imageUrl={record.url}
                        details={[
                          record.category ?? "",
                          record.description ?? "",
                        ].filter(Boolean)}
                        onEdit={() => startEditing("gallery", record)}
                        onDelete={() => handleDelete("gallery", record._id)}
                        disabled={isSaving}
                      />
                    ))}
                  </div>
                )}

                {activeResource === "stories" && (
                  <div className="space-y-3">
                    {records.stories.map((record) => (
                      <RecordCard
                        key={record._id}
                        title={record.caption || "Story"}
                        imageUrl={
                          record.resource_type === "image"
                            ? record.url
                            : undefined
                        }
                        details={[
                          `${record.resource_type} · expires ${displayDate(record.expireAt)}`,
                        ]}
                        onEdit={() => startEditing("stories", record)}
                        onDelete={() => handleDelete("stories", record._id)}
                        disabled={isSaving}
                      />
                    ))}
                  </div>
                )}

                {!loading[activeResource] &&
                  records[activeResource].length === 0 && (
                    <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
                      No {resourceLabels[activeResource].toLowerCase()} found.
                    </p>
                  )}
              </div>
            </section>
          )}

          {isFormOpen && activeResource !== "appointments" && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#111b30]/65 p-4 backdrop-blur-sm"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setIsFormOpen(false);
                  setEditing(null);
                }
              }}
            >
              <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="admin-form-title"
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
              >
                <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-7">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00796f]">
                      {editing ? "Update record" : "New record"}
                    </p>
                    <h2
                      id="admin-form-title"
                      className="mt-1 text-xl font-bold text-[#172238]"
                    >
                      {editing ? "Edit" : "Create"}{" "}
                      {resourceItemLabels[activeResource]}
                    </h2>
                  </div>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => {
                      setIsFormOpen(false);
                      setEditing(null);
                    }}
                    aria-label="Close form"
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X aria-hidden="true" className="h-5 w-5" />
                  </button>
                </header>

                <form
                  key={`${activeResource}:${editing?._id ?? "new"}`}
                  onSubmit={handleSave}
                  className="space-y-4 p-5 sm:p-7"
                >
                  {(activeResource === "gallery" ||
                    activeResource === "stories") && (
                    <div className="space-y-3">
                      {editing &&
                        typeof editing.url === "string" &&
                        (activeResource === "gallery" ||
                          editing.resource_type === "image") && (
                        <div>
                          <p className="mb-2 text-sm font-semibold text-slate-700">
                            Current image
                          </p>
                          <Image
                            src={editing.url}
                            alt={
                              typeof editing.caption === "string"
                                ? editing.caption
                                : "Current gallery image"
                            }
                            width={640}
                            height={320}
                            sizes="(max-width: 672px) 100vw, 640px"
                            className="h-48 w-full rounded-xl bg-slate-100 object-cover"
                          />
                        </div>
                      )}
                      <ImageUploadField
                        id={`admin-${activeResource}-image`}
                        label={editing ? "Change image (optional)" : "Upload image"}
                        required={!editing}
                      />
                    </div>
                  )}
                  {resourceFields[activeResource].map((field) => {
                    const value = formatInputValue(editing, field);
                    const id = `admin-${activeResource}-${field.name}`;
                    return (
                      <label
                        key={field.name}
                        htmlFor={id}
                        className="block text-sm font-semibold text-slate-700"
                      >
                        {field.label}
                        {field.control === "textarea" ? (
                          <textarea
                            id={id}
                            name={field.name}
                            rows={4}
                            defaultValue={value}
                            required={field.required}
                            className={inputClassName}
                          />
                        ) : field.control === "select" ? (
                          <select
                            id={id}
                            name={field.name}
                            defaultValue={value}
                            required={field.required}
                            className={inputClassName}
                          >
                            {(field.options ?? []).map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={id}
                            name={field.name}
                            type={field.inputType ?? "text"}
                            defaultValue={value}
                            required={field.required}
                            className={inputClassName}
                          />
                        )}
                      </label>
                    );
                  })}
                  <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsFormOpen(false);
                        setEditing(null);
                      }}
                      className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#008f83] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00796f] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSaving ? (
                        "Saving..."
                      ) : (
                        <>
                          {!editing && (
                            <Plus aria-hidden="true" className="h-4 w-4" />
                          )}
                          {editing ? "Save changes" : "Create"}{" "}
                          {resourceItemLabels[activeResource]}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

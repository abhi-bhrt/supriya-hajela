"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, RefreshCw, Shield } from "lucide-react";
import {
  isAppointmentRecord,
  isGalleryRecord,
  isRecord,
  isStoryRecord,
  requestApi,
} from "./admin-utils";
import type {
  DashboardRecords,
  EditableResourceKey,
  Feedback,
  ManagedRecord,
  PortalSection,
  ResourceKey,
} from "./types";
import { SignIn } from "./components/sign-in";
import {
  AdminHeader,
  AdminMobileNavigation,
  AdminNavigation,
} from "./components/admin-navigation";
import { HomeTab } from "./components/home-tab";
import { AppointmentsTab } from "./components/appointments-tab";
import { GalleryTab } from "./components/gallery-tab";
import { StoriesTab } from "./components/stories-tab";
import { ResourceFormModal } from "./components/resource-form-modal";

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

export default function AdminDashboard() {
  const [access, setAccess] = useState<"checking" | "signed-out" | "signed-in">("checking");
  const [activeResource, setActiveResource] = useState<ResourceKey>("appointments");
  const [activeSection, setActiveSection] = useState<PortalSection>("home");
  const [records, setRecords] = useState<DashboardRecords>({
    appointments: [],
    gallery: [],
    stories: [],
  });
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
      if (!Array.isArray(result)) throw new Error(`Unexpected ${resource} response from the server.`);

      if (resource === "appointments") {
        const items = result.filter(isAppointmentRecord);
        if (items.length !== result.length) throw new Error("The server returned invalid appointment data.");
        setRecords((current) => ({ ...current, appointments: items }));
      } else if (resource === "gallery") {
        const items = result.filter(isGalleryRecord);
        if (items.length !== result.length) throw new Error("The server returned invalid gallery data.");
        setRecords((current) => ({ ...current, gallery: items }));
      } else {
        const items = result.filter(isStoryRecord);
        if (items.length !== result.length) throw new Error("The server returned invalid story data.");
        setRecords((current) => ({ ...current, stories: items }));
      }
    } finally {
      setLoading((current) => ({ ...current, [resource]: false }));
    }
  }, []);

  const refreshAll = useCallback(async () => {
    const results = await Promise.allSettled(resourceKeys.map(loadResource));
    const failedResult = results.find((result): result is PromiseRejectedResult => result.status === "rejected");
    if (failedResult) throw failedResult.reason;
  }, [loadResource]);

  useEffect(() => {
    let isMounted = true;
    async function restoreSession() {
      try {
        const result = await requestApi("/api/auth/session");
        if (!isRecord(result) || typeof result.authenticated !== "boolean") throw new Error("Unexpected session response from the server.");
        if (!isMounted) return;
        if (!result.authenticated) {
          setAccess("signed-out");
          return;
        }
        setAccess("signed-in");
        try {
          await refreshAll();
        } catch (error) {
          if (isMounted) setFeedback({ kind: "error", message: error instanceof Error ? error.message : "Could not load dashboard records." });
        }
      } catch (error) {
        if (isMounted) {
          setAccess("signed-out");
          setFeedback({ kind: "error", message: error instanceof Error ? error.message : "Could not restore the admin session." });
        }
      }
    }
    void restoreSession();
    return () => { isMounted = false; };
  }, [refreshAll]);

  useEffect(() => {
    if (!isFormOpen) return;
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
      setFeedback({ kind: "error", message: error instanceof Error ? error.message : "Unable to sign in." });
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
      setFeedback({ kind: "error", message: error instanceof Error ? error.message : "Unable to sign out." });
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
      if (resource === "appointments") throw new Error("Appointment requests are read-only in the admin portal.");
      const submittedFormData = new FormData(form);
      const imageValue = submittedFormData.get("image");
      const uploadedImage = imageValue instanceof File && imageValue.size > 0 ? imageValue : null;
      if (!editing && !uploadedImage) throw new Error(resource === "stories" ? "Choose an image to upload for this story." : "Choose an image to upload for this gallery item.");
      const body: Record<string, string> = {};
      for (const [key, value] of submittedFormData.entries()) {
        if (key === "image") continue;
        if (typeof value === "string") body[key] = resource === "stories" && key === "expireAt" && value ? new Date(value).toISOString() : value;
      }
      const isEditing = editing !== null;
      const endpoint = isEditing ? `/api/${resource}/${encodeURIComponent(editing._id)}` : `/api/${resource}`;
      if (uploadedImage) {
        const uploadFormData = new FormData();
        uploadFormData.append("image", uploadedImage);
        for (const [key, value] of Object.entries(body)) uploadFormData.append(key, value);
        await requestApi(endpoint, { method: isEditing ? "PUT" : "POST", body: uploadFormData });
      } else {
        await requestApi(endpoint, { method: isEditing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      }
      await loadResource(resource);
      setEditing(null);
      setIsFormOpen(false);
      form.reset();
      setFeedback({ kind: "success", message: `${resourceItemLabels[resource]} ${isEditing ? "updated" : "created"} successfully.` });
    } catch (error) {
      setFeedback({ kind: "error", message: error instanceof Error ? error.message : "Unable to save this record." });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(resource: ResourceKey, id: string) {
    if (!window.confirm("Delete this record? This cannot be undone.")) return;
    setIsSaving(true);
    setFeedback(null);
    try {
      await requestApi(`/api/${resource}/${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadResource(resource);
      if (activeResource === resource && editing?._id === id) setEditing(null);
      setFeedback({ kind: "success", message: `${resourceItemLabels[resource]} deleted.` });
    } catch (error) {
      setFeedback({ kind: "error", message: error instanceof Error ? error.message : "Unable to delete this record." });
    } finally {
      setIsSaving(false);
    }
  }

  function startEditing(resource: EditableResourceKey, record: ManagedRecord) {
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
    if (section !== "home") setActiveResource(section);
    setEditing(null);
    setIsFormOpen(false);
    setFeedback(null);
  }

  const activeTitle = activeSection === "home" ? "Home" : resourceLabels[activeSection];

  if (access === "checking") {
    return <main aria-live="polite" className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900"><div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm text-slate-600 shadow-sm"><Shield aria-hidden="true" className="h-5 w-5 text-teal-600" />Checking admin session...</div></main>;
  }
  if (access === "signed-out") return <SignIn isSaving={isSaving} feedback={feedback} onSignIn={handleSignIn} />;

  return (
    <div className="min-h-screen bg-[#f3f6fa] text-slate-900">
      <AdminNavigation activeSection={activeSection} onSelect={selectSection} />
      <div className="min-h-screen lg:pl-64">
        <AdminHeader isSaving={isSaving} onSignOut={handleSignOut} />
        <AdminMobileNavigation activeSection={activeSection} onSelect={selectSection} />
        <main className="mx-auto max-w-[1600px] px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="mb-4 sm:mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#008f83]">Clinic administration</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#172238] sm:text-3xl">{activeTitle}</h1>
            <p className="mt-1 text-sm text-slate-500">{activeSection === "home" ? "Manage appointments and keep clinic content up to date." : `Manage ${activeTitle.toLowerCase()} records.`}</p>
          </div>
          {feedback && <p role="status" className={`mb-5 rounded-lg px-4 py-3 text-sm ${feedback.kind === "error" ? "bg-rose-50 text-rose-800" : "bg-emerald-50 text-emerald-800"}`}>{feedback.message}</p>}
          {activeSection === "home" && <HomeTab records={records} onSelect={selectSection} />}
          {activeSection !== "home" && (
            <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <h2 className="text-lg font-bold text-slate-900">{resourceLabels[activeResource]}</h2>
                <div className="flex flex-wrap items-center gap-2">
                  {activeResource !== "appointments" && <button type="button" onClick={() => startCreating(activeResource)} className="inline-flex items-center gap-2 rounded-lg bg-[#008f83] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#00796f] sm:px-3.5 sm:py-2.5"><Plus aria-hidden="true" className="h-4 w-4" />Add {resourceItemLabels[activeResource]}</button>}
                  <button type="button" onClick={() => loadResource(activeResource).catch((error: unknown) => setFeedback({ kind: "error", message: error instanceof Error ? error.message : "Unable to refresh records." }))} disabled={loading[activeResource] || isSaving}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#00796f] transition hover:bg-teal-50 disabled:opacity-60 sm:py-2.5">
                    <RefreshCw aria-hidden="true" className={`h-4 w-4 ${loading[activeResource] ? "animate-spin" : ""}`} />{loading[activeResource] ? "Loading..." : "Refresh"}
                  </button>
                </div>
              </div>
              <div className="mt-3 sm:mt-5">
                {loading[activeResource] && records[activeResource].length === 0 && <p className="py-8 text-center text-sm text-slate-500">Loading records...</p>}
                {activeResource === "appointments" && <AppointmentsTab appointments={records.appointments} onDelete={(id) => handleDelete("appointments", id)} disabled={isSaving} />}
                {activeResource === "gallery" && <GalleryTab records={records.gallery} onEdit={(record) => startEditing("gallery", record)} onDelete={(id) => handleDelete("gallery", id)} disabled={isSaving} />}
                {activeResource === "stories" && <StoriesTab records={records.stories} onEdit={(record) => startEditing("stories", record)} onDelete={(id) => handleDelete("stories", id)} disabled={isSaving} />}
                {!loading[activeResource] && records[activeResource].length === 0 && <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">No {resourceLabels[activeResource].toLowerCase()} found.</p>}
              </div>
            </section>
          )}
          {isFormOpen && activeResource !== "appointments" && <ResourceFormModal resource={activeResource} editing={editing} isSaving={isSaving} onClose={() => { setIsFormOpen(false); setEditing(null); }} onSave={handleSave} />}
        </main>
      </div>
    </div>
  );
}

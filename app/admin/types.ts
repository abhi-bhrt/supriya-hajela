"use client";

export type ResourceKey = "appointments" | "gallery" | "stories";
export type EditableResourceKey = Exclude<ResourceKey, "appointments">;
export type PortalSection = "home" | ResourceKey;

export interface ManagedRecord {
  _id: string;
  [key: string]: unknown;
}

export interface AppointmentRecord extends ManagedRecord {
  name: string;
  phone: string;
  email: string;
  date: string;
  type: "ivf" | "iui" | "consultation" | "followup";
  message?: string;
  createdAt?: string;
}

export interface GalleryRecord extends ManagedRecord {
  url?: string;
  public_id?: string;
  caption?: string;
  category?: string;
  description?: string;
}

export interface StoryRecord extends ManagedRecord {
  url: string;
  public_id: string;
  resource_type: "image" | "video";
  expireAt: string;
  caption?: string;
}

export type Feedback = {
  kind: "success" | "error";
  message: string;
} | null;

export type DashboardRecords = {
  appointments: AppointmentRecord[];
  gallery: GalleryRecord[];
  stories: StoryRecord[];
};

import type {
  AppointmentRecord,
  GalleryRecord,
  ManagedRecord,
  StoryRecord,
} from "./types";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isManagedRecord(value: unknown): value is ManagedRecord {
  return isRecord(value) && typeof value._id === "string";
}

export function isAppointmentRecord(value: unknown): value is AppointmentRecord {
  return (
    isManagedRecord(value) &&
    typeof value.name === "string" &&
    typeof value.phone === "string" &&
    typeof value.email === "string" &&
    typeof value.date === "string" &&
    ["ivf", "iui", "consultation", "followup"].includes(String(value.type))
  );
}

export function isGalleryRecord(value: unknown): value is GalleryRecord {
  return (
    isManagedRecord(value) &&
    ["url", "public_id", "caption", "category", "description"].every(
      (field) => !Object.hasOwn(value, field) || typeof value[field] === "string",
    )
  );
}

export function isStoryRecord(value: unknown): value is StoryRecord {
  return (
    isManagedRecord(value) &&
    typeof value.url === "string" &&
    typeof value.public_id === "string" &&
    typeof value.expireAt === "string" &&
    (value.resource_type === "image" || value.resource_type === "video")
  );
}

export async function requestApi(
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

export function displayDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

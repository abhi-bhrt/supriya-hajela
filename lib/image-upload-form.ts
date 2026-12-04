import "server-only";

import { ApiError } from "@/lib/api";

export async function readImageUploadForm(
  request: Request,
): Promise<{ image: File; fields: Record<string, unknown> }> {
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new ApiError("Request body must be multipart form data.", 400);
    }

    throw error;
  }

  const image = formData.get("image");
  if (!(image instanceof File) || image.size === 0) {
    throw new ApiError("An image file is required.", 400);
  }

  const fields: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    if (key === "image") {
      continue;
    }

    if (typeof value !== "string") {
      throw new ApiError(`${key} must be a text field.`, 400);
    }

    fields[key] = value;
  }

  return { image, fields };
}

import "server-only";

import Gallery, { type GalleryFields } from "@/models/gallery.model";
import {
  ApiError,
  assertAllowedFields,
  optionalString,
  validateDocumentId,
} from "@/lib/api";
import { deleteGalleryImage, uploadGalleryImage } from "@/lib/cloudinary";
import { connectToDatabase } from "@/lib/db";

const galleryMetadataFields = [
  "caption",
  "category",
  "description",
] as const;

function parseGalleryFields(
  body: Record<string, unknown>,
  partial: boolean,
): Partial<GalleryFields> {
  assertAllowedFields(body, galleryMetadataFields);

  const fields: Partial<GalleryFields> = {};
  for (const field of galleryMetadataFields) {
    if (Object.hasOwn(body, field)) {
      fields[field] = optionalString(body, field);
    }
  }

  if (partial && Object.keys(fields).length === 0) {
    throw new ApiError("At least one field is required.", 400);
  }

  return fields;
}

export async function listGalleryItems() {
  await connectToDatabase();
  return Gallery.find().sort({ createdAt: -1 }).lean();
}

async function removeUploadedImageAfterFailure(
  publicId: string,
  originalError: unknown,
): Promise<never> {
  try {
    await deleteGalleryImage(publicId);
  } catch (cleanupError) {
    console.error(
      "Could not clean up an uploaded gallery image after a database failure:",
      cleanupError,
    );
    throw new ApiError(
      "The image uploaded, but the gallery record could not be saved or the image could not be removed.",
      502,
    );
  }

  throw originalError;
}

export async function createGalleryItem(
  image: File,
  body: Record<string, unknown>,
) {
  const fields = parseGalleryFields(body, false);
  await connectToDatabase();
  const uploaded = await uploadGalleryImage(image);

  try {
    return await Gallery.create({
      ...fields,
      url: uploaded.url,
      public_id: uploaded.publicId,
    });
  } catch (error) {
    return removeUploadedImageAfterFailure(uploaded.publicId, error);
  }
}

export async function getGalleryItem(id: string) {
  await connectToDatabase();
  const item = await Gallery.findById(validateDocumentId(id)).lean();

  if (!item) {
    throw new ApiError("Gallery item not found.", 404);
  }

  return item;
}

export async function updateGalleryItem(
  id: string,
  body: Record<string, unknown>,
  partial = true,
) {
  await connectToDatabase();
  const updates = parseGalleryFields(body, partial);
  const unsetFields = partial
    ? []
    : galleryMetadataFields.filter((field) => !Object.hasOwn(body, field));
  const item = await Gallery.findByIdAndUpdate(
    validateDocumentId(id),
    {
      $set: updates,
      ...(unsetFields.length > 0
        ? { $unset: Object.fromEntries(unsetFields.map((field) => [field, 1])) }
        : {}),
    },
    { new: true, runValidators: true },
  ).lean();

  if (!item) {
    throw new ApiError("Gallery item not found.", 404);
  }

  return item;
}

export async function updateGalleryItemWithImage(
  id: string,
  image: File,
  body: Record<string, unknown>,
) {
  const documentId = validateDocumentId(id);
  const updates = parseGalleryFields(body, false);
  await connectToDatabase();

  const existing = await Gallery.findById(documentId).lean();
  if (!existing) {
    throw new ApiError("Gallery item not found.", 404);
  }

  const uploaded = await uploadGalleryImage(image);
  let item;

  try {
    item = await Gallery.findByIdAndUpdate(
      documentId,
      {
        $set: {
          ...updates,
          url: uploaded.url,
          public_id: uploaded.publicId,
        },
      },
      { new: true, runValidators: true },
    ).lean();
  } catch (error) {
    return removeUploadedImageAfterFailure(uploaded.publicId, error);
  }

  if (!item) {
    return removeUploadedImageAfterFailure(
      uploaded.publicId,
      new ApiError("Gallery item not found.", 404),
    );
  }

  if (existing.public_id && existing.public_id !== uploaded.publicId) {
    try {
      await deleteGalleryImage(existing.public_id);
    } catch (error) {
      console.error("Gallery image changed, but the previous asset remains:", error);
      throw new ApiError(
        "Gallery item was updated, but its previous Cloudinary image could not be deleted.",
        502,
      );
    }
  }

  return item;
}

export async function deleteGalleryItem(id: string) {
  await connectToDatabase();
  const documentId = validateDocumentId(id);
  const existing = await Gallery.findById(documentId).lean();

  if (!existing) {
    throw new ApiError("Gallery item not found.", 404);
  }

  if (existing.public_id) {
    await deleteGalleryImage(existing.public_id);
  }

  const item = await Gallery.findByIdAndDelete(documentId).lean();
  if (!item) {
    throw new ApiError("Gallery item not found.", 404);
  }

  return { message: "Gallery item deleted." };
}

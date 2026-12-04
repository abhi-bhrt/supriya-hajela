import "server-only";

import Story, { type StoryFields } from "@/models/story.model";
import {
  ApiError,
  assertAllowedFields,
  optionalString,
  requiredDate,
  validateDocumentId,
} from "@/lib/api";
import { deleteStoryAsset, uploadStoryImage } from "@/lib/cloudinary";
import { connectToDatabase } from "@/lib/db";

const storyMetadataFields = ["expireAt", "caption"] as const;

function parseStoryFields(
  body: Record<string, unknown>,
  partial: true,
): Partial<StoryFields>;
function parseStoryFields(
  body: Record<string, unknown>,
  partial: false,
): Pick<StoryFields, "expireAt" | "caption">;
function parseStoryFields(
  body: Record<string, unknown>,
  partial: boolean,
): Partial<Pick<StoryFields, "expireAt" | "caption">> {
  assertAllowedFields(body, storyMetadataFields);

  const fields: Partial<Pick<StoryFields, "expireAt" | "caption">> = {};
  if (!partial || Object.hasOwn(body, "expireAt")) {
    fields.expireAt = requiredDate(body, "expireAt");
  }
  if (Object.hasOwn(body, "caption")) {
    fields.caption = optionalString(body, "caption");
  }

  if (partial && Object.keys(fields).length === 0) {
    throw new ApiError("At least one field is required.", 400);
  }

  return fields;
}

async function removeUploadedStoryAfterFailure(
  publicId: string,
  originalError: unknown,
): Promise<never> {
  try {
    await deleteStoryAsset(publicId, "image");
  } catch (cleanupError) {
    console.error(
      "Could not clean up an uploaded story image after a database failure:",
      cleanupError,
    );
    throw new ApiError(
      "The image uploaded, but the story record could not be saved or the image could not be removed.",
      502,
    );
  }

  throw originalError;
}

export async function listStories() {
  await connectToDatabase();
  return Story.find({ expireAt: { $gt: new Date() } })
    .sort({ createdAt: -1 })
    .lean();
}

export async function createStory(
  image: File,
  body: Record<string, unknown>,
) {
  const fields = parseStoryFields(body, false);
  await connectToDatabase();
  const uploaded = await uploadStoryImage(image);

  try {
    return await Story.create({
      ...fields,
      url: uploaded.url,
      public_id: uploaded.publicId,
      resource_type: "image",
    });
  } catch (error) {
    return removeUploadedStoryAfterFailure(uploaded.publicId, error);
  }
}

export async function getStory(id: string) {
  await connectToDatabase();
  const story = await Story.findOne({
    _id: validateDocumentId(id),
    expireAt: { $gt: new Date() },
  }).lean();

  if (!story) {
    throw new ApiError("Story not found.", 404);
  }

  return story;
}

export async function updateStory(
  id: string,
  body: Record<string, unknown>,
  partial = true,
) {
  return updateStoryRecord(id, body, partial);
}

export async function updateStoryWithImage(
  id: string,
  image: File,
  body: Record<string, unknown>,
  partial = true,
) {
  return updateStoryRecord(id, body, partial, image);
}

async function updateStoryRecord(
  id: string,
  body: Record<string, unknown>,
  partial: boolean,
  image?: File,
) {
  const updates = partial
    ? parseStoryFields(body, true)
    : parseStoryFields(body, false);
  await connectToDatabase();
  const documentId = validateDocumentId(id);
  const existing = await Story.findById(documentId).lean();
  if (!existing) {
    throw new ApiError("Story not found.", 404);
  }

  const uploaded = image ? await uploadStoryImage(image) : null;
  let story;

  try {
    story = await Story.findByIdAndUpdate(
      documentId,
      {
        $set: {
          ...updates,
          ...(uploaded
            ? {
                url: uploaded.url,
                public_id: uploaded.publicId,
                resource_type: "image" as const,
              }
            : {}),
        },
        ...(!partial && !Object.hasOwn(body, "caption")
          ? { $unset: { caption: 1 } }
          : {}),
      },
      { new: true, runValidators: true },
    ).lean();
  } catch (error) {
    if (uploaded) {
      return removeUploadedStoryAfterFailure(uploaded.publicId, error);
    }
    throw error;
  }

  if (!story) {
    if (uploaded) {
      return removeUploadedStoryAfterFailure(
        uploaded.publicId,
        new ApiError("Story not found.", 404),
      );
    }
    throw new ApiError("Story not found.", 404);
  }

  if (uploaded && existing.public_id !== uploaded.publicId) {
    try {
      await deleteStoryAsset(existing.public_id, existing.resource_type);
    } catch (error) {
      console.error("Story image changed, but the previous asset remains:", error);
      throw new ApiError(
        "Story was updated, but its previous Cloudinary image could not be deleted.",
        502,
      );
    }
  }

  return story;
}

export async function deleteStory(id: string) {
  await connectToDatabase();
  const documentId = validateDocumentId(id);
  const existing = await Story.findById(documentId).lean();
  if (!existing) {
    throw new ApiError("Story not found.", 404);
  }

  await deleteStoryAsset(existing.public_id, existing.resource_type);

  const story = await Story.findByIdAndDelete(documentId).lean();
  if (!story) {
    throw new ApiError("Story not found.", 404);
  }

  return { message: "Story deleted." };
}

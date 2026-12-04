import "server-only";

import { v2 as cloudinary } from "cloudinary";
import { ApiError } from "@/lib/api";

const galleryUploadFolder = "hajela/gallery";
const storyUploadFolder = "hajela/stories";
const maxImageBytes = 10 * 1024 * 1024;
const allowedImageTypes = new Set([
  "image/avif",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

function getCloudinaryClient() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new ApiError(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
      503,
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return cloudinary;
}

async function uploadImage(file: File, folder: string, label: string) {
  if (file.size === 0) {
    throw new ApiError("Choose an image to upload.", 400);
  }

  if (file.size > maxImageBytes) {
    throw new ApiError("Images must be 10 MB or smaller.", 413);
  }

  if (!allowedImageTypes.has(file.type)) {
    throw new ApiError("Upload a JPG, PNG, GIF, WebP, or AVIF image.", 415);
  }

  const client = getCloudinaryClient();
  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    return await new Promise<{ url: string; publicId: string }>(
      (resolve, reject) => {
        const stream = client.uploader.upload_stream(
          {
            folder,
            resource_type: "image",
            use_filename: false,
            unique_filename: true,
          },
          (error, result) => {
            if (error) {
              reject(error);
              return;
            }

            if (!result?.secure_url || !result.public_id) {
              reject(new Error("Cloudinary returned an incomplete upload result."));
              return;
            }

            resolve({ url: result.secure_url, publicId: result.public_id });
          },
        );

        stream.end(buffer);
      },
    );
  } catch (error) {
    console.error(`Cloudinary ${label} image upload failed:`, error);
    throw new ApiError(`Cloudinary could not upload the ${label} image.`, 502);
  }
}

export async function uploadGalleryImage(file: File) {
  return uploadImage(file, galleryUploadFolder, "gallery");
}

export async function uploadStoryImage(file: File) {
  return uploadImage(file, storyUploadFolder, "story");
}

async function deleteCloudinaryAsset(
  publicId: string,
  resourceType: "image" | "video",
  label: string,
): Promise<void> {
  const client = getCloudinaryClient();

  try {
    const result = await client.uploader.destroy(publicId, {
      invalidate: true,
      resource_type: resourceType,
    });

    if (result.result !== "ok" && result.result !== "not found") {
      throw new Error(`Unexpected Cloudinary deletion result: ${result.result}`);
    }
  } catch (error) {
    console.error(`Cloudinary ${label} asset deletion failed:`, error);
    throw new ApiError(`Cloudinary could not delete the ${label} asset.`, 502);
  }
}

export async function deleteGalleryImage(publicId: string): Promise<void> {
  return deleteCloudinaryAsset(publicId, "image", "gallery");
}

export async function deleteStoryAsset(
  publicId: string,
  resourceType: "image" | "video",
): Promise<void> {
  return deleteCloudinaryAsset(publicId, resourceType, "story");
}

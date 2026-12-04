import { createStory, listStories } from "@/controllers/story.controller";
import {
  ApiError,
  jsonResponse,
  withAdmin,
  withApiErrors,
} from "@/lib/api";
import { readImageUploadForm } from "@/lib/image-upload-form";

export async function GET(): Promise<Response> {
  return withApiErrors(async () => jsonResponse(await listStories()));
}

export async function POST(request: Request): Promise<Response> {
  return withAdmin(async () => {
    if (
      !request.headers
        .get("content-type")
        ?.toLowerCase()
        .startsWith("multipart/form-data")
    ) {
      throw new ApiError("Story creation requires a multipart image upload.", 415);
    }

    const { image, fields } = await readImageUploadForm(request);
    const story = await createStory(image, fields);
    return jsonResponse(story, 201);
  });
}

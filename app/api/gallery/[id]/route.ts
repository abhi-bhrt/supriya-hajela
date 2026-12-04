import {
  deleteGalleryItem,
  getGalleryItem,
  updateGalleryItem,
  updateGalleryItemWithImage,
} from "@/controllers/gallery.controller";
import {
  jsonResponse,
  readJsonObject,
  withAdmin,
  withApiErrors,
} from "@/lib/api";
import { readImageUploadForm } from "@/lib/image-upload-form";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(
  _request: Request,
  { params }: RouteParams,
): Promise<Response> {
  return withApiErrors(async () => {
    const { id } = await params;
    return jsonResponse(await getGalleryItem(id));
  });
}

async function update(
  request: Request,
  { params }: RouteParams,
  partial: boolean,
): Promise<Response> {
  return withAdmin(async () => {
    const { id } = await params;
    if (
      request.headers
        .get("content-type")
        ?.toLowerCase()
        .startsWith("multipart/form-data")
    ) {
      const { image, fields } = await readImageUploadForm(request);
      return jsonResponse(await updateGalleryItemWithImage(id, image, fields));
    }

    const body = await readJsonObject(request);
    return jsonResponse(await updateGalleryItem(id, body, partial));
  });
}

export async function PATCH(
  request: Request,
  context: RouteParams,
): Promise<Response> {
  return update(request, context, true);
}

export async function PUT(
  request: Request,
  context: RouteParams,
): Promise<Response> {
  return update(request, context, false);
}

export async function DELETE(
  _request: Request,
  { params }: RouteParams,
): Promise<Response> {
  return withAdmin(async () => {
    const { id } = await params;
    return jsonResponse(await deleteGalleryItem(id));
  });
}

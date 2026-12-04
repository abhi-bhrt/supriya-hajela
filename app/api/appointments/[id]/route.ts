import {
  deleteAppointment,
  getAppointment,
} from "@/controllers/appointment.controller";
import {
  jsonResponse,
  withAdmin,
} from "@/lib/api";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(
  _request: Request,
  { params }: RouteParams,
): Promise<Response> {
  return withAdmin(async () => {
    const { id } = await params;
    return jsonResponse(await getAppointment(id));
  });
}

export async function DELETE(
  _request: Request,
  { params }: RouteParams,
): Promise<Response> {
  return withAdmin(async () => {
    const { id } = await params;
    return jsonResponse(await deleteAppointment(id));
  });
}

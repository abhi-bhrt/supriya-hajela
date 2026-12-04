import {
  createAppointment,
  listAppointments,
} from "@/controllers/appointment.controller";
import {
  jsonResponse,
  readJsonObject,
  withAdmin,
  withApiErrors,
} from "@/lib/api";

export async function GET(): Promise<Response> {
  return withAdmin(async () => jsonResponse(await listAppointments()));
}

export async function POST(request: Request): Promise<Response> {
  return withApiErrors(async () => {
    const body = await readJsonObject(request);
    const appointment = await createAppointment(body);
    return jsonResponse(appointment, 201);
  });
}

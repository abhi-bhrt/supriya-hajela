import "server-only";

import Appointment, {
  type AppointmentFields,
} from "@/models/appointment.model";
import {
  ApiError,
  assertAllowedFields,
  optionalString,
  requiredDate,
  requiredString,
  validateDocumentId,
} from "@/lib/api";
import { connectToDatabase } from "@/lib/db";

const appointmentFields = [
  "name",
  "phone",
  "email",
  "date",
  "type",
  "message",
] as const;
const appointmentTypes: readonly AppointmentFields["type"][] = [
  "ivf",
  "iui",
  "consultation",
  "followup",
];

function isAppointmentType(value: string): value is AppointmentFields["type"] {
  return appointmentTypes.some((type) => type === value);
}

function parseAppointmentFields(
  body: Record<string, unknown>,
): AppointmentFields {
  assertAllowedFields(body, appointmentFields);

  const type = requiredString(body, "type");
  if (!isAppointmentType(type)) {
    throw new ApiError("type must be a supported appointment type.", 400);
  }

  const fields: AppointmentFields = {
    name: requiredString(body, "name"),
    phone: requiredString(body, "phone"),
    email: requiredString(body, "email"),
    date: requiredDate(body, "date"),
    type,
  };

  const message = optionalString(body, "message");
  if (message !== undefined) {
    fields.message = message;
  }

  return fields;
}

export async function listAppointments() {
  await connectToDatabase();
  return Appointment.find().sort({ date: 1 }).lean();
}

export async function createAppointment(
  body: Record<string, unknown>,
) {
  await connectToDatabase();
  return Appointment.create(parseAppointmentFields(body));
}

export async function getAppointment(id: string) {
  await connectToDatabase();
  const appointment = await Appointment.findById(
    validateDocumentId(id),
  ).lean();

  if (!appointment) {
    throw new ApiError("Appointment not found.", 404);
  }

  return appointment;
}

export async function deleteAppointment(id: string) {
  await connectToDatabase();
  const appointment = await Appointment.findByIdAndDelete(
    validateDocumentId(id),
  ).lean();

  if (!appointment) {
    throw new ApiError("Appointment not found.", 404);
  }

  return { message: "Appointment deleted." };
}

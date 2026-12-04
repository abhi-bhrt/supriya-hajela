import "server-only";

import mongoose, { Schema, type Model } from "mongoose";

export interface AppointmentFields {
  name: string;
  phone: string;
  email: string;
  date: Date;
  type: "ivf" | "iui" | "consultation" | "followup";
  message?: string;
}

const appointmentSchema = new Schema<AppointmentFields>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
      validate: {
        validator: (value: Date) =>
          value.getTime() >= new Date().setHours(0, 0, 0, 0),
        message: "appointment date must be today or in the future",
      },
    },
    type: {
      type: String,
      required: true,
      enum: ["ivf", "iui", "consultation", "followup"],
    },
    message: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

const Appointment =
  (mongoose.models.appointment as Model<AppointmentFields> | undefined) ??
  mongoose.model<AppointmentFields>("appointment", appointmentSchema);

export default Appointment;

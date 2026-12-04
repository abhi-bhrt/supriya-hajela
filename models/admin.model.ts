import "server-only";

import bcrypt from "bcryptjs";
import mongoose, {
  Schema,
  type HydratedDocument,
  type Model,
} from "mongoose";

interface Admin {
  username: string;
  password: string;
  role: "admin";
}

interface AdminMethods {
  verifyPassword(password: string): Promise<boolean>;
}

type AdminModel = Model<Admin, object, AdminMethods>;

const adminSchema = new Schema<Admin, AdminModel, AdminMethods>(
  {
    username: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin"],
      default: "admin",
    },
  },
  { timestamps: true },
);

adminSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

adminSchema.method(
  "verifyPassword",
  async function (
    this: HydratedDocument<Admin>,
    password: string,
  ): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  },
);

const Admin =
  (mongoose.models.admin as AdminModel | undefined) ??
  mongoose.model<Admin, AdminModel>("admin", adminSchema);

export default Admin;

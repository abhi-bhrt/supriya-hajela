import "server-only";

import Admin from "@/models/admin.model";
import { connectToDatabase } from "@/lib/db";

export async function authenticateAdmin(
  username: string,
  password: string,
): Promise<string | null> {
  await connectToDatabase();

  const admin = await Admin.findOne({ username: username.trim().toLowerCase() });
  if (!admin || !(await admin.verifyPassword(password))) {
    return null;
  }

  return admin.username;
}

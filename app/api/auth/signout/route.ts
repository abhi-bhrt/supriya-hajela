import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE } from "@/lib/admin-session";
import { jsonResponse } from "@/lib/api";

export async function POST(): Promise<Response> {
  (await cookies()).delete(ADMIN_SESSION_COOKIE);
  return jsonResponse({ message: "Signed out." });
}

import { jsonResponse } from "@/lib/api";

export async function POST(): Promise<Response> {
  return jsonResponse(
    { error: "Admin signup is disabled. The admin account is provisioned in the database." },
    403,
  );
}

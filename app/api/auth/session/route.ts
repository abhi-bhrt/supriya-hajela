import { isAdminSignedIn } from "@/lib/admin-session";
import { jsonResponse, withApiErrors } from "@/lib/api";

export async function GET(): Promise<Response> {
  return withApiErrors(async () =>
    jsonResponse({ authenticated: await isAdminSignedIn() }),
  );
}

import { cookies } from "next/headers";
import { authenticateAdmin } from "@/controllers/auth.controller";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  createAdminSessionToken,
} from "@/lib/admin-session";
import {
  ApiError,
  assertAllowedFields,
  jsonResponse,
  readJsonObject,
  requiredString,
  withApiErrors,
} from "@/lib/api";

export async function POST(request: Request): Promise<Response> {
  return withApiErrors(async () => {
    const body = await readJsonObject(request);
    assertAllowedFields(body, ["username", "password"]);

    const username = requiredString(body, "username");
    const password = requiredString(body, "password");
    if (username.length > 128 || password.length > 1024) {
      throw new ApiError("Invalid username or password.", 400);
    }

    const authenticatedUsername = await authenticateAdmin(username, password);
    if (!authenticatedUsername) {
      return jsonResponse({ error: "Invalid username or password." }, 401);
    }

    const token = createAdminSessionToken(authenticatedUsername);
    (await cookies()).set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_SESSION_MAX_AGE,
    });

    return jsonResponse({ message: "Signed in." });
  });
}

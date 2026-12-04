import mongoose from "mongoose";
import { isAdminSignedIn } from "@/lib/admin-session";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function jsonResponse(data: unknown, status = 200): Response {
  return Response.json(data, { status });
}

export async function readJsonObject(
  request: Request,
): Promise<Record<string, unknown>> {
  let value: unknown;

  try {
    value = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new ApiError("Request body must be valid JSON.", 400);
    }

    throw error;
  }

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new ApiError("Request body must be a JSON object.", 400);
  }

  return value as Record<string, unknown>;
}

export function assertAllowedFields(
  body: Record<string, unknown>,
  allowedFields: readonly string[],
): void {
  const unknownField = Object.keys(body).find(
    (field) => !allowedFields.includes(field),
  );

  if (unknownField) {
    throw new ApiError(`Unknown field: ${unknownField}.`, 400);
  }
}

export function requiredString(
  body: Record<string, unknown>,
  field: string,
): string {
  const value = body[field];

  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ApiError(`${field} must be a non-empty string.`, 400);
  }

  return value;
}

export function optionalString(
  body: Record<string, unknown>,
  field: string,
): string | undefined {
  if (!Object.hasOwn(body, field)) {
    return undefined;
  }

  const value = body[field];
  if (typeof value !== "string") {
    throw new ApiError(`${field} must be a string.`, 400);
  }

  return value;
}

export function requiredDate(
  body: Record<string, unknown>,
  field: string,
): Date {
  const value = body[field];

  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ApiError(`${field} must be a valid date string.`, 400);
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new ApiError(`${field} must be a valid date string.`, 400);
  }

  return parsedDate;
}

export function validateDocumentId(id: string): string {
  if (!/^[\da-f]{24}$/i.test(id)) {
    throw new ApiError("Invalid resource ID.", 400);
  }

  return id;
}

export async function withApiErrors(
  handler: () => Promise<Response>,
): Promise<Response> {
  try {
    return await handler();
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonResponse({ error: error.message }, error.status);
    }

    if (
      error instanceof mongoose.Error.ValidationError ||
      error instanceof mongoose.Error.CastError
    ) {
      return jsonResponse({ error: "The submitted data is invalid." }, 400);
    }

    if (
      error instanceof Error &&
      "code" in error &&
      error.code === 11000
    ) {
      return jsonResponse({ error: "A matching resource already exists." }, 409);
    }

    console.error("API request failed:", error);
    return jsonResponse({ error: "Internal server error." }, 500);
  }
}

export function withAdmin(
  handler: () => Promise<Response>,
): Promise<Response> {
  return withApiErrors(async () => {
    if (!(await isAdminSignedIn())) {
      return jsonResponse({ error: "Authentication required." }, 401);
    }

    return handler();
  });
}

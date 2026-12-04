import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "admin_session";
export const ADMIN_SESSION_MAX_AGE = 7 * 24 * 60 * 60;

interface AdminSessionPayload {
  username: string;
  expiresAt: number;
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be set to a value of at least 32 bytes.",
    );
  }

  return secret;
}

export function createAdminSessionToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      username,
      expiresAt: Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE,
    } satisfies AdminSessionPayload),
  ).toString("base64url");
  const signature = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

function isSessionPayload(value: unknown): value is AdminSessionPayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const payload = value as Record<string, unknown>;
  return (
    typeof payload.username === "string" &&
    typeof payload.expiresAt === "number" &&
    payload.expiresAt > Math.floor(Date.now() / 1000)
  );
}

export function verifyAdminSessionToken(token: string): boolean {
  if (token.length > 4096) {
    return false;
  }

  const [payload, encodedSignature, ...extraParts] = token.split(".");
  if (!payload || !encodedSignature || extraParts.length > 0) {
    return false;
  }

  const expectedSignature = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest();
  const receivedSignature = Buffer.from(encodedSignature, "base64url");

  if (
    receivedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(receivedSignature, expectedSignature)
  ) {
    return false;
  }

  let parsedPayload: unknown;
  try {
    parsedPayload = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return false;
    }

    throw error;
  }

  return isSessionPayload(parsedPayload);
}

export async function isAdminSignedIn(): Promise<boolean> {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  return token ? verifyAdminSessionToken(token) : false;
}

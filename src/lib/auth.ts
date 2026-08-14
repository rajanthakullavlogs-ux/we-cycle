import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const JWT_SECRET_STRING =
  process.env.JWT_SECRET || "we-cycle-production-secure-jwt-secret-key-2026";
const JWT_SECRET = new TextEncoder().encode(JWT_SECRET_STRING);

export async function createToken(payload: { id: string; username: string }) {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string) {
  try {
    const verified = await jwtVerify(token, JWT_SECRET);
    return verified.payload as { id: string; username: string };
  } catch {
    return null;
  }
}

/**
 * Server-side authentication check helper for API routes.
 * Returns the decoded token payload if valid admin, or null.
 */
export async function getAdminSession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token")?.value;

    if (!token) return null;

    return await verifyToken(token);
  } catch {
    return null;
  }
}

/**
 * Enforces admin authentication for API handlers.
 * Returns a 401 Unauthorized response if not authenticated.
 */
export async function requireAdminApi() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized: Admin authentication required" },
      { status: 401 }
    );
  }
  return null; // Null means authorized
}

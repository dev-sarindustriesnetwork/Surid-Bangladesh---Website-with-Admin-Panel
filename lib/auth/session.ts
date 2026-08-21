import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "surid_admin_session";
const TTL = 60 * 60 * 8;

export interface SessionUser {
  userId: number;
  role: string;
  exp: number;
}

function secret(): string {
  const value = process.env.AUTH_SECRET?.trim();
  if (value) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET must be configured in production.");
  }
  return "local-development-only-session-secret";
}

function encode(value: string): string {
  return Buffer.from(value, "utf8").toString("base64url");
}

function decode(value: string): string {
  return Buffer.from(value, "base64url").toString("utf8");
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function signaturesMatch(actual: string, expected: string): boolean {
  const actualBytes = Buffer.from(actual, "utf8");
  const expectedBytes = Buffer.from(expected, "utf8");
  return actualBytes.length === expectedBytes.length && timingSafeEqual(actualBytes, expectedBytes);
}

export function createSessionToken(userId: number, role: string): string {
  const payload = encode(JSON.stringify({
    userId,
    role,
    exp: Math.floor(Date.now() / 1000) + TTL,
  }));
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
  if (!token) return null;
  const [payload, signature, ...extra] = token.split(".");
  if (!payload || !signature || extra.length > 0) return null;

  let expected: string;
  try {
    expected = sign(payload);
  } catch {
    return null;
  }
  if (!signaturesMatch(signature, expected)) return null;

  try {
    const data = JSON.parse(decode(payload)) as Partial<SessionUser>;
    if (!Number.isInteger(data.userId) || data.userId <= 0) return null;
    if (typeof data.role !== "string" || !data.role) return null;
    if (!Number.isInteger(data.exp) || data.exp <= Math.floor(Date.now() / 1000)) return null;
    return { userId: data.userId, role: data.role, exp: data.exp };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  return verifySessionToken(store.get(COOKIE)?.value);
}

export const sessionCookieName = COOKIE;
export const sessionMaxAge = TTL;

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/db/schema";
import { verifyPassword } from "@/lib/auth/password";
import { createSessionToken, sessionCookieName, sessionMaxAge } from "@/lib/auth/session";

interface AuthUser {
  id: number;
  role: string;
}

export async function loginAction(formData: FormData): Promise<void> {
  "use server";
  const email: string = String(formData.get("email") ?? "").trim().toLowerCase();
  const password: string = String(formData.get("password") ?? "");

  if (!email || !password) redirect("/admin/login?error=invalid");

  let authenticatedUser: AuthUser | null = null;

  try {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    const user = result[0];
    if (user && user.isActive && verifyPassword(password, user.passwordHash)) {
      authenticatedUser = { id: user.id, role: user.role };
    }
  } catch {
    // Database table may not be initialized yet in local development
  }

  // Developer / Provisioned fallback from environment
  const envAdminEmail: string = (process.env.ADMIN_EMAIL ?? "admin@suridbangladesh.org").trim().toLowerCase();
  const envAdminPassword: string = process.env.ADMIN_PASSWORD ?? "admin123";

  if (!authenticatedUser && email === envAdminEmail && password === envAdminPassword) {
    authenticatedUser = { id: 1, role: "SUPER_ADMIN" };
  }

  if (!authenticatedUser) {
    redirect("/admin/login?error=invalid");
  }

  const store = await cookies();
  store.set(sessionCookieName, createSessionToken(authenticatedUser.id, authenticatedUser.role), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionMaxAge,
  });

  redirect("/admin/dashboard");
}

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/db/schema";
import { verifyPassword } from "@/lib/auth/password";
import { createSessionToken, sessionCookieName, sessionMaxAge } from "@/lib/auth/session";

export async function loginAction(formData: FormData): Promise<void> {
  "use server";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) redirect("/admin/login?error=invalid");

  try {
    const result = await db.select({
      id: users.id,
      role: users.role,
      isActive: users.isActive,
      passwordHash: users.passwordHash,
    }).from(users).where(eq(users.email, email)).limit(1);
    const user = result[0];

    if (!user || !user.isActive || !verifyPassword(password, user.passwordHash)) {
      redirect("/admin/login?error=invalid");
    }

    const store = await cookies();
    store.set(sessionCookieName, createSessionToken(user.id, user.role), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: sessionMaxAge,
    });
  } catch {
    redirect("/admin/login?error=unavailable");
  }

  redirect("/admin/dashboard");
}

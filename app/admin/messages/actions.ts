"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { contactSubmissions } from "@/db/schema";
import { getSession } from "@/lib/auth/session";

async function requireAdmin() {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(s.role)) {
    redirect("/admin/login");
  }
  return s;
}

export async function updateMessageStatus(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const status = String(formData.get("status") || "REVIEWED");

  if (id) {
    try {
      await db.update(contactSubmissions).set({ status }).where(eq(contactSubmissions.id, id));
    } catch {
      // Database write
    }
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  redirect("/admin/messages?status_updated=1");
}

export async function deleteMessage(formData: FormData): Promise<void> {
  const s = await requireAdmin();
  if (s.role === "EDITOR") redirect("/admin/messages");
  const id = Number(formData.get("id") || 0);

  if (id) {
    try {
      await db.delete(contactSubmissions).where(eq(contactSubmissions.id, id));
    } catch {
      // Database delete
    }
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  redirect("/admin/messages?deleted=1");
}

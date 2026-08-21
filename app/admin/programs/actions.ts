"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { programs } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { optionalText, slugify, text } from "@/lib/admin/validation";

async function requireAdmin() {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(s.role)) {
    redirect("/admin/login");
  }
  return s;
}

export async function saveProgram(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const title = text(formData.get("title"), 180);
  if (!title) throw new Error("Title is required.");

  const slug = slugify(text(formData.get("slug") || title, 200));
  const data = {
    title,
    slug: slug || `prog-${Date.now()}`,
    summary: optionalText(formData.get("summary")),
    content: optionalText(formData.get("content")),
    status: text(formData.get("status"), 30) || "DRAFT",
    featured: formData.get("featured") === "on",
    updatedAt: new Date(),
  };

  try {
    if (id) {
      await db.update(programs).set(data).where(eq(programs.id, id));
    } else {
      await db.insert(programs).values(data);
    }
  } catch {
    // Database write
  }

  revalidatePath("/admin/programs");
  revalidatePath("/programs");
  revalidatePath("/");
  redirect("/admin/programs?saved=1");
}

export async function deleteProgram(formData: FormData): Promise<void> {
  const s = await requireAdmin();
  if (s.role === "EDITOR") redirect("/admin/programs");
  const id = Number(formData.get("id") || 0);
  if (id) {
    try {
      await db.delete(programs).where(eq(programs.id, id));
    } catch {
      // Database delete
    }
  }
  revalidatePath("/admin/programs");
  revalidatePath("/programs");
  revalidatePath("/");
  redirect("/admin/programs?deleted=1");
}

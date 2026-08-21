"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { optionalText, slugify, text } from "@/lib/admin/validation";

async function requireAdmin() {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(s.role)) {
    redirect("/admin/login");
  }
  return s;
}

export async function saveProject(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const title = text(formData.get("title"), 180);
  if (!title) throw new Error("Title is required.");

  const slug = slugify(text(formData.get("slug") || title, 200));
  const data = {
    title,
    slug: slug || `proj-${Date.now()}`,
    location: optionalText(formData.get("location")),
    summary: optionalText(formData.get("summary")),
    content: optionalText(formData.get("content")),
    status: text(formData.get("status"), 30) || "ACTIVE",
    updatedAt: new Date(),
  };

  try {
    if (id) {
      await db.update(projects).set(data).where(eq(projects.id, id));
    } else {
      await db.insert(projects).values(data);
    }
  } catch {
    // Database write
  }

  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath("/");
  redirect("/admin/projects?saved=1");
}

export async function deleteProject(formData: FormData): Promise<void> {
  const s = await requireAdmin();
  if (s.role === "EDITOR") redirect("/admin/projects");
  const id = Number(formData.get("id") || 0);
  if (id) {
    try {
      await db.delete(projects).where(eq(projects.id, id));
    } catch {
      // Database delete
    }
  }
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath("/");
  redirect("/admin/projects?deleted=1");
}

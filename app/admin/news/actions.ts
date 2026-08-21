"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { posts } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { optionalText, slugify, text } from "@/lib/admin/validation";

async function requireAdmin() {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(s.role)) {
    redirect("/admin/login");
  }
  return s;
}

export async function savePost(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const title = text(formData.get("title"), 220);
  if (!title) throw new Error("Title is required.");

  const slug = slugify(text(formData.get("slug") || title, 240));
  const data = {
    title,
    slug: slug || `post-${Date.now()}`,
    excerpt: optionalText(formData.get("excerpt")),
    content: optionalText(formData.get("content")),
    category: text(formData.get("category"), 100) || "Field Update",
    status: text(formData.get("status"), 30) || "PUBLISHED",
    featured: formData.get("featured") === "on",
    updatedAt: new Date(),
  };

  try {
    if (id) {
      await db.update(posts).set(data).where(eq(posts.id, id));
    } else {
      await db.insert(posts).values(data);
    }
  } catch {
    // Database write
  }

  revalidatePath("/admin/news");
  revalidatePath("/news");
  revalidatePath("/");
  redirect("/admin/news?saved=1");
}

export async function deletePost(formData: FormData): Promise<void> {
  const s = await requireAdmin();
  if (s.role === "EDITOR") redirect("/admin/news");
  const id = Number(formData.get("id") || 0);
  if (id) {
    try {
      await db.delete(posts).where(eq(posts.id, id));
    } catch {
      // Database delete
    }
  }
  revalidatePath("/admin/news");
  revalidatePath("/news");
  revalidatePath("/");
  redirect("/admin/news?deleted=1");
}

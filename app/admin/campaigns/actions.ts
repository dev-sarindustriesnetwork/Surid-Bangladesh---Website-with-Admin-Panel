"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { campaigns } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { money, optionalText, slugify, text } from "@/lib/admin/validation";

async function requireAdmin() {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(s.role)) {
    redirect("/admin/login");
  }
  return s;
}

export async function saveCampaign(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const title = text(formData.get("title"), 180);
  if (!title) throw new Error("Title is required.");

  const slug = slugify(text(formData.get("slug") || title, 200));
  const data = {
    title,
    slug: slug || `camp-${Date.now()}`,
    summary: optionalText(formData.get("summary")),
    goal: String(money(formData.get("goal")) || "0.00"),
    raised: String(money(formData.get("raised")) || "0.00"),
    currency: text(formData.get("currency"), 8) || "BDT",
    status: text(formData.get("status"), 30) || "ACTIVE",
    updatedAt: new Date(),
  };

  try {
    if (id) {
      await db.update(campaigns).set(data).where(eq(campaigns.id, id));
    } else {
      await db.insert(campaigns).values(data);
    }
  } catch {
    // Database write
  }

  revalidatePath("/admin/campaigns");
  revalidatePath("/campaigns");
  revalidatePath("/");
  redirect("/admin/campaigns?saved=1");
}

export async function deleteCampaign(formData: FormData): Promise<void> {
  const s = await requireAdmin();
  if (s.role === "EDITOR") redirect("/admin/campaigns");
  const id = Number(formData.get("id") || 0);
  if (id) {
    try {
      await db.delete(campaigns).where(eq(campaigns.id, id));
    } catch {
      // Database delete
    }
  }
  revalidatePath("/admin/campaigns");
  revalidatePath("/campaigns");
  revalidatePath("/");
  redirect("/admin/campaigns?deleted=1");
}

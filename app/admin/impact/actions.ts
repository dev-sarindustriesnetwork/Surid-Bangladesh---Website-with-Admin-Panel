"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { impactMetrics } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { optionalText, text } from "@/lib/admin/validation";

async function requireAdmin() {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(s.role)) {
    redirect("/admin/login");
  }
  return s;
}

export async function saveImpactMetric(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const label = text(formData.get("label"), 160);
  const value = text(formData.get("value"), 80);
  if (!label || !value) throw new Error("Label and Value are required.");

  const data = {
    label,
    value,
    unit: optionalText(formData.get("unit")),
    period: optionalText(formData.get("period")),
    source: optionalText(formData.get("source")),
    verified: formData.get("verified") === "on",
  };

  try {
    if (id) {
      await db.update(impactMetrics).set(data).where(eq(impactMetrics.id, id));
    } else {
      await db.insert(impactMetrics).values(data);
    }
  } catch {
    // Database write
  }

  revalidatePath("/admin/impact");
  revalidatePath("/impact");
  revalidatePath("/");
  redirect("/admin/impact?saved=1");
}

export async function deleteImpactMetric(formData: FormData): Promise<void> {
  const s = await requireAdmin();
  if (s.role === "EDITOR") redirect("/admin/impact");
  const id = Number(formData.get("id") || 0);
  if (id) {
    try {
      await db.delete(impactMetrics).where(eq(impactMetrics.id, id));
    } catch {
      // Database delete
    }
  }
  revalidatePath("/admin/impact");
  revalidatePath("/impact");
  revalidatePath("/");
  redirect("/admin/impact?deleted=1");
}

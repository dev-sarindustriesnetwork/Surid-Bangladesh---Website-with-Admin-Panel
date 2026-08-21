"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { paymentSettings } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { text } from "@/lib/admin/validation";

export async function savePaymentSetting(formData: FormData): Promise<void> {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN"].includes(s.role)) {
    redirect("/admin/login");
  }

  const method = text(formData.get("method"), 50);
  const values = {
    method,
    enabled: formData.get("enabled") === "on",
    accountName: text(formData.get("accountName"), 190) || null,
    accountNumber: text(formData.get("accountNumber"), 80) || null,
    bankName: text(formData.get("bankName"), 190) || null,
    instructions: text(formData.get("instructions"), 5000) || null,
  };

  try {
    const existing = await db
      .select()
      .from(paymentSettings)
      .where(eq(paymentSettings.method, method))
      .limit(1);
    if (existing[0]) {
      await db.update(paymentSettings).set(values).where(eq(paymentSettings.method, method));
    } else {
      await db.insert(paymentSettings).values(values);
    }
  } catch {
    // Database write
  }

  revalidatePath("/admin/payment-settings");
  revalidatePath("/donate");
  redirect("/admin/payment-settings?saved=1");
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { verifyDonation, rejectDonation } from "@/lib/payments/status";

async function requireFinanceAdmin() {
  const s = await getSession();
  if (!s || !["SUPER_ADMIN", "ADMIN", "FINANCE"].includes(s.role)) {
    redirect("/admin/login");
  }
  return s;
}

export async function verifyAction(formData: FormData): Promise<void> {
  const s = await requireFinanceAdmin();
  const id = Number(formData.get("id"));
  if (id) {
    try {
      await verifyDonation(id, s.userId, "Verified from SURID Finance CMS.");
    } catch {
      // Database write
    }
  }
  revalidatePath("/admin/donations");
  revalidatePath("/admin/dashboard");
  revalidatePath("/donation-status");
  redirect("/admin/donations?verified=1");
}

export async function rejectAction(formData: FormData): Promise<void> {
  const s = await requireFinanceAdmin();
  const id = Number(formData.get("id"));
  const reason = String(formData.get("reason") || "Rejected during finance audit.");
  if (id) {
    try {
      await rejectDonation(id, s.userId, reason);
    } catch {
      // Database write
    }
  }
  revalidatePath("/admin/donations");
  revalidatePath("/admin/dashboard");
  revalidatePath("/donation-status");
  redirect("/admin/donations?rejected=1");
}

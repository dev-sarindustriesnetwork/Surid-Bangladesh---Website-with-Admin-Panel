"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { verifyDonation, rejectDonation } from "@/lib/payments/status";

async function requireFinanceAdmin() {
  const session = await getSession();
  if (!session || !["SUPER_ADMIN", "ADMIN", "FINANCE"].includes(session.role)) {
    redirect("/admin/login");
  }
  return session;
}

function donationPaths() {
  revalidatePath("/admin/donations");
  revalidatePath("/admin/dashboard");
  revalidatePath("/donation-status");
}

export async function verifyAction(formData: FormData): Promise<void> {
  const session = await requireFinanceAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) throw new Error("Invalid donation id.");

  await verifyDonation(id, session.userId, "Verified from SURID Finance CMS.");
  donationPaths();
  redirect("/admin/donations?verified=1");
}

export async function rejectAction(formData: FormData): Promise<void> {
  const session = await requireFinanceAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) throw new Error("Invalid donation id.");

  const reason = String(formData.get("reason") || "Rejected during finance audit.").trim().slice(0, 2000);
  await rejectDonation(id, session.userId, reason || "Rejected during finance audit.");
  donationPaths();
  redirect("/admin/donations?rejected=1");
}

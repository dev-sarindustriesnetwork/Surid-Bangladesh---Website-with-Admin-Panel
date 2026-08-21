"use server";

import { redirect } from "next/navigation";
import { createManualDonation } from "@/lib/payments/donations";
import { money, text } from "@/lib/admin/validation";

export async function createManualDonationAction(formData: FormData) {
  const result = await createManualDonation({
    amount: money(formData.get("amount")),
    donorName: text(formData.get("donorName"), 160),
    donorEmail: text(formData.get("donorEmail"), 190),
    donorPhone: text(formData.get("donorPhone"), 50),
    paymentMethod: text(formData.get("paymentMethod"), 50),
    transactionId: text(formData.get("transactionId"), 190),
    senderAccount: text(formData.get("senderAccount"), 80),
    proofFile: text(formData.get("proofFile"), 500),
  });
  redirect(`/donation-status?reference=${encodeURIComponent(result.reference)}`);
}

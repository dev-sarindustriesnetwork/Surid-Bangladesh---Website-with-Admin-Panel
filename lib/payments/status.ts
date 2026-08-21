import "server-only";
import { db } from "@/lib/db";
import { donations, paymentAuditLogs } from "@/db/schema";
import { eq } from "drizzle-orm";
import { receiptNumber } from "./reference";

export async function verifyDonation(id: number, reviewerId: number, notes?: string) {
  const rows = await db.select().from(donations).where(eq(donations.id, id)).limit(1);
  const donation = rows[0];
  if (!donation) throw new Error("Donation not found.");
  if (donation.status === "VERIFIED") return;
  const receipt = donation.receiptNumber || receiptNumber();
  await db.update(donations).set({
    status: "VERIFIED", verifiedBy: reviewerId, verifiedAt: new Date(),
    receiptNumber: receipt, receiptIssuedAt: new Date(), adminNotes: notes || donation.adminNotes,
  }).where(eq(donations.id, id));
  await db.insert(paymentAuditLogs).values({
    donationId: id, action: "PAYMENT_VERIFIED", previousStatus: donation.status,
    newStatus: "VERIFIED", previousAmount: donation.amount, newAmount: donation.amount,
    performedBy: reviewerId, notes: notes || "Verified by finance.",
  });
}
export async function rejectDonation(id: number, reviewerId: number, reason: string) {
  const rows = await db.select().from(donations).where(eq(donations.id, id)).limit(1);
  const donation = rows[0];
  if (!donation) throw new Error("Donation not found.");
  await db.update(donations).set({
    status: "REJECTED", verifiedBy: reviewerId, verifiedAt: new Date(), rejectionReason: reason,
  }).where(eq(donations.id, id));
  await db.insert(paymentAuditLogs).values({
    donationId: id, action: "PAYMENT_REJECTED", previousStatus: donation.status,
    newStatus: "REJECTED", performedBy: reviewerId, notes: reason,
  });
}

import "server-only";
import { db } from "@/lib/db";
import { donations, paymentTransactions, paymentAuditLogs } from "@/db/schema";
import { donationReference } from "./reference";

export async function createManualDonation(input: {
  donorName: string; donorEmail?: string; donorPhone?: string; amount: string;
  paymentMethod: string; transactionId?: string; senderAccount?: string; proofFile?: string;
}) {
  const reference = donationReference();
  const inserted = await db.insert(donations).values({
    donationReference: reference, donorName: input.donorName,
    donorEmail: input.donorEmail || null, donorPhone: input.donorPhone || null,
    amount: input.amount, currency: "BDT", paymentMethod: input.paymentMethod,
    paymentChannel: "MANUAL", transactionId: input.transactionId || null,
    senderAccount: input.senderAccount || null, proofFile: input.proofFile || null,
    status: "SUBMITTED",
  });
  const donationId = Number(inserted[0].insertId);
  await db.insert(paymentTransactions).values({
    donationId, provider: "MANUAL", method: input.paymentMethod, channel: "MANUAL",
    requestedAmount: input.amount, currency: "BDT", status: "SUBMITTED",
  });
  await db.insert(paymentAuditLogs).values({
    donationId, action: "PAYMENT_SUBMITTED", newStatus: "SUBMITTED",
    newAmount: input.amount, notes: "Manual payment submitted.",
  });
  return { donationId, reference };
}

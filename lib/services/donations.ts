import { db } from "@/lib/db";
import { donations as donationsTable, paymentAuditLogs } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import type { DonationItem } from "@/types";

export class DonationsService {
  static async getAll(): Promise<DonationItem[]> {
    try {
      const rows = await db
        .select()
        .from(donationsTable)
        .orderBy(desc(donationsTable.createdAt));

      return rows.map((r) => ({
        id: r.id,
        campaignId: r.campaignId,
        donationReference: r.donationReference,
        donorName: r.donorName,
        donorEmail: r.donorEmail,
        donorPhone: r.donorPhone,
        amount: r.amount,
        currency: r.currency,
        paymentMethod: r.paymentMethod,
        paymentChannel: r.paymentChannel,
        transactionRef: r.transactionRef,
        transactionId: r.transactionId,
        senderAccount: r.senderAccount,
        proofFile: r.proofFile,
        status: r.status,
        verifiedBy: r.verifiedBy,
        verifiedAt: r.verifiedAt,
        receiptNumber: r.receiptNumber,
        receiptIssuedAt: r.receiptIssuedAt,
        rejectionReason: r.rejectionReason,
        adminNotes: r.adminNotes,
        createdAt: r.createdAt,
      }));
    } catch {
      return [];
    }
  }

  static async getByReference(reference: string): Promise<DonationItem | null> {
    try {
      const rows = await db
        .select()
        .from(donationsTable)
        .where(eq(donationsTable.donationReference, reference));

      if (rows.length === 0) return null;
      const r = rows[0];
      return {
        id: r.id,
        campaignId: r.campaignId,
        donationReference: r.donationReference,
        donorName: r.donorName,
        donorEmail: r.donorEmail,
        donorPhone: r.donorPhone,
        amount: r.amount,
        currency: r.currency,
        paymentMethod: r.paymentMethod,
        paymentChannel: r.paymentChannel,
        transactionRef: r.transactionRef,
        transactionId: r.transactionId,
        senderAccount: r.senderAccount,
        proofFile: r.proofFile,
        status: r.status,
        verifiedBy: r.verifiedBy,
        verifiedAt: r.verifiedAt,
        receiptNumber: r.receiptNumber,
        receiptIssuedAt: r.receiptIssuedAt,
        rejectionReason: r.rejectionReason,
        adminNotes: r.adminNotes,
        createdAt: r.createdAt,
      };
    } catch {
      return null;
    }
  }

  static async verify(id: number, verifiedByUserId?: number): Promise<string> {
    const receiptNumber = `SURID-RCP-${new Date().getFullYear()}-${String(id).padStart(5, "0")}`;
    const now = new Date();

    await db
      .update(donationsTable)
      .set({
        status: "VERIFIED",
        receiptNumber,
        receiptIssuedAt: now,
        verifiedAt: now,
        verifiedBy: verifiedByUserId || null,
      })
      .where(eq(donationsTable.id, id));

    await db.insert(paymentAuditLogs).values({
      donationId: id,
      action: "ADMIN_VERIFY",
      previousStatus: "PENDING_VERIFICATION",
      newStatus: "VERIFIED",
      performedBy: verifiedByUserId || null,
      notes: `Verified manually by admin. Receipt ${receiptNumber} generated.`,
    });

    return receiptNumber;
  }

  static async reject(id: number, reason?: string, performedByUserId?: number): Promise<void> {
    await db
      .update(donationsTable)
      .set({
        status: "REJECTED",
        rejectionReason: reason || "Administrative verification rejected.",
      })
      .where(eq(donationsTable.id, id));

    await db.insert(paymentAuditLogs).values({
      donationId: id,
      action: "ADMIN_REJECT",
      previousStatus: "PENDING_VERIFICATION",
      newStatus: "REJECTED",
      performedBy: performedByUserId || null,
      notes: reason || "Manual admin rejection",
    });
  }
}

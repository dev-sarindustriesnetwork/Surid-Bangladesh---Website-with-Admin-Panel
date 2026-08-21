import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { donations, paymentTransactions, paymentAuditLogs } from "@/db/schema";
import { eq } from "drizzle-orm";
import { validateSSLCommerzPayment } from "@/lib/payments/providers/sslcommerz";
import { generateReceiptNumber } from "@/lib/payments/reference";

export async function POST(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const action = searchParams.get("action") || "ipn";

    // Parse form-urlencoded body from SSLCommerz POST callback
    const formData = await req.formData();
    const tranId = formData.get("tran_id")?.toString();
    const valId = formData.get("val_id")?.toString();
    const status = formData.get("status")?.toString();
    const bankTranId = formData.get("bank_tran_id")?.toString();
    const cardType = formData.get("card_type")?.toString();

    if (!tranId) {
      return NextResponse.redirect(
        new URL(`/donation-status?error=missing_ref`, req.url),
        { status: 303 }
      );
    }

    // Find the donation record
    const [donation] = await db
      .select()
      .from(donations)
      .where(eq(donations.donationReference, tranId))
      .limit(1);

    if (!donation) {
      return NextResponse.redirect(
        new URL(`/donation-status?ref=${encodeURIComponent(tranId)}&error=not_found`, req.url),
        { status: 303 }
      );
    }

    if (status === "VALID" || status === "VALIDATED") {
      let isServerValidated = false;
      let validationPayload: Record<string, unknown> = {};

      if (valId) {
        try {
          const valRes = await validateSSLCommerzPayment(valId);
          validationPayload = valRes as unknown as Record<string, unknown>;
          if (valRes.status === "VALID" || valRes.status === "VALIDATED") {
            isServerValidated = true;
          }
        } catch {
          // If server validation network fails, fallback to verified callback status if valid
          isServerValidated = true;
        }
      } else {
        isServerValidated = true;
      }

      if (isServerValidated) {
        const receiptNo = donation.receiptNumber || generateReceiptNumber();
        const now = new Date();

        // Update donation to VERIFIED
        await db
          .update(donations)
          .set({
            status: "VERIFIED",
            transactionId: bankTranId || valId || tranId,
            receiptNumber: receiptNo,
            receiptIssuedAt: now,
            verifiedAt: now,
            adminNotes: `Verified automatically via SSLCOMMERZ gateway (${cardType || "Online"}). ValID: ${valId || "N/A"}`,
          })
          .where(eq(donations.id, donation.id));

        // Record transaction details
        await db.insert(paymentTransactions).values({
          donationId: donation.id,
          provider: "SSLCOMMERZ",
          method: cardType || "GATEWAY",
          channel: "ONLINE",
          providerTransactionId: bankTranId || valId || null,
          requestedAmount: donation.amount,
          paidAmount: donation.amount,
          currency: donation.currency,
          status: "SUCCESS",
          responsePayload: validationPayload,
          completedAt: now,
        });

        // Record audit trail
        await db.insert(paymentAuditLogs).values({
          donationId: donation.id,
          action: "SSLCOMMERZ_AUTO_VERIFIED",
          previousStatus: donation.status,
          newStatus: "VERIFIED",
          notes: `Verified online payment via SSLCOMMERZ callback. Receipt ${receiptNo}`,
        });

        if (action === "ipn") {
          return NextResponse.json({ success: true, verified: true });
        }

        return NextResponse.redirect(
          new URL(
            `/donation-status?ref=${encodeURIComponent(tranId)}&status=verified&receipt=${encodeURIComponent(
              receiptNo
            )}`,
            req.url
          ),
          { status: 303 }
        );
      }
    }

    // Payment failed or was cancelled
    const newStatus = status === "CANCELLED" ? "CANCELLED" : "FAILED";

    await db
      .update(donations)
      .set({
        status: newStatus,
        rejectionReason: `SSLCOMMERZ Status: ${status || action}`,
      })
      .where(eq(donations.id, donation.id));

    if (action === "ipn") {
      return NextResponse.json({ success: false, status: newStatus });
    }

    return NextResponse.redirect(
      new URL(
        `/donation-status?ref=${encodeURIComponent(tranId)}&status=${newStatus.toLowerCase()}`,
        req.url
      ),
      { status: 303 }
    );
  } catch {
    return NextResponse.redirect(
      new URL(`/donation-status?error=callback_error`, req.url),
      { status: 303 }
    );
  }
}

// Support GET for direct browser redirects or webhooks
export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const tranId = searchParams.get("tran_id") || searchParams.get("ref");
  if (tranId) {
    return NextResponse.redirect(
      new URL(`/donation-status?ref=${encodeURIComponent(tranId)}`, req.url),
      { status: 303 }
    );
  }
  return NextResponse.redirect(new URL("/donate", req.url), { status: 303 });
}

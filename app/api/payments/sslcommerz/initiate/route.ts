import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { donations, paymentTransactions } from "@/db/schema";
import { initiateSSLCommerzPayment } from "@/lib/payments/providers/sslcommerz";
import { generateDonationReference } from "@/lib/payments/reference";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const amount = Number(body.amount);
    const donorName = (body.donorName || "Anonymous Supporter").trim();
    const donorEmail = (body.donorEmail || "").trim();
    const donorPhone = (body.donorPhone || "").trim();
    const campaignId = body.campaignId ? Number(body.campaignId) : null;
    const campaignTitle = body.campaignTitle || "SURID Bangladesh General Fund";

    if (!amount || isNaN(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid donation amount specified." },
        { status: 400 }
      );
    }

    const ref = generateDonationReference("ONL");

    // Create pending donation entry in DB
    const [donationResult] = await db.insert(donations).values({
      donationReference: ref,
      donorName,
      donorEmail,
      donorPhone,
      amount: amount.toFixed(2),
      currency: "BDT",
      paymentMethod: "SSLCOMMERZ",
      paymentChannel: "ONLINE_GATEWAY",
      campaignId,
      status: "PENDING_PAYMENT",
      adminNotes: `Initiated via SSLCOMMERZ online checkout. Campaign: ${campaignTitle}`,
    });

    const donationId = donationResult.insertId;

    // Get origin base URL
    const origin =
      req.nextUrl.origin ||
      process.env.APP_BASE_URL ||
      "http://localhost:3000";

    // Initiate SSLCommerz checkout session
    const sslRes = await initiateSSLCommerzPayment({
      donationReference: ref,
      amount,
      currency: "BDT",
      donorName,
      donorEmail: donorEmail || "donor@suridbangladesh.com",
      donorPhone: donorPhone || "01700000000",
      appBaseUrl: origin,
      campaignTitle,
    });

    if (sslRes.status !== "SUCCESS" || !sslRes.GatewayPageURL) {
      return NextResponse.json(
        {
          error:
            sslRes.failedreason ||
            "Failed to establish SSLCOMMERZ gateway session.",
        },
        { status: 502 }
      );
    }

    // Save initial transaction record
    await db.insert(paymentTransactions).values({
      donationId,
      provider: "SSLCOMMERZ",
      method: "GATEWAY",
      channel: "ONLINE",
      providerSessionId: sslRes.sessionkey || null,
      requestedAmount: amount.toFixed(2),
      currency: "BDT",
      status: "INITIATED",
      requestPayload: { donationReference: ref, amount, donorName, donorEmail },
      responsePayload: sslRes as unknown as Record<string, unknown>,
    });

    return NextResponse.json({
      success: true,
      donationReference: ref,
      gatewayUrl: sslRes.GatewayPageURL,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json(
      { error: `Payment gateway initiation failed: ${message}` },
      { status: 500 }
    );
  }
}

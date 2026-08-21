import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { donations } from "@/db/schema";
import { Page } from "@/components/Page";

interface DonationStatusProps {
  searchParams: Promise<{ reference?: string; ref?: string; status?: string; receipt?: string }>;
}

export default async function DonationStatus({ searchParams }: DonationStatusProps) {
  const p = await searchParams;
  const reference = String(p.reference || p.ref || "").trim();
  const callbackStatus = p.status;
  let d = null;

  if (reference) {
    try {
      const rows = await db
        .select()
        .from(donations)
        .where(eq(donations.donationReference, reference))
        .limit(1);
      d = rows[0] || null;
    } catch {
      // Database query fallback
    }
  }

  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">Financial Verification</span>
        <h1>Donation Status & Receipt Verification</h1>
        <p>
          Enter your unique donation reference number to verify transaction status, view official receipts, and audit contribution details.
        </p>
      </section>

      <div style={{ maxWidth: "780px", margin: "0 auto 80px", padding: "0 6vw" }}>
        <div className="card" style={{ padding: "36px" }}>
          {callbackStatus === "verified" && (
            <div
              style={{
                background: "var(--brand-primary-subtle)",
                color: "var(--brand-primary)",
                padding: "16px 20px",
                borderRadius: "var(--radius-md)",
                marginBottom: "24px",
                fontWeight: 700,
                fontSize: "15px",
              }}
            >
              🎉 Thank you! Your payment has been successfully processed and verified. Your audit receipt is below.
            </div>
          )}

          {callbackStatus === "failed" && (
            <div
              style={{
                background: "#fee2e2",
                color: "#991b1b",
                padding: "16px 20px",
                borderRadius: "var(--radius-md)",
                marginBottom: "24px",
                fontWeight: 700,
                fontSize: "15px",
              }}
            >
              ⚠️ Payment could not be completed or was declined by the gateway. You may try again or use direct manual transfer.
            </div>
          )}

          {callbackStatus === "cancelled" && (
            <div
              style={{
                background: "#fef3c7",
                color: "#92400e",
                padding: "16px 20px",
                borderRadius: "var(--radius-md)",
                marginBottom: "24px",
                fontWeight: 700,
                fontSize: "15px",
              }}
            >
              ℹ️ Payment transaction was cancelled.
            </div>
          )}

          <form method="get" className="form" style={{ display: "flex", gap: "12px", alignItems: "flex-end", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 280px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Donation Reference Code *
              </label>
              <input
                name="reference"
                defaultValue={reference}
                required
                placeholder="e.g. DON-20260819-XXXX"
                style={{ fontSize: "16px", fontWeight: 700 }}
              />
            </div>
            <button className="button button-secondary" type="submit" style={{ padding: "14px 28px" }}>
              Verify Status →
            </button>
          </form>

          {d && (
            <div
              style={{
                marginTop: "32px",
                padding: "28px",
                borderRadius: "var(--radius-lg)",
                background: "var(--brand-surface-glass)",
                border: "1px solid var(--brand-border)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--brand-border)", paddingBottom: "16px", marginBottom: "20px" }}>
                <div>
                  <span className="eyebrow" style={{ fontSize: "11px", margin: 0 }}>Reference Code</span>
                  <h3 style={{ margin: "4px 0 0", fontSize: "20px" }}>{d.donationReference}</h3>
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-pill)",
                    background:
                      d.status === "VERIFIED"
                        ? "var(--brand-primary-subtle)"
                        : d.status === "REJECTED" || d.status === "FAILED"
                        ? "#fee2e2"
                        : "#fef3c7",
                    color:
                      d.status === "VERIFIED"
                        ? "var(--brand-primary)"
                        : d.status === "REJECTED" || d.status === "FAILED"
                        ? "#991b1b"
                        : "#92400e",
                  }}
                >
                  ● {d.status}
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
                <div>
                  <span style={{ fontSize: "12px", color: "var(--brand-muted)", display: "block" }}>Donor Name</span>
                  <strong style={{ fontSize: "15px" }}>{d.donorName || "Anonymous Supporter"}</strong>
                </div>
                <div>
                  <span style={{ fontSize: "12px", color: "var(--brand-muted)", display: "block" }}>Contribution Amount</span>
                  <strong style={{ fontSize: "18px", color: "var(--brand-primary)" }}>৳{d.amount} {d.currency || "BDT"}</strong>
                </div>
                <div>
                  <span style={{ fontSize: "12px", color: "var(--brand-muted)", display: "block" }}>Payment Channel</span>
                  <strong style={{ fontSize: "15px" }}>{d.paymentMethod || "Direct Transfer"}</strong>
                </div>
                <div>
                  <span style={{ fontSize: "12px", color: "var(--brand-muted)", display: "block" }}>Transaction ID</span>
                  <strong style={{ fontSize: "15px" }}>{d.transactionId || d.transactionRef || "Pending Trx"}</strong>
                </div>
              </div>

              {d.receiptNumber && (
                <div
                  style={{
                    marginTop: "24px",
                    padding: "16px 20px",
                    background: "rgba(1, 81, 41, 0.08)",
                    border: "1px dashed var(--brand-primary)",
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", color: "var(--brand-primary)" }}>
                      Official Audit Receipt
                    </span>
                    <div style={{ fontWeight: 800, fontSize: "16px", color: "var(--brand-text)" }}>
                      {d.receiptNumber}
                    </div>
                  </div>
                  <span style={{ fontSize: "12px", color: "var(--brand-muted)" }}>
                    Verified & Recorded
                  </span>
                </div>
              )}
            </div>
          )}

          {reference && !d && (
            <div
              style={{
                marginTop: "28px",
                padding: "20px",
                borderRadius: "var(--radius-md)",
                background: "#fef3c7",
                border: "1px solid #f59e0b",
                color: "#92400e",
                fontWeight: 600,
              }}
            >
              ℹ️ No donation record matching reference &quot;{reference}&quot; was found. Please double-check your code or <Link href="/contact" style={{ color: "var(--brand-primary)", textDecoration: "underline" }}>contact our finance desk</Link>.
            </div>
          )}
        </div>
      </div>
    </Page>
  );
}

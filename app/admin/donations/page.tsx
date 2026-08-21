import { DonationsService } from "@/lib/services";
import { verifyAction, rejectAction } from "./actions";

interface DonationsPageProps {
  searchParams?: Promise<{ verified?: string; rejected?: string }>;
}

export default async function DonationsPage({ searchParams }: DonationsPageProps) {
  const params = await searchParams;
  const rows = await DonationsService.getAll();

  const totalVerifiedAmount = rows
    .filter((r) => r.status === "VERIFIED")
    .reduce((sum, r) => sum + parseFloat(r.amount || "0"), 0);

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">Finance & Audit / Donations</span>
          <h1>Donation Management & Verification</h1>
        </div>
      </div>

      {params?.verified === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Donation verified successfully! Official audit receipt generated and live status updated.
        </div>
      )}

      {params?.rejected === "1" && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Donation marked as rejected.
        </div>
      )}

      {/* Financial Summary Card */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "24px" }}>
        <div className="card" style={{ padding: "20px" }}>
          <span style={{ fontSize: "12px", color: "var(--brand-muted)", fontWeight: 700, textTransform: "uppercase" }}>Total Received</span>
          <h2 style={{ fontSize: "28px", color: "var(--brand-primary)", margin: "6px 0 0" }}>
            ৳{totalVerifiedAmount.toLocaleString()}
          </h2>
        </div>
        <div className="card" style={{ padding: "20px" }}>
          <span style={{ fontSize: "12px", color: "var(--brand-muted)", fontWeight: 700, textTransform: "uppercase" }}>Total Transactions</span>
          <h2 style={{ fontSize: "28px", margin: "6px 0 0" }}>{rows.length}</h2>
        </div>
        <div className="card" style={{ padding: "20px" }}>
          <span style={{ fontSize: "12px", color: "var(--brand-muted)", fontWeight: 700, textTransform: "uppercase" }}>Pending Audit</span>
          <h2 style={{ fontSize: "28px", color: "#92400e", margin: "6px 0 0" }}>
            {rows.filter((r) => r.status === "PENDING_PAYMENT" || r.status === "PENDING_VERIFICATION").length}
          </h2>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Donor</th>
              <th>Amount</th>
              <th>Channel & TrxID</th>
              <th>Status</th>
              <th>Receipt</th>
              <th>Audit Review</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.id}>
                <td>
                  <strong>{d.donationReference || `#${d.id}`}</strong>
                  <div style={{ fontSize: "11px", color: "var(--brand-muted)" }}>
                    {new Date(d.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td>
                  <strong>{d.donorName || "Anonymous"}</strong>
                  {d.donorEmail && <div style={{ fontSize: "12px", color: "var(--brand-muted)" }}>{d.donorEmail}</div>}
                  {d.donorPhone && <div style={{ fontSize: "11px", color: "var(--brand-muted)" }}>{d.donorPhone}</div>}
                </td>
                <td>
                  <strong style={{ fontSize: "16px", color: "var(--brand-primary)" }}>
                    ৳{parseFloat(d.amount).toLocaleString()}
                  </strong>
                  <div style={{ fontSize: "11px", color: "var(--brand-muted)" }}>{d.currency}</div>
                </td>
                <td>
                  <div>
                    <strong>{d.paymentMethod || "—"}</strong>
                  </div>
                  {d.transactionId && (
                    <div style={{ fontSize: "12px", color: "var(--brand-text)", fontFamily: "monospace" }}>
                      Trx: {d.transactionId}
                    </div>
                  )}
                  {d.senderAccount && (
                    <div style={{ fontSize: "11px", color: "var(--brand-muted)" }}>
                      From: {d.senderAccount}
                    </div>
                  )}
                </td>
                <td>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      padding: "3px 8px",
                      borderRadius: "var(--radius-pill)",
                      background:
                        d.status === "VERIFIED"
                          ? "var(--brand-primary-subtle)"
                          : d.status === "REJECTED"
                          ? "#fee2e2"
                          : "#fef3c7",
                      color:
                        d.status === "VERIFIED"
                          ? "var(--brand-primary)"
                          : d.status === "REJECTED"
                          ? "#991b1b"
                          : "#92400e",
                    }}
                  >
                    ● {d.status}
                  </span>
                </td>
                <td>{d.receiptNumber ? <span style={{ fontSize: "12px", fontWeight: 700 }}>{d.receiptNumber}</span> : "—"}</td>
                <td>
                  {d.status !== "VERIFIED" && d.status !== "REJECTED" ? (
                    <div style={{ display: "flex", gap: "6px" }}>
                      <form action={verifyAction}>
                        <input type="hidden" name="id" value={d.id} />
                        <button className="admin-button primary" type="submit" style={{ padding: "4px 8px", fontSize: "11px" }}>
                          Verify & Receipt
                        </button>
                      </form>
                      <form action={rejectAction}>
                        <input type="hidden" name="id" value={d.id} />
                        <button className="admin-button danger" type="submit" style={{ padding: "4px 8px", fontSize: "11px" }}>
                          Reject
                        </button>
                      </form>
                    </div>
                  ) : (
                    <span style={{ fontSize: "12px", color: "var(--brand-muted)" }}>Audited</span>
                  )}
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={7} className="admin-empty">
                  No donations recorded yet. Submit a test contribution from the public <a href="/donate" target="_blank" style={{ color: "var(--brand-primary)", textDecoration: "underline" }}>Donate Page</a> to see real-time verification in action!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

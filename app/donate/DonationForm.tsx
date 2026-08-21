"use client";

import { useState } from "react";
import { createManualDonationAction } from "./actions";

export function DonationForm() {
  const [mode, setMode] = useState<"online" | "manual">("online");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [amount, setAmount] = useState("1000");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");

  const presetAmounts = ["500", "1000", "2500", "5000", "10000"];

  async function handleOnlineSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/payments/sslcommerz/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseFloat(amount),
          donorName,
          donorEmail,
          donorPhone,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.gatewayUrl) {
        throw new Error(data.error || "Failed to initiate online checkout.");
      }

      // Redirect to SSLCommerz payment page
      window.location.href = data.gatewayUrl;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Error connecting to gateway.";
      setError(msg);
      setLoading(false);
    }
  }

  return (
    <div style={{ marginTop: "24px" }}>
      {/* Mode Selector Tabs */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
          background: "var(--brand-surface-alt)",
          padding: "6px",
          borderRadius: "var(--radius-md)",
          marginBottom: "28px",
        }}
      >
        <button
          type="button"
          onClick={() => setMode("online")}
          style={{
            padding: "12px 16px",
            borderRadius: "var(--radius-sm)",
            border: "none",
            fontWeight: 800,
            fontSize: "14px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            background: mode === "online" ? "var(--brand-primary)" : "transparent",
            color: mode === "online" ? "#ffffff" : "var(--brand-text)",
            boxShadow: mode === "online" ? "0 2px 8px rgba(0, 77, 64, 0.25)" : "none",
          }}
        >
          💳 Pay Online (Instant / Cards / bKash)
        </button>
        <button
          type="button"
          onClick={() => setMode("manual")}
          style={{
            padding: "12px 16px",
            borderRadius: "var(--radius-sm)",
            border: "none",
            fontWeight: 800,
            fontSize: "14px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            background: mode === "manual" ? "var(--brand-primary)" : "transparent",
            color: mode === "manual" ? "#ffffff" : "var(--brand-text)",
            boxShadow: mode === "manual" ? "0 2px 8px rgba(0, 77, 64, 0.25)" : "none",
          }}
        >
          📱 Direct Send-Money / Bank Wire
        </button>
      </div>

      {error && (
        <div
          style={{
            background: "#fee2e2",
            color: "#991b1b",
            padding: "14px 18px",
            borderRadius: "var(--radius-md)",
            marginBottom: "20px",
            fontSize: "14.5px",
            fontWeight: 600,
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* Preset Amount Badges */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "10px" }}>
          Select Contribution Tier (BDT)
        </label>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {presetAmounts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setAmount(p)}
              style={{
                padding: "8px 18px",
                borderRadius: "var(--radius-pill)",
                border: "1.5px solid",
                borderColor: amount === p ? "var(--brand-primary)" : "var(--brand-border)",
                background: amount === p ? "var(--brand-primary-subtle)" : "var(--brand-surface-card)",
                color: amount === p ? "var(--brand-primary)" : "var(--brand-text)",
                fontWeight: 800,
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              ৳{parseInt(p).toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      {mode === "online" ? (
        /* Online SSLCommerz Payment Form */
        <form onSubmit={handleOnlineSubmit} className="form">
          <div>
            <label htmlFor="online-amount" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
              Donation Amount (BDT) *
            </label>
            <input
              id="online-amount"
              name="amount"
              type="number"
              min="10"
              step="1"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ fontSize: "20px", fontWeight: 800 }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label htmlFor="online-donorName" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Your Full Name *
              </label>
              <input
                id="online-donorName"
                name="donorName"
                placeholder="Full Name"
                required
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="online-donorEmail" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Email Address *
              </label>
              <input
                id="online-donorEmail"
                name="donorEmail"
                type="email"
                placeholder="email@domain.com"
                required
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label htmlFor="online-donorPhone" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
              Phone Number (Optional)
            </label>
            <input
              id="online-donorPhone"
              name="donorPhone"
              placeholder="+880 1XXX-XXXXXX"
              value={donorPhone}
              onChange={(e) => setDonorPhone(e.target.value)}
            />
          </div>

          <div
            style={{
              background: "var(--brand-surface-alt)",
              padding: "16px 20px",
              borderRadius: "var(--radius-md)",
              fontSize: "13.5px",
              color: "var(--brand-muted)",
              lineHeight: 1.5,
            }}
          >
            🔒 You will be redirected to the secure <strong>SSLCOMMERZ gateway</strong> to pay instantly using <strong>Visa, Mastercard, bKash, Nagad, Rocket, or Internet Banking</strong>. Your audit receipt will be issued immediately upon payment completion.
          </div>

          <button
            className="button button-secondary"
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              fontSize: "16px",
              marginTop: "10px",
              cursor: loading ? "wait" : "pointer",
            }}
          >
            {loading ? "Connecting to Payment Gateway..." : `Proceed to Pay ৳${parseFloat(amount || "0").toLocaleString()} →`}
          </button>
        </form>
      ) : (
        /* Manual Offline Transfer Form */
        <form action={createManualDonationAction} className="form">
          <div>
            <label htmlFor="manual-amount" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
              Donation Amount (BDT) *
            </label>
            <input
              id="manual-amount"
              name="amount"
              type="number"
              min="1"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ fontSize: "20px", fontWeight: 800 }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label htmlFor="manual-donorName" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Your Full Name *
              </label>
              <input id="manual-donorName" name="donorName" placeholder="Full Name" required />
            </div>
            <div>
              <label htmlFor="manual-donorEmail" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Email Address
              </label>
              <input id="manual-donorEmail" name="donorEmail" type="email" placeholder="email@domain.com" />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label htmlFor="manual-donorPhone" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Phone Number
              </label>
              <input id="manual-donorPhone" name="donorPhone" placeholder="+880 1XXX-XXXXXX" />
            </div>
            <div>
              <label htmlFor="manual-paymentMethod" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Manual Method *
              </label>
              <select id="manual-paymentMethod" name="paymentMethod" defaultValue="BKASH">
                <option value="BKASH">bKash (Send Money / Personal)</option>
                <option value="NAGAD">Nagad</option>
                <option value="ROCKET">Rocket</option>
                <option value="BANK_TRANSFER">Bank Wire Transfer</option>
                <option value="CHEQUE">Bank Cheque</option>
                <option value="CASH">Cash / Office Contribution</option>
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label htmlFor="manual-transactionId" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                TrxID / Transaction Reference *
              </label>
              <input id="manual-transactionId" name="transactionId" placeholder="e.g. 9J4K2L8..." required />
            </div>
            <div>
              <label htmlFor="manual-senderAccount" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                Sender Account / Phone No.
              </label>
              <input id="manual-senderAccount" name="senderAccount" placeholder="Sender Account Number" />
            </div>
          </div>

          <div>
            <label htmlFor="manual-proofFile" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
              Optional Notes / Proof Reference
            </label>
            <input id="manual-proofFile" name="proofFile" placeholder="Optional reference notes or receipt voucher ID" />
          </div>

          <button
            className="button button-secondary"
            type="submit"
            style={{ width: "100%", padding: "16px", fontSize: "16px", marginTop: "10px" }}
          >
            Submit Reference for Audit Review →
          </button>
        </form>
      )}
    </div>
  );
}

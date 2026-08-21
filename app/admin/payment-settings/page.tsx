import { db } from "@/lib/db";
import { paymentSettings } from "@/db/schema";
import { savePaymentSetting } from "./actions";

interface PaymentSettingsPageProps {
  searchParams?: Promise<{ saved?: string }>;
}

export default async function PaymentSettingsPage({ searchParams }: PaymentSettingsPageProps) {
  const params = await searchParams;

  let rows: Array<{
    id: number;
    method: string;
    enabled: boolean;
    accountName: string | null;
    accountNumber: string | null;
    bankName: string | null;
    instructions: string | null;
  }> = [];

  try {
    rows = await db.select().from(paymentSettings);
  } catch {
    // Database query fallback
  }

  const map = new Map(rows.map((r) => [r.method, r]));

  const methods = [
    { key: "BKASH", name: "bKash (Personal / Merchant)", icon: "📱" },
    { key: "NAGAD", name: "Nagad Wallet", icon: "💳" },
    { key: "ROCKET", name: "DBBL Rocket", icon: "🚀" },
    { key: "BANK_TRANSFER", name: "Direct Bank Wire Transfer", icon: "🏦" },
    { key: "CHEQUE", name: "Account Payee Cheque", icon: "📑" },
    { key: "SSLCOMMERZ", name: "SSLCommerz Gateway", icon: "🔒" },
  ];

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">Finance & Gateways / Configuration</span>
          <h1>Payment Settings & Accounts</h1>
        </div>
      </div>

      {params?.saved === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "24px", fontWeight: 700 }}>
          ✓ Payment channel configuration saved and updated live!
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
        {methods.map(({ key, name, icon }) => {
          const x = map.get(key);
          return (
            <form action={savePaymentSetting} className="admin-form" key={key}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--brand-border)", paddingBottom: "12px", marginBottom: "16px" }}>
                <h2 style={{ fontSize: "17px", margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
                  <span>{icon}</span> {name}
                </h2>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 800,
                    padding: "3px 8px",
                    borderRadius: "var(--radius-pill)",
                    background: x?.enabled ? "var(--brand-primary-subtle)" : "var(--brand-surface-alt)",
                    color: x?.enabled ? "var(--brand-primary)" : "var(--brand-muted)",
                  }}
                >
                  {x?.enabled ? "ACTIVE" : "DISABLED"}
                </span>
              </div>

              <input type="hidden" name="method" value={key} />

              <label className="admin-check" style={{ marginBottom: "14px" }}>
                <input type="checkbox" name="enabled" defaultChecked={x?.enabled ?? false} />
                Enable {key} for public donations
              </label>

              <label>
                Account Name / Merchant Title
                <input name="accountName" defaultValue={x?.accountName ?? ""} placeholder="e.g. SURID Bangladesh" />
              </label>

              <label>
                Account / Wallet Number
                <input name="accountNumber" defaultValue={x?.accountNumber ?? ""} placeholder="e.g. +880 1XXX-XXXXXX or A/C 12345" />
              </label>

              {(key === "BANK_TRANSFER" || key === "CHEQUE") && (
                <label>
                  Bank & Branch Details
                  <input name="bankName" defaultValue={x?.bankName ?? ""} placeholder="e.g. Dutch-Bangla Bank, Principal Branch" />
                </label>
              )}

              <label>
                Donor Payment Instructions
                <textarea
                  name="instructions"
                  rows={3}
                  defaultValue={x?.instructions ?? ""}
                  placeholder="Instructions displayed to donor on payment reference submission..."
                />
              </label>

              <button className="admin-button primary" type="submit" style={{ marginTop: "8px" }}>
                Save {key} Configuration
              </button>
            </form>
          );
        })}
      </div>
    </div>
  );
}

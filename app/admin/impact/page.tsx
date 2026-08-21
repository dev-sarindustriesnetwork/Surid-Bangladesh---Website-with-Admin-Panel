import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { impactMetrics } from "@/db/schema";
import { saveImpactMetric, deleteImpactMetric } from "./actions";
import { seedDatabaseIfEmpty } from "@/lib/db/seed";

interface ImpactPageProps {
  searchParams?: Promise<{ edit?: string; saved?: string; deleted?: string }>;
}

export default async function ImpactMetricsPage({ searchParams }: ImpactPageProps) {
  await seedDatabaseIfEmpty();

  const params = await searchParams;
  const editId = Number(params?.edit || 0);

  let rows: Array<{
    id: number;
    label: string;
    value: string;
    unit: string | null;
    period: string | null;
    source: string | null;
    verified: boolean;
    createdAt: Date;
  }> = [];

  try {
    rows = await db.select().from(impactMetrics).orderBy(desc(impactMetrics.createdAt));
  } catch {
    // Database query fallback
  }

  const editItem = editId ? rows.find((r) => r.id === editId) : null;

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">CMS / Accountability</span>
          <h1>Impact Indicators & Metrics</h1>
        </div>
      </div>

      {params?.saved === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Impact metric saved and synchronized live with the public website!
        </div>
      )}

      {params?.deleted === "1" && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Impact metric deleted successfully.
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "24px" }}>
        <form action={saveImpactMetric} className="admin-form">
          <h2 style={{ fontSize: "18px", margin: "0 0 16px" }}>
            {editItem ? `Edit: ${editItem.label}` : "Add New Impact Indicator"}
          </h2>
          <input type="hidden" name="id" value={editItem?.id ?? ""} />
          <label>
            Metric Label *
            <input name="label" required defaultValue={editItem?.label ?? ""} placeholder="e.g. Lives Directly Supported" />
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <label>
              Display Value *
              <input name="value" required defaultValue={editItem?.value ?? ""} placeholder="e.g. 150,000+ or 100%" />
            </label>
            <label>
              Unit / Beneficiary Type
              <input name="unit" defaultValue={editItem?.unit ?? ""} placeholder="e.g. People, Districts" />
            </label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <label>
              Reporting Period
              <input name="period" defaultValue={editItem?.period ?? ""} placeholder="e.g. 2020 - 2026" />
            </label>
            <label>
              Audit Source
              <input name="source" defaultValue={editItem?.source ?? ""} placeholder="e.g. Field Census" />
            </label>
          </div>
          <label className="admin-check" style={{ marginTop: "10px" }}>
            <input type="checkbox" name="verified" defaultChecked={editItem?.verified ?? true} />
            Verified & Audited Data Point
          </label>
          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
            <button className="admin-button primary" type="submit">
              {editItem ? "Save Changes" : "Save Indicator"}
            </button>
            {editItem && (
              <a href="/admin/impact" className="admin-button" style={{ background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}>
                Cancel Edit
              </a>
            )}
          </div>
        </form>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Indicator</th>
                <th>Value</th>
                <th>Period / Source</th>
                <th>Verified</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <strong>{row.label}</strong>
                    {row.unit && <div style={{ fontSize: "12px", color: "var(--brand-muted)" }}>Unit: {row.unit}</div>}
                  </td>
                  <td>
                    <strong style={{ fontSize: "18px", color: "var(--brand-primary)" }}>{row.value}</strong>
                  </td>
                  <td>
                    <div>{row.period || "—"}</div>
                    <div style={{ fontSize: "11px", color: "var(--brand-muted)" }}>{row.source}</div>
                  </td>
                  <td>{row.verified ? "✅ Verified" : "Pending"}</td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <a
                        href={`/admin/impact?edit=${row.id}`}
                        className="admin-button"
                        style={{ padding: "4px 10px", fontSize: "12px", background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}
                      >
                        Edit
                      </a>
                      <form action={deleteImpactMetric}>
                        <input type="hidden" name="id" value={row.id} />
                        <button className="admin-button danger" type="submit" style={{ padding: "4px 10px", fontSize: "12px" }}>
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={5} className="admin-empty">
                    No impact metrics found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

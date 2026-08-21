import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { campaigns } from "@/db/schema";
import { saveCampaign, deleteCampaign } from "./actions";
import { seedDatabaseIfEmpty } from "@/lib/db/seed";

interface CampaignsPageProps {
  searchParams?: Promise<{ edit?: string; saved?: string; deleted?: string }>;
}

export default async function CampaignsPage({ searchParams }: CampaignsPageProps) {
  await seedDatabaseIfEmpty();

  const params = await searchParams;
  const editId = Number(params?.edit || 0);

  let rows: Array<{
    id: number;
    title: string;
    slug: string;
    summary: string | null;
    goal: string;
    raised: string;
    currency: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  }> = [];

  try {
    rows = await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  } catch {
    // Database query fallback
  }

  const editItem = editId ? rows.find((r) => r.id === editId) : null;

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">CMS / Fundraising</span>
          <h1>Campaigns Management</h1>
        </div>
      </div>

      {params?.saved === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Campaign saved and synchronized live with the public website!
        </div>
      )}

      {params?.deleted === "1" && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Campaign deleted successfully.
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "24px" }}>
        <form action={saveCampaign} className="admin-form">
          <h2 style={{ fontSize: "18px", margin: "0 0 16px" }}>
            {editItem ? `Edit: ${editItem.title}` : "Create New Campaign"}
          </h2>
          <input type="hidden" name="id" value={editItem?.id ?? ""} />
          <label>
            Campaign Title *
            <input name="title" required defaultValue={editItem?.title ?? ""} placeholder="e.g. Clean Water Fund" />
          </label>
          <label>
            URL Slug (optional)
            <input name="slug" defaultValue={editItem?.slug ?? ""} placeholder="e.g. clean-water-fund" />
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <label>
              Funding Goal (Target) *
              <input name="goal" type="number" step="0.01" required defaultValue={editItem?.goal ?? "500000"} />
            </label>
            <label>
              Amount Raised So Far
              <input name="raised" type="number" step="0.01" defaultValue={editItem?.raised ?? "0"} />
            </label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <label>
              Currency
              <input name="currency" defaultValue={editItem?.currency ?? "BDT"} />
            </label>
            <label>
              Campaign Status
              <select name="status" defaultValue={editItem?.status ?? "ACTIVE"}>
                <option value="ACTIVE">ACTIVE (Accepting Donations)</option>
                <option value="DRAFT">DRAFT (Hidden)</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </label>
          </div>
          <label>
            Campaign Summary (Public Card)
            <textarea name="summary" rows={3} defaultValue={editItem?.summary ?? ""} placeholder="Short description of the cause..." />
          </label>
          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
            <button className="admin-button primary" type="submit">
              {editItem ? "Save Changes" : "Create Campaign"}
            </button>
            {editItem && (
              <a href="/admin/campaigns" className="admin-button" style={{ background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}>
                Cancel Edit
              </a>
            )}
          </div>
        </form>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Raised / Goal</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const goalNum = parseFloat(row.goal) || 1;
                const raisedNum = parseFloat(row.raised) || 0;
                const pct = Math.min(100, Math.round((raisedNum / goalNum) * 100));

                return (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.title}</strong>
                      <div style={{ fontSize: "12px", color: "var(--brand-muted)" }}>/{row.slug}</div>
                    </td>
                    <td>
                      <strong>৳{raisedNum.toLocaleString()}</strong> / ৳{goalNum.toLocaleString()}
                      <div style={{ fontSize: "11px", color: "var(--brand-primary)", fontWeight: 700 }}>
                        {pct}% funded
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 800,
                          padding: "3px 8px",
                          borderRadius: "var(--radius-pill)",
                          background: row.status === "ACTIVE" ? "var(--brand-primary-subtle)" : "var(--brand-surface-alt)",
                          color: row.status === "ACTIVE" ? "var(--brand-primary)" : "var(--brand-muted)",
                        }}
                      >
                        ● {row.status}
                      </span>
                    </td>
                    <td>{new Date(row.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <a
                          href={`/admin/campaigns?edit=${row.id}`}
                          className="admin-button"
                          style={{ padding: "4px 10px", fontSize: "12px", background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}
                        >
                          Edit
                        </a>
                        <form action={deleteCampaign}>
                          <input type="hidden" name="id" value={row.id} />
                          <button className="admin-button danger" type="submit" style={{ padding: "4px 10px", fontSize: "12px" }}>
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!rows.length && (
                <tr>
                  <td colSpan={5} className="admin-empty">
                    No campaigns found.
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

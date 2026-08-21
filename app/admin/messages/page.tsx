import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { contactSubmissions } from "@/db/schema";
import { updateMessageStatus, deleteMessage } from "./actions";

interface ContactMessagesPageProps {
  searchParams?: Promise<{ status_updated?: string; deleted?: string }>;
}

export default async function ContactMessagesPage({ searchParams }: ContactMessagesPageProps) {
  const params = await searchParams;

  let rows: Array<{
    id: number;
    name: string;
    email: string;
    organization: string | null;
    type: string | null;
    message: string;
    status: string;
    createdAt: Date;
  }> = [];

  try {
    rows = await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
  } catch {
    // Database fallback
  }

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">Operations / Communications</span>
          <h1>Inquiries & Messages Inbox</h1>
        </div>
      </div>

      {params?.status_updated === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Message status updated successfully!
        </div>
      )}

      {params?.deleted === "1" && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Message deleted.
        </div>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Sender</th>
              <th>Inquiry Type</th>
              <th>Message Content</th>
              <th>Status</th>
              <th>Received</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <strong>{row.name}</strong>
                  <div style={{ fontSize: "12px", color: "var(--brand-muted)" }}>{row.email}</div>
                  {row.organization && (
                    <div style={{ fontSize: "11px", color: "var(--brand-text)", fontWeight: 600 }}>
                      🏢 {row.organization}
                    </div>
                  )}
                </td>
                <td>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-primary)" }}>
                    {row.type || "General"}
                  </span>
                </td>
                <td style={{ maxWidth: "340px" }}>
                  <p style={{ margin: 0, fontSize: "13.5px", lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
                    {row.message}
                  </p>
                </td>
                <td>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      padding: "3px 8px",
                      borderRadius: "var(--radius-pill)",
                      background:
                        row.status === "NEW"
                          ? "#fef3c7"
                          : row.status === "REVIEWED"
                          ? "var(--brand-primary-subtle)"
                          : "var(--brand-surface-alt)",
                      color:
                        row.status === "NEW"
                          ? "#92400e"
                          : row.status === "REVIEWED"
                          ? "var(--brand-primary)"
                          : "var(--brand-muted)",
                    }}
                  >
                    ● {row.status}
                  </span>
                </td>
                <td>{new Date(row.createdAt).toLocaleDateString()}</td>
                <td>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {row.status === "NEW" && (
                      <form action={updateMessageStatus}>
                        <input type="hidden" name="id" value={row.id} />
                        <input type="hidden" name="status" value="REVIEWED" />
                        <button className="admin-button primary" type="submit" style={{ padding: "4px 8px", fontSize: "11px" }}>
                          Mark Reviewed
                        </button>
                      </form>
                    )}
                    {row.status !== "ARCHIVED" && (
                      <form action={updateMessageStatus}>
                        <input type="hidden" name="id" value={row.id} />
                        <input type="hidden" name="status" value="ARCHIVED" />
                        <button className="admin-button" type="submit" style={{ padding: "4px 8px", fontSize: "11px", background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}>
                          Archive
                        </button>
                      </form>
                    )}
                    <form action={deleteMessage}>
                      <input type="hidden" name="id" value={row.id} />
                      <button className="admin-button danger" type="submit" style={{ padding: "4px 8px", fontSize: "11px" }}>
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={6} className="admin-empty">
                  No contact messages or inquiries received yet. Submit a message from the public <a href="/contact" target="_blank" style={{ color: "var(--brand-primary)", textDecoration: "underline" }}>Contact Page</a> to test live synchronization!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

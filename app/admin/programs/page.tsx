import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { programs } from "@/db/schema";
import { saveProgram, deleteProgram } from "./actions";
import { seedDatabaseIfEmpty } from "@/lib/db/seed";

interface ProgramsPageProps {
  searchParams?: Promise<{ edit?: string; saved?: string; deleted?: string }>;
}

export default async function ProgramsPage({ searchParams }: ProgramsPageProps) {
  await seedDatabaseIfEmpty();

  const params = await searchParams;
  const editId = Number(params?.edit || 0);

  let rows: Array<{
    id: number;
    title: string;
    slug: string;
    summary: string | null;
    content: string | null;
    status: string;
    featured: boolean;
    updatedAt: Date;
  }> = [];

  try {
    rows = await db.select().from(programs).orderBy(desc(programs.updatedAt));
  } catch {
    // Database query fallback
  }

  const editItem = editId ? rows.find((r) => r.id === editId) : null;

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">CMS / Programs Portfolio</span>
          <h1>Programs Management</h1>
        </div>
      </div>

      {params?.saved === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Program saved and synchronized live with the public website!
        </div>
      )}

      {params?.deleted === "1" && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Program deleted successfully.
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "24px" }}>
        <form action={saveProgram} className="admin-form">
          <h2 style={{ fontSize: "18px", margin: "0 0 16px" }}>
            {editItem ? `Edit: ${editItem.title}` : "Create New Program"}
          </h2>
          <input type="hidden" name="id" value={editItem?.id ?? ""} />
          <label>
            Program Title *
            <input name="title" required defaultValue={editItem?.title ?? ""} placeholder="e.g. Community Development" />
          </label>
          <label>
            URL Slug (optional)
            <input name="slug" defaultValue={editItem?.slug ?? ""} placeholder="e.g. community-development" />
          </label>
          <label>
            Short Summary (Public Card)
            <textarea name="summary" rows={3} defaultValue={editItem?.summary ?? ""} placeholder="Brief explanation of the program focus..." />
          </label>
          <label>
            Full Description
            <textarea name="content" rows={4} defaultValue={editItem?.content ?? ""} placeholder="Detailed program scope and strategy..." />
          </label>
          <label>
            Publication Status
            <select name="status" defaultValue={editItem?.status ?? "PUBLISHED"}>
              <option value="PUBLISHED">PUBLISHED (Visible to Public)</option>
              <option value="DRAFT">DRAFT (Hidden)</option>
              <option value="ARCHIVED">ARCHIVED</option>
            </select>
          </label>
          <label className="admin-check" style={{ marginTop: "10px" }}>
            <input type="checkbox" name="featured" defaultChecked={editItem?.featured ?? false} />
            Featured Program on Homepage
          </label>
          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
            <button className="admin-button primary" type="submit">
              {editItem ? "Save Changes" : "Create Program"}
            </button>
            {editItem && (
              <a href="/admin/programs" className="admin-button" style={{ background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}>
                Cancel Edit
              </a>
            )}
          </div>
        </form>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Featured</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.title}</strong>
                    <div style={{ fontSize: "12px", color: "var(--brand-muted)" }}>/{p.slug}</div>
                  </td>
                  <td>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        padding: "3px 8px",
                        borderRadius: "var(--radius-pill)",
                        background: p.status === "PUBLISHED" ? "var(--brand-primary-subtle)" : "var(--brand-surface-alt)",
                        color: p.status === "PUBLISHED" ? "var(--brand-primary)" : "var(--brand-muted)",
                      }}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td>{p.featured ? "⭐ Yes" : "No"}</td>
                  <td>{new Date(p.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <a
                        href={`/admin/programs?edit=${p.id}`}
                        className="admin-button"
                        style={{ padding: "4px 10px", fontSize: "12px", background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}
                      >
                        Edit
                      </a>
                      <form action={deleteProgram}>
                        <input type="hidden" name="id" value={p.id} />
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
                    No programs found.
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

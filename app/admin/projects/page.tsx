import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/db/schema";
import { saveProject, deleteProject } from "./actions";
import { seedDatabaseIfEmpty } from "@/lib/db/seed";

interface ProjectsPageProps {
  searchParams?: Promise<{ edit?: string; saved?: string; deleted?: string }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  await seedDatabaseIfEmpty();

  const params = await searchParams;
  const editId = Number(params?.edit || 0);

  let rows: Array<{
    id: number;
    title: string;
    slug: string;
    summary: string | null;
    content: string | null;
    location: string | null;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  }> = [];

  try {
    rows = await db.select().from(projects).orderBy(desc(projects.createdAt));
  } catch {
    // Database query fallback
  }

  const editItem = editId ? rows.find((r) => r.id === editId) : null;

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">CMS / Field Initiatives</span>
          <h1>Projects Management</h1>
        </div>
      </div>

      {params?.saved === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Project saved and synchronized live with the public website!
        </div>
      )}

      {params?.deleted === "1" && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Project deleted successfully.
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "24px" }}>
        <form action={saveProject} className="admin-form">
          <h2 style={{ fontSize: "18px", margin: "0 0 16px" }}>
            {editItem ? `Edit: ${editItem.title}` : "Create New Project"}
          </h2>
          <input type="hidden" name="id" value={editItem?.id ?? ""} />
          <label>
            Project Title *
            <input name="title" required defaultValue={editItem?.title ?? ""} placeholder="e.g. Coastal Mangrove Shield" />
          </label>
          <label>
            URL Slug (optional)
            <input name="slug" defaultValue={editItem?.slug ?? ""} placeholder="e.g. coastal-mangrove-shield" />
          </label>
          <label>
            Geographic Location
            <input name="location" defaultValue={editItem?.location ?? ""} placeholder="e.g. Khulna & Satkhira" />
          </label>
          <label>
            Project Summary
            <textarea name="summary" rows={3} defaultValue={editItem?.summary ?? ""} placeholder="Short milestone & objective summary..." />
          </label>
          <label>
            Full Project Strategy
            <textarea name="content" rows={4} defaultValue={editItem?.content ?? ""} placeholder="Detailed implementation details..." />
          </label>
          <label>
            Project Status
            <select name="status" defaultValue={editItem?.status ?? "ACTIVE"}>
              <option value="ACTIVE">ACTIVE (Underway)</option>
              <option value="PLANNED">PLANNED (Upcoming)</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </label>
          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
            <button className="admin-button primary" type="submit">
              {editItem ? "Save Changes" : "Create Project"}
            </button>
            {editItem && (
              <a href="/admin/projects" className="admin-button" style={{ background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}>
                Cancel Edit
              </a>
            )}
          </div>
        </form>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Location</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <strong>{row.title}</strong>
                    <div style={{ fontSize: "12px", color: "var(--brand-muted)" }}>/{row.slug}</div>
                  </td>
                  <td>{row.location || "—"}</td>
                  <td>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        padding: "3px 8px",
                        borderRadius: "var(--radius-pill)",
                        background:
                          row.status === "ACTIVE"
                            ? "var(--brand-primary-subtle)"
                            : row.status === "COMPLETED"
                            ? "rgba(217, 154, 27, 0.15)"
                            : "var(--brand-surface-alt)",
                        color:
                          row.status === "ACTIVE"
                            ? "var(--brand-primary)"
                            : row.status === "COMPLETED"
                            ? "#92400e"
                            : "var(--brand-muted)",
                      }}
                    >
                      ● {row.status}
                    </span>
                  </td>
                  <td>{new Date(row.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <a
                        href={`/admin/projects?edit=${row.id}`}
                        className="admin-button"
                        style={{ padding: "4px 10px", fontSize: "12px", background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}
                      >
                        Edit
                      </a>
                      <form action={deleteProject}>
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
                    No projects found.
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

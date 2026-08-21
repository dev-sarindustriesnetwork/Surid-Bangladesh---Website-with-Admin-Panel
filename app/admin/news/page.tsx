import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { posts } from "@/db/schema";
import { savePost, deletePost } from "./actions";
import { seedDatabaseIfEmpty } from "@/lib/db/seed";

interface NewsPageProps {
  searchParams?: Promise<{ edit?: string; saved?: string; deleted?: string }>;
}

export default async function NewsPage({ searchParams }: NewsPageProps) {
  await seedDatabaseIfEmpty();

  const params = await searchParams;
  const editId = Number(params?.edit || 0);

  let rows: Array<{
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string | null;
    category: string | null;
    status: string;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
  }> = [];

  try {
    rows = await db.select().from(posts).orderBy(desc(posts.createdAt));
  } catch {
    // Database query fallback
  }

  const editItem = editId ? rows.find((r) => r.id === editId) : null;

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <span className="eyebrow">CMS / Editorial</span>
          <h1>News & Dispatches Management</h1>
        </div>
      </div>

      {params?.saved === "1" && (
        <div style={{ background: "var(--brand-primary-subtle)", color: "var(--brand-primary)", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Article saved and synchronized live with the public website!
        </div>
      )}

      {params?.deleted === "1" && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 18px", borderRadius: "var(--radius-md)", marginBottom: "20px", fontWeight: 700 }}>
          ✓ Article deleted successfully.
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "24px" }}>
        <form action={savePost} className="admin-form">
          <h2 style={{ fontSize: "18px", margin: "0 0 16px" }}>
            {editItem ? `Edit: ${editItem.title}` : "Publish News Article"}
          </h2>
          <input type="hidden" name="id" value={editItem?.id ?? ""} />
          <label>
            Article Title *
            <input name="title" required defaultValue={editItem?.title ?? ""} placeholder="e.g. Solar Water Purification in Kurigram" />
          </label>
          <label>
            URL Slug (optional)
            <input name="slug" defaultValue={editItem?.slug ?? ""} placeholder="e.g. solar-water-purification" />
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <label>
              Category
              <select name="category" defaultValue={editItem?.category ?? "Field Update"}>
                <option value="Field Update">Field Update</option>
                <option value="Impact Story">Impact Story</option>
                <option value="Press Release">Press Release</option>
                <option value="Institutional Report">Institutional Report</option>
                <option value="Announcement">Announcement</option>
              </select>
            </label>
            <label>
              Status
              <select name="status" defaultValue={editItem?.status ?? "PUBLISHED"}>
                <option value="PUBLISHED">PUBLISHED (Live)</option>
                <option value="DRAFT">DRAFT</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </select>
            </label>
          </div>
          <label>
            Short Excerpt (Cards & SEO)
            <textarea name="excerpt" rows={3} defaultValue={editItem?.excerpt ?? ""} placeholder="Brief 1-2 sentence lead..." />
          </label>
          <label>
            Full Article Story
            <textarea name="content" rows={5} defaultValue={editItem?.content ?? ""} placeholder="Complete narrative dispatch..." />
          </label>
          <label className="admin-check" style={{ marginTop: "10px" }}>
            <input type="checkbox" name="featured" defaultChecked={editItem?.featured ?? false} />
            Feature on Homepage
          </label>
          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
            <button className="admin-button primary" type="submit">
              {editItem ? "Save Changes" : "Publish Story"}
            </button>
            {editItem && (
              <a href="/admin/news" className="admin-button" style={{ background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}>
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
                <th>Category</th>
                <th>Status</th>
                <th>Published</th>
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
                  <td>{row.category}</td>
                  <td>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        padding: "3px 8px",
                        borderRadius: "var(--radius-pill)",
                        background: row.status === "PUBLISHED" ? "var(--brand-primary-subtle)" : "var(--brand-surface-alt)",
                        color: row.status === "PUBLISHED" ? "var(--brand-primary)" : "var(--brand-muted)",
                      }}
                    >
                      ● {row.status}
                    </span>
                  </td>
                  <td>{new Date(row.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <a
                        href={`/admin/news?edit=${row.id}`}
                        className="admin-button"
                        style={{ padding: "4px 10px", fontSize: "12px", background: "var(--brand-surface-alt)", color: "var(--brand-text)" }}
                      >
                        Edit
                      </a>
                      <form action={deletePost}>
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
                    No articles found.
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

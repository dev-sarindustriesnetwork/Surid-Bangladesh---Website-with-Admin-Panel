import { getSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { programs, projects, campaigns, posts, contactSubmissions, donations } from "@/db/schema";
import { sql } from "drizzle-orm";
import type { MySqlTable } from "drizzle-orm/mysql-core";
import { seedDatabaseIfEmpty } from "@/lib/db/seed";
import Link from "next/link";

async function countTable(table: MySqlTable): Promise<number> {
  try {
    const result = await db.select({ count: sql<number>`count(*)` }).from(table);
    return Number(result[0]?.count ?? 0);
  } catch {
    return 0;
  }
}

export default async function AdminDashboard() {
  await seedDatabaseIfEmpty();

  const session = await getSession();
  if (!session) return null;

  const [programCount, projectCount, campaignCount, postCount, messageCount, donationCount] = await Promise.all([
    countTable(programs),
    countTable(projects),
    countTable(campaigns),
    countTable(posts),
    countTable(contactSubmissions),
    countTable(donations),
  ]);

  const stats = [
    { label: "Programs", value: programCount, suffix: "programs active", href: "/admin/programs" },
    { label: "Projects", value: projectCount, suffix: "projects tracked", href: "/admin/projects" },
    { label: "Campaigns", value: campaignCount, suffix: "campaigns live", href: "/admin/campaigns" },
    { label: "News & Articles", value: postCount, suffix: "published stories", href: "/admin/news" },
    { label: "Inquiries", value: messageCount, suffix: "contact messages", href: "/admin/messages" },
    { label: "Donations", value: donationCount, suffix: "donation records", href: "/admin/donations" },
  ];

  return (
    <div>
      <header className="admin-header">
        <div>
          <span className="eyebrow">SURID Management Console</span>
          <h1>Admin Dashboard</h1>
        </div>
        <div className="admin-actions">
          <span className="admin-role">● {session.role}</span>
          <form action="/admin/logout" method="post">
            <button className="admin-button danger" type="submit">Sign out</button>
          </form>
        </div>
      </header>

      <section className="admin-grid">
        {stats.map((stat) => (
          <Link
            href={stat.href}
            className="admin-stat"
            key={stat.label}
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
          >
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
            <small>{stat.suffix} →</small>
          </Link>
        ))}
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px", marginTop: "24px" }}>
        <section className="admin-panel">
          <span className="eyebrow">Quick Navigation</span>
          <h2 style={{ fontSize: "22px", margin: "10px 0 16px" }}>Manage Content & Operations</h2>
          <p style={{ color: "var(--brand-muted)", fontSize: "14.5px", marginBottom: "20px" }}>
            Select an operational section from the sidebar or click below to update programs, verify community projects, review campaigns, or audit incoming donations.
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link className="button small" href="/admin/programs">Programs →</Link>
            <Link className="button small button-outline" href="/admin/projects">Projects →</Link>
            <Link className="button small button-outline" href="/admin/campaigns">Campaigns →</Link>
            <Link className="button small button-outline" href="/admin/news">News CMS →</Link>
            <Link className="button small button-outline" href="/admin/impact">Impact →</Link>
            <Link className="button small button-outline" href="/admin/messages">Inbox →</Link>
            <Link className="button small button-outline" href="/admin/donations">Donations →</Link>
            <Link className="button small button-outline" href="/admin/payment-settings">Gateways →</Link>
          </div>
        </section>

        <section className="admin-panel" style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark))", color: "#fff" }}>
          <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-accent)", fontWeight: 800 }}>
            System Status
          </span>
          <h3 style={{ color: "#fff", fontSize: "20px", margin: "10px 0 12px" }}>Platform Engine v1.8.0</h3>
          <p style={{ color: "#d2e4d9", fontSize: "14px", lineHeight: 1.6 }}>
            Connected to Next.js 15 App Router with Drizzle ORM schema & SSLCOMMERZ gateway. All security headers and session cryptographic tokens are active.
          </p>
        </section>
      </div>
    </div>
  );
}

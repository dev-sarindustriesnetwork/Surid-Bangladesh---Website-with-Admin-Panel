import { getSession } from "@/lib/auth/session";
import type { ReactNode } from "react";
import Link from "next/link";

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps): Promise<ReactNode> {
  const session = await getSession();

  // For unauthenticated views (like /admin/login), render cleanly without the sidebar shell
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/admin/dashboard">
          SURID <span>ADMIN CMS</span>
        </Link>
        <nav>
          <Link href="/admin/dashboard">Dashboard</Link>
          <div className="admin-nav-title">Content Management</div>
          <Link href="/admin/programs">Programs</Link>
          <Link href="/admin/projects">Projects</Link>
          <Link href="/admin/campaigns">Campaigns</Link>
          <Link href="/admin/news">News & Dispatches</Link>
          <Link href="/admin/impact">Impact Metrics</Link>
          <div className="admin-nav-title">Operations</div>
          <Link href="/admin/messages">Inquiries & Messages</Link>
          <Link href="/admin/donations">Donations</Link>
          <Link href="/admin/payment-settings">Payment Settings</Link>
        </nav>
        <Link className="admin-back" href="/">← View Public Website</Link>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}

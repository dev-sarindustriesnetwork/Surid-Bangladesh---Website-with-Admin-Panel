import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { loginAction } from "./actions";

export default function AdminLogin() {
  return (
    <main className="admin-login">
      <section className="admin-login-card">
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Image
            src={brand.assets.symbolWebp || brand.assets.symbol}
            alt={brand.name}
            width={60}
            height={60}
            style={{ margin: "0 auto 12px", display: "block" }}
          />
          <span className="eyebrow" style={{ fontSize: "11px" }}>Secure Administration</span>
          <h1 style={{ fontSize: "26px", margin: "6px 0 8px" }}>Sign in to SURID CMS</h1>
          <p style={{ color: "var(--brand-muted)", fontSize: "14px", margin: 0 }}>
            Access the content management and operations portal.
          </p>
        </div>

        <form action={loginAction} className="form">
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
              Email Address
            </label>
            <input
              name="email"
              type="email"
              required
              defaultValue="admin@suridbangladesh.org"
              placeholder="admin@suridbangladesh.org"
              autoComplete="email"
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              defaultValue="admin123"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          <button className="button button-secondary" type="submit" style={{ width: "100%", marginTop: "8px" }}>
            Authenticate & Sign In →
          </button>
        </form>

        <div style={{ marginTop: "24px", paddingTop: "18px", borderTop: "1px solid var(--brand-border)", textAlign: "center" }}>
          <Link href="/" style={{ fontSize: "13.5px", color: "var(--brand-primary)", fontWeight: 600 }}>
            ← Return to public website
          </Link>
        </div>
      </section>
    </main>
  );
}

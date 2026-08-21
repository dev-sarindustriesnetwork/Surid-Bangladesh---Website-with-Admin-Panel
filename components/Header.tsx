"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Brand } from "./Brand";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="header">
        <Brand />
        <nav aria-label="Primary navigation">
          {site.nav.map(([label, href]) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={isActive ? "active" : ""}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <Link className="button small button-secondary" href="/donate">
            Donate Now
          </Link>
          <button
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: 84,
            left: 0,
            right: 0,
            background: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--brand-border)",
            padding: "24px 6vw 32px",
            zIndex: 99,
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          }}
        >
          {site.nav.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: pathname === href ? "var(--brand-primary)" : "var(--brand-text)",
                padding: "8px 0",
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            className="button button-secondary"
            href="/donate"
            onClick={() => setMobileMenuOpen(false)}
            style={{ marginTop: "12px", width: "100%", textAlign: "center" }}
          >
            Donate to SURID
          </Link>
        </div>
      )}
    </>
  );
}

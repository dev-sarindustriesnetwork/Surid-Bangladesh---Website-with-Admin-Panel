"use client";

import { useState } from "react";
import Link from "next/link";

export interface ProgramData {
  id?: number;
  title: string;
  slug?: string;
  summary?: string | null;
  content?: string | null;
  status: string;
  featured?: boolean;
}

interface ProgramsFilterGridProps {
  initialPrograms: ProgramData[];
}

export function ProgramsFilterGrid({ initialPrograms }: ProgramsFilterGridProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    { id: "ALL", label: "All Interventions" },
    { id: "COMMUNITY", label: "Community Development" },
    { id: "CLIMATE", label: "Climate & Ecology" },
    { id: "EDUCATION", label: "Education & Youth" },
    { id: "HEALTH", label: "Health & Water" },
  ];

  const filtered = initialPrograms.filter((p) => {
    const matchesSearch =
      search.trim() === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.summary && p.summary.toLowerCase().includes(search.toLowerCase())) ||
      (p.content && p.content.toLowerCase().includes(search.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedCategory === "ALL") return true;
    if (selectedCategory === "COMMUNITY") {
      return p.title.toLowerCase().includes("community") || p.title.toLowerCase().includes("governance") || p.title.toLowerCase().includes("livelihood");
    }
    if (selectedCategory === "CLIMATE") {
      return p.title.toLowerCase().includes("climate") || p.title.toLowerCase().includes("environment") || p.title.toLowerCase().includes("mangrove") || p.title.toLowerCase().includes("water");
    }
    if (selectedCategory === "EDUCATION") {
      return p.title.toLowerCase().includes("education") || p.title.toLowerCase().includes("youth") || p.title.toLowerCase().includes("skills");
    }
    if (selectedCategory === "HEALTH") {
      return p.title.toLowerCase().includes("health") || p.title.toLowerCase().includes("sanitation") || p.title.toLowerCase().includes("relief");
    }
    return true;
  });

  return (
    <div>
      {/* Search and Category Control Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "32px",
          background: "var(--brand-surface-card)",
          padding: "16px 20px",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--brand-border)",
        }}
      >
        {/* Category Pills */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "var(--radius-pill)",
                  border: isActive ? "1.5px solid var(--brand-primary)" : "1px solid var(--brand-border)",
                  background: isActive ? "var(--brand-primary)" : "transparent",
                  color: isActive ? "#ffffff" : "var(--brand-text)",
                  fontWeight: 700,
                  fontSize: "13.5px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div style={{ position: "relative", minWidth: "260px" }}>
          <input
            type="text"
            placeholder="🔍 Search programs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 16px",
              borderRadius: "var(--radius-pill)",
              border: "1.5px solid var(--brand-border)",
              fontSize: "13.5px",
              outline: "none",
            }}
          />
        </div>
      </div>

      {/* Grid of Programs */}
      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "48px 24px",
            background: "var(--brand-surface-card)",
            borderRadius: "var(--radius-md)",
            border: "1px dashed var(--brand-border)",
          }}
        >
          <span style={{ fontSize: "32px" }}>🔍</span>
          <h4 style={{ margin: "12px 0 6px" }}>No matching programs found</h4>
          <p style={{ color: "var(--brand-muted)", fontSize: "14px", margin: 0 }}>
            Try adjusting your search terms or filter selection.
          </p>
        </div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((p, idx) => (
            <article key={p.slug || idx} className="card program-card">
              <div className="program-number">0{idx + 1}</div>
              <div style={{ display: "flex", gap: "6px", alignItems: "center", margin: "12px 0 8px" }}>
                <span className="badge">Verified Program</span>
                {p.featured && (
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      color: "var(--brand-gold-dark)",
                      background: "var(--brand-gold-light)",
                      padding: "2px 8px",
                      borderRadius: "4px",
                    }}
                  >
                    ★ Featured
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: "1.25rem", margin: "0 0 12px", lineHeight: 1.25 }}>
                {p.title}
              </h3>
              <p style={{ color: "var(--brand-muted)", fontSize: "14px", lineHeight: 1.6, flexGrow: 1 }}>
                {p.summary || p.content?.slice(0, 140) + "..."}
              </p>
              <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "1px solid var(--brand-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link
                  href={`/programs/${p.slug}`}
                  style={{ fontSize: "13px", fontWeight: 700, color: "var(--brand-primary)" }}
                >
                  Explore Details →
                </Link>
                <Link
                  href="/donate"
                  className="button button-outline small"
                  style={{ fontSize: "12px", padding: "5px 12px" }}
                >
                  Support Fund
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";

export interface PostData {
  id?: number;
  title: string;
  slug?: string;
  excerpt?: string | null;
  content?: string | null;
  category?: string | null;
  status: string;
  publishedAt?: string | Date | null;
  featured?: boolean;
}

interface NewsFilterGridProps {
  initialPosts: PostData[];
}

export function NewsFilterGrid({ initialPosts }: NewsFilterGridProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    { id: "ALL", label: "All Stories" },
    { id: "DISPATCH", label: "Field Dispatches" },
    { id: "IMPACT", label: "Impact Case Studies" },
    { id: "REPORT", label: "Annual & Audit Reports" },
    { id: "PRESS", label: "Press & Announcements" },
  ];

  const filtered = initialPosts.filter((p) => {
    const matchesSearch =
      search.trim() === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.excerpt && p.excerpt.toLowerCase().includes(search.toLowerCase())) ||
      (p.content && p.content.toLowerCase().includes(search.toLowerCase())) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedCategory === "ALL") return true;
    if (selectedCategory === "DISPATCH") {
      return p.category?.toLowerCase().includes("dispatch") || p.title.toLowerCase().includes("char") || p.title.toLowerCase().includes("water");
    }
    if (selectedCategory === "IMPACT") {
      return p.category?.toLowerCase().includes("impact") || p.title.toLowerCase().includes("women") || p.title.toLowerCase().includes("handloom");
    }
    if (selectedCategory === "REPORT") {
      return p.category?.toLowerCase().includes("report") || p.title.toLowerCase().includes("review") || p.title.toLowerCase().includes("climate");
    }
    if (selectedCategory === "PRESS") {
      return p.category?.toLowerCase().includes("press") || p.category?.toLowerCase().includes("announcement");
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
            placeholder="🔍 Search dispatches & news..."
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

      {/* Grid of Articles */}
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
          <span style={{ fontSize: "32px" }}>📖</span>
          <h4 style={{ margin: "12px 0 6px" }}>No stories found</h4>
          <p style={{ color: "var(--brand-muted)", fontSize: "14px", margin: 0 }}>
            Try a different search query or select another story topic.
          </p>
        </div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((post, idx) => (
            <article key={post.slug || idx} className="card story-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span className="eyebrow" style={{ fontSize: "11px", margin: 0 }}>
                  {post.category || "Field Update"}
                </span>
                <span style={{ fontSize: "12px", color: "var(--brand-muted)" }}>
                  ⏱ 3 min read
                </span>
              </div>
              <h3 style={{ fontSize: "1.25rem", margin: "6px 0 12px", lineHeight: 1.3 }}>
                {post.title}
              </h3>
              <p style={{ color: "var(--brand-muted)", fontSize: "14px", lineHeight: 1.6, flexGrow: 1 }}>
                {post.excerpt || post.content?.slice(0, 150) + "..."}
              </p>
              <div style={{ marginTop: "18px", paddingTop: "14px", borderTop: "1px solid var(--brand-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link
                  href={`/news/${post.slug}`}
                  style={{ fontSize: "13px", fontWeight: 700, color: "var(--brand-primary)" }}
                >
                  Read Full Story →
                </Link>
                <Link
                  href="/donate"
                  className="button button-outline small"
                  style={{ fontSize: "12px", padding: "4px 10px" }}
                >
                  Support Story
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

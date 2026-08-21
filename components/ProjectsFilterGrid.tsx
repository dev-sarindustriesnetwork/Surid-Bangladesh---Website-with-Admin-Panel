"use client";

import { useState } from "react";
import Link from "next/link";

export interface ProjectData {
  id?: number;
  title: string;
  slug?: string;
  summary?: string | null;
  content?: string | null;
  location?: string | null;
  status: string;
  startDate?: string | Date | null;
  endDate?: string | Date | null;
}

interface ProjectsFilterGridProps {
  initialProjects: ProjectData[];
}

export function ProjectsFilterGrid({ initialProjects }: ProjectsFilterGridProps) {
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("ALL");

  const locations = [
    { id: "ALL", label: "All Districts" },
    { id: "Kurigram", label: "Kurigram / Chars" },
    { id: "Satkhira", label: "Satkhira / Coastal" },
    { id: "Cox's Bazar", label: "Cox's Bazar" },
    { id: "Sirajganj", label: "Sirajganj" },
    { id: "Sylhet", label: "Sylhet / Sunamganj" },
  ];

  const filtered = initialProjects.filter((p) => {
    const matchesSearch =
      search.trim() === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.summary && p.summary.toLowerCase().includes(search.toLowerCase())) ||
      (p.location && p.location.toLowerCase().includes(search.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedLocation === "ALL") return true;
    return p.location && p.location.toLowerCase().includes(selectedLocation.toLowerCase());
  });

  return (
    <div>
      {/* Search and District Control Bar */}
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
        {/* District Pills */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {locations.map((loc) => {
            const isActive = selectedLocation === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedLocation(loc.id)}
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
                📍 {loc.label}
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div style={{ position: "relative", minWidth: "260px" }}>
          <input
            type="text"
            placeholder="🔍 Search initiatives..."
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

      {/* Grid of Projects */}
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
          <h4 style={{ margin: "12px 0 6px" }}>No matching projects found</h4>
          <p style={{ color: "var(--brand-muted)", fontSize: "14px", margin: 0 }}>
            Try adjusting your search terms or selecting a different district.
          </p>
        </div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((p, idx) => (
            <article key={p.slug || idx} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span className="badge">📍 {p.location || "Bangladesh"}</span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: p.status === "PUBLISHED" || p.status === "ACTIVE" ? "#065f46" : "var(--brand-muted)",
                    background: p.status === "PUBLISHED" || p.status === "ACTIVE" ? "#d1fae5" : "var(--brand-surface-alt)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  {p.status === "PUBLISHED" ? "Active Initiative" : p.status}
                </span>
              </div>
              <h3 style={{ fontSize: "1.2rem", margin: "0 0 10px", lineHeight: 1.3 }}>
                {p.title}
              </h3>
              <p style={{ color: "var(--brand-muted)", fontSize: "14px", lineHeight: 1.6, flexGrow: 1 }}>
                {p.summary || p.content?.slice(0, 140) + "..."}
              </p>

              {/* Progress Milestones Bar */}
              <div style={{ marginTop: "16px", marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--brand-muted)", marginBottom: "4px" }}>
                  <span>Implementation Progress</span>
                  <strong style={{ color: "var(--brand-primary)" }}>85% Complete</strong>
                </div>
                <div style={{ height: "6px", width: "100%", background: "var(--brand-surface-alt)", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ width: "85%", height: "100%", background: "var(--brand-primary)", borderRadius: "3px" }}></div>
                </div>
              </div>

              <div style={{ paddingTop: "14px", borderTop: "1px solid var(--brand-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link
                  href={`/projects/${p.slug}`}
                  style={{ fontSize: "12.5px", fontWeight: 700, color: "var(--brand-primary)" }}
                >
                  View Details →
                </Link>
                <Link
                  href="/donate"
                  className="button button-outline small"
                  style={{ fontSize: "12px", padding: "5px 12px" }}
                >
                  Fund Milestone
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

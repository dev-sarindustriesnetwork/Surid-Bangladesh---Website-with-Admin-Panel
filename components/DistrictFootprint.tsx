"use client";

import { useState } from "react";
import Link from "next/link";

interface DistrictInfo {
  id: string;
  name: string;
  division: string;
  beneficiaries: string;
  focusArea: string;
  status: "Active Field Operations" | "High Resilience Hub" | "Emerging Response";
  summary: string;
  keyInitiative: string;
}

const districts: DistrictInfo[] = [
  {
    id: "kurigram",
    name: "Kurigram & Northern Chars",
    division: "Rangpur Division",
    beneficiaries: "38,500+ lives",
    focusArea: "Off-grid solar water systems & flood mitigation",
    status: "Active Field Operations",
    summary: "Supporting isolated riverine char dwellers with clean drinking water and flood-adapted livelihoods.",
    keyInitiative: "Solar-Powered Deep Aquifer RO Filtration",
  },
  {
    id: "satkhira",
    name: "Satkhira & Coastal Belt",
    division: "Khulna Division",
    beneficiaries: "42,000+ lives",
    focusArea: "Mangrove restoration & saline-tolerant agriculture",
    status: "High Resilience Hub",
    summary: "Rebuilding natural storm break barriers while training farming families in salinity-resistant crops.",
    keyInitiative: "Sundarbans Perimeter Green Embankment",
  },
  {
    id: "coxsbazar",
    name: "Cox's Bazar & Ukhiya",
    division: "Chittagong Division",
    beneficiaries: "27,000+ lives",
    focusArea: "Host community skills training & reforestation",
    status: "Active Field Operations",
    summary: "Strengthening local household economy and ecological rehabilitation across hilly coastal corridors.",
    keyInitiative: "Youth Digital Literacy & Vocational Incubator",
  },
  {
    id: "sirajganj",
    name: "Sirajganj & Jamuna Basin",
    division: "Rajshahi Division",
    beneficiaries: "21,400+ lives",
    focusArea: "Women artisan cooperatives & riverbank erosion support",
    status: "Active Field Operations",
    summary: "Empowering female handloom weavers with micro-grants, design mentorship, and direct market access.",
    keyInitiative: "Women Handloom & Fair-Trade Collective",
  },
  {
    id: "sylhet",
    name: "Sylhet & Sunamganj Haor Basin",
    division: "Sylhet Division",
    beneficiaries: "16,800+ lives",
    focusArea: "Flash-flood emergency shelter & boat schooling",
    status: "High Resilience Hub",
    summary: "Providing continuous mobile primary education and floating medical clinics during annual monsoon flooding.",
    keyInitiative: "Floating Classrooms & Solar Clinic Boats",
  },
  {
    id: "bandarban",
    name: "Bandarban & CHT Region",
    division: "Chittagong Division",
    beneficiaries: "9,600+ lives",
    focusArea: "Indigenous community water gravity-flow systems",
    status: "Emerging Response",
    summary: "Constructing gravity-fed freshwater mountain networks for remote indigenous settlements.",
    keyInitiative: "Springwater Conservation & Gravity Pipelining",
  },
];

export function DistrictFootprint() {
  const [selectedId, setSelectedId] = useState<string>("kurigram");

  const activeDistrict = districts.find((d) => d.id === selectedId) || districts[0];

  return (
    <div
      style={{
        background: "var(--brand-surface-card)",
        border: "1px solid var(--brand-border)",
        borderRadius: "var(--radius-lg)",
        padding: "36px 32px",
        boxShadow: "var(--shadow-md)",
        margin: "40px 0",
      }}
    >
      <div style={{ marginBottom: "28px" }}>
        <span
          className="eyebrow"
          style={{
            background: "rgba(1, 81, 41, 0.08)",
            padding: "4px 14px",
            borderRadius: "var(--radius-pill)",
            display: "inline-block",
            marginBottom: "8px",
          }}
        >
          National Footprint
        </span>
        <h3 style={{ fontSize: "28px", margin: "4px 0 10px", letterSpacing: "-0.02em" }}>
          Where we work across Bangladesh
        </h3>
        <p style={{ color: "var(--brand-muted)", fontSize: "15px", margin: 0 }}>
          Operating in 18 districts with a focus on vulnerable ecological zones, flood plains, coastal belts, and indigenous valleys.
        </p>
      </div>

      {/* District Selector Tabs */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "8px",
          marginBottom: "28px",
          scrollbarWidth: "none",
        }}
      >
        {districts.map((d) => {
          const isActive = d.id === selectedId;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedId(d.id)}
              style={{
                padding: "10px 18px",
                borderRadius: "var(--radius-pill)",
                border: isActive ? "1.5px solid var(--brand-primary)" : "1px solid var(--brand-border)",
                background: isActive ? "var(--brand-primary-subtle)" : "var(--brand-surface-alt)",
                color: isActive ? "var(--brand-primary)" : "var(--brand-text)",
                fontWeight: 700,
                fontSize: "13.5px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
              }}
            >
              📍 {d.name.split("&")[0].trim()}
            </button>
          );
        })}
      </div>

      {/* Active District Detail Box */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "28px",
          background: "linear-gradient(135deg, #f8fbf9 0%, #ffffff 100%)",
          border: "1.5px solid var(--brand-border)",
          borderRadius: "var(--radius-md)",
          padding: "28px",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <span
              style={{
                background: "var(--brand-primary)",
                color: "#ffffff",
                fontSize: "11.5px",
                fontWeight: 800,
                padding: "3px 10px",
                borderRadius: "var(--radius-pill)",
                textTransform: "uppercase",
              }}
            >
              {activeDistrict.division}
            </span>
            <span style={{ fontSize: "12px", color: "var(--brand-muted)", fontWeight: 600 }}>
              {activeDistrict.status}
            </span>
          </div>

          <h4 style={{ fontSize: "22px", margin: "8px 0 12px", color: "var(--brand-text)" }}>
            {activeDistrict.name}
          </h4>
          <p style={{ fontSize: "14.5px", color: "var(--brand-muted)", lineHeight: 1.6, margin: "0 0 16px" }}>
            {activeDistrict.summary}
          </p>

          <div style={{ display: "flex", gap: "20px", marginTop: "12px" }}>
            <div>
              <span style={{ display: "block", fontSize: "12px", color: "var(--brand-muted)", fontWeight: 700 }}>
                DIRECT REACH
              </span>
              <strong style={{ fontSize: "18px", color: "var(--brand-primary)" }}>
                {activeDistrict.beneficiaries}
              </strong>
            </div>
            <div>
              <span style={{ display: "block", fontSize: "12px", color: "var(--brand-muted)", fontWeight: 700 }}>
                FIELD STATUS
              </span>
              <strong style={{ fontSize: "14px", color: "var(--brand-text)" }}>
                100% Operational
              </strong>
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#ffffff",
            border: "1px solid var(--brand-border)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span style={{ fontSize: "12px", color: "var(--brand-gold-dark)", fontWeight: 800, textTransform: "uppercase" }}>
              FLAGSHIP REGIONAL INTERVENTION
            </span>
            <h5 style={{ fontSize: "16px", margin: "6px 0 10px", color: "var(--brand-text)" }}>
              {activeDistrict.keyInitiative}
            </h5>
            <p style={{ fontSize: "13.5px", color: "var(--brand-muted)", margin: 0, lineHeight: 1.5 }}>
              Core focus area: <strong>{activeDistrict.focusArea}</strong>
            </p>
          </div>

          <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
            <Link
              href="/projects"
              className="button button-outline small"
              style={{ flex: 1, textAlign: "center" }}
            >
              View Active Projects →
            </Link>
            <Link
              href="/donate"
              className="button button-secondary small"
              style={{ flex: 1, textAlign: "center" }}
            >
              Support Region →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

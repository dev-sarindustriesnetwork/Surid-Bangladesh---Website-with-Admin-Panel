"use client";

import { useState } from "react";
import Link from "next/link";

interface Tier {
  amount: number;
  label: string;
  badge: string;
  impacts: {
    icon: string;
    title: string;
    description: string;
  }[];
}

const tiers: Tier[] = [
  {
    amount: 500,
    label: "৳500",
    badge: "Community Starter",
    impacts: [
      {
        icon: "💧",
        title: "Clean Water Access",
        description: "Provides water purification tablets and basic hygiene kits for 1 rural family for a month.",
      },
      {
        icon: "🌱",
        title: "Mangrove Saplings",
        description: "Plants and nurtures 10 climate-resilient mangrove saplings in coastal embankments.",
      },
    ],
  },
  {
    amount: 1000,
    label: "৳1,000",
    badge: "Most Popular",
    impacts: [
      {
        icon: "📚",
        title: "School Essentials",
        description: "Equips 2 underprivileged children with complete textbooks, notebooks, and learning supplies.",
      },
      {
        icon: "🍲",
        title: "Emergency Nutrition",
        description: "Delivers emergency dry ration package to a vulnerable char household.",
      },
    ],
  },
  {
    amount: 2500,
    label: "৳2,500",
    badge: "High Impact",
    impacts: [
      {
        icon: "☀️",
        title: "Solar Study Lamp",
        description: "Provides 2 off-grid solar study lamps for students living in non-electrified riverine chars.",
      },
      {
        icon: "🩺",
        title: "Mobile Health Clinic Care",
        description: "Covers free diagnostic checkups and essential medicines for 8 elderly villagers.",
      },
    ],
  },
  {
    amount: 5000,
    label: "৳5,000",
    badge: "Transformative",
    impacts: [
      {
        icon: "🧵",
        title: "Women's Livelihood Toolkit",
        description: "Funds sewing and handicraft starter materials for a rural woman micro-entrepreneur.",
      },
      {
        icon: "🚰",
        title: "Bio-Sand Water Filter",
        description: "Installs a durable bio-sand community filtration unit serving 20+ villagers daily.",
      },
    ],
  },
  {
    amount: 10000,
    label: "৳10,000",
    badge: "Sustained Partner",
    impacts: [
      {
        icon: "🏫",
        title: "Year-Long Student Scholarship",
        description: "Fully sponsors tuition, school uniforms, mentorship, and exam fees for a high school student.",
      },
      {
        icon: "🌾",
        title: "Climate-Smart Seed Bank",
        description: "Establishes a saline-tolerant vegetable nursery for a cooperative of 15 marginal farmers.",
      },
    ],
  },
];

export function DonationImpactCalculator() {
  const [selectedAmount, setSelectedAmount] = useState<number>(1000);

  const activeTier = tiers.find((t) => t.amount === selectedAmount) || tiers[1];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f4fbf7 100%)",
        border: "1.5px solid var(--brand-border)",
        borderRadius: "var(--radius-lg)",
        padding: "36px 32px",
        boxShadow: "0 12px 36px rgba(1, 81, 41, 0.08)",
        margin: "40px 0",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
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
          Tangible Outcomes
        </span>
        <h3 style={{ fontSize: "28px", margin: "4px 0 10px", letterSpacing: "-0.02em" }}>
          See what your contribution achieves
        </h3>
        <p style={{ color: "var(--brand-muted)", fontSize: "15px", maxWidth: "600px", margin: "0 auto" }}>
          Every Taka is deployed with 100% audit transparency directly into community resilience, education, and ecological protection.
        </p>
      </div>

      {/* Amount Selector Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "32px",
        }}
      >
        {tiers.map((tier) => {
          const isSelected = tier.amount === selectedAmount;
          return (
            <button
              key={tier.amount}
              type="button"
              onClick={() => setSelectedAmount(tier.amount)}
              style={{
                padding: "12px 24px",
                borderRadius: "var(--radius-pill)",
                border: isSelected ? "2px solid var(--brand-primary)" : "1.5px solid var(--brand-border)",
                background: isSelected ? "var(--brand-primary)" : "#ffffff",
                color: isSelected ? "#ffffff" : "var(--brand-text)",
                fontWeight: 800,
                fontSize: "16px",
                cursor: "pointer",
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                transform: isSelected ? "scale(1.05)" : "scale(1)",
                boxShadow: isSelected ? "0 6px 18px rgba(1, 81, 41, 0.25)" : "0 2px 6px rgba(0,0,0,0.03)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>{tier.label}</span>
              {tier.badge && (
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: "10px",
                    background: isSelected ? "rgba(255, 255, 255, 0.25)" : "var(--brand-surface-alt)",
                    color: isSelected ? "#ffffff" : "var(--brand-primary)",
                  }}
                >
                  {tier.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Impact Details Card Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "32px",
        }}
      >
        {activeTier.impacts.map((impact, idx) => (
          <div
            key={idx}
            style={{
              background: "#ffffff",
              border: "1px solid var(--brand-border)",
              borderRadius: "var(--radius-md)",
              padding: "24px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
              transition: "transform 0.2s ease",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ fontSize: "36px", lineHeight: 1 }}>{impact.icon}</div>
            <h4 style={{ fontSize: "18px", margin: "4px 0 0", color: "var(--brand-text)" }}>
              {impact.title}
            </h4>
            <p style={{ margin: 0, fontSize: "14px", color: "var(--brand-muted)", lineHeight: 1.55 }}>
              {impact.description}
            </p>
          </div>
        ))}
      </div>

      {/* Action Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          paddingTop: "24px",
          borderTop: "1px solid var(--brand-border)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "20px" }}>🛡️</span>
          <div>
            <strong style={{ display: "block", fontSize: "14px", color: "var(--brand-text)" }}>
              Verified Direct Impact Guarantee
            </strong>
            <span style={{ fontSize: "12.5px", color: "var(--brand-muted)" }}>
              Official receipt issued instantly with tracked audit reference.
            </span>
          </div>
        </div>

        <Link
          className="button button-secondary"
          href="/donate"
          style={{ padding: "14px 32px", fontSize: "15px", fontWeight: 800 }}
        >
          Donate ৳{activeTier.amount.toLocaleString()} Now →
        </Link>
      </div>
    </div>
  );
}

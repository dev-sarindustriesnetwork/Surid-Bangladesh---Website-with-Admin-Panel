interface SDGGoal {
  number: number;
  title: string;
  suridImpact: string;
  color: string;
  icon: string;
}

const sdgs: SDGGoal[] = [
  {
    number: 1,
    title: "No Poverty",
    suridImpact: "Ultra-poor household livelihood seed grants, vocational skills incubation, and women handloom micro-enterprises.",
    color: "#e5243b",
    icon: "🤝",
  },
  {
    number: 3,
    title: "Good Health & Well-Being",
    suridImpact: "Floating clinic boat services, arsenic-free tube-wells, and maternal health kits for remote riverine chars.",
    color: "#4c9f38",
    icon: "🩺",
  },
  {
    number: 4,
    title: "Quality Education",
    suridImpact: "Solar-powered study centers, secondary school scholarship stipends, and mobile char libraries.",
    color: "#c5192d",
    icon: "📚",
  },
  {
    number: 6,
    title: "Clean Water & Sanitation",
    suridImpact: "Bio-sand filtration units, reverse osmosis solar plants, and community hygiene sanitization blocks.",
    color: "#26bde2",
    icon: "🚰",
  },
  {
    number: 13,
    title: "Climate Action",
    suridImpact: "Coastal mangrove reforestation, saline-tolerant nurseries, and community disaster preparedness teams.",
    color: "#3f7e44",
    icon: "🌱",
  },
  {
    number: 17,
    title: "Partnerships for the Goals",
    suridImpact: "Cross-sector collaboration with local government unions, international NGOs, and grassroots community CBOs.",
    color: "#19486a",
    icon: "🌐",
  },
];

export function SDGMatrix() {
  return (
    <div style={{ margin: "48px 0" }}>
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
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
          Global Alignment
        </span>
        <h3 style={{ fontSize: "28px", margin: "4px 0 10px", letterSpacing: "-0.02em" }}>
          Targeted Sustainable Development Goals (SDGs)
        </h3>
        <p style={{ color: "var(--brand-muted)", fontSize: "15px", maxWidth: "600px", margin: "0 auto" }}>
          SURID Bangladesh maps every dollar of expenditure and programmatic outcome against the United Nations 2030 Global Agenda.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {sdgs.map((sdg) => (
          <div
            key={sdg.number}
            style={{
              background: "var(--brand-surface-card)",
              border: "1px solid var(--brand-border)",
              borderRadius: "var(--radius-md)",
              padding: "24px",
              boxShadow: "var(--shadow-sm)",
              display: "flex",
              gap: "16px",
              alignItems: "flex-start",
              borderLeft: `5px solid ${sdg.color}`,
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "var(--radius-sm)",
                background: `${sdg.color}18`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                flexShrink: 0,
              }}
            >
              {sdg.icon}
            </div>
            <div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 800,
                  color: sdg.color,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                SDG {sdg.number} • {sdg.title}
              </span>
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: "13.5px",
                  color: "var(--brand-text-secondary)",
                  lineHeight: 1.55,
                }}
              >
                {sdg.suridImpact}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/Page";
import { SectionHeading } from "@/components/SectionHeading";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Financial Transparency & Audits | ${brand.name}`,
  description: "Complete financial transparency, statutory audit reports, fund allocation disclosures, and donor accountability framework for SURID Bangladesh.",
};

export default function TransparencyPage() {
  const allocations = [
    { label: "Direct Field Programs & Procurement", percentage: 88, color: "var(--brand-primary)", desc: "Community water plants, solar arrays, school learning toolkits, and relief supplies." },
    { label: "Monitoring, Field Safety & Evaluation", percentage: 8, color: "var(--brand-gold)", desc: "Independent field audits, water laboratory testing, and engineering inspections." },
    { label: "Administration & Donor Support", percentage: 4, color: "var(--brand-secondary)", desc: "Statutory compliance, payment gateway reconciliation, and financial auditing." },
  ];

  const auditReports = [
    {
      year: "FY 2024 - 2025",
      title: "Annual Financial Statement & Program Audit Report",
      auditor: "Chartered Accountants & Statutory Reviewers",
      status: "Unqualified (Clean Opinion)",
      metrics: "৳ 24.8M Program Outlay",
    },
    {
      year: "FY 2023 - 2024",
      title: "Statutory Audit & Impact Assessment Report",
      auditor: "Registered NGO Audit Panel",
      status: "Verified & Approved",
      metrics: "৳ 18.2M Program Outlay",
    },
    {
      year: "FY 2022 - 2023",
      title: "Community Program & Donor Funds Reconciliation",
      auditor: "Independent Chartered Accountants",
      status: "Full Statutory Compliance",
      metrics: "৳ 14.5M Program Outlay",
    },
  ];

  const governancePrinciples = [
    {
      icon: "📜",
      title: "100% Cryptographic Donation References",
      desc: "Every single donor contribution is assigned a unique reference code that can be audited anytime through our online verification portal.",
    },
    {
      icon: "🏛️",
      title: "Multi-Signatory Dedicated Bank Accounts",
      desc: "All incoming program funds are held in dedicated organizational accounts requiring dual-executive authorization for disbursement.",
    },
    {
      icon: "🔍",
      title: "Zero Tolerance Anti-Corruption Policy",
      desc: "Open procurement tenders, community-witnessed distribution handovers, and public beneficiary registries at village council offices.",
    },
    {
      icon: "📊",
      title: "Publicly Accessible Milestone Audits",
      desc: "Project milestones are cataloged with GPS geotagged photographic proof and local government coordination certificates.",
    },
  ];

  return (
    <Page>
      {/* Header */}
      <section className="page-head">
        <span className="eyebrow">Governance & Accountability</span>
        <h1>Transparency is Our Core Foundation</h1>
        <p>
          We hold ourselves to the highest standards of financial integrity, operational clarity, and accountability to our donors, grassroots communities, and regulatory bodies.
        </p>
      </section>

      {/* Fund Allocation Section */}
      <section className="section">
        <SectionHeading
          eyebrow="Fund Utilization"
          title="Where Every Taka Goes"
          description="We maintain strict operational discipline to maximize the percentage of every contribution delivered directly to frontline community programs."
        />

        <div style={{ maxWidth: "900px", margin: "0 auto 48px" }}>
          {/* Visual Ratio Bar */}
          <div
            style={{
              height: "24px",
              width: "100%",
              display: "flex",
              borderRadius: "var(--radius-pill)",
              overflow: "hidden",
              border: "1px solid var(--brand-border)",
              boxShadow: "var(--shadow-sm)",
              marginBottom: "24px",
            }}
          >
            <div style={{ width: "88%", background: "var(--brand-primary)" }} title="88% Field Programs" />
            <div style={{ width: "8%", background: "var(--brand-gold)" }} title="8% Monitoring" />
            <div style={{ width: "4%", background: "var(--brand-secondary)" }} title="4% Admin" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            {allocations.map((item) => (
              <div
                key={item.label}
                className="card"
                style={{ padding: "24px", borderTop: `4px solid ${item.color}` }}
              >
                <div style={{ fontSize: "36px", fontWeight: 900, fontFamily: "var(--font-heading)", color: item.color }}>
                  {item.percentage}%
                </div>
                <strong style={{ fontSize: "15px", color: "var(--brand-text)", display: "block", margin: "6px 0 4px" }}>
                  {item.label}
                </strong>
                <p style={{ fontSize: "13px", color: "var(--brand-muted)", margin: 0, lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance & Anti-Corruption Framework */}
      <section className="section section-soft">
        <SectionHeading
          eyebrow="Safeguards"
          title="Our Four Pillars of Accountability"
          description="Built-in structural controls ensure all resources are deployed responsibly and transparently."
        />

        <div className="grid grid-2" style={{ gap: "24px" }}>
          {governancePrinciples.map((g) => (
            <article key={g.title} className="card" style={{ padding: "32px" }}>
              <div style={{ fontSize: "32px", marginBottom: "16px" }}>{g.icon}</div>
              <h3 style={{ fontSize: "19px", margin: "0 0 10px" }}>{g.title}</h3>
              <p style={{ color: "var(--brand-muted)", fontSize: "14.5px", lineHeight: 1.6, margin: 0 }}>
                {g.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Audited Reports Archive */}
      <section className="section">
        <SectionHeading
          eyebrow="Annual Filings"
          title="Statutory Audited Financial Statements"
          description="Summaries of independent chartered accountant audits conducted in accordance with Bangladesh financial reporting standards."
        />

        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ display: "grid", gap: "16px" }}>
            {auditReports.map((report) => (
              <div
                key={report.year}
                className="card"
                style={{
                  padding: "24px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "16px",
                }}
              >
                <div>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "4px" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        padding: "2px 8px",
                        borderRadius: "var(--radius-pill)",
                        background: "var(--brand-primary-subtle)",
                        color: "var(--brand-primary)",
                      }}
                    >
                      {report.year}
                    </span>
                    <span style={{ fontSize: "12px", color: "#065f46", fontWeight: 700 }}>
                      ● {report.status}
                    </span>
                  </div>
                  <h4 style={{ fontSize: "17px", margin: "0 0 4px" }}>{report.title}</h4>
                  <span style={{ fontSize: "13px", color: "var(--brand-muted)" }}>
                    Audited by: {report.auditor} • <strong>{report.metrics}</strong>
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="button button-outline small"
                  style={{ fontSize: "12.5px" }}
                >
                  Request Full Audit Copy →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Reference Verification Banner */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "40px",
            borderRadius: "var(--radius-xl)",
            background: "linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark))",
            color: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "24px",
            boxShadow: "var(--shadow-xl)",
          }}
        >
          <div>
            <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-accent)", fontWeight: 800 }}>
              Live Audit Lookup
            </span>
            <h3 style={{ color: "#fff", fontSize: "24px", margin: "8px 0 10px" }}>
              Verify a Donation Reference Online
            </h3>
            <p style={{ color: "#d2e4d9", fontSize: "14.5px", margin: 0, maxWidth: "500px" }}>
              Have your donation reference code? Audit your transaction record and view your verified electronic receipt anytime.
            </p>
          </div>
          <Link
            href="/donation-status"
            className="button button-gold"
            style={{ fontSize: "15px", padding: "14px 28px" }}
          >
            Audit Reference Code →
          </Link>
        </div>
      </section>
    </Page>
  );
}

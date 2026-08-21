import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { SDGMatrix } from "@/components/SDGMatrix";
import { DistrictFootprint } from "@/components/DistrictFootprint";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { ImpactService } from "@/lib/services";

const principles = [
  {
    title: "Measurable Reach & Census Grounding",
    tag: "Data Accuracy",
    desc: "We collect ground-level census and beneficiary data to track the exact scope of every distribution, training session, and solar installation.",
  },
  {
    title: "Durable Perpetual Outcomes",
    tag: "Long-Term Value",
    desc: "We focus exclusively on interventions that build perpetual self-reliance, local maintenance capacity, and environmental rejuvenation.",
  },
  {
    title: "Continuous Open-Book Auditing",
    tag: "Adaptability & Trust",
    desc: "Field feedback, third-party audit verification, and open quarterly balance sheets ensure complete donor trust and program excellence.",
  },
];

export default async function Impact() {
  const metricList = await ImpactService.getAll();

  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">Measurable Results</span>
        <h1>Evidence-driven impact you can trust.</h1>
        <p>
          At SURID Bangladesh, every donation, program hour, and community partnership is tracked with rigorous verification and transparent reporting.
        </p>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Key Indicators"
          title="Numbers that reflect real lives touched."
          description="Our impact metrics reflect verified progress across education, environmental restoration, and resilient livelihood programs."
        />
        <div className="grid">
          {metricList.map((m) => (
            <article
              className="card"
              key={m.label}
              style={{
                background: "linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark))",
                color: "var(--brand-white)",
                border: "none",
                boxShadow: "0 10px 30px rgba(1, 81, 41, 0.18)",
              }}
            >
              <div
                style={{
                  fontSize: "44px",
                  fontWeight: 900,
                  fontFamily: "var(--font-heading)",
                  color: "var(--brand-accent)",
                  lineHeight: 1,
                }}
              >
                {m.value}
              </div>
              <h3 style={{ color: "var(--brand-white)", fontSize: "19px", marginTop: "12px", marginBottom: "6px" }}>
                {m.label}
              </h3>
              <p style={{ color: "#d2e5da", margin: 0, fontSize: "14px" }}>
                {m.period ? `${m.period} • ` : ""}{m.unit || "Verified Data"}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Sustainable Development Goals Matrix */}
      <section className="section" style={{ paddingTop: 0 }}>
        <SDGMatrix />
      </section>

      {/* Accountability Framework */}
      <section className="section section-soft">
        <SectionHeading
          eyebrow="Accountability Framework"
          title="How we measure and report our progress."
          description="Transparent, evidence-based practices that ensure donor trust and community respect."
        />
        <div className="grid">
          {principles.map((p, i) => (
            <article className="card" key={p.title}>
              <span className="card-index">0{i + 1} • {p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Regional Footprint */}
      <section className="section" style={{ paddingTop: 0 }}>
        <DistrictFootprint />
      </section>

      {/* Grassroots Voices */}
      <section className="section" style={{ paddingTop: 0 }}>
        <TestimonialSlider />
      </section>

      {/* Official Audit Documents & Attachments */}
      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHeading
          eyebrow="Institutional Transparency"
          title="Verified Audit Reports & Governance Documents"
          description="Download our statutory external audit reports, organization profiles, and financial transparency statements."
        />
        <div className="grid grid-3">
          <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontSize: "28px" }}>📑</span>
              <h4 style={{ fontSize: "17px", margin: "10px 0 6px" }}>Annual Audit Report 2025-26</h4>
              <p style={{ fontSize: "13.5px", color: "var(--brand-muted)", margin: 0, lineHeight: 1.5 }}>
                Statutory audit statement verifying 100% program fund allocations across 18 districts.
              </p>
            </div>
            <a
              href="/reports/surid-annual-audit-report-2025.pdf"
              target="_blank"
              download
              className="button button-outline small"
              style={{ marginTop: "18px", textAlign: "center" }}
            >
              📥 Download Audit PDF
            </a>
          </div>

          <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontSize: "28px" }}>🏛️</span>
              <h4 style={{ fontSize: "17px", margin: "10px 0 6px" }}>Organization Profile</h4>
              <p style={{ fontSize: "13.5px", color: "var(--brand-muted)", margin: 0, lineHeight: 1.5 }}>
                Complete overview of governance structure, advisory board, and executive leadership.
              </p>
            </div>
            <a
              href="/docs/surid-organization-profile.pdf"
              target="_blank"
              download
              className="button button-outline small"
              style={{ marginTop: "18px", textAlign: "center" }}
            >
              📥 Download Profile PDF
            </a>
          </div>

          <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontSize: "28px" }}>🛡️</span>
              <h4 style={{ fontSize: "17px", margin: "10px 0 6px" }}>Financial Transparency Summary</h4>
              <p style={{ fontSize: "13.5px", color: "var(--brand-muted)", margin: 0, lineHeight: 1.5 }}>
                Donor reconciliation standards, SSLCOMMERZ gateway verification, and audit trail rules.
              </p>
            </div>
            <a
              href="/reports/surid-financial-transparency-summary.pdf"
              target="_blank"
              download
              className="button button-outline small"
              style={{ marginTop: "18px", textAlign: "center" }}
            >
              📥 Download Summary PDF
            </a>
          </div>
        </div>
      </section>

      <CTA />
    </Page>
  );
}

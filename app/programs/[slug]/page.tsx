import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { ProgramsService, ProjectsService } from "@/lib/services";
import { brand } from "@/lib/brand";

interface ProgramDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProgramDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const program = await ProgramsService.getBySlug(slug);
  if (!program) return { title: "Program Not Found" };

  return {
    title: `${program.title} | ${brand.name}`,
    description: program.summary || program.content?.slice(0, 160),
    openGraph: {
      title: `${program.title} | ${brand.name}`,
      description: program.summary || program.content?.slice(0, 160),
    },
  };
}

export default async function ProgramDetailPage({ params }: ProgramDetailProps) {
  const { slug } = await params;
  const program = await ProgramsService.getBySlug(slug);

  if (!program) {
    notFound();
  }

  const allProjects = await ProjectsService.getAll();
  const relatedProjects = allProjects.slice(0, 2);

  const pillars = [
    { title: "Direct Community Ownership", desc: "Locally elected committees oversee implementation and sustainability." },
    { title: "Ecological Safeguards", desc: "Native biodiversity preservation and climate resilience built into every step." },
    { title: "Audited Transparency", desc: "Every taka spent is tracked with public verification and annual statutory reporting." },
  ];

  return (
    <Page>
      {/* Header & Breadcrumb */}
      <section className="page-head">
        <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--brand-muted)", marginBottom: "16px" }}>
          <Link href="/" style={{ color: "var(--brand-primary)" }}>Home</Link>
          <span>/</span>
          <Link href="/programs" style={{ color: "var(--brand-primary)" }}>Programs</Link>
          <span>/</span>
          <span style={{ fontWeight: 600 }}>{program.title}</span>
        </div>
        <span className="eyebrow">Strategic Development Stream</span>
        <h1 style={{ maxWidth: "900px" }}>{program.title}</h1>
        <p style={{ maxWidth: "800px" }}>
          {program.summary || program.content}
        </p>
      </section>

      {/* Main Content & Strategic Pillars */}
      <section className="section">
        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "48px", alignItems: "start" }}>
          <div>
            <div className="card" style={{ padding: "36px", marginBottom: "32px" }}>
              <span className="eyebrow">Program Overview</span>
              <h2 style={{ fontSize: "28px", margin: "8px 0 20px" }}>Comprehensive Intervention Strategy</h2>
              <div style={{ color: "var(--brand-text-secondary)", fontSize: "16px", lineHeight: 1.8 }}>
                <p style={{ marginBottom: "16px" }}>
                  {program.content || program.summary}
                </p>
                <p>
                  SURID Bangladesh conducts rigorous grassroots needs assessments prior to deploying field teams. Through cross-sectoral partnerships with regional councils, local educators, and technical specialists, our {program.title.toLowerCase()} stream creates sustainable impact that remains durable long after initial project commissioning.
                </p>
              </div>
            </div>

            {/* Strategic Pillars */}
            <div style={{ marginBottom: "40px" }}>
              <span className="eyebrow">Execution Model</span>
              <h3 style={{ fontSize: "22px", margin: "8px 0 20px" }}>Key Operational Principles</h3>
              <div style={{ display: "grid", gap: "16px" }}>
                {pillars.map((pillar, i) => (
                  <div
                    key={pillar.title}
                    style={{
                      display: "flex",
                      gap: "18px",
                      background: "var(--brand-surface-card)",
                      padding: "20px 24px",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--brand-border)",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background: "var(--brand-primary-subtle)",
                        color: "var(--brand-primary)",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 900,
                        fontSize: "14px",
                        flexShrink: 0,
                      }}
                    >
                      0{i + 1}
                    </div>
                    <div>
                      <strong style={{ fontSize: "16px", color: "var(--brand-text)", display: "block", marginBottom: "4px" }}>
                        {pillar.title}
                      </strong>
                      <span style={{ fontSize: "14px", color: "var(--brand-muted)", lineHeight: 1.5 }}>
                        {pillar.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Projects */}
            <div>
              <span className="eyebrow">Field Portfolio</span>
              <h3 style={{ fontSize: "22px", margin: "8px 0 20px" }}>Related Active Projects</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {relatedProjects.map((proj) => (
                  <article key={proj.title} className="card" style={{ padding: "24px" }}>
                    <span className="badge">📍 {proj.location || "Bangladesh"}</span>
                    <h4 style={{ fontSize: "17px", margin: "12px 0 8px" }}>{proj.title}</h4>
                    <p style={{ fontSize: "13.5px", color: "var(--brand-muted)", marginBottom: "16px", flexGrow: 1 }}>
                      {proj.summary?.slice(0, 100)}...
                    </p>
                    <Link
                      href={`/projects/${proj.slug}`}
                      style={{ fontSize: "13px", fontWeight: 700, color: "var(--brand-primary)" }}
                    >
                      View Project Details →
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right Action Sidebar */}
          <div style={{ position: "sticky", top: "100px", display: "grid", gap: "24px" }}>
            <div
              style={{
                background: "linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark))",
                color: "#ffffff",
                padding: "32px",
                borderRadius: "var(--radius-xl)",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-accent)" }}>
                Support This Cause
              </span>
              <h3 style={{ color: "#ffffff", fontSize: "22px", margin: "12px 0 14px" }}>
                Sponsor Community Initiatives
              </h3>
              <p style={{ color: "#d2e4d9", fontSize: "14px", lineHeight: 1.6, marginBottom: "24px" }}>
                Your financial contribution goes directly towards procurement, training toolkits, and infrastructure under this stream.
              </p>
              <Link
                href="/donate"
                className="button button-gold"
                style={{ width: "100%", textAlign: "center", marginBottom: "12px" }}
              >
                Donate to Program →
              </Link>
              <Link
                href="/contact"
                className="button button-outline"
                style={{ width: "100%", textAlign: "center", borderColor: "rgba(255,255,255,0.4)", color: "#ffffff" }}
              >
                Institutional Partnership
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="card" style={{ padding: "28px" }}>
              <h4 style={{ fontSize: "16px", margin: "0 0 16px" }}>Program Information</h4>
              <div style={{ display: "grid", gap: "12px", fontSize: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--brand-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--brand-muted)" }}>Program Status:</span>
                  <strong style={{ color: "var(--brand-primary)" }}>● Active in 18 Districts</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--brand-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--brand-muted)" }}>Target SDGs:</span>
                  <strong>SDG 1, 4, 6, 13</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--brand-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--brand-muted)" }}>Audit Cycle:</span>
                  <strong>Annual Statutory</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--brand-muted)" }}>Verification:</span>
                  <strong>100% Accountable</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </Page>
  );
}

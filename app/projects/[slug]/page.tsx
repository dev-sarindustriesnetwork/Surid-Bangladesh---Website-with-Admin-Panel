import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { ProjectsService } from "@/lib/services";
import { brand } from "@/lib/brand";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await ProjectsService.getBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | ${brand.name}`,
    description: project.summary || project.content?.slice(0, 160),
    openGraph: {
      title: `${project.title} | ${brand.name}`,
      description: project.summary || project.content?.slice(0, 160),
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = await ProjectsService.getBySlug(slug);

  if (!project) {
    notFound();
  }

  const milestones = [
    { label: "Community Needs Assessment & Baseline Survey", status: "Completed", date: "Phase 1" },
    { label: "Material Procurement & Local Committee Formation", status: "Completed", date: "Phase 2" },
    { label: "Field Installation & Grassroots Training Workshop", status: "Active Execution", date: "Phase 3" },
    { label: "Independent Post-Implementation Impact Audit", status: "Scheduled", date: "Phase 4" },
  ];

  return (
    <Page>
      {/* Header & Breadcrumbs */}
      <section className="page-head">
        <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--brand-muted)", marginBottom: "16px" }}>
          <Link href="/" style={{ color: "var(--brand-primary)" }}>Home</Link>
          <span>/</span>
          <Link href="/projects" style={{ color: "var(--brand-primary)" }}>Projects</Link>
          <span>/</span>
          <span style={{ fontWeight: 600 }}>{project.title}</span>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
          <span className="badge">📍 {project.location || "Bangladesh"}</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 800,
              color: "#065f46",
              background: "#d1fae5",
              padding: "4px 10px",
              borderRadius: "var(--radius-pill)",
              textTransform: "uppercase",
            }}
          >
            ● {project.status}
          </span>
        </div>
        <h1 style={{ maxWidth: "900px" }}>{project.title}</h1>
        <p style={{ maxWidth: "800px" }}>
          {project.summary || project.content}
        </p>
      </section>

      {/* Main Content & Milestone Tracker */}
      <section className="section">
        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "48px", alignItems: "start" }}>
          <div>
            <div className="card" style={{ padding: "36px", marginBottom: "32px" }}>
              <span className="eyebrow">Project Footprint</span>
              <h2 style={{ fontSize: "28px", margin: "8px 0 20px" }}>Field Implementation Details</h2>
              <div style={{ color: "var(--brand-text-secondary)", fontSize: "16px", lineHeight: 1.8 }}>
                <p style={{ marginBottom: "16px" }}>
                  {project.content || project.summary}
                </p>
                <p>
                  Operating directly within {project.location || "target district communities"}, this project integrates local materials, village self-help groups, and continuous environmental safeguards to ensure that every asset delivered delivers tangible, verifiable benefits to vulnerable families.
                </p>
              </div>
            </div>

            {/* Implementation Milestones */}
            <div style={{ marginBottom: "40px" }}>
              <span className="eyebrow">Progress Tracker</span>
              <h3 style={{ fontSize: "22px", margin: "8px 0 20px" }}>Project Milestones & Lifecycle</h3>
              <div style={{ display: "grid", gap: "14px" }}>
                {milestones.map((m, i) => (
                  <div
                    key={m.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: "var(--brand-surface-card)",
                      padding: "18px 24px",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--brand-border)",
                    }}
                  >
                    <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                      <span
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          background: m.status === "Completed" ? "var(--brand-primary)" : "var(--brand-surface-alt)",
                          color: m.status === "Completed" ? "#fff" : "var(--brand-muted)",
                          display: "grid",
                          placeItems: "center",
                          fontSize: "12px",
                          fontWeight: 700,
                        }}
                      >
                        {m.status === "Completed" ? "✓" : i + 1}
                      </span>
                      <div>
                        <strong style={{ fontSize: "15px", color: "var(--brand-text)", display: "block" }}>
                          {m.label}
                        </strong>
                        <span style={{ fontSize: "12px", color: "var(--brand-muted)" }}>
                          {m.date}
                        </span>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: "var(--radius-pill)",
                        background: m.status === "Completed" ? "#d1fae5" : m.status === "Active Execution" ? "#fef3c7" : "var(--brand-surface-alt)",
                        color: m.status === "Completed" ? "#065f46" : m.status === "Active Execution" ? "#92400e" : "var(--brand-muted)",
                      }}
                    >
                      {m.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Action Sidebar */}
          <div style={{ position: "sticky", top: "100px", display: "grid", gap: "24px" }}>
            <div
              style={{
                background: "var(--brand-surface-card)",
                border: "1px solid var(--brand-border)",
                padding: "32px",
                borderRadius: "var(--radius-xl)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <span className="eyebrow">Direct Engagement</span>
              <h3 style={{ fontSize: "20px", margin: "8px 0 14px" }}>
                Support this Project
              </h3>
              <p style={{ color: "var(--brand-muted)", fontSize: "14px", lineHeight: 1.6, marginBottom: "20px" }}>
                Fund equipment, solar modules, or community tools specifically allocated to this regional project.
              </p>
              <Link
                href="/donate"
                className="button button-secondary"
                style={{ width: "100%", textAlign: "center", marginBottom: "10px" }}
              >
                Donate to this Project →
              </Link>
              <Link
                href="/contact"
                className="button button-outline"
                style={{ width: "100%", textAlign: "center" }}
              >
                Request Field Report
              </Link>
            </div>

            <div className="card" style={{ padding: "28px" }}>
              <h4 style={{ fontSize: "16px", margin: "0 0 16px" }}>Location & Scope</h4>
              <div style={{ display: "grid", gap: "12px", fontSize: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--brand-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--brand-muted)" }}>District / Region:</span>
                  <strong>{project.location || "National Scope"}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--brand-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--brand-muted)" }}>Beneficiary Cohort:</span>
                  <strong>Rural Communities</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--brand-muted)" }}>Supervision:</span>
                  <strong style={{ color: "var(--brand-primary)" }}>SURID Field Engineers</strong>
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

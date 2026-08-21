import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { CampaignsService } from "@/lib/services";
import { DonationImpactCalculator } from "@/components/DonationImpactCalculator";
import { brand } from "@/lib/brand";

interface CampaignDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CampaignDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const campaign = await CampaignsService.getBySlug(slug);
  if (!campaign) return { title: "Campaign Not Found" };

  return {
    title: `${campaign.title} | ${brand.name}`,
    description: campaign.summary || undefined,
    openGraph: {
      title: `${campaign.title} | ${brand.name}`,
      description: campaign.summary || undefined,
    },
  };
}

export default async function CampaignDetailPage({ params }: CampaignDetailProps) {
  const { slug } = await params;
  const campaign = await CampaignsService.getBySlug(slug);

  if (!campaign) {
    notFound();
  }

  const goalNum = parseFloat(campaign.goal) || 1;
  const raisedNum = parseFloat(campaign.raised) || 0;
  const progressPct = Math.min(100, Math.round((raisedNum / goalNum) * 100));

  const highlights = [
    { title: "Direct Procurement", desc: "All funds go directly to on-the-ground supplies, relief packs, and equipment." },
    { title: "Verifiable Tax / Audit Receipt", desc: "Every contribution generates an authenticated cryptographic receipt code." },
    { title: "Real-time Field Updates", desc: "Photos, progress logs, and beneficiary registries published upon deployment." },
  ];

  return (
    <Page>
      {/* Header & Breadcrumb */}
      <section className="page-head">
        <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--brand-muted)", marginBottom: "16px" }}>
          <Link href="/" style={{ color: "var(--brand-primary)" }}>Home</Link>
          <span>/</span>
          <Link href="/campaigns" style={{ color: "var(--brand-primary)" }}>Campaigns</Link>
          <span>/</span>
          <span style={{ fontWeight: 600 }}>{campaign.title}</span>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
          <span className="badge">URGENT CAMPAIGN</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 800,
              color: "#b91c1c",
              background: "#fee2e2",
              padding: "4px 10px",
              borderRadius: "var(--radius-pill)",
              textTransform: "uppercase",
            }}
          >
            ● {campaign.status}
          </span>
        </div>
        <h1 style={{ maxWidth: "900px" }}>{campaign.title}</h1>
        <p style={{ maxWidth: "800px" }}>{campaign.summary}</p>
      </section>

      {/* Main Campaign Details */}
      <section className="section">
        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "48px", alignItems: "start" }}>
          <div>
            {/* Progress Card */}
            <div className="card" style={{ padding: "36px", marginBottom: "32px" }}>
              <span className="eyebrow">Fundraising Target</span>
              <h2 style={{ fontSize: "28px", margin: "8px 0 20px" }}>Real-Time Campaign Progress</h2>
              
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: 800, marginBottom: "12px" }}>
                <span style={{ color: "var(--brand-primary)", fontSize: "24px" }}>
                  ৳{raisedNum.toLocaleString()} {campaign.currency || "BDT"} <span style={{ fontSize: "14px", color: "var(--brand-muted)", fontWeight: 500 }}>raised</span>
                </span>
                <span style={{ color: "var(--brand-muted)", fontSize: "18px", alignSelf: "flex-end" }}>
                  Target: ৳{goalNum.toLocaleString()}
                </span>
              </div>

              <div
                style={{
                  height: "12px",
                  background: "var(--brand-surface-alt)",
                  borderRadius: "var(--radius-pill)",
                  overflow: "hidden",
                  border: "1px solid var(--brand-border)",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progressPct}%`,
                    background: "linear-gradient(90deg, var(--brand-primary), var(--brand-gold))",
                    borderRadius: "var(--radius-pill)",
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--brand-muted)" }}>
                <span>{progressPct}% of goal reached</span>
                <span>Audited Deployment</span>
              </div>
            </div>

            {/* Campaign Narrative */}
            <div className="card" style={{ padding: "36px", marginBottom: "32px" }}>
              <span className="eyebrow">Why This Matters</span>
              <h3 style={{ fontSize: "22px", margin: "8px 0 16px" }}>Emergency Action & Lasting Support</h3>
              <p style={{ color: "var(--brand-text-secondary)", fontSize: "15.5px", lineHeight: 1.8, marginBottom: "16px" }}>
                {campaign.summary}
              </p>
              <p style={{ color: "var(--brand-text-secondary)", fontSize: "15.5px", lineHeight: 1.8 }}>
                Every donation made toward this fund is directed immediately to field operations with 0% administrative deductions. Contributors receive instant digital receipts and tracking access through our online audit portal.
              </p>
            </div>

            {/* Guarantees */}
            <div>
              <span className="eyebrow">Accountability</span>
              <h3 style={{ fontSize: "22px", margin: "8px 0 20px" }}>Donor Integrity Safeguards</h3>
              <div style={{ display: "grid", gap: "16px" }}>
                {highlights.map((h) => (
                  <div
                    key={h.title}
                    style={{
                      display: "flex",
                      gap: "16px",
                      background: "var(--brand-surface-card)",
                      padding: "20px 24px",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--brand-border)",
                    }}
                  >
                    <span style={{ fontSize: "20px" }}>🛡️</span>
                    <div>
                      <strong style={{ fontSize: "15px", color: "var(--brand-text)", display: "block", marginBottom: "2px" }}>
                        {h.title}
                      </strong>
                      <span style={{ fontSize: "13.5px", color: "var(--brand-muted)" }}>
                        {h.desc}
                      </span>
                    </div>
                  </div>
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
                padding: "36px 32px",
                borderRadius: "var(--radius-xl)",
                boxShadow: "var(--shadow-xl)",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brand-accent)" }}>
                Make an Immediate Difference
              </span>
              <h3 style={{ color: "#ffffff", fontSize: "24px", margin: "12px 0 16px" }}>
                Contribute Now
              </h3>
              <p style={{ color: "#d2e4d9", fontSize: "14.5px", lineHeight: 1.6, marginBottom: "24px" }}>
                Support with bKash, Nagad, Cards or direct bank transfer. Official receipt provided immediately.
              </p>
              <Link
                href="/donate"
                className="button button-secondary"
                style={{ width: "100%", textAlign: "center", marginBottom: "12px", fontSize: "16px" }}
              >
                Donate to this Campaign →
              </Link>
              <Link
                href="/donation-status"
                style={{ display: "block", textAlign: "center", fontSize: "13px", color: "#d2e4d9", textDecoration: "underline" }}
              >
                Audit an existing donation reference
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Calculator */}
      <section className="section" style={{ paddingTop: 0 }}>
        <DonationImpactCalculator />
      </section>

      <CTA />
    </Page>
  );
}

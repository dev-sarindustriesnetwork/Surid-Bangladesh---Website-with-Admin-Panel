import Link from "next/link";
import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { DonationImpactCalculator } from "@/components/DonationImpactCalculator";
import { CampaignsService } from "@/lib/services";

export default async function Campaigns() {
  const campaignList = await CampaignsService.getAll();

  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">Urgent Causes</span>
        <h1>Give people a reason to act today.</h1>
        <p>
          Our campaigns mobilize direct community support for urgent priorities with transparent targets, verified progress, and real-time accountability.
        </p>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Active Campaigns"
          title="Choose a cause and make a direct contribution."
          description="Every donation is recorded, tracked, and deployed directly to project sites with instant audit receipts."
        />
        <div className="grid grid-3">
          {campaignList.map((camp, i) => {
            const goalNum = parseFloat(camp.goal) || 1;
            const raisedNum = parseFloat(camp.raised) || 0;
            const progressPct = Math.min(100, Math.round((raisedNum / goalNum) * 100));

            return (
              <article className="card" key={camp.title} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <span className="badge">CAMPAIGN 0{i + 1}</span>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      color: "#b91c1c",
                      background: "#fee2e2",
                      padding: "3px 8px",
                      borderRadius: "var(--radius-pill)",
                    }}
                  >
                    ● Urgent Drive
                  </span>
                </div>
                <h3 style={{ fontSize: "1.25rem", margin: "4px 0 10px", lineHeight: 1.3 }}>{camp.title}</h3>
                <p style={{ color: "var(--brand-muted)", fontSize: "14px", lineHeight: 1.6, flexGrow: 1 }}>{camp.summary}</p>

                <div style={{ marginTop: "auto", paddingTop: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
                    <span style={{ color: "var(--brand-primary)" }}>
                      Raised: ৳{raisedNum.toLocaleString()}
                    </span>
                    <span style={{ color: "var(--brand-muted)" }}>
                      Target: ৳{goalNum.toLocaleString()}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "8px",
                      background: "var(--brand-surface-alt)",
                      borderRadius: "var(--radius-pill)",
                      overflow: "hidden",
                      border: "1px solid var(--brand-border)",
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
                  <div style={{ fontSize: "12px", color: "var(--brand-muted)", marginTop: "6px", textAlign: "right" }}>
                    {progressPct}% funded
                  </div>

                  <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
                    <Link className="button small button-secondary" href={`/campaigns/${camp.slug}`} style={{ flex: 1, textAlign: "center" }}>
                      Explore & Donate →
                    </Link>
                    <Link className="button small button-outline" href="/contact" style={{ flex: 1, textAlign: "center" }}>
                      Inquire
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <DonationImpactCalculator />
      </section>

      <CTA />
    </Page>
  );
}

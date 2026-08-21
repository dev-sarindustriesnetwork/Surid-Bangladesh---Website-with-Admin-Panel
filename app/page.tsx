import Link from "next/link";
import Image from "next/image";
import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { ImpactStrip } from "@/components/ImpactStrip";
import { DonationImpactCalculator } from "@/components/DonationImpactCalculator";
import { DistrictFootprint } from "@/components/DistrictFootprint";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { FAQAccordion } from "@/components/FAQAccordion";
import { brand } from "@/lib/brand";
import { db } from "@/lib/db";
import { programs as programsTable, posts as postsTable, impactMetrics as impactTable } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { defaultPrograms, defaultPosts, defaultImpactMetrics } from "@/lib/db/seed";

interface HomeProgramItem {
  title: string;
  slug?: string;
  summary?: string | null;
  content?: string | null;
  status: string;
  featured?: boolean;
}

interface HomeStoryItem {
  title: string;
  slug?: string;
  excerpt?: string | null;
  content?: string | null;
  category?: string | null;
  status: string;
  featured?: boolean;
}

export default async function Home() {
  let featuredPrograms: HomeProgramItem[] = defaultPrograms.slice(0, 3);
  let latestStories: HomeStoryItem[] = defaultPosts.slice(0, 3);
  let highlights = defaultImpactMetrics.slice(0, 4);

  try {
    const progRows = await db
      .select()
      .from(programsTable)
      .where(eq(programsTable.status, "PUBLISHED"))
      .orderBy(desc(programsTable.featured), desc(programsTable.updatedAt))
      .limit(3);
    if (progRows.length > 0) {
      featuredPrograms = progRows.map((r) => ({
        title: r.title,
        slug: r.slug,
        summary: r.summary,
        content: r.content,
        status: r.status,
        featured: r.featured,
      }));
    }

    const postRows = await db
      .select()
      .from(postsTable)
      .where(eq(postsTable.status, "PUBLISHED"))
      .orderBy(desc(postsTable.createdAt))
      .limit(3);
    if (postRows.length > 0) {
      latestStories = postRows.map((r) => ({
        title: r.title,
        slug: r.slug,
        excerpt: r.excerpt,
        content: r.content,
        category: r.category || "Field Update",
        status: r.status,
        featured: r.featured,
      }));
    }

    const metricRows = await db
      .select()
      .from(impactTable)
      .where(eq(impactTable.verified, true))
      .limit(4);
    if (metricRows.length > 0) {
      highlights = metricRows.map((r) => ({
        label: r.label,
        value: r.value,
        unit: r.unit || "",
        period: r.period || "",
        source: r.source || "",
        verified: r.verified,
      }));
    }
  } catch {
    // Fallback to default seed data if DB is initializing
  }

  const homeFaqs = [
    {
      question: "How does SURID Bangladesh ensure 100% donation accountability?",
      answer: "Every single contribution is assigned a cryptographic reference code and verified against designated program bank accounts. Detailed audited accounts and impact verification certificates are published annually.",
    },
    {
      question: "Can I sponsor a specific community or char school?",
      answer: "Yes. Through our Program Partnership stream and customized campaign funds, donors and institutional partners can directly sponsor specific solar water stations, school scholarship cohorts, or mangrove embankment corridors.",
    },
    {
      question: "How can volunteers and youth get involved?",
      answer: "We run active youth leadership incubators and community volunteer corps across 18 districts. You can register via our Contact & Volunteer portal to participate in local field drives.",
    },
  ];

  return (
    <Page>
      {/* Hero Section */}
      <section className="hero hero-branded">
        <div className="hero-copy">
          <div className="hero-badge-pill">
            <span className="live-dot"></span>
            Non-Profit Organization • Bangladesh
          </div>
          <h1>
            Supporting communities. Protecting nature. Advancing <span className="highlight">sustainable development</span>.
          </h1>
          <p>
            SURID Bangladesh works alongside grassroots communities and development partners to build inclusive, climate-resilient, and durable pathways toward a stronger future.
          </p>
          <div className="hero-actions">
            <Link className="button button-secondary" href="/donate">
              Donate to SURID
            </Link>
            <Link className="button button-outline" href="/programs">
              Explore Our Programs →
            </Link>
          </div>
          <p className="hero-bengali">{brand.bengaliTagline}</p>
        </div>

        <div className="hero-visual">
          <div className="hero-logo-panel">
            <Image
              src={brand.assets.fullLogoWebp || brand.assets.fullLogo}
              alt="SURID Bangladesh"
              width={500}
              height={380}
              priority
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </div>
          <div className="hero-badge">
            <span>OUR THREE PILLARS</span>
            <strong>People + Planet + Partnership</strong>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <div style={{ maxWidth: "var(--container)", margin: "-40px auto 70px", padding: "0 7vw", position: "relative", zIndex: 10 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "18px",
            background: "var(--brand-surface-card)",
            padding: "28px 32px",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--brand-border)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          {highlights.map((item) => (
            <div key={item.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 900,
                  fontFamily: "var(--font-heading)",
                  color: "var(--brand-primary)",
                  lineHeight: 1.1,
                }}
              >
                {item.value}
              </div>
              <div style={{ fontWeight: 700, fontSize: "14.5px", color: "var(--brand-text)", marginTop: "4px" }}>
                {item.label}
              </div>
              <div style={{ fontSize: "12.5px", color: "var(--brand-muted)" }}>
                {item.period || item.unit || "Verified Data"}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Programs Section */}
      <section className="section">
        <SectionHeading
          eyebrow="Our Core Focus"
          title="Work that starts with people and looks toward the future."
          description="A structured and accountable foundation for SURID's long-term community programs and field interventions."
        />
        <div className="grid">
          {featuredPrograms.map((prog, index) => (
            <article className="card program-card" key={prog.title}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <div className="card-index">0{index + 1}</div>
                {prog.featured && (
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-pill)",
                      background: "var(--brand-primary-subtle)",
                      color: "var(--brand-primary)",
                    }}
                  >
                    Featured
                  </span>
                )}
              </div>
              <h3>{prog.title}</h3>
              <p>{prog.summary || prog.content}</p>
              <Link href="/programs">Learn more about this program →</Link>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Impact Calculator */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <DonationImpactCalculator />
      </section>

      {/* National Footprint Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <DistrictFootprint />
      </section>

      {/* Impact Framework */}
      <ImpactStrip />

      {/* Grassroots Community Testimonial Voices */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <TestimonialSlider />
      </section>

      {/* Stories & Insights */}
      <section className="section section-soft">
        <SectionHeading
          eyebrow="Stories & Field Insights"
          title="A clearer view of the change happening on the ground."
          description="Read real stories from our community members, volunteers, and project coordinators across Bangladesh."
        />
        <div className="story-grid">
          {latestStories.map((story) => (
            <article className="story-card" key={story.title}>
              <div>
                <span>{story.category}</span>
                <h3>{story.title}</h3>
                <p style={{ fontSize: "14px", color: "var(--brand-muted)", margin: "8px 0" }}>
                  {story.excerpt || story.content?.slice(0, 120) + "..."}
                </p>
              </div>
              <Link href="/news">Read full story →</Link>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <FAQAccordion items={homeFaqs} eyebrow="Transparency & Operations" title="Frequently Asked Questions" />
      </section>

      {/* Call to Action Banner */}
      <CTA />
    </Page>
  );
}

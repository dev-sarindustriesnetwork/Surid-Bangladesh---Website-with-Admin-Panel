import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { PostsService } from "@/lib/services";
import { brand } from "@/lib/brand";

interface NewsDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await PostsService.getBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} | ${brand.name}`,
    description: post.excerpt || post.content?.slice(0, 160),
    openGraph: {
      title: `${post.title} | ${brand.name}`,
      description: post.excerpt || post.content?.slice(0, 160),
    },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const post = await PostsService.getBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await PostsService.getAll();
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <Page>
      {/* Header & Breadcrumb */}
      <section className="page-head">
        <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--brand-muted)", marginBottom: "16px" }}>
          <Link href="/" style={{ color: "var(--brand-primary)" }}>Home</Link>
          <span>/</span>
          <Link href="/news" style={{ color: "var(--brand-primary)" }}>News & Stories</Link>
          <span>/</span>
          <span style={{ fontWeight: 600 }}>{post.category || "Dispatch"}</span>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
          <span className="eyebrow" style={{ margin: 0 }}>
            {post.category || "Field Dispatch"}
          </span>
          <span style={{ fontSize: "12.5px", color: "var(--brand-muted)" }}>
            ● Published by SURID Editorial Team
          </span>
        </div>
        <h1 style={{ maxWidth: "900px" }}>{post.title}</h1>
        {post.excerpt && (
          <p style={{ maxWidth: "800px", fontSize: "18px", fontStyle: "italic", color: "var(--brand-text-secondary)" }}>
            &quot;{post.excerpt}&quot;
          </p>
        )}
      </section>

      {/* Main Article Content */}
      <section className="section">
        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "48px", alignItems: "start" }}>
          <article className="card" style={{ padding: "40px" }}>
            <div style={{ color: "var(--brand-text)", fontSize: "16.5px", lineHeight: 1.85 }}>
              <p style={{ marginBottom: "20px" }}>
                {post.content || post.excerpt}
              </p>
              <p style={{ marginBottom: "20px" }}>
                At SURID Bangladesh, field documentation is an essential part of our commitment to transparency. Our staff, volunteer leads, and community partners continuously log observations, impact indicators, and local community feedback across our project sites in Bangladesh.
              </p>
              <blockquote
                style={{
                  borderLeft: "4px solid var(--brand-primary)",
                  margin: "32px 0",
                  padding: "16px 24px",
                  background: "var(--brand-primary-subtle)",
                  borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                  fontFamily: "var(--font-heading)",
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "var(--brand-primary-dark)",
                }}
              >
                &ldquo;Sustainable transformation only lasts when local communities take active ownership of ecological safeguards and public assets.&rdquo;
              </blockquote>
              <p>
                To learn more about this initiative or to request full field assessment data, please contact our program desk or support our active programs across the country.
              </p>
            </div>

            <div style={{ marginTop: "36px", paddingTop: "24px", borderTop: "1px solid var(--brand-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "13px", color: "var(--brand-muted)" }}>
                Tags: <strong>#SURIDBangladesh #Sustainability #GrassrootsImpact</strong>
              </span>
              <Link href="/news" className="button button-outline small">
                ← Back to News Hub
              </Link>
            </div>
          </article>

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
                Support Field Work
              </span>
              <h3 style={{ color: "#ffffff", fontSize: "20px", margin: "10px 0 14px" }}>
                Empower Local Communities
              </h3>
              <p style={{ color: "#d2e4d9", fontSize: "14px", lineHeight: 1.6, marginBottom: "20px" }}>
                Directly sponsor field equipment, training kits, and community initiatives featured in our stories.
              </p>
              <Link
                href="/donate"
                className="button button-gold"
                style={{ width: "100%", textAlign: "center" }}
              >
                Donate to SURID →
              </Link>
            </div>

            {/* Related Stories */}
            {relatedPosts.length > 0 && (
              <div className="card" style={{ padding: "24px" }}>
                <h4 style={{ fontSize: "16px", margin: "0 0 16px" }}>Related Field Stories</h4>
                <div style={{ display: "grid", gap: "16px" }}>
                  {relatedPosts.map((r) => (
                    <article key={r.title} style={{ borderBottom: "1px solid var(--brand-border)", paddingBottom: "14px" }}>
                      <span className="eyebrow" style={{ fontSize: "10px", margin: 0 }}>{r.category || "Story"}</span>
                      <h5 style={{ fontSize: "14px", margin: "4px 0 6px", lineHeight: 1.3 }}>
                        <Link href={`/news/${r.slug}`} style={{ color: "var(--brand-text)" }}>
                          {r.title}
                        </Link>
                      </h5>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <CTA />
    </Page>
  );
}

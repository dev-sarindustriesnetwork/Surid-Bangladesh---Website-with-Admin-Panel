import Link from "next/link";

export function CTA() {
  return (
    <section className="cta cta-branded">
      <div>
        <span className="eyebrow">Get Involved Today</span>
        <h2>Be part of practical, lasting change.</h2>
        <p>
          Join hands with SURID Bangladesh to empower vulnerable communities, protect vulnerable ecosystems, and build resilient sustainable livelihoods.
        </p>
      </div>
      <div className="cta-actions">
        <Link className="button button-gold" href="/donate">
          Donate to SURID
        </Link>
        <Link className="button button-light" href="/contact">
          Partner With Us →
        </Link>
      </div>
    </section>
  );
}

import { Page } from "@/components/Page";
import { SectionHeading } from "@/components/SectionHeading";
import { brand } from "@/lib/brand";
import { createContactSubmissionAction } from "./actions";

interface ContactProps {
  searchParams?: Promise<{ success?: string; error?: string }>;
}

export default async function Contact({ searchParams }: ContactProps) {
  const params = await searchParams;
  const isSuccess = params?.success === "1";
  const isError = params?.error === "missing_fields";

  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">Connect With Us</span>
        <h1>Let&apos;s work together for change.</h1>
        <p>
          Whether you&apos;re interested in partnering on a community program, volunteering, or general inquiries, we&apos;d love to hear from you.
        </p>
      </section>

      <section className="section">
        <div className="contact-layout">
          <div>
            <SectionHeading
              eyebrow="Start a Conversation"
              title="We&apos;re here to connect and collaborate."
              description="Reach out directly to our team or fill out the inquiry form. We typically respond within 1-2 business days."
            />

            <div className="contact-info-cards">
              <div className="contact-info-card">
                <strong>📍 Organization Location</strong>
                <p>{brand.name}, {brand.contact.country}</p>
              </div>
              <div className="contact-info-card">
                <strong>✉️ Email Address</strong>
                <p>{brand.contact.email}</p>
              </div>
              <div className="contact-info-card">
                <strong>🤝 Collaboration & Partnerships</strong>
                <p>Open for NGO, institutional, and research alliances across Bangladesh.</p>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: "36px" }}>
            {isSuccess && (
              <div
                style={{
                  background: "var(--brand-primary-subtle)",
                  border: "1px solid var(--brand-primary)",
                  color: "var(--brand-primary)",
                  padding: "16px 20px",
                  borderRadius: "var(--radius-md)",
                  marginBottom: "24px",
                  fontWeight: 700,
                  fontSize: "14.5px",
                }}
              >
                ✓ Thank you! Your message has been sent successfully. Our team will get back to you shortly.
              </div>
            )}

            {isError && (
              <div
                style={{
                  background: "#fee2e2",
                  border: "1px solid #ef4444",
                  color: "#991b1b",
                  padding: "16px 20px",
                  borderRadius: "var(--radius-md)",
                  marginBottom: "24px",
                  fontWeight: 700,
                  fontSize: "14.5px",
                }}
              >
                ⚠️ Please fill in all required fields (Name, Email, and Message).
              </div>
            )}

            <form action={createContactSubmissionAction} className="form">
              <div>
                <label htmlFor="contact-name" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Your Full Name *
                </label>
                <input id="contact-name" name="name" required placeholder="Your full name" />
              </div>
              <div>
                <label htmlFor="contact-email" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Email Address *
                </label>
                <input id="contact-email" name="email" required type="email" placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="contact-organization" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Organization (Optional)
                </label>
                <input id="contact-organization" name="organization" placeholder="Company, NGO, or University" />
              </div>
              <div>
                <label htmlFor="contact-type" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Inquiry Type *
                </label>
                <select id="contact-type" name="type" defaultValue="General Inquiry">
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Program Partnership">Program Partnership</option>
                  <option value="Volunteer Opportunities">Volunteer Opportunities</option>
                  <option value="Media & Press">Media & Press</option>
                  <option value="Donation Verification">Donation Verification</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Message *
                </label>
                <textarea id="contact-message" name="message" required placeholder="How can we collaborate or assist you?" rows={5} />
              </div>
              <button className="button button-secondary" type="submit" style={{ width: "100%", padding: "16px", fontSize: "16px" }}>
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </section>
    </Page>
  );
}

import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { SectionHeading } from "@/components/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { brand } from "@/lib/brand";
import { submitVolunteerApplicationAction } from "./actions";

export const metadata: Metadata = {
  title: `Join the Volunteer Corps | ${brand.name}`,
  description: "Become an active change-maker with SURID Bangladesh. Join our Youth Eco-Club, Disaster Response Corps, Char School Mentors, or Community Health Volunteers across 18 districts.",
};

interface VolunteerPageProps {
  searchParams?: Promise<{ success?: string; error?: string }>;
}

export default async function VolunteerPage({ searchParams }: VolunteerPageProps) {
  const params = await searchParams;
  const isSuccess = params?.success === "1";
  const isError = params?.error === "missing_fields";

  const tracks = [
    {
      icon: "🌱",
      title: "Coastal Climate Shield & Youth Eco-Club",
      badge: "Environment Track",
      desc: "Join youth brigades planting mangrove buffer belts, conducting riverbank waste cleanups, and running school climate literacy workshops.",
    },
    {
      icon: "🚨",
      title: "Emergency Monsoon & Flood Relief Corps",
      badge: "Humanitarian Track",
      desc: "Receive rapid-response training to distribute dry rations, emergency water kits, and support evacuation in flood-vulnerable northern and haor districts.",
    },
    {
      icon: "💻",
      title: "Char Digital Learning & STEM Mentors",
      badge: "Education Track",
      desc: "Mentor rural children and char island students using offline tablet learning kits, basic computing, and digital literacy exercises.",
    },
    {
      icon: "💧",
      title: "Community Safe Water & Health Champions",
      badge: "Public Health Track",
      desc: "Help test arsenic levels in rural tube wells, conduct hygiene awareness camps, and maintain solar water purification stations.",
    },
  ];

  const volunteerFaqs = [
    {
      question: "Who is eligible to apply as a SURID volunteer?",
      answer: "We welcome passionate students, university graduates, local youth, and experienced professionals across Bangladesh who share our dedication to inclusive grassroots development and environmental protection.",
    },
    {
      question: "What is the time commitment required?",
      answer: "Volunteer schedules are flexible! Most field drives and weekend workshops require 3 to 6 hours per week, while emergency relief deployments are mobilized as needed during peak seasonal events.",
    },
    {
      question: "Do volunteers receive certificates and recognition?",
      answer: "Yes! All verified active volunteers who complete minimum field hours receive official SURID Certificate of Service, leadership development training, and recommendation credentials.",
    },
  ];

  return (
    <Page>
      {/* Page Header */}
      <section className="page-head">
        <span className="eyebrow">Grassroots Leadership</span>
        <h1>Join the SURID Volunteer Corps</h1>
        <p>
          Stand alongside local communities across Bangladesh. Put your empathy, energy, and skills to work protecting vulnerable environments and empowering future generations.
        </p>
      </section>

      {/* Volunteer Corps Tracks */}
      <section className="section">
        <SectionHeading
          eyebrow="Specialized Units"
          title="Choose Your Pathway of Service"
          description="We provide hands-on field orientations, mentorship, and safety toolkits for every active volunteer track."
        />
        <div className="grid grid-2" style={{ gap: "24px" }}>
          {tracks.map((t) => (
            <article key={t.title} className="card" style={{ padding: "32px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "28px" }}>{t.icon}</span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-pill)",
                    background: "var(--brand-primary-subtle)",
                    color: "var(--brand-primary)",
                  }}
                >
                  {t.badge}
                </span>
              </div>
              <h3 style={{ fontSize: "20px", margin: "0 0 10px" }}>{t.title}</h3>
              <p style={{ color: "var(--brand-muted)", fontSize: "14.5px", lineHeight: 1.6, margin: 0 }}>
                {t.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Registration Application Form */}
      <section className="section section-soft" id="apply">
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Application Form"
            title="Register as an Active Volunteer"
            description="Submit your details below. Our field coordination team will connect with you for an introductory orientation."
          />

          <div className="card" style={{ padding: "40px", marginTop: "24px" }}>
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
                  fontSize: "15px",
                }}
              >
                🎉 Thank you for applying! Your volunteer registration has been recorded. Our regional coordinator will contact you via email/phone.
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
                ⚠️ Please complete all required fields (Full Name, Email, and Motivation).
              </div>
            )}

            <form action={submitVolunteerApplicationAction} className="form">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label htmlFor="vol-name" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                    Full Name *
                  </label>
                  <input id="vol-name" name="name" required placeholder="e.g. Tanvir Ahmed" />
                </div>
                <div>
                  <label htmlFor="vol-email" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                    Email Address *
                  </label>
                  <input id="vol-email" name="email" required type="email" placeholder="tanvir@example.com" />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label htmlFor="vol-phone" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                    Phone Number (WhatsApp)
                  </label>
                  <input id="vol-phone" name="phone" placeholder="017XXXXXXXX" />
                </div>
                <div>
                  <label htmlFor="vol-district" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                    District / Base Location
                  </label>
                  <input id="vol-district" name="district" placeholder="e.g. Kurigram, Khulna, Dhaka" />
                </div>
              </div>

              <div>
                <label htmlFor="vol-track" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Select Volunteer Track *
                </label>
                <select id="vol-track" name="corpsTrack" defaultValue="Coastal Climate Shield & Youth Eco-Club">
                  <option value="Coastal Climate Shield & Youth Eco-Club">Coastal Climate Shield & Youth Eco-Club</option>
                  <option value="Emergency Monsoon & Flood Relief Corps">Emergency Monsoon & Flood Relief Corps</option>
                  <option value="Char Digital Learning & STEM Mentors">Char Digital Learning & STEM Mentors</option>
                  <option value="Community Safe Water & Health Champions">Community Safe Water & Health Champions</option>
                </select>
              </div>

              <div>
                <label htmlFor="vol-exp" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Skills, Education, or Prior Experience (Optional)
                </label>
                <input id="vol-exp" name="experience" placeholder="e.g. University student, first aid certified, photographer" />
              </div>

              <div>
                <label htmlFor="vol-mot" style={{ display: "block", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>
                  Why do you want to volunteer with SURID? *
                </label>
                <textarea id="vol-mot" name="motivation" required placeholder="Tell us briefly about your interest and weekly availability..." rows={4} />
              </div>

              <button className="button button-secondary" type="submit" style={{ width: "100%", padding: "16px", fontSize: "16px" }}>
                Submit Volunteer Application →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Volunteer FAQ */}
      <section className="section">
        <FAQAccordion items={volunteerFaqs} eyebrow="Orientation & Support" title="Volunteer Program FAQs" />
      </section>
    </Page>
  );
}

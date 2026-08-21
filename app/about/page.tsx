import { Page } from "@/components/Page";
import { CTA } from "@/components/CTA";
import { SectionHeading } from "@/components/SectionHeading";
import { DistrictFootprint } from "@/components/DistrictFootprint";
import { SDGMatrix } from "@/components/SDGMatrix";
import { FAQAccordion } from "@/components/FAQAccordion";
import { brand } from "@/lib/brand";

const values = [
  {
    title: "Mission",
    heading: "Enable practical, inclusive progress.",
    desc: "Work closely with local communities and development partners to address high-priority needs through responsible programs, sustainable solutions, and measurable action.",
  },
  {
    title: "Vision",
    heading: "A resilient & prosperous Bangladesh.",
    desc: "Nurture communities where every person can pursue dignified opportunities while natural systems, rivers, and shared resources are preserved for future generations.",
  },
  {
    title: "Values",
    heading: "Integrity, Inclusion & Stewardship.",
    desc: "Build trust through transparent governance, respectful civic participation, multi-stakeholder collaboration, and evidence-driven continuous improvement.",
  },
];

const pillars = [
  {
    title: "Community Participation",
    subtitle: "Locally-rooted priorities",
    desc: "We believe meaningful progress begins by listening to the people living the challenges every day.",
  },
  {
    title: "Environmental Stewardship",
    subtitle: "Ecological safeguards",
    desc: "Integrating biodiversity preservation, climate adaptation, and resource circularity into every initiative.",
  },
  {
    title: "Sustainable Livelihoods",
    subtitle: "Durable self-reliance",
    desc: "Equipping families and youth with skills, resources, and access to sustainable economic independence.",
  },
];

const aboutFaqs = [
  {
    question: "Where is SURID Bangladesh officially registered?",
    answer: "SURID Bangladesh is registered as a non-profit development organization operating under the relevant regulatory frameworks of the Government of the People's Republic of Bangladesh.",
  },
  {
    question: "How does SURID select target communities?",
    answer: "We employ vulnerability mapping across riverine chars, coastal salinity corridors, flood basins (Haor areas), and remote hill tracts, prioritizing populations with the highest climate vulnerability and lowest institutional access.",
  },
  {
    question: "What percentage of donations directly goes to field programs?",
    answer: "Over 88% of all funds directly support grassroots program procurement, field engineering, and community disbursements. Operational overhead is kept strictly minimal and reviewed during annual statutory audits.",
  },
];

export default function About() {
  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">About SURID Bangladesh</span>
        <h1>People, place, and purpose at the center of our work.</h1>
        <p>
          SURID Bangladesh is dedicated to community development, environmental protection, and sustainable progress across Bangladesh.
        </p>
        <p className="hero-bengali" style={{ marginTop: "18px" }}>
          {brand.bengaliTagline}
        </p>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Our Foundation"
          title="A grassroots-focused organization with a long-term vision."
          description="Rooted in transparency, guided by empathy, and committed to measurable social impact."
        />
        <div className="grid">
          {values.map((v, i) => (
            <article className="card" key={v.title}>
              <span className="card-index">0{i + 1} • {v.title}</span>
              <h3>{v.heading}</h3>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <SectionHeading
          eyebrow="Our Methodology"
          title="Listen first. Partner locally. Measure progress."
          description="Our approach ensures every project is sustainable, culturally respectful, and impactful."
        />
        <div className="story-grid">
          {pillars.map((p, i) => (
            <article className="story-card" key={p.title}>
              <div>
                <span>Pillar 0{i + 1}</span>
                <h3>{p.title}</h3>
                <p style={{ color: "var(--brand-muted)", fontSize: "14.5px", lineHeight: 1.6, margin: "10px 0 0" }}>
                  {p.desc}
                </p>
              </div>
              <span style={{ color: "var(--brand-primary)", fontWeight: 700, fontSize: "13px" }}>
                {p.subtitle}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Sustainable Development Goals */}
      <section className="section" style={{ paddingTop: 0 }}>
        <SDGMatrix />
      </section>

      {/* Regional Footprint */}
      <section className="section" style={{ paddingTop: 0 }}>
        <DistrictFootprint />
      </section>

      {/* FAQ Accordion */}
      <section className="section">
        <FAQAccordion items={aboutFaqs} eyebrow="Governance & Organization" title="About SURID FAQ" />
      </section>

      <CTA />
    </Page>
  );
}

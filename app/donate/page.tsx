import { Page } from "@/components/Page";
import { SectionHeading } from "@/components/SectionHeading";
import { DonationForm } from "./DonationForm";
import { DonationImpactCalculator } from "@/components/DonationImpactCalculator";
import { FAQAccordion } from "@/components/FAQAccordion";

const donationFaqs = [
  {
    question: "What payment methods are supported for instant online donation?",
    answer: "We support all major Bangladeshi payment channels via SSLCOMMERZ: bKash, Nagad, Rocket, Upay, Visa, Mastercard, UnionPay, and Internet Banking (City Touch, Islami Bank, BRAC Bank, etc.).",
  },
  {
    question: "Will I receive an official tax/audit receipt?",
    answer: "Yes. An official electronic audit receipt with a unique transaction reference number and QR validation is generated instantly upon payment confirmation and can be downloaded or emailed.",
  },
  {
    question: "Can I donate via offline bank cheque or corporate CSR fund transfer?",
    answer: "Yes! Switch to the 'Direct Send-Money / Bank Wire' tab above to find our bank routing number and official organizational account details. You can submit your TrxID or voucher number directly for administrative audit verification.",
  },
];

export default function DonatePage() {
  return (
    <Page>
      <section className="page-head">
        <span className="eyebrow">Direct Impact</span>
        <h1>Support SURID Bangladesh</h1>
        <p>
          Your contribution directly funds education, climate resilience, and community livelihood programs across Bangladesh.
        </p>
      </section>

      <div className="donate-container">
        <div className="donate-card">
          <SectionHeading
            eyebrow="Make a Donation"
            title="Every contribution creates lasting opportunity"
            description="Choose between instant online checkout (Cards, bKash, Nagad) or direct manual transfer. All donations are accounted for with official verification receipts."
          />

          <DonationForm />

          <div className="trust-badges">
            <div className="trust-badge">
              <span>🔒 100% Secure</span>
              <p>SSLCOMMERZ 256-bit encrypted gateway</p>
            </div>
            <div className="trust-badge">
              <span>📋 Official Receipt</span>
              <p>Instant reference & verifiable audit receipt</p>
            </div>
            <div className="trust-badge">
              <span>🌱 Direct Impact</span>
              <p>Goes straight to verified community programs</p>
            </div>
          </div>
        </div>
      </div>

      <section className="section" style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 7vw" }}>
        <DonationImpactCalculator />
      </section>

      <section className="section" style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 7vw" }}>
        <FAQAccordion items={donationFaqs} eyebrow="Security & Receipts" title="Donation FAQ" />
      </section>
    </Page>
  );
}

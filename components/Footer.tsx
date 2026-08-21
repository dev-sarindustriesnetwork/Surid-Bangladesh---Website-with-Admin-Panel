import Link from "next/link";
import { brand } from "@/lib/brand";
import { Brand } from "./Brand";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Brand />
          <p>{brand.description}</p>
          <div style={{ marginTop: "16px" }}>
            <span className="footer-motto">{brand.bengaliTagline}</span>
          </div>
          <div style={{ marginTop: "20px" }}>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Subscribe to Field Dispatches
            </span>
            <NewsletterForm />
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/about">About SURID</Link>
          <Link href="/programs">Our Programs</Link>
          <Link href="/projects">Active Projects</Link>
          <Link href="/campaigns">Campaigns</Link>
          <Link href="/impact">Impact Metrics</Link>
          <Link href="/transparency">Transparency & Audits</Link>
          <Link href="/news">News & Stories</Link>
        </div>
        <div>
          <h4>Support & Action</h4>
          <Link href="/donate">Donate Online</Link>
          <Link href="/donation-status">Verify Donation Receipt</Link>
          <Link href="/volunteer">Volunteer Corps</Link>
          <Link href="/contact">Partner With Us</Link>
          <Link href="/admin/login">Staff Portal</Link>
        </div>
        <div>
          <h4>Get In Touch</h4>
          <p style={{ margin: "0 0 8px" }}>
            <strong>Location:</strong> {brand.contact.country}
          </p>
          <p style={{ margin: "0 0 16px" }}>
            <strong>Email:</strong> {brand.contact.email}
          </p>
          <Link className="button button-gold small" href="/donate" style={{ display: "inline-flex" }}>
            Support Our Mission →
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
        <span>Empowering communities • Protecting nature • Sustainable development</span>
      </div>
    </footer>
  );
}

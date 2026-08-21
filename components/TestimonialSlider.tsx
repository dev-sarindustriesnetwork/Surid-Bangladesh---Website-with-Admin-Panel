"use client";

import { useState } from "react";

interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
  avatarIcon: string;
  programTag: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Mst. Rashida Begum",
    role: "Handloom Artisan & Cooperative Leader",
    location: "Chauhali, Sirajganj",
    quote: "Before the SURID women's handloom collective, middle-men paid us negligible wages for weeks of work. Today, our 40-member cooperative sells directly with fair compensation, and every child in our village goes to school.",
    avatarIcon: "👩‍🌾",
    programTag: "Women's Livelihood",
  },
  {
    name: "Abul Kashem",
    role: "Char Resident & Community Elder",
    location: "Jatrapur, Kurigram",
    quote: "For decades during dry winter months and sudden floods, drinking saline and muddy river water caused constant illnesses. The solar filtration plant installed right in our char compound has changed our lives completely.",
    avatarIcon: "👨‍🌾",
    programTag: "Clean Water & Climate",
  },
  {
    name: "Farhana Akter",
    role: "Secondary School Scholar",
    location: "Shyamnagar, Satkhira",
    quote: "The solar study lamp and education stipend allowed me to study for my SSC exams even when Cyclone Remal cut power for weeks. I am now preparing for university entrance exams.",
    avatarIcon: "👩‍🎓",
    programTag: "Education & Youth",
  },
];

export function TestimonialSlider() {
  const [activeIdx, setActiveIdx] = useState(0);

  const t = testimonials[activeIdx];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, var(--brand-primary-subtle) 0%, #ffffff 100%)",
        border: "1.5px solid var(--brand-border)",
        borderRadius: "var(--radius-lg)",
        padding: "40px 36px",
        boxShadow: "var(--shadow-md)",
        margin: "48px 0",
        position: "relative",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <span
          className="eyebrow"
          style={{
            background: "rgba(1, 81, 41, 0.08)",
            padding: "4px 14px",
            borderRadius: "var(--radius-pill)",
            display: "inline-block",
            marginBottom: "8px",
          }}
        >
          Community Voices
        </span>
        <h3 style={{ fontSize: "28px", margin: "4px 0 10px", letterSpacing: "-0.02em" }}>
          Stories from the people we serve
        </h3>
      </div>

      <div style={{ maxWidth: "780px", margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: "40px", lineHeight: 1, marginBottom: "16px" }}>{t.avatarIcon}</div>

        <blockquote
          style={{
            fontSize: "18px",
            fontWeight: 500,
            lineHeight: 1.6,
            color: "var(--brand-text)",
            margin: "0 0 24px",
            fontStyle: "italic",
          }}
        >
          &ldquo;{t.quote}&rdquo;
        </blockquote>

        <div>
          <strong style={{ display: "block", fontSize: "16px", color: "var(--brand-primary)" }}>
            {t.name}
          </strong>
          <span style={{ fontSize: "13.5px", color: "var(--brand-muted)", display: "block", marginTop: "2px" }}>
            {t.role} • 📍 {t.location}
          </span>
          <span
            style={{
              display: "inline-block",
              marginTop: "8px",
              fontSize: "11.5px",
              fontWeight: 700,
              color: "var(--brand-gold-dark)",
              background: "var(--brand-gold-light)",
              padding: "3px 10px",
              borderRadius: "var(--radius-pill)",
            }}
          >
            {t.programTag}
          </span>
        </div>

        {/* Carousel Pagination Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "24px" }}>
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              style={{
                width: activeIdx === idx ? "28px" : "10px",
                height: "10px",
                borderRadius: "5px",
                border: "none",
                background: activeIdx === idx ? "var(--brand-primary)" : "var(--brand-border)",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

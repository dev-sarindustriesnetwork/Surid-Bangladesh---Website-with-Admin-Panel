"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
  eyebrow?: string;
}

export function FAQAccordion({ items, title = "Frequently Asked Questions", eyebrow = "Common Inquiries" }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div style={{ margin: "40px 0" }}>
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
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
          {eyebrow}
        </span>
        <h3 style={{ fontSize: "28px", margin: "4px 0 10px", letterSpacing: "-0.02em" }}>
          {title}
        </h3>
      </div>

      <div style={{ maxWidth: "840px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "12px" }}>
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              style={{
                background: "var(--brand-surface-card)",
                border: "1px solid",
                borderColor: isOpen ? "var(--brand-primary)" : "var(--brand-border)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                boxShadow: isOpen ? "0 6px 20px rgba(1, 81, 41, 0.08)" : "0 2px 6px rgba(0,0,0,0.02)",
                transition: "all 0.25s ease",
              }}
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                style={{
                  width: "100%",
                  padding: "20px 24px",
                  background: isOpen ? "var(--brand-primary-subtle)" : "transparent",
                  border: "none",
                  textAlign: "left",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: isOpen ? "var(--brand-primary)" : "var(--brand-text)",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                  transition: "background 0.2s ease",
                }}
              >
                <span>{item.question}</span>
                <span
                  style={{
                    fontSize: "20px",
                    lineHeight: 1,
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.25s ease",
                  }}
                >
                  ▾
                </span>
              </button>

              {isOpen && (
                <div
                  style={{
                    padding: "16px 24px 24px",
                    fontSize: "14.5px",
                    color: "var(--brand-muted)",
                    lineHeight: 1.65,
                    borderTop: "1px solid var(--brand-border)",
                  }}
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

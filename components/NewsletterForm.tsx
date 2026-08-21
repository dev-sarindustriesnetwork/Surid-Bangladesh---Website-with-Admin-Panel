"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <div
        style={{
          background: "rgba(255, 255, 255, 0.12)",
          padding: "10px 14px",
          borderRadius: "var(--radius-sm)",
          fontSize: "13px",
          color: "var(--brand-accent)",
          fontWeight: 600,
        }}
      >
        ✓ Thank you for subscribing to SURID Dispatches!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
      <label htmlFor="newsletter-email" className="sr-only" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0,0,0,0)" }}>
        Email Address for Updates
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          flex: 1,
          padding: "8px 14px",
          borderRadius: "var(--radius-pill)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          background: "rgba(255, 255, 255, 0.1)",
          color: "#ffffff",
          fontSize: "13px",
          outline: "none",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "8px 16px",
          borderRadius: "var(--radius-pill)",
          border: "none",
          background: "var(--brand-gold)",
          color: "#000000",
          fontWeight: 800,
          fontSize: "12.5px",
          cursor: "pointer",
        }}
      >
        {loading ? "..." : "Join"}
      </button>
    </form>
  );
}

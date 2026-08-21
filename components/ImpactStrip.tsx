const items = [
  {
    number: "01",
    tag: "Community-Led",
    title: "Local Ownership",
    text: "Community members shape priorities, design solutions, and drive local resilience directly.",
  },
  {
    number: "02",
    tag: "Ecological",
    title: "Environmental Care",
    text: "Programs protect biodiversity, water resources, and promote climate adaptation across regions.",
  },
  {
    number: "03",
    tag: "Integrity",
    title: "100% Accountable",
    text: "Transparent resource allocation, open reporting, and evidence-based progress monitoring.",
  },
  {
    number: "04",
    tag: "Synergy",
    title: "Durable Partnerships",
    text: "Collaborating with local and global stakeholders to multiply long-term social impact.",
  },
];

export function ImpactStrip() {
  return (
    <section className="impact-strip" aria-label="SURID approach">
      {items.map((item) => (
        <article key={item.number}>
          <span>{item.number} • {item.tag}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  );
}

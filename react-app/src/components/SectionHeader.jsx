export default function SectionHeader({ eyebrow, title, lead, align = "left" }) {
  return (
    <header className={`section-header ${align === "center" ? "is-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}

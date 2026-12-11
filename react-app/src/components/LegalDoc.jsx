import { Link } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import PageHero from "./PageHero";
import CTASection from "./CTASection";

export default function LegalDoc({ doc, relatedPage, relatedLabel }) {
  const { path } = useLanguage();

  return (
    <>
      <PageHero eyebrow={doc.eyebrow} title={doc.title} lead={doc.lead}>
        <p className="doc-updated">{doc.updated}</p>
      </PageHero>

      <section className="section">
        <div className="container legal-doc">
          {doc.sections.map((section) => (
            <section key={section.title} className="legal-section">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <p className="legal-related">
            <Link className="text-link" to={path(relatedPage)}>
              {relatedLabel} <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <CTASection
        title={doc.ctaTitle}
        text={doc.ctaText}
        buttonLabel={doc.ctaBtn}
      />
    </>
  );
}

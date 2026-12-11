import { Link } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";

export default function Services() {
  const { t, path } = useLanguage();
  usePageMeta(t.meta.services.title, t.meta.services.description);

  return (
    <>
      <PageHero
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        lead={t.services.lead}
      />

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {t.services.items.map((service, index) => (
              <article
                key={service.title}
                className={`service-detail${service.wide ? " service-detail--wide" : ""}`}
              >
                <div className="service-detail-head">
                  <span className="card-icon" aria-hidden="true">{service.icon}</span>
                  <span className="service-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2>{service.title}</h2>
                <p className="service-summary">{service.summary}</p>
                <ul className="check-list">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link className="text-link" to={path("contact")}>
                  {t.home.ctaPrimary} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow={t.services.processEyebrow}
            title={t.services.processTitle}
            lead={t.services.processLead}
          />

          <ol className="process-grid">
            {t.services.process.map((step) => (
              <li key={step.step}>
                <span className="process-step">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        title={t.services.ctaTitle}
        text={t.services.ctaText}
        buttonLabel={t.services.ctaBtn}
      />
    </>
  );
}

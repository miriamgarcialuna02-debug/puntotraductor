import { Link } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";

export default function Home() {
  const { t, path } = useLanguage();
  usePageMeta(t.meta.home.title, t.meta.home.description);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">{t.home.badge}</p>
          <h1>
            {t.home.titleBefore}{" "}
            <span className="title-accent">{t.home.titleAccent}</span>{" "}
            {t.home.titleAfter}
          </h1>
          <p className="lead">{t.home.lead}</p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to={path("contact")}>
              {t.home.ctaPrimary}
            </Link>
            <Link className="btn btn-secondary" to={path("services")}>
              {t.home.ctaSecondary}
            </Link>
          </div>

          <dl className="hero-stats">
            {t.home.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t.home.servicesEyebrow}
            title={t.home.servicesTitle}
            lead={t.home.servicesLead}
          />

          <div className="card-grid cols-4">
            {t.services.items
              .filter((service) => !service.wide)
              .map((service) => (
                <article key={service.title} className="card service-card">
                  <span className="card-icon" aria-hidden="true">{service.icon}</span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </article>
              ))}
          </div>

          <div className="section-action">
            <Link className="text-link" to={path("services")}>
              {t.home.servicesCta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow={t.home.whyEyebrow}
            title={t.home.whyTitle}
            lead={t.home.whyLead}
          />

          <div className="card-grid cols-3">
            {t.home.why.map((item, index) => (
              <article key={item.title} className="value-card">
                <span className="value-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t.home.resourcesEyebrow}
            title={t.home.resourcesTitle}
            lead={t.home.resourcesLead}
          />

          <div className="card-grid cols-4">
            {t.home.resourcesCards.map((item) => (
              <article key={item.title} className="card service-card">
                <span className="card-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="section-action">
            <Link className="text-link" to={path("resources")}>
              {t.home.resourcesCta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title={t.home.ctaTitle}
        text={t.home.ctaText}
        buttonLabel={t.home.ctaBtn}
      />
    </>
  );
}

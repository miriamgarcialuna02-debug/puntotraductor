import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";
import portrait from "../assets/perfil.jpg";

export default function About() {
  const { t } = useLanguage();
  usePageMeta(t.meta.about.title, t.meta.about.description);

  return (
    <>
      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        lead={t.about.lead}
      />

      <section className="section">
        <div className="container about-grid">
          <div className="prose">
            <p>{t.about.bio1}</p>
            <p>{t.about.bio2}</p>
            <p>{t.about.bio3}</p>
          </div>

          <aside className="about-aside">
            <figure className="profile-figure">
              <img
                src={portrait}
                alt={t.about.portraitAlt}
                width="828"
                height="1472"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>{t.brand.name}</span>
                <small>{t.brand.role}</small>
              </figcaption>
            </figure>
            <blockquote className="quote-card">
              <p>“{t.about.quote}”</p>
              <footer>{t.about.quoteCaption}</footer>
            </blockquote>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow={t.about.valuesEyebrow}
            title={t.about.valuesTitle}
          />

          <div className="card-grid cols-4">
            {t.about.values.map((value, index) => (
              <article key={value.title} className="value-card">
                <span className="value-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t.about.timelineEyebrow}
            title={t.about.timelineTitle}
          />

          <ol className="timeline">
            {t.about.timeline.map((item) => (
              <li key={item.title}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        title={t.about.ctaTitle}
        text={t.about.ctaText}
        buttonLabel={t.about.ctaBtn}
      />
    </>
  );
}

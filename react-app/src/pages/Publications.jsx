import { Link } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";

export default function Publications() {
  const { t, path } = useLanguage();
  usePageMeta(t.meta.publications.title, t.meta.publications.description);

  return (
    <>
      <PageHero
        eyebrow={t.publications.eyebrow}
        title={t.publications.title}
        lead={t.publications.lead}
      />

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow={t.publications.articlesEyebrow}
            title={t.publications.articlesTitle}
            lead={t.publications.articlesLead}
          />

          <div className="card-grid cols-4">
            {t.publications.articles.map((article) => (
              <article key={article.title} className="card service-card">
                <p className="resource-kicker">{article.kicker}</p>
                <h3>{article.title}</h3>
                <p>{article.text}</p>
              </article>
            ))}
          </div>

          <div className="section-action">
            <Link className="text-link" to={path("resources")}>
              {t.publications.articlesLink} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t.publications.talksEyebrow}
            title={t.publications.talksTitle}
            lead={t.publications.talksLead}
          />

          <div className="card-grid cols-2">
            {t.publications.talks.map((talk) => (
              <article key={talk.title} className="card service-card">
                <h3>{talk.title}</h3>
                <p>{talk.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow={t.publications.interviewsEyebrow}
            title={t.publications.interviewsTitle}
          />

          <div className="interview-panel">
            <p>{t.publications.interviewsText}</p>
            <h3>{t.publications.topicsTitle}</h3>
            <ul className="check-list">
              {t.publications.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        title={t.publications.ctaTitle}
        text={t.publications.ctaText}
        buttonLabel={t.publications.ctaBtn}
      />
    </>
  );
}

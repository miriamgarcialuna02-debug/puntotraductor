import { Link } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";

export default function News() {
  const { t, path } = useLanguage();
  usePageMeta(t.meta.news.title, t.meta.news.description);

  return (
    <>
      <PageHero
        eyebrow={t.news.eyebrow}
        title={t.news.title}
        lead={t.news.lead}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            title={t.news.feedTitle}
            lead={t.news.feedLead}
          />

          <ol className="news-list">
            {t.news.entries.map((entry) => (
              <li key={entry.title} className="news-item">
                <div className="news-meta">
                  <time>{entry.date}</time>
                  <span className="news-tag">{entry.tag}</span>
                </div>
                <div>
                  <h2>{entry.title}</h2>
                  <p>{entry.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="interview-panel">
            <h2>{t.news.archiveTitle}</h2>
            <p>{t.news.archiveText}</p>
            <Link className="text-link" to={path("resources")}>
              {t.news.archiveLink} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title={t.news.ctaTitle}
        text={t.news.ctaText}
        buttonLabel={t.news.ctaBtn}
      />
    </>
  );
}

import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";
import CTASection from "../components/CTASection";

export default function Resources() {
  const { t } = useLanguage();
  usePageMeta(t.meta.resources.title, t.meta.resources.description);

  return (
    <>
      <PageHero
        eyebrow={t.resources.eyebrow}
        title={t.resources.title}
        lead={t.resources.lead}
      />

      <section className="section">
        <div className="container resource-list">
          {t.resources.articles.map((article) => (
            <article key={article.title} className="resource-article">
              <p className="resource-kicker">{article.kicker}</p>
              <h2>{article.title}</h2>

              <div className="resource-body">
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <h3 className="resource-links-title">{t.resources.linksTitle}</h3>
              <p className="resource-links-intro">{t.resources.linksIntro}</p>
              <ul className="resource-links">
                {article.links.map((link) => (
                  <li key={link.name} className="resource-link">
                    <a href={link.url} target="_blank" rel="noreferrer">
                      <span className="resource-link-name">{link.name}</span>
                      <span className="resource-link-arrow" aria-hidden="true">↗</span>
                    </a>
                    <span className="resource-link-type">{link.type}</span>
                    <p>{link.comment}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        title={t.resources.ctaTitle}
        text={t.resources.ctaText}
        buttonLabel={t.resources.ctaBtn}
      />
    </>
  );
}

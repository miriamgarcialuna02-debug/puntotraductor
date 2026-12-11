import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";
import CTASection from "../components/CTASection";

export default function Faq() {
  const { t } = useLanguage();
  usePageMeta(t.meta.faq.title, t.meta.faq.description);

  return (
    <>
      <PageHero
        eyebrow={t.faq.eyebrow}
        title={t.faq.title}
        lead={t.faq.lead}
      />

      <section className="section">
        <div className="container faq-list">
          {t.faq.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section section-alt section-compact">
        <div className="container">
          <div className="interview-panel">
            <h2>{t.faq.stillTitle}</h2>
            <p>{t.faq.stillText}</p>
          </div>
        </div>
      </section>

      <CTASection
        title={t.faq.stillTitle}
        text={t.faq.stillText}
        buttonLabel={t.faq.ctaBtn}
      />
    </>
  );
}

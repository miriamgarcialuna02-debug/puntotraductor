import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";

export default function Portfolio() {
  const { t } = useLanguage();
  usePageMeta(t.meta.portfolio.title, t.meta.portfolio.description);

  return (
    <>
      <PageHero
        eyebrow={t.portfolio.eyebrow}
        title={t.portfolio.title}
        lead={t.portfolio.lead}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t.portfolio.samplesEyebrow}
            title={t.portfolio.samplesTitle}
            lead={t.portfolio.samplesLead}
          />

          <div className="sample-list">
            {t.portfolio.samples.map((sample) => (
              <article key={sample.title} className="sample-card">
                <header className="sample-head">
                  <p className="resource-kicker">{sample.kicker}</p>
                  <h2>{sample.title}</h2>
                </header>

                <div className="sample-pair">
                  <div className="sample-text">
                    <h3>{t.portfolio.sourceLabel}</h3>
                    <p>{sample.source}</p>
                  </div>
                  <div className="sample-text sample-text--target">
                    <h3>{t.portfolio.targetLabel}</h3>
                    <p>{sample.target}</p>
                  </div>
                </div>

                <p className="sample-note">
                  <strong>{t.portfolio.noteLabel}.</strong> {sample.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow={t.portfolio.casesEyebrow}
            title={t.portfolio.casesTitle}
            lead={t.portfolio.casesLead}
          />

          <div className="case-grid">
            {t.portfolio.cases.map((item) => (
              <article key={item.title} className="case-card">
                <p className="resource-kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <dl>
                  <dt>{t.portfolio.challengeLabel}</dt>
                  <dd>{item.challenge}</dd>
                  <dt>{t.portfolio.approachLabel}</dt>
                  <dd>{item.approach}</dd>
                  <dt>{t.portfolio.resultLabel}</dt>
                  <dd>{item.result}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <p className="section-note">{t.portfolio.note}</p>
        </div>
      </section>

      <CTASection
        title={t.portfolio.ctaTitle}
        text={t.portfolio.ctaText}
        buttonLabel={t.portfolio.ctaBtn}
      />
    </>
  );
}

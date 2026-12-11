import { useMemo, useState } from "react";
import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import { glossaries } from "../data/glossaries";
import PageHero from "../components/PageHero";
import CTASection from "../components/CTASection";

export default function Glossary() {
  const { t, lang } = useLanguage();
  const [activeGlossary, setActiveGlossary] = useState("legal");
  const [activeTab, setActiveTab] = useState("fr");
  const [query, setQuery] = useState("");
  usePageMeta(t.meta.glossary.title, t.meta.glossary.description);

  const glossaryTypes = [
    { id: "legal", label: t.glossary.typeLegal },
    { id: "economic", label: t.glossary.typeEconomic },
    { id: "localisation", label: t.glossary.typeLocalisation },
  ];

  const allTerms = useMemo(() => {
    const data = activeGlossary === "legal" ? glossaries : glossaries[activeGlossary];
    return data?.[activeTab] ?? [];
  }, [activeGlossary, activeTab]);

  const filteredTerms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return allTerms;

    return allTerms.filter((term) =>
      `${term.source} ${term.target} ${term.note[lang]} ${term.context[lang]} ${term.reference}`
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [allTerms, query, lang]);

  const sourceHeader = activeTab === "fr" ? t.glossary.thFr : t.glossary.thEn;

  const statusLabels = {
    preferred: t.glossary.labelPreferred,
    documented: t.glossary.labelDocumented,
    synonym: t.glossary.labelSynonym,
  };

  const frequencyLabels = {
    high: t.glossary.freqHigh,
    medium: t.glossary.freqMedium,
    low: t.glossary.freqLow,
  };

  const sectionLabelsByGlossary = {
    legal: {
      contracts: t.glossary.sectionContracts,
      powersDeeds: t.glossary.sectionPowersDeeds,
      judgments: t.glossary.sectionJudgments,
      notarialCorporate: t.glossary.sectionNotarialCorporate,
      vitalRecords: t.glossary.sectionVitalRecords,
      criminalRecords: t.glossary.sectionCriminalRecords,
      residenceCertificates: t.glossary.sectionResidenceCertificates,
    },
    economic: {
      financialStatements: t.glossary.sectionFinancialStatements,
      auditReports: t.glossary.sectionAuditReports,
      bankingInvestment: t.glossary.sectionBankingInvestment,
      accountingTax: t.glossary.sectionAccountingTax,
    },
    localisation: {
      videoGames: t.glossary.sectionVideoGames,
      web: t.glossary.sectionWeb,
      software: t.glossary.sectionSoftware,
    },
  };

  const sectionLabels = sectionLabelsByGlossary[activeGlossary];
  const groupedTerms = sectionLabels
    ? Object.entries(sectionLabels)
        .map(([id, label]) => ({
          id,
          label,
          terms: filteredTerms.filter((term) => term.section === id),
        }))
        .filter((group) => group.terms.length > 0)
    : null;

  const renderTable = (terms) => (
    <div className="table-wrap">
      <table className="glossary-table">
        <thead>
          <tr>
            <th scope="col">{sourceHeader}</th>
            <th scope="col">{t.glossary.thEs}</th>
            <th scope="col">{t.glossary.thNote}</th>
            <th scope="col">{t.glossary.thContext}</th>
            <th scope="col">{t.glossary.thCorpus}</th>
            <th scope="col">{t.glossary.thReference}</th>
          </tr>
        </thead>
        <tbody>
          {terms.map((term) => (
            <tr key={term.source}>
              <th scope="row">{term.source}</th>
              <td>{term.target}</td>
              <td className="cell-note">{term.note[lang]}</td>
              <td className="cell-context">{term.context[lang]}</td>
              <td className="cell-corpus">
                <span className={`corpus-label corpus-label--${term.label}`}>
                  {statusLabels[term.label]}
                </span>
                <span className="corpus-freq">
                  {frequencyLabels[term.frequency.level]} · {term.frequency.count}{" "}
                  {t.glossary.freqUnit}
                </span>
              </td>
              <td className="cell-reference">{term.reference}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow={t.glossary.eyebrow}
        title={t.glossary.title}
        lead={t.glossary.lead}
      />

      <section className="section">
        <div className="container">
          <div className="tabs glossary-type-tabs" role="tablist" aria-label={t.glossary.title}>
            {glossaryTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                role="tab"
                aria-selected={activeGlossary === type.id}
                className={activeGlossary === type.id ? "is-active" : undefined}
                onClick={() => setActiveGlossary(type.id)}
              >
                {type.label}
              </button>
            ))}
          </div>

          <div className="glossary-toolbar">
            <div className="tabs" role="tablist" aria-label={t.glossary.title}>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "fr"}
                className={activeTab === "fr" ? "is-active" : undefined}
                onClick={() => setActiveTab("fr")}
              >
                {t.glossary.tabFr}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "en"}
                className={activeTab === "en" ? "is-active" : undefined}
                onClick={() => setActiveTab("en")}
              >
                {t.glossary.tabEn}
              </button>
            </div>

            <label className="search-field">
              <span className="sr-only">{t.glossary.searchPlaceholder}</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.glossary.searchPlaceholder}
              />
            </label>
          </div>

          <div className="glossary-meta">
            <p aria-live="polite">
              {filteredTerms.length} {t.glossary.countLabel}
            </p>
            {query && (
              <button type="button" className="text-button" onClick={() => setQuery("")}>
                {t.glossary.reset}
              </button>
            )}
          </div>

          {groupedTerms ? (
            <div className="glossary-sections">
              {groupedTerms.map((group) => (
                <section className="glossary-section" key={group.id}>
                  <h2 className="glossary-section-title">{group.label}</h2>
                  {renderTable(group.terms)}
                </section>
              ))}
            </div>
          ) : (
            renderTable(filteredTerms)
          )}

          {filteredTerms.length === 0 && (
            <div className="empty-state">
              <p>{t.glossary.empty}</p>
              <button type="button" className="btn btn-secondary" onClick={() => setQuery("")}>
                {t.glossary.reset}
              </button>
            </div>
          )}

          <p className="glossary-disclaimer">{t.glossary.note}</p>
        </div>
      </section>

      <CTASection
        title={t.glossary.ctaTitle}
        text={t.glossary.ctaText}
        buttonLabel={t.glossary.ctaBtn}
      />
    </>
  );
}

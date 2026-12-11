import { useState } from "react";
import { Link } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import PageHero from "../components/PageHero";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t, path } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  usePageMeta(t.meta.contact.title, t.meta.contact.description);

  function updateField(field) {
    return (event) => {
      const value = field === "consent" ? event.target.checked : event.target.value;
      setForm((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      setSubmitted(false);
    };
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = t.contact.required;
    if (!EMAIL_PATTERN.test(form.email)) nextErrors.email = t.contact.invalidEmail;
    if (!form.service) nextErrors.service = t.contact.required;
    if (!form.message.trim()) nextErrors.message = t.contact.required;
    if (!form.consent) nextErrors.consent = t.contact.consentError;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`${t.contact.mailSubject} — ${form.service}`);
    const body = encodeURIComponent(
      `${t.contact.name}: ${form.name}\n${t.contact.email}: ${form.email}\n${t.contact.service}: ${form.service}\n\n${form.message}`,
    );

    window.location.href = `mailto:${t.common.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        lead={t.contact.lead}
      />

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-form-panel">
            <h2 className="panel-title">{t.contact.formTitle}</h2>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="field-row">
                <div className={`field ${errors.name ? "has-error" : ""}`}>
                  <label htmlFor="name">{t.contact.name}</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={updateField("name")}
                    placeholder={t.contact.namePh}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    autoComplete="name"
                  />
                  {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
                </div>

                <div className={`field ${errors.email ? "has-error" : ""}`}>
                  <label htmlFor="email">{t.contact.email}</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField("email")}
                    placeholder={t.contact.emailPh}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    autoComplete="email"
                  />
                  {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
                </div>
              </div>

              <div className={`field ${errors.service ? "has-error" : ""}`}>
                <label htmlFor="service">{t.contact.service}</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={updateField("service")}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                >
                  <option value="">{t.contact.servicePh}</option>
                  {t.contact.serviceOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                {errors.service && <p className="field-error" id="service-error">{errors.service}</p>}
              </div>

              <div className={`field ${errors.message ? "has-error" : ""}`}>
                <label htmlFor="message">{t.contact.message}</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={form.message}
                  onChange={updateField("message")}
                  placeholder={t.contact.messagePh}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
              </div>

              <div className={`field checkbox-field ${errors.consent ? "has-error" : ""}`}>
                <label htmlFor="consent">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    checked={form.consent}
                    onChange={updateField("consent")}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                  />
                  <span>{t.contact.consent}</span>
                </label>
                {errors.consent && <p className="field-error" id="consent-error">{errors.consent}</p>}
              </div>

              <button className="btn btn-primary" type="submit">
                {t.contact.submit}
              </button>

              {submitted && (
                <p className="form-success" role="status">
                  {t.contact.success}
                </p>
              )}
            </form>
          </div>

          <aside className="contact-info-panel">
            <h2 className="panel-title">{t.contact.infoTitle}</h2>

            <dl className="contact-details">
              <div>
                <dt>{t.contact.emailLabel}</dt>
                <dd><a href={`mailto:${t.common.email}`}>{t.common.email}</a></dd>
              </div>
              <div>
                <dt>{t.contact.langsLabel}</dt>
                <dd>{t.contact.langsValue}</dd>
              </div>
              <div>
                <dt>{t.contact.availabilityLabel}</dt>
                <dd>{t.contact.availabilityValue}</dd>
              </div>
              <div>
                <dt>{t.contact.locationLabel}</dt>
                <dd>{t.contact.locationValue}</dd>
              </div>
              <div>
                <dt>{t.contact.responseLabel}</dt>
                <dd>{t.contact.responseValue}</dd>
              </div>
            </dl>

            <p className="contact-note">
              <Link to={path("glossary")}>{t.nav.glossary} →</Link>
            </p>

            <div className="contact-extra">
              <h3 className="contact-extra-title">{t.contact.exploreTitle}</h3>
              <p className="contact-note">{t.contact.exploreText}</p>
              <ul className="contact-link-list">
                <li><Link to={path("portfolio")}>{t.nav.portfolio} →</Link></li>
                <li><Link to={path("publications")}>{t.nav.publications} →</Link></li>
                <li><Link to={path("news")}>{t.nav.news} →</Link></li>
                <li><Link to={path("faq")}>{t.nav.faq} →</Link></li>
              </ul>

              <h3 className="contact-extra-title">{t.contact.communityTitle}</h3>
              <p className="contact-note">{t.contact.communityText}</p>
              <ul className="contact-link-list">
                <li>
                  <a href="https://www.proz.com/" target="_blank" rel="noreferrer">
                    ProZ.com ↗
                  </a>
                </li>
                <li>
                  <a href="https://www.atanet.org/" target="_blank" rel="noreferrer">
                    American Translators Association ↗
                  </a>
                </li>
                <li>
                  <a href="https://www.gala-global.org/" target="_blank" rel="noreferrer">
                    GALA ↗
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

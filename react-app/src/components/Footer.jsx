import { Link, useLocation } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import {
  LANGUAGE_NAMES,
  SUPPORTED_LANGS,
  getLocalizedPath,
  getPageFromPath,
} from "../config/routes";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { t, path, lang } = useLanguage();
  const { pathname } = useLocation();
  const currentPage = getPageFromPath(lang, pathname);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-row">
            <img
              src={`${import.meta.env.BASE_URL}logo.svg`}
              alt=""
              width="34"
              height="34"
            />
            <span>{t.brand.title}</span>
          </div>
          <small className="footer-role">{t.brand.role}</small>
          <nav className="footer-legal" aria-label={t.footer.legalTitle}>
            <Link to={path("legal")}>{t.nav.legal}</Link>
            <span aria-hidden="true"> · </span>
            <Link to={path("privacy")}>{t.nav.privacy}</Link>
          </nav>
        </div>

        <nav aria-label={t.footer.navTitle}>
          <h2 className="footer-title">{t.footer.navTitle}</h2>
          <ul className="footer-links">
            <li><Link to={path("home")}>{t.nav.home}</Link></li>
            <li><Link to={path("about")}>{t.nav.about}</Link></li>
            <li><Link to={path("services")}>{t.nav.services}</Link></li>
            <li><Link to={path("glossary")}>{t.nav.glossary}</Link></li>
            <li><Link to={path("resources")}>{t.nav.resources}</Link></li>
            <li><Link to={path("portfolio")}>{t.nav.portfolio}</Link></li>
            <li><Link to={path("publications")}>{t.nav.publications}</Link></li>
            <li><Link to={path("news")}>{t.nav.news}</Link></li>
            <li><Link to={path("faq")}>{t.nav.faq}</Link></li>
            <li><Link to={path("contact")}>{t.nav.contact}</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="footer-title">{t.footer.contactTitle}</h2>
          <p className="footer-contact-line">
            <a className="footer-mail" href={`mailto:${t.common.email}`}>
              {t.common.email}
            </a>
          </p>
          <p className="footer-contact-line">
            <a
              className="footer-mail"
              href={t.common.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </p>
          <p className="footer-muted">{t.contact.langsValue}</p>
        </div>

        <nav aria-label={t.footer.languagesTitle}>
          <h2 className="footer-title">{t.footer.languagesTitle}</h2>
          <ul className="footer-links footer-language-links">
            {SUPPORTED_LANGS.map((code) => (
              <li key={code}>
                <Link
                  to={getLocalizedPath(code, currentPage)}
                  className={code === lang ? "is-active" : undefined}
                  aria-current={code === lang ? "page" : undefined}
                  lang={code}
                >
                  {LANGUAGE_NAMES[code]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>© {CURRENT_YEAR} {t.brand.title}. {t.footer.rights}</p>
      </div>
    </footer>
  );
}

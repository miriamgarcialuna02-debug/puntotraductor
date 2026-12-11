import { useLocation, useNavigate } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import {
  LANGUAGE_NAMES,
  getLocalizedPath,
  getPageFromPath,
  SUPPORTED_LANGS,
} from "../config/routes";

export default function LanguageSwitcher({ onSwitch }) {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  function switchLanguage(nextLang) {
    if (nextLang === lang) return;

    const currentPage = getPageFromPath(lang, pathname);
    navigate(getLocalizedPath(nextLang, currentPage));
    onSwitch?.();
  }

  return (
    <div className="lang-switch" role="group" aria-label={t.common.language}>
      {SUPPORTED_LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={code === lang ? "is-active" : undefined}
          aria-pressed={code === lang}
          aria-label={LANGUAGE_NAMES[code]}
          title={LANGUAGE_NAMES[code]}
          onClick={() => switchLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

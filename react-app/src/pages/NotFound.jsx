import { Link, useLocation } from "react-router-dom";
import { getDictionary } from "../i18n";
import {
  DEFAULT_LANG,
  SUPPORTED_LANGS,
  getLocalizedPath,
} from "../config/routes";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  const { pathname } = useLocation();
  const lang =
    SUPPORTED_LANGS.find((code) => pathname.startsWith(`/${code}`)) ?? DEFAULT_LANG;
  const t = getDictionary(lang);
  usePageMeta(t.meta.notFound.title, t.meta.notFound.description);

  return (
    <section className="not-found">
      <div className="not-found-inner">
        <p className="eyebrow">{t.notFound.code}</p>
        <h1>{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <Link className="btn btn-primary" to={getLocalizedPath(lang, "home")}>
          {t.notFound.cta}
        </Link>
      </div>
    </section>
  );
}

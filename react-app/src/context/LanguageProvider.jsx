import { useEffect, useMemo } from "react";
import { getDictionary } from "../i18n";
import { LANG_STORAGE_KEY, getLocalizedPath } from "../config/routes";
import { LanguageContext } from "./language-context";

export default function LanguageProvider({ lang, children }) {
  const t = getDictionary(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // El almacenamiento puede estar bloqueado; el idioma sigue funcionando por URL.
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t,
      path: (page) => getLocalizedPath(lang, page),
    }),
    [lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

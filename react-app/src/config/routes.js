export const SUPPORTED_LANGS = ["es", "fr", "en"];
export const DEFAULT_LANG = "es";
export const LANG_STORAGE_KEY = "mgl-lang";

export const LANGUAGE_NAMES = {
  es: "Español",
  fr: "Français",
  en: "English",
};

/**
 * Slugs localizados por página.
 * Mantener una única fuente de verdad evita enlaces rotos y facilita el SEO.
 */
export const pageRoutes = {
  home: { es: "", fr: "", en: "" },
  about: { es: "sobre-mi", fr: "a-propos", en: "about" },
  services: { es: "servicios", fr: "services", en: "services" },
  glossary: { es: "glosario", fr: "glossaire", en: "glossary" },
  resources: { es: "recursos", fr: "ressources", en: "resources" },
  portfolio: { es: "muestras", fr: "echantillons", en: "samples" },
  publications: { es: "publicaciones", fr: "publications", en: "publications" },
  news: { es: "actualidad", fr: "actualites", en: "news" },
  faq: { es: "preguntas-frecuentes", fr: "questions-frequentes", en: "faq" },
  legal: { es: "aviso-legal", fr: "mentions-legales", en: "legal-notice" },
  privacy: { es: "privacidad", fr: "confidentialite", en: "privacy" },
  contact: { es: "contacto", fr: "contact", en: "contact" },
};

export function getLocalizedPath(lang, page = "home") {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  const slug = pageRoutes[page]?.[safeLang] ?? "";
  return `/${safeLang}${slug ? `/${slug}` : ""}`;
}

export function getPageKey(lang, slug = "") {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
  const entry = Object.entries(pageRoutes).find(
    ([, slugs]) => (slugs[lang] ?? "") === cleanSlug,
  );
  return entry ? entry[0] : null;
}

/**
 * Devuelve la página actual a partir de la ruta y el idioma activos.
 * Se usa para conservar la página al cambiar de idioma.
 */
export function getPageFromPath(lang, pathname = "") {
  const rest = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), "");
  return getPageKey(lang, rest) ?? "home";
}

export function getStaticSlugs() {
  return [
    ...new Set(
      Object.values(pageRoutes)
        .flatMap((slugs) => SUPPORTED_LANGS.map((lang) => slugs[lang]))
        .filter(Boolean),
    ),
  ];
}

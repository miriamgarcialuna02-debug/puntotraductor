import { HashRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import LanguageProvider from "./context/LanguageProvider";
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  SUPPORTED_LANGS,
  pageRoutes,
} from "./config/routes";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Glossary from "./pages/Glossary";
import Resources from "./pages/Resources";
import Portfolio from "./pages/Portfolio";
import Publications from "./pages/Publications";
import News from "./pages/News";
import Faq from "./pages/Faq";
import Legal from "./pages/Legal";
import Privacy from "./pages/Privacy";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const pageComponents = {
  about: About,
  services: Services,
  glossary: Glossary,
  resources: Resources,
  portfolio: Portfolio,
  publications: Publications,
  news: News,
  faq: Faq,
  legal: Legal,
  privacy: Privacy,
  contact: Contact,
};

/**
 * Genera una ruta por cada slug localizado, para que /es/sobre-mi,
 * /fr/a-propos y /en/about apunten a la misma página sin duplicar componentes.
 */
const localizedRoutes = Object.entries(pageRoutes)
  .filter(([page]) => page !== "home")
  .flatMap(([page, slugs]) =>
    [...new Set(SUPPORTED_LANGS.map((lang) => slugs[lang]))].map((slug) => ({
      page,
      slug,
      Component: pageComponents[page],
    })),
  );

function RootRedirect() {
  let savedLang = null;
  try {
    savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    savedLang = null;
  }

  const browserLang = window.navigator.language?.toLowerCase().slice(0, 2);
  const lang = SUPPORTED_LANGS.includes(savedLang)
    ? savedLang
    : SUPPORTED_LANGS.includes(browserLang)
      ? browserLang
      : DEFAULT_LANG;

  return <Navigate to={`/${lang}`} replace />;
}

function LanguageLayout() {
  const { lang } = useParams();

  if (!SUPPORTED_LANGS.includes(lang)) {
    return <Navigate to={`/${DEFAULT_LANG}`} replace />;
  }

  return (
    <LanguageProvider lang={lang}>
      <Layout />
    </LanguageProvider>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:lang" element={<LanguageLayout />}>
          <Route index element={<Home />} />
          {localizedRoutes.map(({ page, slug, Component }) => (
            <Route key={`${page}-${slug}`} path={slug} element={<Component />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  );
}

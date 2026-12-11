import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import useLanguage from "../context/useLanguage";
import LanguageSwitcher from "./LanguageSwitcher";
import Footer from "./Footer";

export default function Layout() {
  const { t, path } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { page: "home", label: t.nav.home },
    { page: "about", label: t.nav.about },
    { page: "services", label: t.nav.services },
    { page: "glossary", label: t.nav.glossary },
    { page: "resources", label: t.nav.resources },
    { page: "portfolio", label: t.nav.portfolio },
    { page: "news", label: t.nav.news },
    { page: "faq", label: t.nav.faq },
    { page: "contact", label: t.nav.contact },
  ];

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        {t.common.skip}
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <NavLink
            to={path("home")}
            className="brand"
            aria-label={t.brand.title}
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.svg`}
              alt=""
              className="brand-logo"
              width="38"
              height="38"
            />
            <span className="brand-copy">
              <strong>{t.brand.title}</strong>
              <small>{t.brand.role}</small>
            </span>
          </NavLink>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? t.common.closeMenu : t.common.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            id="main-navigation"
            className={`site-nav ${menuOpen ? "is-open" : ""}`}
            aria-label={t.common.mainNav}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.page}
                to={path(item.page)}
                end={item.page === "home"}
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <LanguageSwitcher onSwitch={() => setMenuOpen(false)} />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

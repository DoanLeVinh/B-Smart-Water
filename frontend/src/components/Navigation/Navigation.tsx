import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import "./Navigation.css";

export default function Navigation() {
  const { t, lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/", label: t.nav.home, exact: true },
    { to: "/bill", label: t.nav.bill },
    { to: "/payment", label: t.nav.payment },
    { to: "/support", label: t.nav.support },
    { to: "/meter", label: t.nav.meter },
    { to: "/dashboard", label: t.nav.dashboard },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav className="nav" role="navigation" aria-label="Main navigation">
        <div className="nav__inner">
          {/* Logo */}
          <NavLink to="/" className="nav__logo" onClick={closeMobile} aria-label="BIWASE Home">
            <img src="/logo.png" alt="BIWASE" className="nav__logo-img" />
            <span className="nav__logo-text">BIWASE</span>
          </NavLink>

          {/* Desktop Links */}
          <div className="nav__links" role="menubar">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.exact}
                className={({ isActive }) =>
                  `nav__link${isActive ? " nav__link--active" : ""}`
                }
                role="menuitem"
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right Actions: Language Toggle + Hamburger */}
          <div className="nav__actions">
            {/* Language Toggle */}
            <div className="nav__lang-toggle" role="group" aria-label="Language selector">
              <button
                id="lang-vi-btn"
                className={`nav__lang-btn${lang === "vi" ? " nav__lang-btn--active" : ""}`}
                onClick={() => setLang("vi")}
                aria-pressed={lang === "vi"}
                aria-label="Tiếng Việt"
              >
                {t.nav.langVI}
              </button>
              <button
                id="lang-en-btn"
                className={`nav__lang-btn${lang === "en" ? " nav__lang-btn--active" : ""}`}
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                aria-label="English"
              >
                {t.nav.langEN}
              </button>
            </div>

            {/* Hamburger */}
            <button
              id="nav-hamburger"
              className="nav__hamburger"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span
                style={
                  mobileOpen
                    ? { transform: "rotate(45deg) translate(5px, 5px)" }
                    : undefined
                }
              />
              <span style={mobileOpen ? { opacity: 0 } : undefined} />
              <span
                style={
                  mobileOpen
                    ? { transform: "rotate(-45deg) translate(5px, -5px)" }
                    : undefined
                }
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`nav__mobile-menu${mobileOpen ? " nav__mobile-menu--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.exact}
            className={({ isActive }) =>
              `nav__mobile-link${isActive ? " nav__mobile-link--active" : ""}`
            }
            onClick={closeMobile}
          >
            {link.label}
          </NavLink>
        ))}

        {/* Mobile language toggle */}
        <div className="nav__mobile-lang">
          <button
            className={`nav__lang-btn${lang === "vi" ? " nav__lang-btn--active" : ""}`}
            onClick={() => { setLang("vi"); closeMobile(); }}
          >
            Tiếng Việt
          </button>
          <button
            className={`nav__lang-btn${lang === "en" ? " nav__lang-btn--active" : ""}`}
            onClick={() => { setLang("en"); closeMobile(); }}
          >
            English
          </button>
        </div>
      </div>

      {/* Overlay backdrop for mobile */}
      {mobileOpen && (
        <div
          className="nav__backdrop"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}
    </>
  );
}

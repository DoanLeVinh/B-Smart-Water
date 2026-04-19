import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import "./Footer.css";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        {/* Top: Brand + columns */}
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/logo.png" alt="BIWASE" className="footer__logo-img" />
              <span className="footer__logo-text">BIWASE</span>
            </div>
            <p className="footer__tagline text-caption">{t.footer.tagline}</p>
            <div className="footer__hotline">
              <span className="footer__hotline-main text-body-emphasis">{t.footer.hotline}</span>
              <span className="footer__hotline-sub text-micro">{t.footer.hotline_sub}</span>
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h3 className="footer__col-title text-caption-bold">{t.footer.services}</h3>
            <ul className="footer__col-links">
              {t.footer.links_services.map((label, i) => (
                <li key={i}>
                  <Link to={t.footer.links_services_href[i]} className="footer__link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h3 className="footer__col-title text-caption-bold">{t.footer.company}</h3>
            <ul className="footer__col-links">
              {t.footer.links_company.map((label, i) => (
                <li key={i}>
                  <a href="#" className="footer__link">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="footer__col">
            <h3 className="footer__col-title text-caption-bold">{t.footer.support}</h3>
            <ul className="footer__col-links">
              {t.footer.links_support.map((label, i) => (
                <li key={i}>
                  <a href="#" className="footer__link">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="divider divider--dark footer__divider" />

        {/* Bottom: copyright + address */}
        <div className="footer__bottom">
          <p className="text-micro footer__copyright">{t.footer.copyright}</p>
          <p className="text-micro footer__address">{t.footer.address}</p>
        </div>
      </div>
    </footer>
  );
}

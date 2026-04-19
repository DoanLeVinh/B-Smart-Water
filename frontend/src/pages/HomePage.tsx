import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import HeroSection from "../components/HeroSection/HeroSection";
import FeatureGrid from "../components/FeatureGrid/FeatureGrid";
import ProductTiles from "../components/ProductTiles/ProductTiles";
import StatsSection from "../components/StatsSection/StatsSection";
import "./HomePage.css";

export default function HomePage() {
  const { t } = useLanguage();
  const ctaHeadline = t.home.cta_section.headline.split("\n");

  return (
    <main className="page-enter">
      <HeroSection />
      <FeatureGrid />
      <ProductTiles />
      <StatsSection />

      {/* CTA Section */}
      <section className="cta-section section section--light" aria-label="Call to action">
        <div className="container cta-section__inner">
          <h2 className="text-section-heading cta-section__headline">
            {ctaHeadline.map((line, i) => (
              <span key={i} className="cta-section__line">{line}</span>
            ))}
          </h2>
          <p className="text-body cta-section__sub">{t.home.cta_section.sub}</p>
          <div className="cta-section__btns">
            <Link to="/payment" className="btn-primary-blue cta-section__btn">
              {t.home.cta_section.cta_pay}
            </Link>
            <Link to="/support" className="btn-primary-dark cta-section__btn">
              {t.home.cta_section.cta_support}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

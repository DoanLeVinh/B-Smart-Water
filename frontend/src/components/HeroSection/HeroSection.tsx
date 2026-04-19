import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import "./HeroSection.css";

export default function HeroSection() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.classList.add("hero--visible"); // immediate
    const timer = setTimeout(() => {}, 0);
    return () => clearTimeout(timer);
  }, []);

  const headline = t.home.hero.headline.split("\n");

  return (
    <section className="hero section section--dark" aria-label="Hero">
      <div className="hero__inner" ref={heroRef}>
        <div className="hero__content">
          {/* Eyebrow */}
          <p className="hero__eyebrow">{t.home.hero.eyebrow}</p>

          {/* Headline */}
          <h1 className="hero__headline text-display-hero">
            {headline.map((line, i) => (
              <span key={i} className="hero__headline-line">
                {line}
              </span>
            ))}
          </h1>

          {/* Sub */}
          <p className="hero__sub text-subheading">{t.home.hero.sub}</p>

          {/* CTAs */}
          <div className="hero__ctas">
            <Link to="/bill" className="btn-pill-link btn-pill-link--dark hero__cta">
              {t.home.hero.cta_learn} &rsaquo;
            </Link>
            <Link to="/payment" className="btn-pill-filled hero__cta">
              {t.home.hero.cta_pay}
            </Link>
          </div>
        </div>

        {/* Product Image */}
        <div className="hero__image-wrap">
          <img
            src="/hero-meter.png"
            alt="Smart Water Meter BIWASE"
            className="hero__image"
            loading="eager"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-dot" />
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import "./FeatureGrid.css";

const FEATURE_ICONS = ["💧", "💳", "🔧", "📱", "🗺️", "🔒"];
const FEATURE_HREFS = ["/bill", "/payment", "/support", "/meter", "/dashboard", "/dashboard"];

export default function FeatureGrid() {
  const { t } = useLanguage();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".feature-card");
            cards.forEach((card, i) => {
              setTimeout(() => card.classList.add("feature-card--visible"), i * 80);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  const headline = t.home.features.headline.split("\n");

  return (
    <section className="features section section--light" id="features">
      <div className="container">
        {/* Section header */}
        <div className="features__header">
          <h2 className="text-section-heading features__headline">
            {headline.map((line, i) => (
              <span key={i} className="features__headline-line">{line}</span>
            ))}
          </h2>
          <p className="text-body features__sub">{t.home.features.sub}</p>
        </div>

        {/* Grid */}
        <div className="features__grid" ref={gridRef}>
          {t.home.features.items.map((item, i) => (
            <div key={i} className="feature-card card card--white card--elevated">
              <div className="feature-card__icon" aria-hidden="true">
                {FEATURE_ICONS[i]}
              </div>
              <span className="card__tag">{item.tag}</span>
              <h3 className="feature-card__title text-subheading">{item.title}</h3>
              <p className="feature-card__desc text-caption">{item.desc}</p>
              <Link
                to={FEATURE_HREFS[i]}
                className="feature-card__cta"
                aria-label={`${item.cta} — ${item.title}`}
              >
                {item.cta} &rsaquo;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

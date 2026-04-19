import { useEffect, useRef } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import "./StatsSection.css";

export default function StatsSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll(".stats-item");
            items.forEach((item, i) => {
              setTimeout(() => item.classList.add("stats-item--visible"), i * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats section section--dark" aria-label="Statistics">
      <div className="container">
        <h2 className="stats__headline text-section-heading">
          {t.home.stats.headline}
        </h2>
        <div className="stats__grid" ref={ref}>
          {t.home.stats.items.map((item, i) => (
            <div key={i} className="stats-item">
              <div className="stats-item__number">{item.number}</div>
              <div className="stats-item__label text-body">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

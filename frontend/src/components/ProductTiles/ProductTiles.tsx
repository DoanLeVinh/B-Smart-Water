import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import "./ProductTiles.css";

const TILE_IMAGES = ["/feature-mobile.png", "/feature-map.png"];

export default function ProductTiles() {
  const { t } = useLanguage();
  const tilesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const tiles = entry.target.querySelectorAll(".product-tile");
            tiles.forEach((tile, i) => {
              setTimeout(() => tile.classList.add("product-tile--visible"), i * 120);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (tilesRef.current) observer.observe(tilesRef.current);
    return () => observer.disconnect();
  }, []);

  const TILE_LINKS = ["/bill", "/support"];

  return (
    <section className="product-tiles section" id="services" aria-label="Services">
      <div className="product-tiles__inner" ref={tilesRef}>
        {t.home.tiles.map((tile, i) => (
          <div
            key={i}
            className={`product-tile product-tile--${tile.bg}`}
          >
            <div className="product-tile__content">
              <h2 className="product-tile__headline text-section-heading">
                {tile.headline.split("\n").map((line, j) => (
                  <span key={j} className="product-tile__line">{line}</span>
                ))}
              </h2>
              <p className="product-tile__desc text-body">{tile.desc}</p>
              <div className="product-tile__ctas">
                <Link
                  to={TILE_LINKS[i]}
                  className={`btn-pill-link${tile.bg === "dark" ? " btn-pill-link--dark" : ""}`}
                >
                  {tile.cta_learn} &rsaquo;
                </Link>
                <Link
                  to={TILE_LINKS[i]}
                  className={tile.bg === "dark" ? "btn-pill-filled" : "btn-primary-blue"}
                >
                  {tile.cta_action}
                </Link>
              </div>
            </div>
            <div className="product-tile__image-wrap">
              <img
                src={TILE_IMAGES[i]}
                alt={tile.headline.replace("\n", " ")}
                className="product-tile__image"
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { ILUSTRACAO_DATA } from '@data';
import { CtaButton } from '@components/ui';
import './IlustracaoPage.css';

export function IlustracaoPage({ onNavigate }) {
  const { heading, banner, azariel, sketchesHeading, sketches, cta } =
    ILUSTRACAO_DATA;

  return (
    <div className="ilustracao-page">
      <section
        className="ilustracao-page__hero"
        aria-labelledby="ilustracao-page-title"
      >
        <div className="portfolio-container ilustracao-page__hero-inner">
          <h1 id="ilustracao-page-title" className="ilustracao-page__title">
            {heading}
          </h1>

          <div className="ilustracao-page__banner-wrap">
            <img
              src={banner.src}
              alt={banner.alt}
              className="ilustracao-page__banner"
            />
          </div>
        </div>
      </section>

      <section
        className="ilustracao-page__azariel"
        aria-labelledby="ilustracao-azariel-title"
      >
        <div className="portfolio-container ilustracao-page__azariel-grid">
          <div className="ilustracao-page__azariel-primary">
            <h2
              id="ilustracao-azariel-title"
              className="ilustracao-page__subheading"
            >
              {azariel.heading}
            </h2>

            <img
              src={azariel.primary.src}
              alt={azariel.primary.alt}
              className="ilustracao-page__azariel-main-img"
              loading="lazy"
            />
          </div>

          <div className="ilustracao-page__azariel-secondary">
            {(azariel.secondary ?? []).map((item) => (
              <img
                key={item.src}
                src={item.src}
                alt={item.alt}
                className="ilustracao-page__azariel-side-img"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="ilustracao-page__sketches"
        aria-labelledby="ilustracao-sketches-title"
      >
        <div className="portfolio-container ilustracao-page__sketches-inner">
          <h2
            id="ilustracao-sketches-title"
            className="ilustracao-page__subheading"
          >
            {sketchesHeading}
          </h2>

          <div className="ilustracao-page__sketches-grid">
            {(sketches ?? []).map((sketch) => (
              <div key={sketch.src} className="ilustracao-page__sketch-card">
                <img
                  src={sketch.src}
                  alt={sketch.alt}
                  className="ilustracao-page__sketch-img"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ilustracao-page__cta" aria-label="Próxima seção">
        <div className="portfolio-container ilustracao-page__cta-inner">
          <CtaButton label={cta.label} to={cta.to} onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}

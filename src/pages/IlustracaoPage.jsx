import { ILUSTRACAO_ALL_ITEMS, ILUSTRACAO_DATA } from '@data';
import { MaximizeIcon } from '@icons';
import { ArtSocialBar, CtaButton } from '@components/ui';
import './IlustracaoPage.css';

function findArtworkIndex(id) {
  const index = ILUSTRACAO_ALL_ITEMS.findIndex((item) => item.id === id);
  return index >= 0 ? index : 0;
}

export function IlustracaoPage({ onNavigate, onSelectArtwork }) {
  const { heading, banner, azariel, sketchesHeading, sketches, cta } =
    ILUSTRACAO_DATA;

  return (
    <div className="ilustracao-page">
      <section
        className="ilustracao-page__hero"
        aria-labelledby="ilustracao-page-title"
      >
        <div className="portfolio-container ilustracao-page__hero-inner">
          <div className="ilustracao-page__head">
            <div>
              <span className="script-slugline">
                INT. ATELIÊ DIGITAL — ILUSTRAÇÃO
              </span>
              <h1 id="ilustracao-page-title" className="ilustracao-page__title">
                {heading}
              </h1>
            </div>
            <span className="ilustracao-page__count">
              07 ARTES · CLIQUE PARA AMPLIAR
            </span>
          </div>

          <button
            type="button"
            className="ilustracao-page__artwork-btn ilustracao-page__banner-wrap"
            onClick={() => onSelectArtwork?.(findArtworkIndex(banner.id))}
            aria-label={`Ampliar ${banner.title}`}
          >
            <img
              src={banner.src}
              alt={banner.alt}
              className="ilustracao-page__banner"
            />
            <span className="ilustracao-page__zoom-badge" aria-hidden="true">
              <MaximizeIcon size={16} />
            </span>
          </button>
        </div>
      </section>

      <section
        className="ilustracao-page__azariel"
        aria-labelledby="ilustracao-azariel-title"
      >
        <div className="portfolio-container ilustracao-page__azariel-inner">
          <h2
            id="ilustracao-azariel-title"
            className="ilustracao-page__subheading"
          >
            {azariel.heading}
          </h2>

          <div className="ilustracao-page__azariel-grid">
            <button
              type="button"
              className="ilustracao-page__artwork-btn"
              onClick={() =>
                onSelectArtwork?.(findArtworkIndex(azariel.primary.id))
              }
              aria-label={`Ampliar ${azariel.primary.title}`}
            >
              <img
                src={azariel.primary.src}
                alt={azariel.primary.alt}
                className="ilustracao-page__azariel-main-img"
                loading="lazy"
              />
              <span className="ilustracao-page__zoom-badge" aria-hidden="true">
                <MaximizeIcon size={16} />
              </span>
            </button>

            <div className="ilustracao-page__azariel-secondary">
              {(azariel.secondary ?? []).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ilustracao-page__artwork-btn"
                  onClick={() => onSelectArtwork?.(findArtworkIndex(item.id))}
                  aria-label={`Ampliar ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="ilustracao-page__azariel-side-img"
                    loading="lazy"
                  />
                  <span
                    className="ilustracao-page__zoom-badge"
                    aria-hidden="true"
                  >
                    <MaximizeIcon size={16} />
                  </span>
                </button>
              ))}
            </div>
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
              <button
                key={sketch.id}
                type="button"
                className="ilustracao-page__artwork-btn"
                onClick={() => onSelectArtwork?.(findArtworkIndex(sketch.id))}
                aria-label={`Ampliar ${sketch.title}`}
              >
                <img
                  src={sketch.src}
                  alt={sketch.alt}
                  className="ilustracao-page__sketch-img"
                  loading="lazy"
                />
                <span className="ilustracao-page__zoom-badge" aria-hidden="true">
                  <MaximizeIcon size={16} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        className="ilustracao-page__social"
        aria-label="Redes de ilustração e arte digital"
      >
        <div className="portfolio-container">
          <div className="ilustracao-page__social-panel">
            <ArtSocialBar />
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

import { FOTOGRAFIA_DATA } from '@data';
import { CameraIcon, ExternalLinkIcon, InstagramIcon } from '@icons';
import { CtaButton, PhotoCard } from '@components/ui';
import { useInstagramFeed } from '@hooks';
import './FotografiaPage.css';

const SKELETON_SLOTS = [1, 2, 3, 4, 5, 6];

export function FotografiaPage({ onNavigate, onSelectAlbum }) {
  const { items, configured, isLoading, error } = useInstagramFeed();

  return (
    <div className="fotografia-page">
      <section
        className="fotografia-page__hero"
        aria-labelledby="fotografia-page-title"
      >
        <div className="portfolio-container fotografia-page__head">
          <div>
            <span className="script-slugline">{FOTOGRAFIA_DATA.slugline}</span>
            <h1 id="fotografia-page-title" className="fotografia-page__title">
              {FOTOGRAFIA_DATA.heading}
            </h1>
            <p className="fotografia-page__subtitle">
              {FOTOGRAFIA_DATA.description}
            </p>
          </div>

          <a
            href={FOTOGRAFIA_DATA.instagramHref}
            target="_blank"
            rel="noreferrer"
            className="fotografia-page__profile-btn"
          >
            <InstagramIcon size={16} />
            <span>{FOTOGRAFIA_DATA.instagramHandle}</span>
            <ExternalLinkIcon size={14} />
          </a>
        </div>
      </section>

      <section
        className="fotografia-page__gallery"
        aria-label="Galeria de fotografias"
      >
        <div className="portfolio-container">
          {isLoading ? (
            <div className="fotografia-page__grid" aria-busy="true">
              {SKELETON_SLOTS.map((slot) => (
                <div key={slot} className="fotografia-page__skeleton" />
              ))}
            </div>
          ) : !configured ? (
            <div className="fotografia-page__status-panel">
              <CameraIcon size={24} className="fotografia-page__status-icon" />
              <h2 className="fotografia-page__status-title">
                {FOTOGRAFIA_DATA.notConfiguredTitle}
              </h2>
              <p className="fotografia-page__status-text">
                {FOTOGRAFIA_DATA.notConfiguredDescription}
              </p>
              <a
                href={FOTOGRAFIA_DATA.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="fotografia-page__status-link"
              >
                <InstagramIcon size={16} />
                <span>Abrir {FOTOGRAFIA_DATA.instagramHandle} no Instagram</span>
                <ExternalLinkIcon size={14} />
              </a>
            </div>
          ) : error ? (
            <div className="fotografia-page__status-panel">
              <CameraIcon size={24} className="fotografia-page__status-icon" />
              <p className="fotografia-page__status-text">{error}</p>
              <a
                href={FOTOGRAFIA_DATA.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="fotografia-page__status-link"
              >
                <InstagramIcon size={16} />
                <span>Abrir {FOTOGRAFIA_DATA.instagramHandle} no Instagram</span>
                <ExternalLinkIcon size={14} />
              </a>
            </div>
          ) : items.length === 0 ? (
            <div className="fotografia-page__status-panel">
              <CameraIcon size={24} className="fotografia-page__status-icon" />
              <p className="fotografia-page__status-text">
                {FOTOGRAFIA_DATA.emptyMessage}
              </p>
            </div>
          ) : (
            <div className="fotografia-page__grid">
              {items.map((photo) => (
                <PhotoCard
                  key={photo.id || photo.src}
                  photo={photo}
                  onSelect={() => onSelectAlbum?.(photo)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="fotografia-page__cta" aria-label="Próxima seção">
        <div className="portfolio-container fotografia-page__cta-inner">
          <CtaButton
            label={FOTOGRAFIA_DATA.cta.label}
            to={FOTOGRAFIA_DATA.cta.to}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}

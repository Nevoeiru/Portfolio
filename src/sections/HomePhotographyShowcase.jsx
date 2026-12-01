import { FOTOGRAFIA_DATA, HOME_PHOTOGRAPHY_PREVIEW } from '@data';
import { CameraIcon, ExternalLinkIcon } from '@icons';
import { PhotoCard } from '@components/ui';
import { useInstagramFeed } from '@hooks';
import './HomePhotographyShowcase.css';

const PREVIEW_LIMIT = 4;
const SKELETON_SLOTS = [1, 2, 3, 4];

export function HomePhotographyShowcase({ onNavigate, onSelectAlbum }) {
  const { items, configured, isLoading, error } = useInstagramFeed();
  const recentPhotos = (items ?? []).slice(0, PREVIEW_LIMIT);

  return (
    <section
      className="home-photo-showcase"
      aria-labelledby="home-photography-title"
    >
      <div className="portfolio-container home-photo-showcase__inner">
        <div className="home-photo-showcase__head">
          <div>
            <span className="script-slugline">
              {HOME_PHOTOGRAPHY_PREVIEW.slugline}
            </span>
            <h2
              id="home-photography-title"
              className="home-photo-showcase__heading"
            >
              {HOME_PHOTOGRAPHY_PREVIEW.heading}
            </h2>
            <p className="home-photo-showcase__subtitle">
              {HOME_PHOTOGRAPHY_PREVIEW.subtitle}
            </p>
          </div>

          <a
            href={HOME_PHOTOGRAPHY_PREVIEW.viewAllTo}
            className="home-photo-showcase__view-all"
            onClick={(event) => {
              if (!onNavigate) {
                return;
              }
              event.preventDefault();
              onNavigate(HOME_PHOTOGRAPHY_PREVIEW.viewAllTo);
            }}
          >
            <span>{HOME_PHOTOGRAPHY_PREVIEW.viewAllLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {isLoading ? (
          <div className="home-photo-showcase__grid" aria-busy="true">
            {SKELETON_SLOTS.map((slot) => (
              <div key={slot} className="home-photo-showcase__skeleton" />
            ))}
          </div>
        ) : configured && !error && recentPhotos.length > 0 ? (
          <div className="home-photo-showcase__grid">
            {recentPhotos.map((photo) => (
              <PhotoCard
                key={photo.id || photo.src}
                photo={photo}
                onSelect={() => onSelectAlbum?.(photo)}
              />
            ))}
          </div>
        ) : (
          <div className="home-photo-showcase__fallback">
            <div className="home-photo-showcase__fallback-copy">
              <CameraIcon
                size={20}
                className="home-photo-showcase__fallback-icon"
              />
              <p className="home-photo-showcase__fallback-text">
                Explore meus ensaios fotográficos e estudos de luz recentes na
                galeria ou diretamente em {FOTOGRAFIA_DATA.instagramHandle}.
              </p>
            </div>
            <a
              href={FOTOGRAFIA_DATA.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="home-photo-showcase__fallback-link"
            >
              <span>{FOTOGRAFIA_DATA.instagramHandle}</span>
              <ExternalLinkIcon size={14} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

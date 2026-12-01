import {
  AUDIOVISUAL_PROJECTS,
  CATEGORY_CARDS,
  DIRECTOR_PREVIEW,
  HOME_HERO,
  SELECTED_WORKS,
  SELECTED_WORKS_HEADING,
} from '@data';
import { CameraIcon, CubeIcon, FilmIcon, PenToolIcon, PlayIcon } from '@icons';
import { CtaButton } from '@components/ui';
import { HomePhotographyShowcase } from '@sections';
import { calculateAge, getYoutubeThumb } from '@utils';
import './HomePage.css';

const CATEGORY_ICONS = {
  audiovisual: FilmIcon,
  fotografia: CameraIcon,
  ilustracao: PenToolIcon,
  animacao: PlayIcon,
  'modelagem-3d': CubeIcon,
};

export function HomePage({
  onNavigate,
  onOpenContact,
  onOpenWork,
  onSelectPhotoAlbum,
}) {
  const featuredProject =
    AUDIOVISUAL_PROJECTS.find(
      (project) => project.id === HOME_HERO.featuredVideoId
    ) ?? AUDIOVISUAL_PROJECTS[0];

  const featuredThumb = getYoutubeThumb(featuredProject?.videoId ?? '');
  const { year, month, day } = DIRECTOR_PREVIEW.birthDate;
  const currentAge = calculateAge(year, month, day);
  const directorExcerpt = DIRECTOR_PREVIEW.excerptTemplate.replace(
    '{age}',
    String(currentAge)
  );

  return (
    <div className="home-page">
      <section className="home-page__hero" aria-labelledby="home-hero-title">
        <div className="portfolio-container home-page__hero-grid">
          <div className="home-page__hero-copy">
            <span className="script-slugline">{HOME_HERO.slugline}</span>

            <h1 id="home-hero-title" className="home-page__hero-title">
              {HOME_HERO.title}
            </h1>

            <p className="home-page__hero-subtitle">{HOME_HERO.subtitle}</p>

            <div className="home-page__hero-actions">
              <CtaButton
                label={HOME_HERO.primaryCtaLabel}
                to={HOME_HERO.primaryCtaTo}
                onNavigate={onNavigate}
                variant="primary"
              />
              <button
                type="button"
                className="home-page__contact-btn"
                onClick={onOpenContact}
              >
                {HOME_HERO.contactLabel}
              </button>
            </div>
          </div>

          <button
            type="button"
            className="home-page__reel"
            onClick={() =>
              onOpenWork?.({
                kind: 'audiovisual',
                targetId: featuredProject?.id,
              })
            }
            aria-label={`Assistir ${featuredProject?.title ?? 'destaque'}`}
          >
            {featuredThumb ? (
              <img
                src={featuredThumb}
                alt={featuredProject?.title ?? 'Destaque'}
                className="home-page__reel-image"
              />
            ) : null}
            <div className="home-page__reel-overlay" />
            <div className="home-page__reel-frame" aria-hidden="true" />

            <div className="home-page__reel-meta">
              <span className="home-page__reel-rec">
                <span className="home-page__reel-dot" />
                <span>16:9 · AUDIOVISUAL</span>
              </span>
              <span>{featuredProject?.title ?? ''}</span>
            </div>

            <span className="home-page__reel-play" aria-hidden="true">
              <PlayIcon size={24} />
            </span>

            <div className="home-page__reel-meta">
              <span>DIR. DE FOTOGRAFIA &amp; MOTION</span>
              <span>ASSISTIR →</span>
            </div>
          </button>
        </div>
      </section>

      <HomePhotographyShowcase
        onNavigate={onNavigate}
        onSelectAlbum={onSelectPhotoAlbum}
      />

      <section
        className="home-page__section"
        aria-labelledby="home-works-title"
      >
        <div className="portfolio-container home-page__section-inner">
          <div className="home-page__section-head">
            <div>
              <span className="script-slugline">SEQ. 02 // DESTAQUES</span>
              <h2 id="home-works-title" className="home-page__heading">
                {SELECTED_WORKS_HEADING}
              </h2>
            </div>
          </div>

          <div className="home-page__bento">
            {(SELECTED_WORKS ?? []).map((work, index) => {
              const thumbSrc = work.videoId
                ? getYoutubeThumb(work.videoId)
                : work.src;
              const sizeClass =
                index === 0
                  ? 'home-page__bento-card--wide'
                  : index === 1
                    ? 'home-page__bento-card--tall'
                    : 'home-page__bento-card--half';

              return (
                <button
                  key={work.id}
                  type="button"
                  className={`home-page__bento-card ${sizeClass}`}
                  onClick={() => onOpenWork?.(work)}
                >
                  <div className="home-page__bento-media">
                    {thumbSrc ? (
                      <img
                        src={thumbSrc}
                        alt={work.alt ?? work.caption}
                        className="home-page__bento-image"
                        loading="lazy"
                      />
                    ) : null}
                    <div className="home-page__bento-overlay" />
                    <span className="home-page__bento-tag">{work.tag}</span>
                    {work.videoId ? (
                      <span
                        className="home-page__bento-play"
                        aria-hidden="true"
                      >
                        <PlayIcon size={20} />
                      </span>
                    ) : null}
                  </div>

                  <div className="home-page__bento-footer">
                    <h3 className="home-page__bento-title">{work.caption}</h3>
                    <span className="home-page__bento-meta">
                      {work.rolesSummary}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="home-page__section"
        aria-labelledby="home-disciplines-title"
      >
        <div className="portfolio-container home-page__section-inner">
          <div className="home-page__section-head">
            <div>
              <span className="script-slugline">SEQ. 03 // PORTFÓLIO</span>
              <h2 id="home-disciplines-title" className="home-page__heading">
                Áreas de Atuação
              </h2>
            </div>
          </div>

          <div className="home-page__categories-grid">
            {(CATEGORY_CARDS ?? []).map((card) => {
              const IconComponent = CATEGORY_ICONS[card.id] ?? FilmIcon;
              return (
                <button
                  key={card.id}
                  type="button"
                  className="home-page__category-card"
                  onClick={() => onNavigate?.(card.to)}
                >
                  <div className="home-page__category-top">
                    <IconComponent size={20} />
                    <span className="home-page__category-count">
                      {card.count}
                    </span>
                  </div>
                  <h3 className="home-page__category-title">{card.label}</h3>
                  <p className="home-page__category-desc">{card.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-page__section" aria-label="Sobre o diretor">
        <div className="portfolio-container">
          <div className="home-page__director-card">
            <img
              src={HOME_HERO.portraitSrc}
              alt={HOME_HERO.portraitAlt}
              className="home-page__director-portrait"
              loading="lazy"
            />

            <div className="home-page__director-copy">
              <span className="script-slugline">
                {DIRECTOR_PREVIEW.slugline}
              </span>
              <h2 className="home-page__director-title">
                {DIRECTOR_PREVIEW.heading}
              </h2>
              {DIRECTOR_PREVIEW.subtitle ? (
                <p className="home-page__director-credential">
                  {DIRECTOR_PREVIEW.subtitle}
                </p>
              ) : null}
              <p className="home-page__director-text">{directorExcerpt}</p>
            </div>

            <div className="home-page__director-cta">
              <CtaButton
                label={DIRECTOR_PREVIEW.buttonLabel}
                to={DIRECTOR_PREVIEW.to}
                onNavigate={onNavigate}
                variant="ghost"
              />
              <CtaButton
                label={DIRECTOR_PREVIEW.resumeButtonLabel}
                to={DIRECTOR_PREVIEW.resumeTo}
                onNavigate={onNavigate}
                variant="ghost"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

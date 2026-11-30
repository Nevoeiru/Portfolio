import {
  ABOUT_BUTTON,
  CONTACT_INFO,
  HOME_HERO,
  SEE_MORE_HEADING,
  SELECTED_WORKS,
  SELECTED_WORKS_HEADING,
} from '@data';
import {
  CategoryButtonRow,
  ContactBlock,
  CtaButton,
  MediaEmbed,
} from '@components/ui';
import './HomePage.css';

export function HomePage({ onNavigate }) {
  const heroLines = HOME_HERO?.lines ?? [];
  const selectedWorks = SELECTED_WORKS ?? [];

  return (
    <div className="home-page">
      <section className="home-page__hero" aria-labelledby="home-hero-title">
        <div className="portfolio-container">
          <h1 id="home-hero-title" className="home-page__hero-title">
            {heroLines.map((line, index) => (
              <span key={line} className="home-page__hero-line">
                {line}
                {index < heroLines.length - 1 ? <br /> : null}
              </span>
            ))}
          </h1>
        </div>
      </section>

      <section className="home-page__intro" aria-label="Contatos e foto">
        <div className="portfolio-container home-page__intro-grid">
          <div className="home-page__contacts">
            <ContactBlock contact={CONTACT_INFO} />
          </div>

          <div className="home-page__portrait-wrap">
            <img
              src={HOME_HERO.portraitSrc}
              alt={HOME_HERO.portraitAlt}
              className="home-page__portrait"
            />
          </div>
        </div>
      </section>

      <section className="home-page__works" aria-labelledby="home-works-title">
        <div className="portfolio-container home-page__works-inner">
          <h2 id="home-works-title" className="home-page__section-heading">
            {SELECTED_WORKS_HEADING}
          </h2>

          <div className="home-page__works-grid">
            {selectedWorks.map((work) => (
              <figure key={work.id} className="home-page__work-item">
                {work.type === 'youtube' ? (
                  <MediaEmbed
                    mediaType="youtube"
                    videoId={work.videoId}
                    title={work.title}
                    aspect="square"
                  />
                ) : (
                  <div className="home-page__work-image-box">
                    <img
                      src={work.src}
                      alt={work.alt}
                      className="home-page__work-image"
                      loading="lazy"
                    />
                  </div>
                )}
                <figcaption className="home-page__work-caption">
                  {work.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="home-page__see-more" aria-labelledby="home-more-title">
        <div className="portfolio-container home-page__see-more-inner">
          <h2 id="home-more-title" className="home-page__section-heading">
            {SEE_MORE_HEADING}
          </h2>

          <div className="home-page__about-cta">
            <CtaButton
              label={ABOUT_BUTTON.label}
              to={ABOUT_BUTTON.to}
              onNavigate={onNavigate}
            />
          </div>

          <CategoryButtonRow onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}

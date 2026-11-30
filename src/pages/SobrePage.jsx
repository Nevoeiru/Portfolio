import { CONTACT_INFO, SOBRE_DATA } from '@data';
import { InstagramIcon } from '@icons';
import { CategoryButtonRow, ContactBlock } from '@components/ui';
import './SobrePage.css';

export function SobrePage({ onNavigate }) {
  const paragraphs = SOBRE_DATA?.paragraphs ?? [];
  const instagram = CONTACT_INFO?.instagram ?? null;

  return (
    <div className="sobre-page">
      <section className="sobre-page__hero" aria-labelledby="sobre-page-title">
        <div className="portfolio-container sobre-page__hero-inner">
          <h1 id="sobre-page-title" className="sobre-page__title">
            {SOBRE_DATA.pageHeading}
          </h1>

          <div className="sobre-page__banner-wrap">
            <img
              src={SOBRE_DATA.bannerSrc}
              alt={SOBRE_DATA.bannerAlt}
              className="sobre-page__banner"
            />
          </div>
        </div>
      </section>

      <section className="sobre-page__content" aria-label="Biografia e contatos">
        <div className="portfolio-container sobre-page__grid">
          <div className="sobre-page__contacts">
            <ContactBlock contact={CONTACT_INFO} />
          </div>

          <div className="sobre-page__bio">
            <h2 className="sobre-page__bio-heading">{SOBRE_DATA.bioHeading}</h2>

            <p className="sobre-page__bio-paragraph">
              {SOBRE_DATA.introBeforeBold}
              <strong>{SOBRE_DATA.introBold}</strong>
              {SOBRE_DATA.introAfterBold}
            </p>

            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="sobre-page__bio-paragraph">
                {paragraph}
              </p>
            ))}

            {instagram?.href ? (
              <div className="sobre-page__social">
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={instagram.label}
                  title={instagram.label}
                  className="sobre-page__social-link"
                >
                  <InstagramIcon size={20} />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="sobre-page__categories" aria-label="Categorias do portfólio">
        <div className="portfolio-container">
          <CategoryButtonRow onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}

import { CATEGORY_CARDS, CONTACT_INFO, SOBRE_DATA } from '@data';
import { ContactBlock, CtaButton } from '@components/ui';
import './SobrePage.css';

export function SobrePage({ onNavigate }) {
  const paragraphs = SOBRE_DATA?.paragraphs ?? [];

  return (
    <div className="sobre-page">
      <section className="sobre-page__hero" aria-labelledby="sobre-page-title">
        <div className="portfolio-container sobre-page__hero-inner">
          <div className="sobre-page__head">
            <div>
              <span className="script-slugline">
                INT. PERFIL — SOBRE O DIRETOR
              </span>
              <h1 id="sobre-page-title" className="sobre-page__title">
                {SOBRE_DATA.pageHeading}
              </h1>
            </div>
          </div>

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
          <article className="sobre-page__panel">
            <span className="script-slugline">BIOGRAFIA</span>
            <h2 className="sobre-page__bio-heading">{SOBRE_DATA.bioHeading}</h2>

            <p className="sobre-page__bio-paragraph">
              {SOBRE_DATA.introBeforeBold}
              <strong className="sobre-page__highlight">
                {SOBRE_DATA.introBold}
              </strong>
              {SOBRE_DATA.introAfterBold}
            </p>

            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="sobre-page__bio-paragraph">
                {paragraph}
              </p>
            ))}
          </article>

          <aside className="sobre-page__panel">
            <span className="script-slugline">CANAIS DIRETOS</span>
            <ContactBlock contact={CONTACT_INFO} />
          </aside>
        </div>
      </section>

      <section
        className="sobre-page__categories"
        aria-label="Categorias do portfólio"
      >
        <div className="portfolio-container sobre-page__categories-row">
          {(CATEGORY_CARDS ?? []).map((card) => (
            <CtaButton
              key={card.id}
              label={card.label}
              to={card.to}
              onNavigate={onNavigate}
              variant="ghost"
            />
          ))}
        </div>
      </section>
    </div>
  );
}

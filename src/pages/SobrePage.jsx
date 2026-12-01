import {
  CONTACT_INFO,
  RESUME_AWARDS,
  RESUME_PROFILE,
  SOBRE_DATA,
} from '@data';
import { AwardIcon } from '@icons';
import { ContactBlock, CtaButton } from '@components/ui';
import { calculateAge } from '@utils';
import './SobrePage.css';

export function SobrePage({ onNavigate }) {
  const { year, month, day } = SOBRE_DATA.birthDate;
  const age = calculateAge(year, month, day);
  const leadParagraph = SOBRE_DATA.bioLeadTemplate.replace(
    '{age}',
    String(age)
  );
  const paragraphs = SOBRE_DATA?.paragraphs ?? [];
  const pillars = SOBRE_DATA?.pillars ?? [];
  const featuredAwards = (RESUME_AWARDS ?? []).filter((item) => item.featured);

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
              <p className="sobre-page__subtitle">{SOBRE_DATA.pageSubtitle}</p>
            </div>

            <span className="sobre-page__identity">
              {RESUME_PROFILE.fullName} · Curitiba, PR
            </span>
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

      <section
        className="sobre-page__content"
        aria-label="Biografia e contatos"
      >
        <div className="portfolio-container sobre-page__grid">
          <article className="sobre-page__panel">
            <span className="script-slugline">BIOGRAFIA &amp; PROCESSO</span>
            <h2 className="sobre-page__bio-heading">{SOBRE_DATA.bioHeading}</h2>

            <p className="sobre-page__bio-paragraph">
              {SOBRE_DATA.introBeforeBold}
              <strong className="sobre-page__highlight">
                {SOBRE_DATA.introBold}
              </strong>
              {SOBRE_DATA.introAfterBold}
            </p>

            <p className="sobre-page__bio-paragraph">{leadParagraph}</p>

            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="sobre-page__bio-paragraph">
                {paragraph}
              </p>
            ))}

            {featuredAwards.length > 0 ? (
              <div className="sobre-page__awards-box">
                <span className="sobre-page__awards-label">
                  {SOBRE_DATA.highlightsHeading}
                </span>
                <ul className="sobre-page__awards-list">
                  {featuredAwards.map((award) => (
                    <li key={award.id} className="sobre-page__award-item">
                      <AwardIcon size={15} className="sobre-page__award-icon" />
                      <span>
                        {award.title} ({award.organization}, {award.year})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="sobre-page__resume-cta">
              <CtaButton
                label={SOBRE_DATA.resumeCtaLabel}
                to={SOBRE_DATA.resumeCtaTo}
                onNavigate={onNavigate}
                variant="primary"
              />
            </div>
          </article>

          <aside className="sobre-page__panel">
            <span className="script-slugline">CANAIS DIRETOS</span>
            <ContactBlock contact={CONTACT_INFO} />
          </aside>
        </div>
      </section>

      {pillars.length > 0 ? (
        <section
          className="sobre-page__pillars"
          aria-labelledby="sobre-pillars-title"
        >
          <div className="portfolio-container sobre-page__pillars-inner">
            <div className="sobre-page__pillars-head">
              <span className="script-slugline">PONTE ENTRE FRENTES</span>
              <h2 id="sobre-pillars-title" className="sobre-page__pillars-title">
                {SOBRE_DATA.pillarsHeading}
              </h2>
            </div>

            <div className="sobre-page__pillars-grid">
              {pillars.map((pillar) => (
                <article key={pillar.id} className="sobre-page__pillar-card">
                  <span className="sobre-page__pillar-tag">{pillar.tag}</span>
                  <h3 className="sobre-page__pillar-title">{pillar.title}</h3>
                  <p className="sobre-page__pillar-desc">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

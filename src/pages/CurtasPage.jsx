import { CURTAS_CTA, CURTAS_HEADING, CURTAS_PROJECTS } from '@data';
import { CtaButton, VideoProjectRow } from '@components/ui';
import './CurtasPage.css';

export function CurtasPage({ onNavigate }) {
  const projects = CURTAS_PROJECTS ?? [];

  return (
    <div className="curtas-page">
      <section className="curtas-page__hero" aria-labelledby="curtas-page-title">
        <div className="portfolio-container">
          <h1 id="curtas-page-title" className="curtas-page__title">
            {CURTAS_HEADING}
          </h1>
        </div>
      </section>

      <section className="curtas-page__list" aria-label="Lista de curtas">
        <div className="portfolio-container curtas-page__rows">
          {projects.map((project) => (
            <VideoProjectRow key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="curtas-page__cta" aria-label="Próxima seção">
        <div className="portfolio-container curtas-page__cta-inner">
          <CtaButton
            label={CURTAS_CTA.label}
            to={CURTAS_CTA.to}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}

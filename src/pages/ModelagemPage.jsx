import {
  MODELAGEM_CTA,
  MODELAGEM_HEADING,
  MODELAGEM_PROJECTS,
} from '@data';
import { CtaButton, ModelProjectRow } from '@components/ui';
import './ModelagemPage.css';

export function ModelagemPage({ onNavigate }) {
  const projects = MODELAGEM_PROJECTS ?? [];

  return (
    <div className="modelagem-page">
      <section
        className="modelagem-page__hero"
        aria-labelledby="modelagem-page-title"
      >
        <div className="portfolio-container">
          <h1 id="modelagem-page-title" className="modelagem-page__title">
            {MODELAGEM_HEADING}
          </h1>
        </div>
      </section>

      <section
        className="modelagem-page__list"
        aria-label="Projetos de modelagem 3D"
      >
        <div className="portfolio-container modelagem-page__rows">
          {projects.map((project) => (
            <ModelProjectRow key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="modelagem-page__cta" aria-label="Próxima seção">
        <div className="portfolio-container modelagem-page__cta-inner">
          <CtaButton
            label={MODELAGEM_CTA.label}
            to={MODELAGEM_CTA.to}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}

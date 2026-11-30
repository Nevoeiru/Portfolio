import {
  MODELAGEM_CTA,
  MODELAGEM_HEADING,
  MODELAGEM_PROJECTS,
} from '@data';
import { CtaButton, ModelCard } from '@components/ui';
import './ModelagemPage.css';

export function ModelagemPage({ onNavigate, onSelectModel }) {
  const projects = MODELAGEM_PROJECTS ?? [];

  return (
    <div className="modelagem-page">
      <section
        className="modelagem-page__hero"
        aria-labelledby="modelagem-page-title"
      >
        <div className="portfolio-container modelagem-page__head">
          <div>
            <span className="script-slugline">
              INT. ESTÚDIO 3D — CENOGRAFIA &amp; MODELAGEM
            </span>
            <h1 id="modelagem-page-title" className="modelagem-page__title">
              {MODELAGEM_HEADING}
            </h1>
          </div>

          <span className="modelagem-page__count">
            {String(projects.length).padStart(2, '0')} PROJETOS · CLIQUE PARA
            EXPLORAR
          </span>
        </div>
      </section>

      <section
        className="modelagem-page__list"
        aria-label="Projetos de modelagem 3D"
      >
        <div className="portfolio-container modelagem-page__grid">
          {projects.map((project) => (
            <ModelCard
              key={project.id}
              project={project}
              onSelect={onSelectModel}
            />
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

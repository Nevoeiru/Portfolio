import {
  MODELAGEM_HEADING,
  MODELAGEM_PROJECTS,
  MODELAGEM_SUBTITLE,
} from '@data';
import { ModelCard } from '@components/ui';
import './ModelagemPage.css';

export function ModelagemPage({ onSelectModel }) {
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
            <p className="modelagem-page__subtitle">{MODELAGEM_SUBTITLE}</p>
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
    </div>
  );
}

import { EDICAO_HEADING, EDICAO_PROJECTS } from '@data';
import { VideoProjectRow } from '@components/ui';
import './EdicaoPage.css';

export function EdicaoPage() {
  const projects = EDICAO_PROJECTS ?? [];

  return (
    <div className="edicao-page">
      <section className="edicao-page__hero" aria-labelledby="edicao-page-title">
        <div className="portfolio-container">
          <h1 id="edicao-page-title" className="edicao-page__title">
            {EDICAO_HEADING}
          </h1>
        </div>
      </section>

      <section className="edicao-page__list" aria-label="Projetos de edição">
        <div className="portfolio-container edicao-page__rows">
          {projects.map((project) => (
            <VideoProjectRow key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}

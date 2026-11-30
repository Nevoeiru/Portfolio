import {
  ANIMACAO_CTA,
  ANIMACAO_HEADING,
  ANIMACAO_PROJECTS,
} from '@data';
import { CtaButton, VideoProjectRow } from '@components/ui';
import './AnimacaoPage.css';

export function AnimacaoPage({ onNavigate }) {
  const projects = ANIMACAO_PROJECTS ?? [];

  return (
    <div className="animacao-page">
      <section
        className="animacao-page__hero"
        aria-labelledby="animacao-page-title"
      >
        <div className="portfolio-container">
          <h1 id="animacao-page-title" className="animacao-page__title">
            {ANIMACAO_HEADING}
          </h1>
        </div>
      </section>

      <section className="animacao-page__list" aria-label="Projetos de animação">
        <div className="portfolio-container animacao-page__rows">
          {projects.map((project) => (
            <VideoProjectRow key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="animacao-page__cta" aria-label="Próxima seção">
        <div className="portfolio-container animacao-page__cta-inner">
          <CtaButton
            label={ANIMACAO_CTA.label}
            to={ANIMACAO_CTA.to}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}

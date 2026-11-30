import {
  ANIMACAO_CTA,
  ANIMACAO_HEADING,
  ANIMACAO_PROJECTS,
} from '@data';
import { CtaButton, VideoCard } from '@components/ui';
import './AnimacaoPage.css';

export function AnimacaoPage({ onNavigate, onSelectVideo }) {
  const projects = ANIMACAO_PROJECTS ?? [];

  return (
    <div className="animacao-page">
      <section
        className="animacao-page__hero"
        aria-labelledby="animacao-page-title"
      >
        <div className="portfolio-container animacao-page__head">
          <div>
            <span className="script-slugline">
              INT. MESA DE LUZ — ANIMAÇÃO
            </span>
            <h1 id="animacao-page-title" className="animacao-page__title">
              {ANIMACAO_HEADING}
            </h1>
          </div>
          <span className="animacao-page__count">
            {String(projects.length).padStart(2, '0')} PROJETOS
          </span>
        </div>
      </section>

      <section className="animacao-page__list" aria-label="Projetos de animação">
        <div className="portfolio-container animacao-page__grid">
          {projects.map((project) => (
            <VideoCard
              key={project.id}
              project={project}
              badgeText={
                project.orientation === 'portrait'
                  ? '9:16 VERTICAL'
                  : 'ANIMAÇÃO'
              }
              onSelect={(selected) => onSelectVideo?.(selected, 'ANIMAÇÃO')}
            />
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

import {
  ANIMACAO_HEADING,
  ANIMACAO_PROJECTS,
  ANIMACAO_SUBTITLE,
} from '@data';
import { VideoCard } from '@components/ui';
import './AnimacaoPage.css';

export function AnimacaoPage({ onSelectVideo }) {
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
            <p className="animacao-page__subtitle">{ANIMACAO_SUBTITLE}</p>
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
    </div>
  );
}

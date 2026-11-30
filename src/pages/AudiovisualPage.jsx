import { useState } from 'react';
import {
  AUDIOVISUAL_CTA,
  AUDIOVISUAL_FILTERS,
  AUDIOVISUAL_HEADING,
  AUDIOVISUAL_PROJECTS,
} from '@data';
import { CtaButton, VideoCard } from '@components/ui';
import './AudiovisualPage.css';

export function AudiovisualPage({
  initialFilter = 'todos',
  onNavigate,
  onSelectVideo,
}) {
  const [activeFilter, setActiveFilter] = useState(initialFilter || 'todos');

  const projects = AUDIOVISUAL_PROJECTS ?? [];
  const filteredProjects =
    activeFilter === 'todos'
      ? projects
      : projects.filter((project) =>
          (project.categories ?? []).includes(activeFilter)
        );

  return (
    <div className="audiovisual-page">
      <section
        className="audiovisual-page__hero"
        aria-labelledby="audiovisual-page-title"
      >
        <div className="portfolio-container audiovisual-page__head">
          <div>
            <span className="script-slugline">
              INT. SET &amp; ILHA DE EDIÇÃO — AUDIOVISUAL
            </span>
            <h1 id="audiovisual-page-title" className="audiovisual-page__title">
              {AUDIOVISUAL_HEADING}
            </h1>
          </div>

          <span className="audiovisual-page__count">
            {String(filteredProjects.length).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')} OBRAS
          </span>
        </div>

        <div className="portfolio-container">
          <div
            className="audiovisual-page__filters"
            role="tablist"
            aria-label="Filtrar obras audiovisuais"
          >
            {(AUDIOVISUAL_FILTERS ?? []).map((filter) => {
              const count =
                filter.id === 'todos'
                  ? projects.length
                  : projects.filter((item) =>
                      (item.categories ?? []).includes(filter.id)
                    ).length;

              const isActive = activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={
                    isActive
                      ? 'audiovisual-page__filter-btn audiovisual-page__filter-btn--active'
                      : 'audiovisual-page__filter-btn'
                  }
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {`${filter.label} (${count})`}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="audiovisual-page__list"
        aria-label="Lista de projetos audiovisuais"
      >
        <div className="portfolio-container audiovisual-page__grid">
          {filteredProjects.map((project) => (
            <VideoCard
              key={project.id}
              project={project}
              onSelect={(selected) => onSelectVideo?.(selected, 'AUDIOVISUAL')}
            />
          ))}
        </div>
      </section>

      <section className="audiovisual-page__cta" aria-label="Próxima seção">
        <div className="portfolio-container audiovisual-page__cta-inner">
          <CtaButton
            label={AUDIOVISUAL_CTA.label}
            to={AUDIOVISUAL_CTA.to}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}

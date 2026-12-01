import { useEffect } from 'react';
import { AwardIcon, CloseIcon } from '@icons';
import { MediaEmbed } from '@components/ui';
import './VideoModal.css';

export function VideoModal({ project = null, categoryLabel = '', onClose }) {
  useEffect(() => {
    if (!project) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const title = project?.title ?? '';
  const subtitle = project?.subtitle ?? '';
  const award = project?.award ?? '';
  const mediaType = project?.mediaType ?? 'youtube';
  const videoId = project?.videoId ?? '';
  const driveId = project?.driveId ?? '';
  const orientation = project?.orientation ?? 'wide';
  const embedTitle = project?.embedTitle ?? title;
  const rolesHeading = project?.rolesHeading ?? 'Funções:';
  const roles = project?.roles ?? [];

  return (
    <div
      className="video-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div className="video-modal__backdrop" onClick={onClose} />

      <div className="video-modal__panel">
        <div className="video-modal__header">
          <span className="script-slugline">
            {categoryLabel ? `SALA DE PROJEÇÃO // ${categoryLabel}` : 'SALA DE PROJEÇÃO'}
          </span>
          <button
            type="button"
            className="video-modal__close-btn"
            onClick={onClose}
            aria-label="Fechar player"
            title="Fechar (Esc)"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="video-modal__body">
          <MediaEmbed
            mediaType={mediaType}
            videoId={videoId}
            driveId={driveId}
            title={embedTitle}
            aspect={orientation === 'portrait' ? 'portrait' : 'wide'}
          />

          <div className="video-modal__meta">
            <h2 id="video-modal-title" className="video-modal__title">
              {title}
            </h2>
            {subtitle ? <p className="video-modal__subtitle">{subtitle}</p> : null}

            {award ? (
              <div className="video-modal__award">
                <AwardIcon size={15} />
                <span>{award}</span>
              </div>
            ) : null}

            {roles.length > 0 ? (
              <div className="video-modal__roles-block">
                <span className="video-modal__roles-heading">{rolesHeading}</span>
                <ul className="video-modal__roles">
                  {roles.map((role) => (
                    <li key={role} className="video-modal__role">
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

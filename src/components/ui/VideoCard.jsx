import { AwardIcon, PlayIcon } from '@icons';
import { getYoutubeThumb } from '@utils';
import './VideoCard.css';

export function VideoCard({ project = {}, badgeText = '', onSelect }) {
  const title = project?.title ?? '';
  const subtitle = project?.subtitle ?? '';
  const award = project?.award ?? '';
  const mediaType = project?.mediaType ?? 'youtube';
  const videoId = project?.videoId ?? '';
  const orientation = project?.orientation ?? 'wide';
  const roles = project?.roles ?? [];

  const thumbUrl = mediaType === 'youtube' ? getYoutubeThumb(videoId) : '';
  const resolvedBadge =
    badgeText ||
    (orientation === 'portrait'
      ? '9:16 VERTICAL'
      : (project?.categories ?? []).includes('curtas')
        ? 'CURTA'
        : 'EDIÇÃO');

  return (
    <button
      type="button"
      className="video-card"
      onClick={() => onSelect?.(project)}
      aria-label={`Assistir ${title}`}
    >
      <div
        className={
          orientation === 'portrait'
            ? 'video-card__thumb video-card__thumb--portrait'
            : 'video-card__thumb'
        }
      >
        {thumbUrl ? (
          <img
            src={thumbUrl}
            alt={title}
            className="video-card__image"
            loading="lazy"
          />
        ) : null}

        <div className="video-card__overlay" />

        <span className="video-card__badge">{resolvedBadge}</span>

        <span className="video-card__play" aria-hidden="true">
          <PlayIcon size={22} />
        </span>
      </div>

      <div className="video-card__body">
        <h2 className="video-card__title">{title}</h2>
        {subtitle ? <p className="video-card__subtitle">{subtitle}</p> : null}

        {award ? (
          <div className="video-card__award">
            <AwardIcon size={14} />
            <span>{award}</span>
          </div>
        ) : null}

        {roles.length > 0 ? (
          <ul className="video-card__roles" aria-label="Funções">
            {roles.map((role) => (
              <li key={role} className="video-card__role-tag">
                {role}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </button>
  );
}

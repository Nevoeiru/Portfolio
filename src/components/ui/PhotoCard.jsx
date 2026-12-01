import { LayersIcon, MaximizeIcon } from '@icons';
import { parseInstagramCaption } from '@utils';
import './PhotoCard.css';

function formatPhotoDate(timestamp = '') {
  if (!timestamp) {
    return '';
  }

  const parsed = new Date(timestamp);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }

  return parsed.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function PhotoCard({ photo = {}, onSelect }) {
  const src = photo?.src ?? '';
  const photoCount = photo?.photoCount ?? 1;
  const dateLabel = formatPhotoDate(photo?.timestamp);
  const { title, body } = parseInstagramCaption(photo?.caption ?? '');
  const displayTitle = title || body || 'Registro fotográfico';
  const alt = title || 'Fotografia de Igor Antunes Silva';

  return (
    <button
      type="button"
      className="photo-card"
      onClick={() => onSelect?.()}
      aria-label={
        title ? `Abrir álbum: ${title}` : 'Abrir registro fotográfico'
      }
    >
      <div className="photo-card__media">
        {src ? (
          <img
            src={src}
            alt={alt}
            className="photo-card__image"
            loading="lazy"
          />
        ) : null}

        {photoCount > 1 ? (
          <span className="photo-card__album-badge">
            <LayersIcon size={13} />
            <span>{`${String(photoCount).padStart(2, '0')} FOTOS`}</span>
          </span>
        ) : null}

        <span className="photo-card__zoom" aria-hidden="true">
          <MaximizeIcon size={16} />
        </span>
      </div>

      {dateLabel || displayTitle ? (
        <div className="photo-card__body">
          {dateLabel ? (
            <span className="photo-card__date">{dateLabel}</span>
          ) : null}
          {displayTitle ? (
            <h3 className="photo-card__title">{displayTitle}</h3>
          ) : null}
        </div>
      ) : null}
    </button>
  );
}

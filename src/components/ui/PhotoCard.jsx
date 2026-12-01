import { LayersIcon, MaximizeIcon } from '@icons';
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
  const caption = photo?.caption ?? '';
  const photoCount = photo?.photoCount ?? 1;
  const alt = caption || 'Fotografia de Igor Antunes Silva';
  const dateLabel = formatPhotoDate(photo?.timestamp);

  return (
    <button
      type="button"
      className="photo-card"
      onClick={() => onSelect?.()}
      aria-label={caption ? `Abrir álbum: ${caption}` : 'Abrir fotografia'}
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

      {dateLabel || caption ? (
        <div className="photo-card__body">
          {dateLabel ? (
            <span className="photo-card__date">{dateLabel}</span>
          ) : null}
          {caption ? <p className="photo-card__caption">{caption}</p> : null}
        </div>
      ) : null}
    </button>
  );
}

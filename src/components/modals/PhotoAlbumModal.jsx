import { useEffect, useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExternalLinkIcon,
} from '@icons';
import { parseInstagramCaption } from '@utils';
import './PhotoAlbumModal.css';

function formatAlbumDate(timestamp = '') {
  if (!timestamp) {
    return '';
  }

  const parsed = new Date(timestamp);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }

  return parsed.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function PhotoAlbumModal({ album = null, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides =
    Array.isArray(album?.slides) && album.slides.length > 0
      ? album.slides
      : album?.src
        ? [{ id: album.id || 'single', src: album.src }]
        : [];

  const total = slides.length;

  useEffect(() => {
    if (!album) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      } else if (event.key === 'ArrowLeft' && total > 1) {
        setSlideIndex((prev) => (prev - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && total > 1) {
        setSlideIndex((prev) => (prev + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [album, total, onClose]);

  if (!album || total === 0) {
    return null;
  }

  const safeIndex = slideIndex % total;
  const currentSlide = slides[safeIndex];
  const counterLabel =
    total > 1
      ? `MINI-ÁLBUM // ${String(safeIndex + 1).padStart(2, '0')} / ${String(
          total
        ).padStart(2, '0')}`
      : 'FOTOGRAFIA';
  const dateLabel = formatAlbumDate(album?.timestamp);
  const { title, body, tags } = parseInstagramCaption(album?.caption ?? '');
  const displayTitle = title || 'Registro fotográfico';

  return (
    <div
      className="photo-album-modal"
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
    >
      <div className="photo-album-modal__backdrop" onClick={onClose} />

      <div className="photo-album-modal__panel">
        <div className="photo-album-modal__header">
          <span className="script-slugline">{counterLabel}</span>

          <button
            type="button"
            className="photo-album-modal__close-btn"
            onClick={onClose}
            aria-label="Fechar mini-álbum"
            title="Fechar (Esc)"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="photo-album-modal__body">
          <div className="photo-album-modal__visual">
            <div className="photo-album-modal__stage">
              <img
                src={currentSlide.src}
                alt={`${displayTitle} — foto ${safeIndex + 1} de ${total}`}
                className="photo-album-modal__image"
              />

              {total > 1 ? (
                <>
                  <button
                    type="button"
                    className="photo-album-modal__arrow photo-album-modal__arrow--prev"
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + total) % total)
                    }
                    aria-label="Foto anterior"
                    title="Anterior (←)"
                  >
                    <ChevronLeftIcon size={22} />
                  </button>

                  <button
                    type="button"
                    className="photo-album-modal__arrow photo-album-modal__arrow--next"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % total)}
                    aria-label="Próxima foto"
                    title="Próxima (→)"
                  >
                    <ChevronRightIcon size={22} />
                  </button>
                </>
              ) : null}
            </div>

            {total > 1 ? (
              <div
                className="photo-album-modal__thumbs"
                role="tablist"
                aria-label="Fotos do mini-álbum"
              >
                {slides.map((slide, index) => (
                  <button
                    key={slide.id || slide.src}
                    type="button"
                    role="tab"
                    aria-selected={index === safeIndex}
                    aria-label={`Foto ${index + 1} de ${total}`}
                    className={
                      index === safeIndex
                        ? 'photo-album-modal__thumb photo-album-modal__thumb--active'
                        : 'photo-album-modal__thumb'
                    }
                    onClick={() => setSlideIndex(index)}
                  >
                    <img
                      src={slide.src}
                      alt=""
                      className="photo-album-modal__thumb-img"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="photo-album-modal__sidebar">
            <div className="photo-album-modal__meta-head">
              {dateLabel ? (
                <span className="photo-album-modal__date">{dateLabel}</span>
              ) : null}
              <h2 className="photo-album-modal__title">{displayTitle}</h2>
            </div>

            <div className="photo-album-modal__scroll-area">
              {body ? (
                <p className="photo-album-modal__caption">{body}</p>
              ) : null}

              {tags.length > 0 ? (
                <div
                  className="photo-album-modal__tags"
                  aria-label="Tags da publicação"
                >
                  {tags.map((tag) => (
                    <span key={tag} className="photo-album-modal__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            {album?.permalink ? (
              <div className="photo-album-modal__sidebar-foot">
                <a
                  href={album.permalink}
                  target="_blank"
                  rel="noreferrer"
                  className="photo-album-modal__permalink"
                >
                  <span>Ver no Instagram</span>
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}

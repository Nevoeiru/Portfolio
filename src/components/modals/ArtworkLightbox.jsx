import { useEffect } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExternalLinkIcon,
} from '@icons';
import './ArtworkLightbox.css';

export function ArtworkLightbox({
  items = [],
  activeIndex = null,
  onChangeIndex,
  onClose,
}) {
  const safeItems = items ?? [];
  const total = safeItems.length;
  const isOpen = activeIndex !== null && total > 0;
  const currentIndex = isOpen ? ((activeIndex % total) + total) % total : 0;
  const currentItem = isOpen ? safeItems[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onChangeIndex?.((currentIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && total > 1) {
        onChangeIndex?.((currentIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, total, onChangeIndex, onClose]);

  if (!isOpen || !currentItem) {
    return null;
  }

  const counterText = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
    total
  ).padStart(2, '0')}`;

  return (
    <div
      className="artwork-lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artwork-lightbox-title"
    >
      <div className="artwork-lightbox__backdrop" onClick={onClose} />

      <div className="artwork-lightbox__panel">
        <div className="artwork-lightbox__header">
          <span className="script-slugline">{`LIGHTBOX // ${counterText}`}</span>

          <button
            type="button"
            className="artwork-lightbox__close-btn"
            onClick={onClose}
            aria-label="Fechar visualizador"
            title="Fechar (Esc)"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="artwork-lightbox__stage">
          {total > 1 ? (
            <button
              type="button"
              className="artwork-lightbox__arrow artwork-lightbox__arrow--prev"
              onClick={() => onChangeIndex?.((currentIndex - 1 + total) % total)}
              aria-label="Ilustração anterior"
              title="Anterior (←)"
            >
              <ChevronLeftIcon size={22} />
            </button>
          ) : null}

          <img
            src={currentItem.src}
            alt={currentItem.alt}
            className="artwork-lightbox__image"
          />

          {total > 1 ? (
            <button
              type="button"
              className="artwork-lightbox__arrow artwork-lightbox__arrow--next"
              onClick={() => onChangeIndex?.((currentIndex + 1) % total)}
              aria-label="Próxima ilustração"
              title="Próxima (→)"
            >
              <ChevronRightIcon size={22} />
            </button>
          ) : null}
        </div>

        <div className="artwork-lightbox__footer">
          <h2 id="artwork-lightbox-title" className="artwork-lightbox__title">
            {currentItem.title || currentItem.caption || 'Fotografia'}
          </h2>

          <div className="artwork-lightbox__meta-right">
            {currentItem.group ? (
              <span className="artwork-lightbox__group">
                {currentItem.group}
              </span>
            ) : null}

            {currentItem.permalink ? (
              <a
                href={currentItem.permalink}
                target="_blank"
                rel="noreferrer"
                className="artwork-lightbox__permalink"
              >
                <span>Ver no Instagram</span>
                <ExternalLinkIcon size={14} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

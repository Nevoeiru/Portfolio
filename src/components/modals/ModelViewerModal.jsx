import { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '@icons';
import { MediaEmbed } from '@components/ui';
import './ModelViewerModal.css';

export function ModelViewerModal({ project = null, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = project?.slides ?? [];
  const total = slides.length;

  useEffect(() => {
    if (!project) {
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
  }, [project, total, onClose]);

  if (!project || total === 0) {
    return null;
  }

  const safeIndex = slideIndex % total;
  const currentSlide = slides[safeIndex];
  const counterLabel = `${String(safeIndex + 1).padStart(2, '0')} / ${String(
    total
  ).padStart(2, '0')}`;
  const caption = project?.showCaptions ? currentSlide?.caption : '';
  const paragraphs = project?.paragraphs ?? [];
  const driveEmbed = project?.driveEmbed ?? null;

  return (
    <div
      className="model-viewer-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="model-viewer-title"
    >
      <div className="model-viewer-modal__backdrop" onClick={onClose} />

      <div className="model-viewer-modal__panel">
        <div className="model-viewer-modal__header">
          <span className="script-slugline">{`ESTÚDIO 3D // ${counterLabel}`}</span>

          <button
            type="button"
            className="model-viewer-modal__close-btn"
            onClick={onClose}
            aria-label="Fechar visualizador 3D"
            title="Fechar (Esc)"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="model-viewer-modal__body">
          <div className="model-viewer-modal__stage">
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="model-viewer-modal__image"
            />

            {total > 1 ? (
              <>
                <button
                  type="button"
                  className="model-viewer-modal__arrow model-viewer-modal__arrow--prev"
                  onClick={() =>
                    setSlideIndex((prev) => (prev - 1 + total) % total)
                  }
                  aria-label="Render anterior"
                  title="Anterior (←)"
                >
                  <ChevronLeftIcon size={22} />
                </button>

                <button
                  type="button"
                  className="model-viewer-modal__arrow model-viewer-modal__arrow--next"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % total)}
                  aria-label="Próximo render"
                  title="Próximo (→)"
                >
                  <ChevronRightIcon size={22} />
                </button>
              </>
            ) : null}

            {caption ? (
              <div className="model-viewer-modal__caption">{caption}</div>
            ) : null}
          </div>

          {total > 1 ? (
            <div
              className="model-viewer-modal__thumbs"
              role="tablist"
              aria-label="Selecionar render"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={index === safeIndex}
                  aria-label={`Render ${index + 1} de ${total}`}
                  className={
                    index === safeIndex
                      ? 'model-viewer-modal__thumb model-viewer-modal__thumb--active'
                      : 'model-viewer-modal__thumb'
                  }
                  onClick={() => setSlideIndex(index)}
                >
                  <img
                    src={slide.src}
                    alt=""
                    className="model-viewer-modal__thumb-img"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          ) : null}

          <div className="model-viewer-modal__info">
            <div className="model-viewer-modal__title-row">
              <h2 id="model-viewer-title" className="model-viewer-modal__title">
                {project.title}
              </h2>
              {project.subtitle ? (
                <span className="model-viewer-modal__subtitle">
                  {project.subtitle}
                </span>
              ) : null}
            </div>

            {paragraphs.map((text) => (
              <p key={text} className="model-viewer-modal__paragraph">
                {text}
              </p>
            ))}

            {driveEmbed?.id ? (
              <div className="model-viewer-modal__video">
                <MediaEmbed
                  mediaType="drive"
                  driveId={driveEmbed.id}
                  title={driveEmbed.title ?? project.title}
                  aspect="wide"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

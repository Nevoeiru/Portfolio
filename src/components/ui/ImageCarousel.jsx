import { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@icons';
import './ImageCarousel.css';

export function ImageCarousel({
  slides = [],
  showCaptions = false,
  label = 'Galeria de imagens',
}) {
  const safeSlides = slides ?? [];
  const total = safeSlides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = total > 0 ? activeIndex % total : 0;

  useEffect(() => {
    if (total <= 1 || isPaused) {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 1800);

    return () => {
      window.clearInterval(timerId);
    };
  }, [total, isPaused]);

  if (total === 0) {
    return null;
  }

  const currentSlide = safeSlides[safeIndex];
  const caption = currentSlide?.caption ?? '';

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div
      className="image-carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="image-carousel__viewport">
        <img
          src={currentSlide?.src ?? ''}
          alt={currentSlide?.alt ?? label}
          className="image-carousel__image"
          loading="lazy"
        />

        {total > 1 ? (
          <>
            <button
              type="button"
              className="image-carousel__arrow image-carousel__arrow--prev"
              onClick={handlePrev}
              aria-label="Imagem anterior"
              title="Imagem anterior"
            >
              <ChevronLeftIcon size={22} />
            </button>

            <button
              type="button"
              className="image-carousel__arrow image-carousel__arrow--next"
              onClick={handleNext}
              aria-label="Próxima imagem"
              title="Próxima imagem"
            >
              <ChevronRightIcon size={22} />
            </button>
          </>
        ) : null}

        {showCaptions && caption ? (
          <div className="image-carousel__caption">{caption}</div>
        ) : null}
      </div>

      {total > 1 ? (
        <div className="image-carousel__dots" role="tablist" aria-label="Selecionar imagem">
          {safeSlides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={index === safeIndex}
              aria-label={`Ir para imagem ${index + 1} de ${total}`}
              title={`Imagem ${index + 1}`}
              className={
                index === safeIndex
                  ? 'image-carousel__dot image-carousel__dot--active'
                  : 'image-carousel__dot'
              }
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

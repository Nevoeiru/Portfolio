import './ModelCard.css';

export function ModelCard({ project = {}, onSelect }) {
  const title = project?.title ?? '';
  const subtitle = project?.subtitle ?? '';
  const slides = project?.slides ?? [];
  const cover = slides[0] ?? null;
  const countLabel = String(slides.length).padStart(2, '0');
  const badge = project?.driveEmbed
    ? `${countLabel} RENDERS + VÍDEO`
    : `${countLabel} RENDERS`;

  return (
    <button
      type="button"
      className="model-card"
      onClick={() => onSelect?.(project)}
      aria-label={`Abrir galeria 3D ${title}`}
    >
      <div className="model-card__stage">
        {cover?.src ? (
          <img
            src={cover.src}
            alt={cover.alt ?? title}
            className="model-card__image"
            loading="lazy"
          />
        ) : null}

        <div className="model-card__overlay" />

        <span className="model-card__badge">{badge}</span>
      </div>

      <div className="model-card__body">
        <div className="model-card__head">
          <h2 className="model-card__title">{title}</h2>
          <span className="model-card__cta">ABRIR SLIDES →</span>
        </div>

        {subtitle ? <p className="model-card__subtitle">{subtitle}</p> : null}
      </div>
    </button>
  );
}

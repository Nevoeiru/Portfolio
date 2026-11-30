import './LinktreeCard.css';

export function LinktreeCard({ linktree = {} }) {
  const title = linktree?.title ?? 'Linktree';
  const description = linktree?.description ?? '';
  const href = linktree?.href ?? '#';
  const image = linktree?.image ?? '';
  const imageAlt = linktree?.imageAlt ?? title;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="linktree-card"
    >
      {image ? (
        <div className="linktree-card__media">
          <img
            src={image}
            alt={imageAlt}
            className="linktree-card__image"
            loading="lazy"
          />
        </div>
      ) : null}
      <div className="linktree-card__body">
        <span className="linktree-card__title">{title}</span>
        {description ? (
          <span className="linktree-card__description">{description}</span>
        ) : null}
      </div>
    </a>
  );
}

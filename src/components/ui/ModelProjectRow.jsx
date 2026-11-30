import { ImageCarousel } from './ImageCarousel.jsx';
import { MediaEmbed } from './MediaEmbed.jsx';
import './ModelProjectRow.css';

export function ModelProjectRow({ project = {} }) {
  const title = project?.title ?? '';
  const subtitle = project?.subtitle ?? '';
  const slides = project?.slides ?? [];
  const showCaptions = Boolean(project?.showCaptions);
  const paragraphs = project?.paragraphs ?? [];
  const driveEmbed = project?.driveEmbed ?? null;

  return (
    <article className="model-project-row">
      <div className="model-project-row__carousel">
        <ImageCarousel
          slides={slides}
          showCaptions={showCaptions}
          label={title || 'Carrossel de modelagem 3D'}
        />
      </div>

      <div className="model-project-row__info">
        {title ? <h2 className="model-project-row__title">{title}</h2> : null}
        {subtitle ? (
          <p className="model-project-row__subtitle">{subtitle}</p>
        ) : null}

        {paragraphs.map((text) => (
          <p key={text} className="model-project-row__paragraph">
            {text}
          </p>
        ))}

        {driveEmbed?.id ? (
          <div className="model-project-row__embed">
            <MediaEmbed
              mediaType="drive"
              driveId={driveEmbed.id}
              title={driveEmbed.title ?? title}
              aspect="wide"
            />
          </div>
        ) : null}
      </div>
    </article>
  );
}

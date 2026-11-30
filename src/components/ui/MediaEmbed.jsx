import './MediaEmbed.css';

export function MediaEmbed({
  mediaType = 'youtube',
  videoId = '',
  driveId = '',
  title = 'Mídia incorporada',
  aspect = 'wide',
}) {
  const src =
    mediaType === 'drive' && driveId
      ? `https://drive.google.com/file/d/${driveId}/preview`
      : videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : '';

  if (!src) {
    return null;
  }

  const wrapperClass = `media-embed media-embed--${aspect}`;

  return (
    <div className={wrapperClass}>
      <iframe
        className="media-embed__frame"
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}

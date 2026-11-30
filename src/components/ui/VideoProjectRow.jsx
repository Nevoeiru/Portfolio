import { MediaEmbed } from './MediaEmbed.jsx';
import './VideoProjectRow.css';

export function VideoProjectRow({ project = {} }) {
  const title = project?.title ?? '';
  const subtitle = project?.subtitle ?? '';
  const mediaType = project?.mediaType ?? 'youtube';
  const videoId = project?.videoId ?? '';
  const driveId = project?.driveId ?? '';
  const orientation = project?.orientation ?? 'wide';
  const embedTitle = project?.embedTitle ?? title;
  const rolesHeading = project?.rolesHeading ?? 'Funções:';
  const roles = project?.roles ?? [];

  return (
    <article className="video-project-row">
      <div className="video-project-row__media">
        <MediaEmbed
          mediaType={mediaType}
          videoId={videoId}
          driveId={driveId}
          title={embedTitle}
          aspect={orientation === 'portrait' ? 'portrait' : 'wide'}
        />
      </div>

      <div className="video-project-row__info">
        {title ? <h2 className="video-project-row__title">{title}</h2> : null}
        {subtitle ? (
          <p className="video-project-row__subtitle">{subtitle}</p>
        ) : null}

        {roles.length > 0 ? (
          <div className="video-project-row__roles-block">
            <p className="video-project-row__roles-heading">{rolesHeading}</p>
            <ul className="video-project-row__roles">
              {roles.map((role) => (
                <li key={role} className="video-project-row__role">
                  {role}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}

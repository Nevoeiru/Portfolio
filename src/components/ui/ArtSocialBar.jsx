import { ART_SOCIAL_INFO } from '@data';
import {
  ExternalLinkIcon,
  InstagramIcon,
  PhoneIcon,
  TikTokIcon,
  XIcon,
} from '@icons';
import './ArtSocialBar.css';

const PLATFORM_ICONS = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  x: XIcon,
  whatsapp: PhoneIcon,
};

export function ArtSocialBar({
  artSocial = ART_SOCIAL_INFO,
  compact = false,
}) {
  const heading = artSocial?.heading ?? 'Ilustração & Arte Digital (Nikoll)';
  const handle = artSocial?.handle ?? '@thenikollcat';
  const links = artSocial?.links ?? [];

  if (links.length === 0) {
    return null;
  }

  const rootClass = compact
    ? 'art-social-bar art-social-bar--compact'
    : 'art-social-bar';

  return (
    <div className={rootClass}>
      <div className="art-social-bar__head">
        <span className="art-social-bar__slugline">
          {`ILUSTRAÇÃO & ARTE DIGITAL // ${handle.toUpperCase()}`}
        </span>
        {!compact ? (
          <h2 className="art-social-bar__title">{heading}</h2>
        ) : null}
      </div>

      <div className="art-social-bar__grid">
        {links.map((item) => {
          const IconComponent = PLATFORM_ICONS[item.platform] ?? ExternalLinkIcon;
          return (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="art-social-bar__link"
            >
              <span className="art-social-bar__left">
                <IconComponent size={16} className="art-social-bar__icon" />
                <span className="art-social-bar__meta">
                  <span className="art-social-bar__label">{item.label}</span>
                  {item.handle ? (
                    <span className="art-social-bar__handle">{item.handle}</span>
                  ) : null}
                </span>
              </span>
              <ExternalLinkIcon
                size={14}
                className="art-social-bar__ext"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}

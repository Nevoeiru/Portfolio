import { ART_SOCIAL_INFO, CONTACT_INFO, NAV_ITEMS } from '@data';
import {
  ArrowUpIcon,
  InstagramIcon,
  LinkedinIcon,
  PhoneIcon,
  TikTokIcon,
  XIcon,
} from '@icons';
import { CopyEmailButton, NavLink } from '@components/ui';
import './SiteFooter.css';

const ART_PLATFORM_ICONS = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  x: XIcon,
};

export function SiteFooter({ onNavigate }) {
  const emailAddress =
    CONTACT_INFO?.emailAddress ?? 'igorasilva.contact@gmail.com';
  const whatsappHref = CONTACT_INFO?.whatsappHref ?? '';
  const linkedinHref = CONTACT_INFO?.linkedin?.href ?? '';
  const instagramHref = CONTACT_INFO?.instagram?.href ?? '';
  const artLinks = ART_SOCIAL_INFO?.links ?? [];

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="portfolio-container site-footer__inner">
        <button
          type="button"
          className="site-footer__top-btn"
          onClick={handleScrollTop}
        >
          <ArrowUpIcon size={15} />
          <span>Voltar ao topo</span>
        </button>

        <div className="site-footer__brand-block">
          <span className="site-footer__fade">FADE OUT.</span>
          <p className="site-footer__caption">
            Igor Antunes Silva (Nikoll) · Acadêmico em Cinema e Audiovisual —
            Curitiba, PR.
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Links do rodapé">
          {(NAV_ITEMS ?? []).map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              onNavigate={onNavigate}
              className="site-footer__nav-link"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-footer__groups">
          <div className="site-footer__channels">
            <CopyEmailButton email={emailAddress} compact />

            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="site-footer__pill"
              >
                <PhoneIcon size={14} className="site-footer__pill-icon" />
                <span>WhatsApp</span>
              </a>
            ) : null}

            {linkedinHref ? (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noreferrer"
                className="site-footer__pill"
              >
                <LinkedinIcon size={14} className="site-footer__pill-icon" />
                <span>LinkedIn</span>
              </a>
            ) : null}

            {instagramHref ? (
              <a
                href={instagramHref}
                target="_blank"
                rel="noreferrer"
                className="site-footer__pill"
              >
                <InstagramIcon size={14} className="site-footer__pill-icon" />
                <span>Instagram</span>
              </a>
            ) : null}
          </div>

          {artLinks.length > 0 ? (
            <div className="site-footer__art-channels">
              <span className="site-footer__art-label">
                ARTE // @THENIKOLLCAT
              </span>
              {artLinks.map((item) => {
                const IconComponent =
                  ART_PLATFORM_ICONS[item.platform] ?? InstagramIcon;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="site-footer__pill"
                  >
                    <IconComponent
                      size={14}
                      className="site-footer__pill-icon"
                    />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

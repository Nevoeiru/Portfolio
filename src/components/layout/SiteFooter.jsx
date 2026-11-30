import { CONTACT_INFO, NAV_ITEMS } from '@data';
import { CopyEmailButton, NavLink } from '@components/ui';
import './SiteFooter.css';

export function SiteFooter({ onNavigate }) {
  const emailAddress = CONTACT_INFO?.emailAddress ?? 'nevoeiro.elm@gmail.com';
  const whatsappHref = CONTACT_INFO?.whatsappHref ?? '';
  const instagramHref = CONTACT_INFO?.instagram?.href ?? '';
  const linktreeHref = CONTACT_INFO?.linktree?.href ?? '';

  return (
    <footer className="site-footer">
      <div className="portfolio-container site-footer__inner">
        <div className="site-footer__brand-block">
          <span className="site-footer__fade">FADE OUT.</span>
          <p className="site-footer__caption">
            Igor A. Silva (Nikoll) · Cineasta mineiro, atualmente em Curitiba.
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

        <div className="site-footer__channels">
          <CopyEmailButton email={emailAddress} compact />

          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="site-footer__pill"
            >
              WhatsApp
            </a>
          ) : null}

          {instagramHref ? (
            <a
              href={instagramHref}
              target="_blank"
              rel="noreferrer"
              className="site-footer__pill"
            >
              Instagram
            </a>
          ) : null}

          {linktreeHref ? (
            <a
              href={linktreeHref}
              target="_blank"
              rel="noreferrer"
              className="site-footer__pill"
            >
              Linktree
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

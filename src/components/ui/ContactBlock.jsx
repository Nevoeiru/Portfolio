import { CONTACT_INFO } from '@data';
import { ExternalLinkIcon, InstagramIcon } from '@icons';
import { CopyEmailButton } from './CopyEmailButton.jsx';
import { LinktreeCard } from './LinktreeCard.jsx';
import './ContactBlock.css';

export function ContactBlock({ contact = CONTACT_INFO }) {
  const heading = contact?.heading ?? 'Contatos:';
  const whatsappLabel = contact?.whatsappLabel ?? '';
  const whatsappHref = contact?.whatsappHref ?? '';
  const emailAddress = contact?.emailAddress ?? '';
  const linktree = contact?.linktree ?? null;
  const instagram = contact?.instagram ?? null;

  return (
    <div className="contact-block">
      <h2 className="contact-block__heading">{heading}</h2>

      <div className="contact-block__rows">
        {emailAddress ? (
          <div className="contact-block__row">
            <span className="contact-block__label">E-mail</span>
            <CopyEmailButton email={emailAddress} compact />
          </div>
        ) : null}

        {whatsappLabel && whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="contact-block__row contact-block__row--link"
          >
            <span className="contact-block__value">{whatsappLabel}</span>
            <span className="contact-block__action">
              <span>ABRIR</span>
              <ExternalLinkIcon size={14} />
            </span>
          </a>
        ) : null}

        {instagram?.href ? (
          <a
            href={instagram.href}
            target="_blank"
            rel="noreferrer"
            className="contact-block__row contact-block__row--link"
          >
            <span className="contact-block__value contact-block__value--icon">
              <InstagramIcon size={17} />
              <span>Instagram (@nevoeiru)</span>
            </span>
            <span className="contact-block__action">
              <span>PERFIL</span>
              <ExternalLinkIcon size={14} />
            </span>
          </a>
        ) : null}
      </div>

      {linktree ? (
        <div className="contact-block__linktree">
          <LinktreeCard linktree={linktree} />
        </div>
      ) : null}
    </div>
  );
}

import { ART_SOCIAL_INFO, CONTACT_INFO } from '@data';
import {
  ExternalLinkIcon,
  InstagramIcon,
  LinkedinIcon,
  PhoneIcon,
} from '@icons';
import { ArtSocialBar } from './ArtSocialBar.jsx';
import { CopyEmailButton } from './CopyEmailButton.jsx';
import './ContactBlock.css';

export function ContactBlock({ contact = CONTACT_INFO }) {
  const heading = contact?.heading ?? 'Contatos:';
  const location = contact?.location ?? '';
  const phoneShort = contact?.phoneShort ?? '';
  const whatsappHref = contact?.whatsappHref ?? '';
  const emailAddress = contact?.emailAddress ?? '';
  const linkedin = contact?.linkedin ?? null;
  const instagram = contact?.instagram ?? null;

  return (
    <div className="contact-block">
      <div className="contact-block__header">
        <h2 className="contact-block__heading">{heading}</h2>
        {location ? (
          <span className="contact-block__location">{location}</span>
        ) : null}
      </div>

      <div className="contact-block__rows">
        {emailAddress ? (
          <div className="contact-block__row">
            <span className="contact-block__label">E-mail</span>
            <CopyEmailButton email={emailAddress} compact />
          </div>
        ) : null}

        {phoneShort && whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="contact-block__row contact-block__row--link"
          >
            <span className="contact-block__value contact-block__value--icon">
              <PhoneIcon size={17} />
              <span>WhatsApp · {phoneShort}</span>
            </span>
            <span className="contact-block__action">
              <span>ABRIR</span>
              <ExternalLinkIcon size={14} />
            </span>
          </a>
        ) : null}

        {linkedin?.href ? (
          <a
            href={linkedin.href}
            target="_blank"
            rel="noreferrer"
            className="contact-block__row contact-block__row--link"
          >
            <span className="contact-block__value contact-block__value--icon">
              <LinkedinIcon size={17} />
              <span>LinkedIn · {linkedin.handle ?? 'Igor A Silva'}</span>
            </span>
            <span className="contact-block__action">
              <span>PERFIL</span>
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
              <span>Instagram · {instagram.handle ?? '@igor.a.si'}</span>
            </span>
            <span className="contact-block__action">
              <span>SEGUIR</span>
              <ExternalLinkIcon size={14} />
            </span>
          </a>
        ) : null}
      </div>

      <div className="contact-block__divider">
        <ArtSocialBar artSocial={ART_SOCIAL_INFO} compact />
      </div>
    </div>
  );
}

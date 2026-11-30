import { CONTACT_INFO } from '@data';
import { LinktreeCard } from './LinktreeCard.jsx';
import './ContactBlock.css';

export function ContactBlock({ contact = CONTACT_INFO }) {
  const heading = contact?.heading ?? 'Contatos:';
  const whatsappLabel = contact?.whatsappLabel ?? '';
  const whatsappHref = contact?.whatsappHref ?? '';
  const emailPrefix = contact?.emailPrefix ?? 'Email: ';
  const emailAddress = contact?.emailAddress ?? '';
  const emailHref = contact?.emailHref ?? '';
  const linktree = contact?.linktree ?? null;

  return (
    <div className="contact-block">
      <h2 className="contact-block__heading">{heading}</h2>

      <div className="contact-block__links">
        {whatsappLabel && whatsappHref ? (
          <p className="contact-block__line">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="contact-block__link"
            >
              {whatsappLabel}
            </a>
          </p>
        ) : null}

        {emailAddress && emailHref ? (
          <p className="contact-block__line">
            <span>{emailPrefix}</span>
            <a href={emailHref} className="contact-block__link">
              {emailAddress}
            </a>
          </p>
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

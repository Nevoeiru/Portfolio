import { CONTACT_INFO, RESUME_PROFILE } from '@data';
import {
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  PrinterIcon,
} from '@icons';
import {
  ResumeAwardsSection,
  ResumeEducationSection,
  ResumeExperienceSection,
  ResumeSkillsSection,
} from '@sections';
import './CurriculoPage.css';

export function CurriculoPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="curriculo-page">
      <section
        className="curriculo-page__hero"
        aria-labelledby="curriculo-page-title"
      >
        <div className="portfolio-container curriculo-page__head">
          <div>
            <span className="script-slugline">DOC. 01 // CURRÍCULO VITAE</span>
            <h1 id="curriculo-page-title" className="curriculo-page__title">
              {RESUME_PROFILE.fullName}
            </h1>
            <p className="curriculo-page__subtitle">
              {RESUME_PROFILE.role} · {RESUME_PROFILE.location}
            </p>
          </div>

          <button
            type="button"
            className="curriculo-page__print-btn"
            onClick={handlePrint}
          >
            <PrinterIcon size={16} />
            <span>Imprimir / Salvar PDF</span>
          </button>
        </div>
      </section>

      <div className="portfolio-container curriculo-page__stack">
        <section
          className="curriculo-page__contacts"
          aria-label="Contatos profissionais"
        >
          <a
            href={CONTACT_INFO.emailHref}
            className="curriculo-page__contact-chip"
          >
            <MailIcon size={14} />
            <span>{CONTACT_INFO.emailAddress}</span>
          </a>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="curriculo-page__contact-chip"
          >
            <PhoneIcon size={14} />
            <span>{CONTACT_INFO.phoneShort}</span>
          </a>

          <a
            href={CONTACT_INFO.linkedin.href}
            target="_blank"
            rel="noreferrer"
            className="curriculo-page__contact-chip"
          >
            <LinkedinIcon size={14} />
            <span>{CONTACT_INFO.linkedin.handle}</span>
          </a>
        </section>

        <section
          className="curriculo-page__summary-grid"
          aria-label="Objetivo e resumo profissional"
        >
          <article className="curriculo-page__summary-card">
            <span className="curriculo-page__card-label">OBJETIVO</span>
            <p className="curriculo-page__objective-text">
              {RESUME_PROFILE.objective}
            </p>
          </article>

          <article className="curriculo-page__summary-card">
            <span className="curriculo-page__card-label">
              RESUMO DE QUALIFICAÇÕES
            </span>
            <p className="curriculo-page__summary-text">
              {RESUME_PROFILE.qualificationsSummary}
            </p>
          </article>
        </section>

        <ResumeEducationSection />
        <ResumeSkillsSection />
        <ResumeAwardsSection />
        <ResumeExperienceSection />
      </div>
    </div>
  );
}

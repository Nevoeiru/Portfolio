import { RESUME_EXPERIENCE } from '@data';
import { BriefcaseIcon } from '@icons';
import './ResumeExperienceSection.css';

export function ResumeExperienceSection({ experience = RESUME_EXPERIENCE }) {
  const entries = experience ?? [];

  return (
    <section
      className="resume-experience"
      aria-labelledby="resume-experience-title"
    >
      <div className="resume-experience__head">
        <span className="script-slugline">HISTÓRICO PROFISSIONAL</span>
        <h2 id="resume-experience-title" className="resume-experience__title">
          Experiência Profissional
        </h2>
      </div>

      <div className="resume-experience__grid">
        {entries.map((entry) => (
          <article key={entry.id} className="resume-experience__card">
            <div className="resume-experience__top">
              <div className="resume-experience__company-row">
                <BriefcaseIcon
                  size={18}
                  className="resume-experience__icon"
                />
                <h3 className="resume-experience__company">{entry.company}</h3>
              </div>
              <span className="resume-experience__period">{entry.period}</span>
            </div>

            <p className="resume-experience__role">{entry.role}</p>
            <p className="resume-experience__desc">{entry.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

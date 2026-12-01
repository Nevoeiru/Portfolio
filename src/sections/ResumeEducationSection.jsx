import { RESUME_ACADEMIC_EXPERIENCE, RESUME_EDUCATION } from '@data';
import { GraduationCapIcon } from '@icons';
import './ResumeEducationSection.css';

export function ResumeEducationSection({
  education = RESUME_EDUCATION,
  academicExperience = RESUME_ACADEMIC_EXPERIENCE,
}) {
  const institution = education?.institution ?? '';
  const degree = education?.degree ?? '';
  const expectedGraduation = education?.expectedGraduation ?? '';
  const academicList = academicExperience ?? [];

  return (
    <section
      className="resume-education"
      aria-labelledby="resume-education-title"
    >
      <div className="resume-education__head">
        <span className="script-slugline">TRAJETÓRIA ACADÊMICA</span>
        <h2 id="resume-education-title" className="resume-education__title">
          Formação &amp; Atuação Universitária
        </h2>
      </div>

      <div className="resume-education__grid">
        <article className="resume-education__card">
          <div className="resume-education__card-top">
            <GraduationCapIcon size={20} className="resume-education__icon" />
            <span className="resume-education__badge">FORMAÇÃO ACADÊMICA</span>
          </div>

          <h3 className="resume-education__institution">{institution}</h3>
          <p className="resume-education__degree">{degree}</p>
          <span className="resume-education__period">{expectedGraduation}</span>
        </article>

        <article className="resume-education__card">
          <div className="resume-education__card-top">
            <GraduationCapIcon size={20} className="resume-education__icon" />
            <span className="resume-education__badge">
              EXPERIÊNCIA ACADÊMICA
            </span>
          </div>

          <ul className="resume-education__academic-list">
            {academicList.map((item) => (
              <li key={item.id} className="resume-education__academic-item">
                <h3 className="resume-education__institution">{item.title}</h3>
                <p className="resume-education__degree">{item.institution}</p>
                <span className="resume-education__period">{item.period}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

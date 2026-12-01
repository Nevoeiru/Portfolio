import { RESUME_SKILLS } from '@data';
import './ResumeSkillsSection.css';

export function ResumeSkillsSection({ skills = RESUME_SKILLS }) {
  const groups = skills ?? [];

  return (
    <section className="resume-skills" aria-labelledby="resume-skills-title">
      <div className="resume-skills__head">
        <span className="script-slugline">FERRAMENTAS &amp; OFÍCIO</span>
        <h2 id="resume-skills-title" className="resume-skills__title">
          Conhecimentos Técnicos
        </h2>
      </div>

      <div className="resume-skills__grid">
        {groups.map((group) => (
          <article key={group.id} className="resume-skills__card">
            <h3 className="resume-skills__category">{group.category}</h3>
            {group.summary ? (
              <p className="resume-skills__summary">{group.summary}</p>
            ) : null}
            <ul className="resume-skills__list">
              {(group.items ?? []).map((item) => (
                <li key={item} className="resume-skills__item">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

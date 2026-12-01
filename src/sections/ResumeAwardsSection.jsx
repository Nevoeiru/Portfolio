import { RESUME_AWARDS } from '@data';
import { AwardIcon } from '@icons';
import './ResumeAwardsSection.css';

export function ResumeAwardsSection({ awards = RESUME_AWARDS }) {
  const list = awards ?? [];

  return (
    <section className="resume-awards" aria-labelledby="resume-awards-title">
      <div className="resume-awards__head">
        <span className="script-slugline">RECONHECIMENTOS</span>
        <h2 id="resume-awards-title" className="resume-awards__title">
          Premiações e Títulos
        </h2>
      </div>

      <ul className="resume-awards__list">
        {list.map((award) => {
          const itemClass = award.featured
            ? 'resume-awards__item resume-awards__item--featured'
            : 'resume-awards__item';

          return (
            <li key={award.id} className={itemClass}>
              <div className="resume-awards__left">
                <AwardIcon size={18} className="resume-awards__icon" />
                <div className="resume-awards__text">
                  <span className="resume-awards__name">{award.title}</span>
                  <span className="resume-awards__org">
                    {award.organization}
                  </span>
                </div>
              </div>

              <span className="resume-awards__year">{award.year}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

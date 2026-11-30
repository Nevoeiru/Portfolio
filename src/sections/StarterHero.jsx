import { ArrowUpRightIcon } from '@icons/ArrowUpRightIcon';
import { CodeIcon } from '@icons/CodeIcon';
import { SITE_META } from '@data/siteMeta';
import './StarterHero.css';

export function StarterHero() {
  return (
    <section className="starter-hero" aria-labelledby="starter-hero-title">
      <div className="container starter-hero__container">
        <span className="starter-hero__badge">
          <CodeIcon size={16} />
          <span>{SITE_META.badge}</span>
        </span>

        <h1 id="starter-hero-title" className="starter-hero__title">
          {SITE_META.title}
        </h1>

        <p className="starter-hero__subtitle">{SITE_META.subtitle}</p>

        <ul className="starter-hero__list">
          {SITE_META.highlights.map((item) => (
            <li key={item} className="starter-hero__list-item">
              {item}
            </li>
          ))}
        </ul>

        <a
          className="starter-hero__action"
          href={SITE_META.actionHref}
          target="_blank"
          rel="noreferrer"
        >
          <span>{SITE_META.actionLabel}</span>
          <ArrowUpRightIcon size={18} />
        </a>
      </div>
    </section>
  );
}

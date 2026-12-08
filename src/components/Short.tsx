import { hero } from '../content/hero';
import { stories, storiesIntro } from '../content/stories';
import { closing } from '../content/closing';
import { site } from '../site.config';
import { variantHref } from '../lib/variant';
import { useReveal } from '../lib/hooks';
import { ProjectsBlock } from './Projects';

// The one-screen version: the hero stats, one line per case study and the contact links.
// Every string comes from src/content or site.config; each case study links to its full section.
export function Short() {
  // Sections carry .reveal; they only fade in with ?motion=subtle (see variants.css).
  useReveal();
  return (
    <main id="main" className="short">
      <section className="hero" id="top" aria-labelledby="who">
        <div className="wrap">
          <h1 id="who">
            <b>{site.name}</b>
            <span aria-hidden="true"> / </span>
            <span>{hero.eyebrow}</span>
          </h1>
          <p className="display">
            {hero.statement.map((s) => (
              <span key={s}>{s} </span>
            ))}
          </p>
          <ul className="proofs">
            {hero.proofs.map((p) => (
              <li key={p.value}>
                <strong>{p.value}</strong>
                <span>{p.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap short-work reveal" id="work" aria-labelledby="work-h">
        <h2 id="work-h" className="label">
          {storiesIntro.heading}
        </h2>
        <ul>
          {stories.map((s) => (
            <li key={s.id}>
              <a href={variantHref({ v: 'full', hash: `#${s.id}` })}>{s.title}</a>
              <span>
                <strong>{s.outcome.value}</strong> {s.outcome.label}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <ProjectsBlock className="reveal" />
      <section className="wrap short-contact reveal" id="contact" aria-labelledby="contact-h">
        <h2 id="contact-h" className="label">
          {closing.contactHeading}
        </h2>
        <ul>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.linkedin.url} rel="noopener noreferrer">
              {closing.linkedinLabel}
            </a>
          </li>
          <li>
            <a href={site.resume.href} download>
              {site.resume.label}
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}

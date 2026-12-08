import { hero } from '../content/hero';
import { stories } from '../content/stories';
import { projects, showProjects } from '../content/projects';
import { site } from '../site.config';
import { variantHref } from '../lib/variant';
import { ContactLinks } from './Contact';

// ?v=card: everything on one screen. Name, one line, three pieces of work with their results, contact.
// The three are the first three case studies, the same order as the full page.
export function Card() {
  const best = stories.slice(0, 3);
  return (
    <main id="main" className="card">
      <header className="card-head">
        <h1>{site.name}</h1>
        <p className="card-role">
          {site.role}, {site.employer} <span aria-hidden="true">·</span> {site.location}
        </p>
        <p className="card-line">
          {hero.eyebrow}. {hero.statement[0]}
        </p>
      </header>
      <section className="card-mid" aria-labelledby="card-work">
        <h2 id="card-work" className="label">
          Three pieces of work
        </h2>
        <ol className="card-work">
          {best.map((s) => (
            <li key={s.id}>
              <strong>{s.outcome.value}</strong>
              <span>{s.outcome.label}</span>
              <a href={variantHref({ v: 'full', hash: `#${s.id}` })}>{s.title}</a>
            </li>
          ))}
        </ol>
      </section>
      {showProjects && (
      <p className="card-projects">
        <span className="label">Also built</span>{' '}
        <a href={variantHref({ v: 'full', hash: '#now' })}>
          {projects
            .slice(3)
            .map((p) => p.name)
            .join(', ')}
        </a>
      </p>
      )}
      <footer className="card-contact">
        <ContactLinks />
      </footer>
    </main>
  );
}

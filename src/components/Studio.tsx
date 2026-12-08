import { hero } from '../content/hero';
import { projects, projectsIntro } from '../content/projects';
import { closing } from '../content/closing';
import type { ProjectEntry } from '../content/types';
import { site } from '../site.config';
import { variantHref } from '../lib/variant';
import { ContactLinks } from './Contact';

// ?v=studio: the gallery's content as an editorial index. The first screen holds the name, what he does and
// one action; then every public project in the order projects.ts gives, grouped by where it was built.
// Every word comes from the content files and site.config.ts.

// A group with no public entries is left out, so no heading stands over an empty list.
const groups: { where: ProjectEntry['where']; id: string; title: string }[] = [
  { where: 'work' as const, id: 'st-work', title: projectsIntro.work },
  { where: 'personal' as const, id: 'st-personal', title: projectsIntro.personal },
].filter((g) => projects.some((p) => p.where === g.where));

// One running number down the page, so the order reads at a glance.
const numbered = groups.flatMap((g) => projects.filter((p) => p.where === g.where)).map((p, i) => ({ ...p, no: String(i + 1).padStart(2, '0') }));

function Arrow() {
  return (
    <svg className="st-arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      <path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Project({ p }: { p: (typeof numbered)[number] }) {
  const h = `st-${p.id}-h`;
  return (
    <li className="st-project" id={`st-${p.id}`}>
      <p className="st-no" aria-hidden="true">
        {p.no}
      </p>
      <div className="st-title">
        <h4 id={h}>{p.name}</h4>
        <p className="st-status">{p.status}</p>
      </div>
      <div className="st-body">
        <p className="st-line">{p.line}</p>
        {p.tools.length > 0 && (
          <p className="st-tools">
            <span className="st-label">Stack</span> {p.tools.join(', ')}
          </p>
        )}
        {(p.story || p.href) && (
          <p className="st-links">
            {p.story && (
              <a className="st-link" href={variantHref({ v: 'cases', hash: `#${p.story}` })}>
                Read the case study
                <Arrow />
              </a>
            )}
            {p.href && (
              <a className="st-link" href={p.href} rel="noopener noreferrer">
                View the code
                <Arrow />
              </a>
            )}
          </p>
        )}
      </div>
    </li>
  );
}

export function Studio() {
  return (
    <>
      <main id="main" className="studio">
        <section className="st-hero" id="top" aria-labelledby="st-name">
          <div className="st-wrap st-hero-grid">
            <div className="st-hero-copy">
              <p className="st-kicker st-enter">{hero.eyebrow}</p>
              <h1 id="st-name" className="st-enter">
                {site.name}
              </h1>
              <p className="st-sub st-enter">{hero.statement.join(' ')}</p>
              <p className="st-fact st-enter">
                {site.role} at {site.employer}, {site.location}
              </p>
              <p className="st-enter">
                <a className="st-btn" href="#work">
                  {hero.actions.work}
                  <Arrow />
                </a>
              </p>
            </div>
            <dl className="st-proofs st-enter">
              {hero.proofs.map((proof) => (
                <div key={proof.value}>
                  <dt>{proof.value}</dt>
                  <dd>{proof.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="st-section" id="work" aria-labelledby="work-h">
          <div className="st-wrap">
            <header className="st-head">
              <h2 id="work-h">{projectsIntro.heading}</h2>
              <p className="st-lede">{projectsIntro.lede}</p>
            </header>
            {groups.map((g) => (
              <section key={g.id} className="st-group" aria-labelledby={`${g.id}-h`}>
                <h3 id={`${g.id}-h`} className="st-group-title">
                  {g.title}
                </h3>
                <ol className="st-list">
                  {numbered
                    .filter((p) => p.where === g.where)
                    .map((p) => (
                      <Project key={p.id} p={p} />
                    ))}
                </ol>
              </section>
            ))}
          </div>
        </section>

        <section className="st-section st-contact" id="contact" aria-labelledby="contact-h">
          <div className="st-wrap st-contact-grid">
            <h2 id="contact-h">{closing.contactHeading}</h2>
            <div className="st-contact-body">
              <p className="st-sub">{closing.statement}</p>
              <p className="st-text">{closing.body}</p>
              <ContactLinks className="st-contact-links" />
            </div>
          </div>
        </section>
      </main>
      <footer className="st-foot">
        <div className="st-wrap">
          <p>{closing.footer}</p>
        </div>
      </footer>
    </>
  );
}

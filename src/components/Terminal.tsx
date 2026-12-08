import { hero } from '../content/hero';
import { stories } from '../content/stories';
import { path } from '../content/path';
import { closing } from '../content/closing';
import { projects, projectsIntro, showProjects } from '../content/projects';
import { site } from '../site.config';

// ?look=terminal: the whole site as plain text in monospace. Navigation is a list of commands that jump to
// each section. Real headings and lists underneath, so screen readers get the same structure as any page.
const commands = [
  { cmd: 'cat work.txt', href: '#t-work' },
  ...(showProjects ? [{ cmd: 'ls projects/', href: '#t-projects' }] : []),
  { cmd: 'cat path.txt', href: '#t-path' },
  { cmd: 'contact', href: '#t-contact' },
];

function Prompt({ cmd }: { cmd: string }) {
  return (
    <span className="t-prompt">
      <span aria-hidden="true">$ </span>
      {cmd}
    </span>
  );
}

export function Terminal() {
  return (
    <div className="term">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="t-head">
        <p>
          <Prompt cmd="whoami" />
        </p>
        <h1>
          {site.name} <span className="t-dim">/ {hero.eyebrow}</span>
        </h1>
        <p>
          {site.role}, {site.employer}. {site.location}.
        </p>
        <nav aria-label="Sections">
          <ul className="t-nav">
            {commands.map((c) => (
              <li key={c.href}>
                <a href={c.href}>
                  <Prompt cmd={c.cmd} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main">
        <section aria-labelledby="t-intro-h">
          <h2 id="t-intro-h">
            <Prompt cmd="cat about.txt" />
          </h2>
          <p>{hero.statement.join(' ')}</p>
          <p>{hero.lede}</p>
          <ul className="t-list">
            {hero.proofs.map((p) => (
              <li key={p.value}>
                <b>{p.value}</b> {p.label}
              </li>
            ))}
          </ul>
        </section>
        <section id="t-work" aria-labelledby="t-work-h">
          <h2 id="t-work-h">
            <Prompt cmd="cat work.txt" />
          </h2>
          {stories.map((s) => (
            <article key={s.id}>
              <h3>{s.title}</h3>
              <p>
                <b>{s.outcome.value}</b> {s.outcome.label}
              </p>
              <p className="t-dim">tools: {s.stack.join(', ')}</p>
            </article>
          ))}
        </section>
        {showProjects && (
        <section id="t-projects" aria-labelledby="t-projects-h">
          <h2 id="t-projects-h">
            <Prompt cmd="ls projects/" />
          </h2>
          <p className="t-dim">{projectsIntro.lede}</p>
          <ul className="t-list">
            {projects.map((p) => (
              <li key={p.id}>
                <b>{p.name}</b> <span className="t-dim">[{p.status.toLowerCase()}]</span>
                <br />
                {p.line}
                <br />
                <span className="t-dim">tools: {p.tools.join(', ')}</span>
              </li>
            ))}
          </ul>
        </section>
        )}
        <section id="t-path" aria-labelledby="t-path-h">
          <h2 id="t-path-h">
            <Prompt cmd="cat path.txt" />
          </h2>
          <ul className="t-list">
            {path.entries.map((e) => (
              <li key={e.dates}>
                <b>{e.dates}</b> {e.role}, {e.org}
              </li>
            ))}
          </ul>
        </section>
        <section id="t-contact" aria-labelledby="t-contact-h">
          <h2 id="t-contact-h">
            <Prompt cmd="contact" />
          </h2>
          <p>{closing.statement}</p>
          <ul className="t-list">
            <li>
              email: <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              linkedin:{' '}
              <a href={site.linkedin.url} rel="noopener noreferrer">
                {closing.linkedinLabel}
              </a>
            </li>
            <li>
              resume:{' '}
              <a href={site.resume.href} download>
                {site.resume.label}
              </a>
            </li>
          </ul>
        </section>
      </main>
      <footer className="t-dim">
        <p>{closing.footer}</p>
      </footer>
    </div>
  );
}

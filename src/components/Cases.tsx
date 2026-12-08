import { hero } from '../content/hero';
import { stories } from '../content/stories';
import { project } from '../content/path';
import { closing } from '../content/closing';
import { site } from '../site.config';
import { ProjectsBlock } from './Projects';
import { ContactLinks } from './Contact';

interface Case {
  id: string;
  kicker: string;
  title: string;
  situation: string;
  did: string[];
  result: { value: string; label: string };
  tools: string[];
}

// ?v=cases: long form. Every case study split into the situation, what he did and the result.
// The words are the case studies' own: the first paragraph is the situation, the rest is what he did.
const cases: Case[] = [
  ...stories.map((s) => ({
    id: s.id,
    kicker: s.kicker,
    title: s.title,
    situation: s.body[0],
    did: s.body.slice(1).concat(s.aside ? [s.aside] : []),
    result: s.outcome,
    tools: s.stack,
  })),
  {
    id: 'offerpath',
    kicker: `Side project, ${project.status.toLowerCase()}`,
    title: project.name,
    situation: project.line,
    did: [project.body, project.steps.map((st) => `${st.label}: ${st.detail}.`).join(' ')],
    result: { value: project.status, label: 'built on my own time, with no personal data in the code' },
    tools: project.stack,
  },
];

export function Cases() {
  return (
    <main id="main" className="cases">
      <header className="wrap cases-head">
        <h1>
          {site.name}
          <span>{hero.eyebrow}</span>
        </h1>
        <p className="cases-lede">{hero.lede}</p>
        <nav aria-label="Case studies">
          <ol>
            {cases.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>{c.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      </header>
      {cases.map((c, i) => (
        <article key={c.id} id={c.id} className="wrap case" aria-labelledby={`${c.id}-h`}>
          <p className="label">
            {String(i + 1).padStart(2, '0')} / {c.kicker}
          </p>
          <h2 id={`${c.id}-h`}>{c.title}</h2>
          <div className="case-grid">
            <section>
              <h3 className="label">The situation</h3>
              <p>{c.situation}</p>
            </section>
            <section>
              <h3 className="label">What I did</h3>
              {c.did.map((d) => (
                <p key={d.slice(0, 40)}>{d}</p>
              ))}
            </section>
            <section className="case-result">
              <h3 className="label">Result</h3>
              <p>
                <strong>{c.result.value}</strong> {c.result.label}
              </p>
              <ul className="tools" aria-label="Tools">
                {c.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      ))}
      <ProjectsBlock />
      <section className="wrap cases-contact" id="contact" aria-labelledby="contact-h">
        <h2 id="contact-h" className="label">
          {closing.contactHeading}
        </h2>
        <p>{closing.statement}</p>
        <ContactLinks />
      </section>
    </main>
  );
}

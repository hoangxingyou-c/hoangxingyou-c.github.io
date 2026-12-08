import { path, project } from '../content/path';
import { projectsIntro } from '../content/projects';
import { ProjectGroups } from './Projects';

export function PathSection() {
  return (
    <section className="section" id="path" aria-labelledby="path-h">
      <div className="wrap">
        <header className="section-head">
          <p className="label" data-station="path">
            03 / Path
          </p>
          <h2 id="path-h">{path.heading}</h2>
          <p>{path.lede}</p>
        </header>
        <ol className="path-list">
          {path.entries.map((e) => (
            <li key={e.dates}>
              <p className="label when">{e.dates}</p>
              <div>
                <h3>{e.role}</h3>
                <p className="org">
                  {e.org}
                  {e.place && <span> · {e.place}</span>}
                </p>
                {e.summary && <p className="sum">{e.summary}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProjectSection() {
  return (
    <section className="section" id="now" aria-labelledby="now-h">
      <div className="wrap">
        <header className="section-head">
          <p className="label" data-station="now">
            04 / Projects
          </p>
          <h2 id="now-h">{projectsIntro.heading}</h2>
          <p>{projectsIntro.lede}</p>
        </header>
        <article className="project">
          <div>
            <h3>
              {project.name} <span className="status">{project.status}</span>
            </h3>
            <p className="line">{project.line}</p>
            <p className="body">{project.body}</p>
            <div className="stack">
              <ul aria-label="Built with">
                {project.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="steps">
            {project.steps.map((s) => (
              <li key={s.label}>
                <b>{s.label}</b>
                <span>{s.detail}</span>
              </li>
            ))}
          </ol>
        </article>
        <ProjectGroups skip={['offerpath']} />
      </div>
    </section>
  );
}

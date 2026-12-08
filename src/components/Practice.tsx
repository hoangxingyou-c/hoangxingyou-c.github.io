import { practice } from '../content/practice';

export function Practice() {
  return (
    <section className="section" id="practice" aria-labelledby="practice-h">
      <div className="wrap">
        <header className="section-head">
          <p className="label" data-station="practice">
            02 / Approach
          </p>
          <h2 id="practice-h">{practice.heading}</h2>
          <p>{practice.lede}</p>
        </header>
        <ol className="principles">
          {practice.principles.map((p, i) => (
            <li key={p.title}>
              <span className="label num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
        <div className="toolbox">
          <h3 className="label">{practice.toolbox.heading}</h3>
          <dl>
            {practice.toolbox.groups.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

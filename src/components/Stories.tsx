import { stories, storiesIntro } from '../content/stories';
import { Figure } from './figures/Figure';
import { drawings } from './figures/drawings';

export function Stories() {
  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <header className="section-head">
          <p className="label" data-station="work">
            01 / Work
          </p>
          <h2 id="work-h">{storiesIntro.heading}</h2>
          <p>{storiesIntro.lede}</p>
        </header>
        {stories.map((s) => {
          const fig = drawings[s.figure];
          return (
            <article className="story" key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <div className="story-head">
                <div>
                  <p className="label">{s.kicker}</p>
                  <h3 id={`${s.id}-h`}>{s.title}</h3>
                </div>
                <p className="outcome">
                  <strong>{s.outcome.value}</strong>
                  <span>{s.outcome.label}</span>
                </p>
              </div>
              <Figure alt={s.figureAlt} caption={s.figureCaption} draw={fig.draw} narrowAt={fig.narrowAt} />
              <div className="story-body">
                <div className="prose">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.aside && <p className="aside">{s.aside}</p>}
                </div>
                <div className="stack">
                  <p className="label">Worked in</p>
                  <ul>
                    {s.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { hero } from '../content/hero';
import { stories } from '../content/stories';
import { closing } from '../content/closing';
import { practice } from '../content/practice';
import { site } from '../site.config';
import { useFrame, useReveal } from '../lib/hooks';
import { variantHref } from '../lib/variant';
import { ProjectGroups } from './Projects';
import { ContactLinks } from './Contact';
import { projectsIntro, showProjects } from '../content/projects';

// ?v=story: a scroll story. Each chapter fills a screen and reveals as it arrives; a bar at the top shows
// how far through the reader is. CSS transitions and one scroll listener, no animation library.
// With prefers-reduced-motion: reduce, every chapter is visible at once and nothing moves.
export function Story() {
  const bar = useRef<HTMLDivElement>(null);
  useReveal();
  useFrame(() => {
    const d = document.documentElement;
    const max = Math.max(1, d.scrollHeight - window.innerHeight);
    if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, window.scrollY / max).toFixed(4)})`;
  }, []);

  return (
    <>
      <div className="story-progress" aria-hidden="true">
        <div ref={bar} />
      </div>
      <main id="main" className="story-page">
        <section className="chapter chapter-open reveal" aria-labelledby="who">
          <div className="wrap">
            <p className="label">{hero.eyebrow}</p>
            <h1 id="who">{site.name}</h1>
            <p className="chapter-lead">{hero.statement.join(' ')}</p>
            <p className="chapter-hint" aria-hidden="true">
              Scroll
            </p>
          </div>
        </section>
        {stories.map((s, i) => (
          <section key={s.id} className="chapter reveal" aria-labelledby={`${s.id}-h`}>
            <div className="wrap">
              <p className="label">
                Chapter {i + 1} / {s.kicker}
              </p>
              <p className="chapter-num">{s.outcome.value}</p>
              <p className="chapter-sub">{s.outcome.label}</p>
              <h2 id={`${s.id}-h`}>{s.title}</h2>
              <p className="chapter-body">{s.body[0]}</p>
              <a href={variantHref({ v: 'full', hash: `#${s.id}` })}>Read the full case study</a>
            </div>
          </section>
        ))}
        <section className="chapter reveal" aria-labelledby="how-h">
          <div className="wrap">
            <p className="label">How I work</p>
            <h2 id="how-h">{practice.lede}</h2>
            <ol className="chapter-list">
              {practice.principles.map((p) => (
                <li key={p.title}>{p.title}</li>
              ))}
            </ol>
          </div>
        </section>
        {showProjects && (
        <section className="chapter chapter-wide reveal" aria-labelledby="proj-h">
          <div className="wrap">
            <p className="label">{projectsIntro.heading}</p>
            <h2 id="proj-h">{projectsIntro.lede}</h2>
            <ProjectGroups />
          </div>
        </section>
        )}
        <section className="chapter reveal" id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <p className="label">{closing.contactHeading}</p>
            <h2 id="contact-h">{closing.statement}</h2>
            <p className="chapter-body">{closing.body}</p>
            <ContactLinks />
          </div>
        </section>
      </main>
    </>
  );
}

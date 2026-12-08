import { useLayoutEffect, useState } from 'react';
import { closing } from '../content/closing';
import { asset, site } from '../site.config';
import { rng } from '../lib/geometry';

export function Closing() {
  return (
    <section className="section closing" id="contact" aria-labelledby="next-h">
      <div className="wrap">
        <p className="label" data-station="next">
          05 / {closing.heading}
        </p>
        <div className="closing-grid">
          <div>
            <h2 className="statement" id="next-h">
              {closing.statement}
            </h2>
            <p className="body">{closing.body}</p>
            <div className="actions">
              <a className="btn solid" href={`mailto:${site.email}`}>
                Email me
              </a>
              <a className="btn" href={site.resume.href} download>
                {site.resume.label}
              </a>
            </div>
          </div>
          <div className="contact">
            <h3 className="label">{closing.contactHeading}</h3>
            <dl>
              <div>
                <dt className="label">{closing.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt className="label">{closing.linkedinLabel}</dt>
                <dd>
                  <a href={site.linkedin.url} rel="noopener noreferrer" aria-label={`${site.name} on LinkedIn`}>
                    {site.name}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Based in</dt>
                <dd>{site.location}</dd>
              </div>
            </dl>
            {/* OPTIONAL PHOTO SLOT: renders only when site.photo is set in src/site.config.ts. */}
            {site.photo && <img className="photo" src={asset(site.photo.src)} alt={site.photo.alt} loading="lazy" />}
          </div>
        </div>
      </div>
    </section>
  );
}

/** The last horizon: open prairie at dusk. The river line arrives here and becomes the horizon itself. */
export function Horizon() {
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const read = () => setW(document.documentElement.clientWidth);
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, []);
  const h = 200;
  const r = rng(21);
  const s = w < 760 ? 0.7 : 1;
  const sun = { x: w * 0.8, r: 30 * s };
  const belts = [0.34, 0.5, 0.58, 0.93].map((f) => ({ x: w * f, rx: (16 + r() * 30) * s, ry: (3 + r() * 3) * s }));
  return (
    <div className="horizon" id="horizon" aria-hidden="true">
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <defs>
            <radialGradient id="dusk-glow">
              <stop offset="0" style={{ stopColor: 'var(--sun-glow)' }} />
              <stop offset="1" style={{ stopColor: 'var(--sun-glow)', stopOpacity: 0 }} />
            </radialGradient>
            <clipPath id="above-horizon">
              <rect x={0} y={-200} width={w} height={h + 200} />
            </clipPath>
          </defs>
          <g clipPath="url(#above-horizon)">
            <ellipse cx={sun.x} cy={h} rx={Math.max(300, w * 0.42)} ry={170} fill="url(#dusk-glow)" />
            <circle cx={sun.x} cy={h + sun.r * 0.25} r={sun.r} style={{ fill: 'var(--sun)' }} />
            <g style={{ fill: 'var(--ground)' }}>
              {belts.map((b, i) => (
                <ellipse key={i} cx={b.x} cy={h} rx={b.rx} ry={b.ry} />
              ))}
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}

export function Ground() {
  return (
    <footer className="ground">
      <div className="wrap">
        <p>{closing.footer}</p>
        <a href="#top">{closing.top}</a>
      </div>
    </footer>
  );
}

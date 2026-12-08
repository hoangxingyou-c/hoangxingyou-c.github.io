import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { hero } from '../content/hero';
import { site } from '../site.config';
import { clamp, dip, ridge, riverX, rng, smooth, type Pt } from '../lib/geometry';
import { useFrame, useReducedMotion } from '../lib/hooks';

/** compact: the work-first band. Name, role and one sentence over a short strip of the landscape. */
export function Hero({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // The sun climbs a little as the hero scrolls away. One CSS variable, written once per frame.
  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--hp', reduced ? '0' : clamp(window.scrollY / el.offsetHeight).toFixed(3));
  }, [reduced]);

  return (
    <section className={compact ? 'hero compact' : 'hero'} id="top" ref={ref} aria-labelledby="who">
      <div className="wrap">
        <h1 id="who">
          <b>{site.name}</b>
          <span aria-hidden="true"> / </span>
          <span>{hero.eyebrow}</span>
        </h1>
        {compact ? (
          <p className="lede">{hero.lede.split('. ')[0].replace(/\.$/, '')}.</p>
        ) : (
          <>
        <p className="display">
          {hero.statement.map((s) => (
            <span key={s}>{s} </span>
          ))}
        </p>
        <p className="lede">{hero.lede}</p>
        <ul className="proofs">
          {hero.proofs.map((p) => (
            <li key={p.value}>
              <strong>{p.value}</strong>
              <span>{p.label}</span>
            </li>
          ))}
        </ul>
        <div className="actions">
          <a className="btn solid" href="#work">
            {hero.actions.work}
          </a>
          <a className="btn" href={site.resume.href} download>
            {site.resume.label}
          </a>
          <a className="btn" href="#contact">
            {hero.actions.contact}
          </a>
        </div>
          </>
        )}
      </div>
      <HeroScene />
    </section>
  );
}

/**
 * The river valley at first light. Drawn in real pixels from the measured size, so the river
 * leaves the bottom edge at exactly the point where the page-long river line picks it up.
 */
function HeroScene() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = () => setSize({ w: document.documentElement.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const art = useMemo(() => {
    const { w, h } = size;
    if (!w || !h) return null;
    const hz = Math.round(h * 0.28);
    const r = rng(7);
    const s = h / 300;

    // A few buildings and shelterbelts on the far horizon.
    const skyline: { x: number; w: number; h: number }[] = [];
    let x = w * 0.17;
    for (let i = 0; i < 11; i++) {
      const bw = (4 + r() * 6) * s;
      skyline.push({ x, w: bw, h: (5 + r() * r() * 26) * s });
      x += bw + (r() < 0.3 ? 5 * s : 0.5);
    }
    const belts = [0.05, 0.36, 0.47, 0.9, 0.97].map((f) => ({ x: w * f, rx: (14 + r() * 26) * s, ry: (2.5 + r() * 2.5) * s }));

    // The bridge across the valley.
    const bx1 = w * 0.34;
    const bx2 = w * 0.62;
    const by = h * 0.47;
    const piers: number[] = [];
    const gap = Math.max(22, (bx2 - bx1) / 9);
    for (let px = bx1 + gap / 2; px < bx2; px += gap) piers.push(px);
    let truss = `M${bx1} ${by + 5}`;
    const tstep = gap / 4;
    for (let tx = bx1, up = true; tx < bx2; tx += tstep, up = !up) truss += `L${Math.min(bx2, tx + tstep)} ${up ? by : by + 5}`;

    const exit = riverX(0, w);
    // The river winds down from the horizon and leaves the frame heading straight down,
    // at the exact point where the page-long line continues it.
    const river: Pt[] = [
      [w * 0.565, hz + 1],
      [w * 0.535, h * 0.36],
      [w * 0.6, h * 0.47],
      [w * 0.5, h * 0.58],
      [w * 0.33, h * 0.69],
      [exit + Math.max(60, w * 0.1), h * 0.8],
    ];
    const last = river[river.length - 1];
    const prev = river[river.length - 2];
    const riverPath = `${smooth(river)}C${last[0] + (last[0] - prev[0]) * 0.25} ${last[1] + (last[1] - prev[1]) * 0.25} ${exit} ${h * 0.86} ${exit} ${h + 1}`;

    return {
      w,
      h,
      hz,
      sun: { x: w * 0.76, y: hz - 2, r: clamp(h * 0.09, 15, 28) },
      far: ridge(w, h, hz, 1.2, 300, 3),
      rim: ridge(w, h, h * 0.4, 6, 280, 11, 1.4, dip(w * 0.57, w * 0.09, h * 0.035)),
      mid: ridge(w, h, h * 0.55, 9, 340, 23, 2.2, dip(w * 0.5, w * 0.13, h * 0.06)),
      near: ridge(w, h, h * 0.74, 12, 430, 37, 2.6, dip(w * 0.3, w * 0.16, h * 0.07)),
      skyline,
      belts,
      bridge: { x1: bx1, x2: bx2, y: by, piers, truss },
      river: riverPath,
    };
  }, [size]);

  return (
    <div className="scene" ref={box} aria-hidden="true">
      {art && (
        <svg width={art.w} height={art.h} viewBox={`0 0 ${art.w} ${art.h}`}>
          <defs>
            <radialGradient id="dawn-glow">
              <stop offset="0" style={{ stopColor: 'var(--sun-glow)' }} />
              <stop offset="1" style={{ stopColor: 'var(--sun-glow)', stopOpacity: 0 }} />
            </radialGradient>
            <linearGradient id="near-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={art.h * 0.72} y2={art.h}>
              <stop offset="0" style={{ stopColor: 'var(--land-4)' }} />
              <stop offset="1" style={{ stopColor: 'var(--sky-1)' }} />
            </linearGradient>
            <linearGradient id="river-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={art.h * 0.6} y2={art.h}>
              <stop offset="0" style={{ stopColor: 'var(--river-far)' }} />
              <stop offset="1" style={{ stopColor: 'var(--water)' }} />
            </linearGradient>
          </defs>
          <g className="sun">
            <ellipse cx={art.sun.x} cy={art.sun.y} rx={art.h * 1.5} ry={art.h * 0.8} fill="url(#dawn-glow)" />
            <circle cx={art.sun.x} cy={art.sun.y} r={art.sun.r} style={{ fill: 'var(--sun)' }} />
          </g>
          <g style={{ fill: 'var(--land-1)' }}>
            {art.skyline.map((b, i) => (
              <rect key={i} x={b.x} y={art.hz - b.h} width={b.w} height={b.h + 2} />
            ))}
            {art.belts.map((b, i) => (
              <ellipse key={i} cx={b.x} cy={art.hz} rx={b.rx} ry={b.ry} />
            ))}
            <path d={art.far} />
          </g>
          <path d={art.rim} style={{ fill: 'var(--land-2)' }} />
          <g style={{ stroke: 'var(--land-4)', fill: 'none' }} strokeWidth={1.25}>
            <path d={`M${art.bridge.x1} ${art.bridge.y}H${art.bridge.x2}M${art.bridge.x1} ${art.bridge.y + 5}H${art.bridge.x2}`} />
            <path d={art.bridge.truss} strokeWidth={0.75} />
            {art.bridge.piers.map((px) => (
              <path key={px} d={`M${px} ${art.bridge.y + 5}V${art.h * 0.66}`} strokeWidth={2} />
            ))}
          </g>
          <path d={art.mid} style={{ fill: 'var(--land-3)' }} />
          <path d={art.near} fill="url(#near-fade)" />
          <path className="hero-river" d={art.river} pathLength={1} fill="none" stroke="url(#river-fade)" strokeWidth={2.5} strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

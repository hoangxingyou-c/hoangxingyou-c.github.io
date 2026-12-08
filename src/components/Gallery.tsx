import type { CSSProperties, ReactNode } from 'react';
import { hero } from '../content/hero';
import { projects } from '../content/projects';
import type { ProjectEntry } from '../content/types';
import { site } from '../site.config';
import { demo, variantHref } from '../lib/variant';
import { galleryDemo } from '../content/galleryDemo';
import { closing } from '../content/closing';
import { ContactLinks } from './Contact';

// ?v=gallery: the projects hung as framed pieces in two rooms, each with a placard, then a checklist of every piece.
// The art is decorative: an abstract picture drawn from the project id, never a picture of the product.

const rooms: { where: ProjectEntry['where']; id: string; title: string; whereLabel: string }[] = [
  { where: 'work', id: 'room-work', title: 'Room 1: Built at work', whereLabel: 'built at work' },
  { where: 'personal', id: 'room-personal', title: 'Room 2: Built on my own time', whereLabel: 'built on my own time' },
];

/** One piece on the wall, real or sample. Text comes only from projects.ts or galleryDemo.ts. */
interface Hung {
  id: string;
  no: string;
  name: string;
  meta: string[];
  line: string;
  tools?: string[];
  story?: string;
  href?: string;
}

// Page order: room 1, room 2, then the samples when demo=1, so the numbers run down the page.
const real = rooms.flatMap((r) => projects.filter((p) => p.where === r.where));
const hung: (Hung & { where: ProjectEntry['where'] })[] = real.map((p, i) => ({
  id: p.id,
  no: String(i + 1).padStart(2, '0'),
  name: p.name,
  meta: [p.status, rooms.find((r) => r.where === p.where)!.whereLabel],
  line: p.line,
  tools: p.tools,
  story: p.story,
  href: p.href,
  where: p.where,
}));
const samples: Hung[] = demo
  ? galleryDemo.pieces.map((s, i) => ({
      id: s.id,
      no: String(real.length + i + 1).padStart(2, '0'),
      name: s.name,
      meta: [galleryDemo.status],
      line: galleryDemo.line,
    }))
  : [];
const pieceId = (p: Hung) => `piece-${p.id}`;

/** FNV-1a hash of the id, then a small seeded generator: the same id always gives the same picture. */
function seeded(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  let s = h >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 160;
const H = 120;
const fill = (n: number): CSSProperties => ({ fill: `var(--art-${n})` });
const stroke = (n: number): CSSProperties => ({ fill: 'none', stroke: `var(--art-${n})` });

function Art({ id }: { id: string }) {
  const r = seeded(id);
  const pick = <T,>(xs: T[]) => xs[Math.floor(r() * xs.length)];
  const mode = Math.floor(r() * 3);
  const bg = pick([0, 1, 2, 7]);
  const shapes: ReactNode[] = [];
  if (mode === 0) {
    // A horizon: land bands, a low sun, lines of water.
    const y = 52 + r() * 36;
    const sunR = 8 + r() * 16;
    shapes.push(<circle key="sun" cx={20 + r() * 120} cy={Math.max(sunR + 6, y - 12 - r() * 30)} r={sunR} style={fill(5)} />);
    shapes.push(<rect key="land" x={0} y={y} width={W} height={H - y} style={fill(pick([2, 3, 6]))} />);
    const y2 = y + 8 + r() * (H - y - 14);
    shapes.push(<rect key="near" x={0} y={y2} width={W} height={H - y2} style={fill(pick([3, 6, 4]))} />);
    const lines = 2 + Math.floor(r() * 3);
    for (let i = 0; i < lines; i++) {
      const ly = y + 4 + i * 5;
      const x = r() * 60;
      shapes.push(<line key={`w${i}`} x1={x} x2={x + 40 + r() * 60} y1={ly} y2={ly} strokeWidth={1.2} style={stroke(4)} />);
    }
  } else if (mode === 1) {
    // Stacked fields of colour with soft edges.
    const n = 2 + Math.floor(r() * 2);
    const colours = [2, 3, 4, 5, 6, 7].filter((c) => c !== bg).sort(() => r() - 0.5);
    const weights = Array.from({ length: n }, () => 0.6 + r());
    const total = weights.reduce((x, y) => x + y, 0);
    const room = H - 20 - (n - 1) * 6;
    let top = 10;
    weights.forEach((w, i) => {
      const h = (room * w) / total;
      shapes.push(<rect key={`b${i}`} x={12 + r() * 6} y={top} width={W - 30 - r() * 6} height={h} rx={3} style={fill(colours[i])} opacity={0.92} />);
      top += h + 6;
    });
    const lx = 20 + r() * 120;
    shapes.push(<line key="l" x1={lx} x2={lx} y1={6} y2={H - 6} strokeWidth={1} style={stroke(pick([4, 6]))} />);
  } else {
    // Orbits: circles held and circles drawn, with one arc through them.
    const cx = 40 + r() * 80;
    const cy = 35 + r() * 50;
    const rings = 2 + Math.floor(r() * 3);
    for (let i = rings; i > 0; i--) {
      shapes.push(<circle key={`o${i}`} cx={cx} cy={cy} r={i * (9 + r() * 5)} strokeWidth={1.4} style={stroke(pick([4, 6, 3]))} />);
    }
    shapes.push(<circle key="core" cx={cx} cy={cy} r={5 + r() * 7} style={fill(5)} />);
    const dots = 2 + Math.floor(r() * 3);
    for (let i = 0; i < dots; i++) {
      shapes.push(<circle key={`d${i}`} cx={10 + r() * 140} cy={10 + r() * 100} r={3 + r() * 9} style={fill(pick([2, 3, 4, 6]))} />);
    }
    const ay = 20 + r() * 80;
    shapes.push(<path key="arc" d={`M 0 ${ay} Q ${W / 2} ${ay + (r() - 0.5) * 120} ${W} ${ay + (r() - 0.5) * 40}`} strokeWidth={1.6} style={stroke(pick([4, 5]))} />);
  }
  return (
    <svg className="art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width={W} height={H} style={fill(bg)} />
      {shapes}
    </svg>
  );
}

function Meta({ parts }: { parts: string[] }) {
  return parts.map((t, i) => (
    <span key={t}>
      {i > 0 && <span aria-hidden="true"> · </span>}
      {t}
    </span>
  ));
}

function Piece({ p }: { p: Hung }) {
  return (
    <li className="piece" id={pieceId(p)} aria-labelledby={`${pieceId(p)}-h`}>
      <div className="frame">
        <div className="mat">
          <Art id={p.id} />
        </div>
      </div>
      <div className="placard">
        <p className="placard-no label">{p.no}</p>
        <h3 id={`${pieceId(p)}-h`}>{p.name}</h3>
        <p className="placard-meta">
          <Meta parts={p.meta} />
        </p>
        <p className="placard-line">{p.line}</p>
        {p.tools && <p className="placard-tools">Made with: {p.tools.join(', ')}</p>}
        {p.story && (
          <p className="placard-link">
            <a href={variantHref({ v: 'cases', hash: `#${p.story}` })}>Read the case study</a>
          </p>
        )}
        {p.href && (
          <p className="placard-link">
            <a href={p.href}>View the code</a>
          </p>
        )}
      </div>
    </li>
  );
}

function Room({ id, title, pieces }: { id: string; title: string; pieces: Hung[] }) {
  return (
    <section className="room" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 id={`${id}-h`} className="room-title">
          {title}
        </h2>
        <ul className="wall">
          {pieces.map((p) => (
            <Piece key={p.id} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ChecklistRows({ pieces }: { pieces: Hung[] }) {
  return (
    <ol>
      {pieces.map((p) => (
        <li key={p.id}>
          <a className="checklist-no" href={`#${pieceId(p)}`} aria-label={`${p.no}, ${p.name}, on the wall`}>
            {p.no}
          </a>
          <span className="checklist-name">{p.name}</span>
          <span className="checklist-meta">
            <Meta parts={p.meta} />
          </span>
          <span className="checklist-line">{p.line}</span>
        </li>
      ))}
    </ol>
  );
}

export function Gallery() {
  return (
    <main id="main" className="gallery">
      <header className="wrap gallery-title">
        <h1>{site.name}</h1>
        <p className="gallery-show">Selected work</p>
        <p className="gallery-line">{hero.statement[0]}</p>
      </header>
      {rooms.map((room) => (
        <Room key={room.id} id={room.id} title={room.title} pieces={hung.filter((p) => p.where === room.where)} />
      ))}
      {samples.length > 0 && <Room id="room-samples" title={galleryDemo.room} pieces={samples} />}
      <section className="wrap checklist" aria-labelledby="checklist-h">
        <h2 id="checklist-h" className="room-title">
          Exhibition checklist
        </h2>
        <ChecklistRows pieces={hung} />
        {samples.length > 0 && (
          <>
            <h3 className="checklist-sub label">{galleryDemo.checklist}</h3>
            <ChecklistRows pieces={samples} />
          </>
        )}
      </section>
      <section className="wrap checklist" id="contact" aria-labelledby="contact-h">
        <h2 id="contact-h" className="room-title">
          {closing.contactHeading}
        </h2>
        <p>{closing.statement}</p>
        <ContactLinks />
      </section>
    </main>
  );
}

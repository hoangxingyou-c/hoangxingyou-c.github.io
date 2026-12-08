import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { NARROW, clamp, railX, riverX, smooth, smoothstep, type Pt } from '../lib/geometry';
import { useFrame, useReducedMotion } from '../lib/hooks';

interface Station {
  id: string;
  label: string;
}
interface Layout {
  w: number;
  /** Top of the river, measured from the top of the page: the bottom edge of the hero. */
  top: number;
  /** Length of the river's vertical run, down to the last horizon. */
  height: number;
  pageHeight: number;
  marks: number[];
  /** Left edge of each station's section label, so the number can stay clear of it. */
  edges: number[];
}

const STEP = 40;

/**
 * The one line that runs the length of the page. It picks up the river where it leaves the
 * hero scene, meanders down the left margin past a station for each section, and at the end
 * turns and runs out flat as the last horizon. How much of it is drawn follows the scroll.
 */
/** Width of a two-digit station number at 11.5px mono, with its letter spacing. */
const LABEL_W = 18;

export function River({ stations }: { stations: Station[] }) {
  const reduced = useReducedMotion();
  const [layout, setLayout] = useState<Layout | null>(null);
  const water = useRef<SVGPathElement>(null);
  const vertical = useRef<SVGPathElement>(null);
  const boat = useRef<SVGCircleElement>(null);
  const lengths = useRef({ total: 0, vertical: 0 });

  useLayoutEffect(() => {
    const page = document.querySelector<HTMLElement>('.page');
    const hero = document.getElementById('top');
    const horizon = document.getElementById('horizon');
    if (!page || !hero || !horizon) return;
    const measure = () => {
      const pageTop = page.getBoundingClientRect().top;
      const top = Math.round(hero.getBoundingClientRect().bottom - pageTop);
      const next: Layout = {
        w: document.documentElement.clientWidth,
        top,
        height: Math.round(horizon.getBoundingClientRect().top - pageTop - top),
        pageHeight: Math.round(page.offsetHeight),
        marks: stations.map((s) => {
          const el = document.querySelector(`[data-station="${s.id}"]`);
          if (!el) return -1;
          const r = el.getBoundingClientRect();
          return Math.round(r.top + r.height / 2 - pageTop - top);
        }),
        edges: stations.map((s) => {
          const el = document.querySelector(`[data-station="${s.id}"]`);
          return el ? Math.round(el.getBoundingClientRect().left) : -1;
        }),
      };
      page.style.setProperty('--hero-h', `${top}px`);
      setLayout((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(page);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [stations]);

  const geo = useMemo(() => {
    if (!layout || layout.height < 400) return null;
    const { w, height } = layout;
    const radius = w < NARROW ? 56 : 130;
    const turn = height - radius;
    const rx = railX(w);
    // The meander settles to a straight run before the final turn, so the curve joins cleanly.
    const xAt = (y: number) => rx + (riverX(y, w) - rx) * smoothstep((turn - y) / 360);
    const pts: Pt[] = [];
    for (let y = 0; y < turn; y += STEP) pts.push([xAt(y), y]);
    pts.push([rx, turn]);
    const table = [0];
    for (let i = 1; i < pts.length; i++) table.push(table[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const vert = smooth(pts);
    const tail = `C${rx} ${turn + radius * 0.56} ${rx + radius * 0.44} ${height} ${rx + radius} ${height}L${w + 40} ${height}`;
    return { vert, full: vert + tail, table, turn, xAt, pts };
  }, [layout]);

  useLayoutEffect(() => {
    if (!geo || !water.current || !vertical.current) return;
    lengths.current = { total: water.current.getTotalLength(), vertical: vertical.current.getTotalLength() };
  }, [geo]);

  useFrame(() => {
    const path = water.current;
    if (!path || !geo || !layout) return;
    const { total, vertical: vlen } = lengths.current;
    if (reduced || !total) {
      path.style.strokeDasharray = 'none';
      if (boat.current) boat.current.style.opacity = '0';
      return;
    }
    const vh = window.innerHeight;
    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    // The drawn end sits a little past mid-screen, and reaches the bottom edge on the last screen.
    const lead = 0.56 + 0.44 * smoothstep((sy - (maxScroll - vh)) / vh);
    const y = sy + vh * lead - layout.top;
    let drawn = 0;
    if (y > 0 && y < geo.turn) {
      const i = Math.min(geo.table.length - 2, Math.floor(y / STEP));
      const approx = geo.table[i] + (geo.table[i + 1] - geo.table[i]) * clamp((y - i * STEP) / STEP);
      drawn = (approx / geo.table[geo.table.length - 1]) * vlen;
    } else if (y >= geo.turn) {
      drawn = vlen + clamp((y - geo.turn) / Math.max(1, layout.pageHeight - layout.top - geo.turn)) * (total - vlen);
    }
    path.style.strokeDasharray = `${drawn.toFixed(1)} ${Math.ceil(total + 10)}`;
    if (boat.current) {
      const p = path.getPointAtLength(drawn);
      boat.current.style.opacity = drawn > 4 && drawn < total - 4 ? '1' : '0';
      boat.current.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    }
  }, [geo, layout, reduced]);

  if (!layout || !geo) return null;
  const labels = layout.w >= NARROW;

  return (
    <svg className="river" aria-hidden="true" style={{ top: layout.top }} width={layout.w} height={layout.height + 4} viewBox={`0 0 ${layout.w} ${layout.height + 4}`}>
      <path ref={vertical} d={geo.vert} fill="none" stroke="none" />
      <path className="bed" d={geo.full} />
      <path className="water" ref={water} d={geo.full} />
      {stations.map((s, i) => {
        const y = layout.marks[i];
        if (y < 0 || y > geo.turn) return null;
        const x = geo.xAt(y);
        // The number sits right of the dot when it clears the section label, otherwise left of it.
        const edge = layout.edges[i];
        const side = edge < 0 || x + 20 + LABEL_W + 6 <= edge ? 'right' : x - 16 - LABEL_W >= 4 ? 'left' : null;
        return (
          <g className="station" key={s.id} transform={`translate(${x.toFixed(1)} ${y})`}>
            <circle className="halo" r={9.5} />
            <circle r={4.5} />
            {labels && side && (
              <text x={side === 'right' ? 20 : -16} y={4} textAnchor={side === 'right' ? 'start' : 'end'}>
                {s.label}
              </text>
            )}
          </g>
        );
      })}
      <circle className="boat" ref={boat} r={5.5} style={{ opacity: 0 }} />
    </svg>
  );
}

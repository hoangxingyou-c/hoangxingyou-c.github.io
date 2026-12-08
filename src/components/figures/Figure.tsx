import type { ReactNode } from 'react';
import { useSeen, useWidth } from '../../lib/hooks';

export interface Drawing {
  h: number;
  node: ReactNode;
}

interface Props {
  alt: string;
  caption: string;
  /** Below this width the figure switches to its upright layout. */
  narrowAt?: number;
  draw: (w: number, narrow: boolean) => Drawing;
}

/**
 * Every figure is drawn in real pixels at the width it is given, so type inside a drawing
 * is the same size on a phone as on a desktop. Lines draw once when the figure is first seen.
 */
export function Figure({ alt, caption, narrowAt = 620, draw }: Props) {
  const [box, w] = useWidth<HTMLDivElement>();
  const [fig, seen] = useSeen<HTMLElement>();
  const d = w > 0 ? draw(w, w < narrowAt) : null;
  return (
    <figure className={`fig draws${seen ? ' seen' : ''}`} ref={fig}>
      <div className="fig-canvas" ref={box}>
        {d && (
          <svg role="img" aria-label={alt} width={w} height={d.h} viewBox={`0 0 ${w} ${d.h}`} overflow="visible">
            {d.node}
          </svg>
        )}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

interface TProps {
  x: number;
  y: number;
  c: 't-k' | 't-n' | 't-s';
  lines: string | string[];
  anchor?: 'start' | 'middle' | 'end';
  lh?: number;
}

/** Text with manual line breaks. */
export function T({ x, y, c, lines, anchor = 'start', lh = 18 }: TProps) {
  const list = Array.isArray(lines) ? lines : [lines];
  return (
    <text x={x} y={y} className={c} textAnchor={anchor}>
      {list.map((l, i) => (
        <tspan key={i} x={x} dy={i ? lh : 0}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** A path that draws itself when the figure is first seen. */
export const Line = ({ d, thin }: { d: string; thin?: boolean }) => (
  <path d={d} pathLength={1} className={thin ? 'f-thin' : 'f-line'} />
);

/** Small arrowhead for the dotted helper lines. dir is the direction it points. */
export function Arrow({ x, y, dir }: { x: number; y: number; dir: 'up' | 'down' | 'right' }) {
  const rot = dir === 'down' ? 180 : dir === 'right' ? 90 : 0;
  return <path className="f-arrow" d="M0 -5L4.5 4H-4.5Z" transform={`translate(${x} ${y}) rotate(${rot})`} />;
}

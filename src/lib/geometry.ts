// Small drawing helpers shared by the scenes and the river line.

export type Pt = [number, number];

/** Deterministic pseudo-random generator, so every render draws the same landscape. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth 1D value noise in the range -1..1. */
export function noise(seed: number) {
  const r = rng(seed);
  const v = Array.from({ length: 256 }, () => r() * 2 - 1);
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    const a = v[((i % 256) + 256) % 256];
    const b = v[(((i + 1) % 256) + 256) % 256];
    return a + (b - a) * u;
  };
}

const n = (v: number) => Math.round(v * 10) / 10;

/** A smooth curve through the points (Catmull-Rom converted to cubic segments). */
export function smooth(points: Pt[], tension = 1): string {
  if (points.length < 2) return '';
  let d = `M${n(points[0][0])} ${n(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const k = tension / 6;
    d += `C${n(p1[0] + (p2[0] - p0[0]) * k)} ${n(p1[1] + (p2[1] - p0[1]) * k)} ${n(p2[0] - (p3[0] - p1[0]) * k)} ${n(p2[1] - (p3[1] - p1[1]) * k)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}

/** A ridge line across the width, closed down to the bottom so it can be filled. */
export function ridge(
  w: number,
  h: number,
  baseY: number,
  amp: number,
  wavelength: number,
  seed: number,
  detail = 0,
  shape: (x: number) => number = () => 0,
): string {
  const big = noise(seed);
  const small = noise(seed + 17);
  const pts: Pt[] = [];
  const step = detail > 0 ? 6 : 24;
  for (let x = -step; x <= w + step; x += step) {
    const y = baseY + big(x / wavelength) * amp + (detail > 0 ? small(x / 9) * detail : 0) + shape(x);
    pts.push([x, y]);
  }
  return `${smooth(pts)}L${w + step} ${h}L${-step} ${h}Z`;
}

/** A connector that leaves and arrives horizontally. */
export const flowH = (x1: number, y1: number, x2: number, y2: number, bend = 0.5) =>
  `M${n(x1)} ${n(y1)}C${n(x1 + (x2 - x1) * bend)} ${n(y1)} ${n(x2 - (x2 - x1) * bend)} ${n(y2)} ${n(x2)} ${n(y2)}`;

/** A connector that leaves and arrives vertically. */
export const flowV = (x1: number, y1: number, x2: number, y2: number, bend = 0.5) =>
  `M${n(x1)} ${n(y1)}C${n(x1)} ${n(y1 + (y2 - y1) * bend)} ${n(x2)} ${n(y2 - (y2 - y1) * bend)} ${n(x2)} ${n(y2)}`;

export const NARROW = 760;

/** Where the river line sits, measured from the left edge of the page. Must match --rail in CSS. */
export function railX(pageWidth: number): number {
  if (pageWidth < NARROW) return 22;
  return Math.max(32, (pageWidth - 1200) / 2) + 30;
}

/** The river's x position at a distance y below the hero. A slow double meander. */
export function riverX(y: number, pageWidth: number): number {
  const amp = pageWidth < NARROW ? 6 : 16;
  return railX(pageWidth) + amp * (0.62 * Math.sin(y / 190) + 0.38 * Math.sin(y / 470 + 1.3));
}

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const smoothstep = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};

/** A soft dip centred on cx, used to open the valley around the river. */
export const dip = (cx: number, width: number, depth: number) => (x: number) =>
  depth * Math.exp(-(((x - cx) / width) ** 2));

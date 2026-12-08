// Contrast of every text colour against every background it can sit on, read from tokens.css.
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const tokens = {};
for (const m of css.matchAll(/--([\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/g)) tokens[m[1]] = [m[2], m[3]];
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [];
for (const fg of ['ink', 'ink-2', 'ink-3', 'water']) for (const bg of ['sky-top', 'dawn', 'sky-1', 'sky-2', 'sky-3', 'sky-4', 'dusk']) pairs.push([fg, bg]);
pairs.push(['on-ground', 'ground'], ['on-ground-2', 'ground'], ['sky-1', 'ink'], ['sky-1', 'water']);
let worst = { r: 99 };
const fails = [];
for (const [fg, bg] of pairs) for (const scheme of [0, 1]) {
  const r = ratio(tokens[fg][scheme], tokens[bg][scheme]);
  const row = { pair: `${fg} on ${bg}`, scheme: scheme ? 'dark' : 'light', r: Math.round(r * 100) / 100 };
  if (r < worst.r) worst = row;
  if (r < 4.5) fails.push(row);
}
console.log(JSON.stringify({ pairsChecked: pairs.length * 2, worst, below4_5: fails }, null, 1));

// The paper look (?look=paper): plain hex tokens in variants.css, light only.
const vcss = readFileSync(new URL('../src/styles/variants.css', import.meta.url), 'utf8');
const block = vcss.slice(vcss.indexOf(":root[data-look='paper'] {"));
const paper = {};
for (const m of block.slice(0, block.indexOf('}')).matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)) paper[m[1]] = m[2];
const paperRows = ['ink', 'ink-2', 'ink-3', 'water'].map((fg) => ({ pair: `${fg} on sky-1`, r: Math.round(ratio(paper[fg], paper['sky-1']) * 100) / 100 }));
paperRows.push({ pair: 'sky-1 on water (solid button)', r: Math.round(ratio(paper['sky-1'], paper.water) * 100) / 100 });
const paperFails = paperRows.filter((p) => p.r < 4.5);
console.log(JSON.stringify({ paper: paperRows, paperBelow4_5: paperFails }, null, 1));
// The terminal look (?look=terminal): plain hex tokens in variants.css, dark only.
const tblock = vcss.slice(vcss.indexOf(":root[data-look='terminal'] {"));
const term = {};
for (const m of tblock.slice(0, tblock.indexOf('}')).matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)) term[m[1]] = m[2];
const termRows = ['t-fg', 't-dim', 't-accent', 't-link'].map((fg) => ({ pair: `${fg} on t-bg`, r: Math.round(ratio(term[fg], term['t-bg']) * 100) / 100 }));
termRows.push({ pair: 't-bg on t-link (hovered link)', r: Math.round(ratio(term['t-bg'], term['t-link']) * 100) / 100 });
const termFails = termRows.filter((p) => p.r < 4.5);
console.log(JSON.stringify({ terminal: termRows, terminalBelow4_5: termFails }, null, 1));
// The studio version (?v=studio): light-dark() tokens in studio.css, both schemes.
const scss = readFileSync(new URL('../src/styles/studio.css', import.meta.url), 'utf8');
const st = {};
for (const m of scss.matchAll(/--(st-[\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/g)) st[m[1]] = [m[2], m[3]];
const studioRows = [];
for (const [fg, bg] of [['st-ink', 'st-bg'], ['st-ink', 'st-bg-2'], ['st-ink-2', 'st-bg'], ['st-ink-2', 'st-bg-2'], ['st-accent', 'st-bg'], ['st-accent', 'st-bg-2'], ['st-on-accent', 'st-accent']])
  for (const scheme of [0, 1]) studioRows.push({ pair: `${fg} on ${bg}`, scheme: scheme ? 'dark' : 'light', r: Math.round(ratio(st[fg][scheme], st[bg][scheme]) * 100) / 100 });
const studioFails = studioRows.filter((p) => p.r < 4.5);
console.log(JSON.stringify({ studioPairsChecked: studioRows.length, studioWorst: studioRows.reduce((a, b) => (b.r < a.r ? b : a)), studioBelow4_5: studioFails }, null, 1));
if (fails.length || paperFails.length || termFails.length || studioFails.length) process.exitCode = 1;

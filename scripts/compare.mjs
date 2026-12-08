// Writes review-shots/variants/compare.html: one card per variant with its 1440 first screen, full page and URL.
// Run after `node scripts/variants.mjs 1440`. Usage: node scripts/compare.mjs
import { writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'review-shots', 'variants');
const base = 'http://127.0.0.1:4340/';
const variants = [
  ['default', 'v=full', 'Full (detailed)', 'Full hero, landscape and river, every case study with its figure, the path, projects and tools.', 'existing'],
  ['short', 'v=short', 'Short', 'Hero stats, one line per case study, projects and tools, contact links. No figures.', 'existing'],
  ['short-motion', 'v=short&motion=subtle', 'Short with subtle motion', 'The short page; sections fade in on entry and links have hover states. Still with reduced motion.', 'new'],
  ['work-first', 'v=work-first', 'Work first', 'Hero cut to a small band; the first case study shows in the first screen.', 'existing'],
  ['card', 'v=card', 'One-screen card', 'Name, one line, three pieces of work with results, contact. Fits 1440 by 900 with no scroll.', 'new'],
  ['cases', 'v=cases', 'Case studies', 'Long form: each project as the situation, what I did and the result, then projects and contact.', 'new'],
  ['story', 'v=story', 'Scroll story', 'One chapter per screen, revealed on scroll, with a reading progress bar. Still with reduced motion.', 'new'],
  ['paper', 'look=paper', 'Paper (refreshed)', 'Matches the resume web design: white, Helvetica Neue, navy accent labels on hairlines, neutral pills.', 'refreshed'],
  ['terminal', 'look=terminal', 'Terminal', 'Plain text in monospace with command-style navigation. Real headings and lists underneath.', 'new'],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cards = variants
  .map(([name, q, title, note, kind]) => {
    const url = `${base}?${q ? `${q}&` : ''}pick=1`;
    const top = `1440-${name}-top.png`;
    if (!existsSync(join(dir, top))) throw new Error(`missing ${top}: run node scripts/variants.mjs 1440 first`);
    return `  <figure>
    <a href="1440-${name}-full.png"><img src="${top}" alt="${esc(title)} variant, first screen at 1440 wide" loading="lazy"></a>
    <figcaption><b>${esc(title)} <i>${kind}</i></b><span>${esc(note)}</span><br><a target="_blank" rel="noopener" href="${esc(url)}">${esc(url.replace('http://', ''))}</a></figcaption>
  </figure>`;
  })
  .join('\n');

writeFileSync(
  join(dir, 'compare.html'),
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Site variants</title>
<style>
  :root { color-scheme: light; --ink: #1c2230; --ink-2: #4a5060; --rule: #d8d4cc; --bg: #f6f4ef; --link: #1a5791; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 24px 16px 48px; background: var(--bg); color: var(--ink); font: 15px/1.5 system-ui, -apple-system, 'Segoe UI', sans-serif; }
  h1 { margin: 0 0 4px; font-size: 1.3rem; }
  .note { margin: 0 0 24px; color: var(--ink-2); max-width: 80ch; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 520px), 1fr)); gap: 24px; }
  figure { margin: 0; background: #fff; border: 1px solid var(--rule); border-radius: 8px; overflow: hidden; }
  figure img { display: block; width: 100%; height: auto; border-bottom: 1px solid var(--rule); }
  figcaption { padding: 12px 14px; }
  figcaption b { display: block; }
  figcaption i { font-style: normal; font-weight: 400; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-2); margin-left: 6px; }
  figcaption span { color: var(--ink-2); }
  figcaption a { color: var(--link); word-break: break-all; }
</style>
</head>
<body>
<h1>Personal site: ${variants.length} variants</h1>
<p class="note">First 1440 by 900 screen of each, light scheme. Click a screenshot for the full page. Live links need the dev server on port 4340 and show the switcher, which lists every variant.</p>
<div class="grid">
${cards}
</div>
</body>
</html>
`,
);
console.log(`compare.html: ${variants.length} variants`);

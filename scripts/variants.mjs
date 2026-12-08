// Screenshots of the page variants into review-shots/variants/. Same Chrome DevTools approach as capture.mjs.
// Usage: node scripts/variants.mjs [width] [name=query ...]
//   e.g. node scripts/variants.mjs 1024 default=v=full short=v=short paper=look=paper
//   OUT=<folder> writes there instead of review-shots/variants/.
// Writes <width>-<name>-top.png (first screen) and <width>-<name>-full.png, prints height, overflow and page errors.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.env.BASE || 'http://127.0.0.1:4340/';
const width = Number(process.argv[2] || 1024);
const height = width < 500 ? 844 : width >= 1440 ? 900 : 768;
const specs = (process.argv.slice(3).length ? process.argv.slice(3) : ['default=v=full', 'short=v=short', 'short-motion=v=short&motion=subtle', 'work-first=v=work-first', 'card=v=card', 'cases=v=cases', 'story=v=story', 'paper=look=paper', 'terminal=look=terminal']).map((s) => {
  const i = s.indexOf('=');
  return { name: s.slice(0, i), query: s.slice(i + 1) };
});
const out = process.env.OUT || join(dirname(fileURLToPath(import.meta.url)), '..', 'review-shots', 'variants');
mkdirSync(out, { recursive: true });

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9341;
const profile = mkdtempSync(join(tmpdir(), 'site-variants-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' });
      if (r.ok) return (await r.json()).webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

const ws = new WebSocket(await target());
await new Promise((r) => (ws.onopen = r));
let seq = 0;
const waiting = new Map();
let problems = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && waiting.has(msg.id)) {
    waiting.get(msg.id)(msg.result ?? msg.error);
    waiting.delete(msg.id);
  } else if (msg.method === 'Runtime.exceptionThrown') problems.push(msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text);
  else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') problems.push(msg.params.entry.text);
  else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') problems.push(msg.params.args.map((a) => a.value ?? a.description).join(' '));
};
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;
const shot = async (name, clip) => {
  const r = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip, captureBeyondViewport: true } : {}) });
  writeFileSync(join(out, name), Buffer.from(r.data, 'base64'));
};

await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable', 'Animation.enable'].map((m) => send(m)));
await send('Animation.setPlaybackRate', { playbackRate: 12 });
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'no-preference' }] });

const report = [];
for (const { name, query } of specs) {
  problems = [];
  await send('Page.navigate', { url: base + (query ? `?${query}` : '') });
  await sleep(1500);
  await evaluate('document.fonts.ready.then(() => true)');
  await sleep(400);
  // Scroll through once so scroll-driven reveals have run, as a visitor would see them.
  const h0 = await evaluate('document.documentElement.scrollHeight');
  for (let y = 0; y < h0; y += Math.round(height * 0.9)) {
    await evaluate(`window.scrollTo({ top: ${y}, behavior: 'instant' }), true`);
    await sleep(300);
  }
  await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' }), true`);
  await sleep(500);
  const info = await evaluate(`(() => { const d = document.documentElement; const t = document.querySelector('.story h3, .story h2, [data-story] h3, .short-work a'); return {
    height: d.scrollHeight, viewport: window.innerHeight, overflow: d.scrollWidth > d.clientWidth,
    wider: [...document.querySelectorAll('main *, header *, footer *, nav *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > d.clientWidth + 1 || r.left < -1) && !e.closest('svg'); }).slice(0, 6).map(e => e.tagName + '.' + e.className),
    firstStoryTitle: t ? { text: t.textContent.slice(0, 60), bottom: Math.round(t.getBoundingClientRect().bottom) } : null,
    picker: !!document.querySelector('.picker') }; })()`);
  await shot(`${width}-${name}-top.png`);
  await shot(`${width}-${name}-full.png`, { x: 0, y: 0, width, height: info.height, scale: 1 });
  report.push({ name, query, ...info, errors: [...new Set(problems)] });
}
console.log(JSON.stringify(report, null, 1));
ws.close();
chrome.kill();
await sleep(300);
rmSync(profile, { recursive: true, force: true });

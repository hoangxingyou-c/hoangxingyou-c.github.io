// Review screenshots through the Chrome DevTools protocol. No dependencies: Node's own WebSocket and fetch.
// Usage: node scripts/capture.mjs [url] [only]   e.g. node scripts/capture.mjs http://127.0.0.1:4340/ 1440-light
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const url = process.argv[2] || 'http://127.0.0.1:4340/?v=full';
const only = process.argv[3] || '';
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'review-shots');
mkdirSync(out, { recursive: true });

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9340;
const profile = mkdtempSync(join(tmpdir(), 'site-shots-'));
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
const requests = new Set();
const problems = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && waiting.has(msg.id)) {
    waiting.get(msg.id)(msg.result ?? msg.error);
    waiting.delete(msg.id);
  } else if (msg.method === 'Network.requestWillBeSent') requests.add(msg.params.request.url);
  else if (msg.method === 'Runtime.exceptionThrown') problems.push(msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text);
  else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') problems.push(msg.params.entry.text);
};
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;
const shot = async (name, clip) => {
  const r = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip, captureBeyondViewport: true } : {}) });
  writeFileSync(join(out, name), Buffer.from(r.data, 'base64'));
};

await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable', 'Log.enable', 'Animation.enable'].map((m) => send(m)));
await send('Animation.setPlaybackRate', { playbackRate: 12 });

const sizes = [[1440, 900], [1024, 768], [360, 740]];
const runs = [];
for (const [w, h] of sizes) {
  runs.push({ w, h, scheme: 'light', reduce: false }, { w, h, scheme: 'dark', reduce: false }, { w, h, scheme: 'light', reduce: true });
}
const report = [];
for (const run of runs) {
  const name = `${run.w}-${run.scheme}${run.reduce ? '-reduced' : ''}`;
  if (only && !name.startsWith(only)) continue;
  await send('Emulation.setDeviceMetricsOverride', { width: run.w, height: run.h, deviceScaleFactor: 1, mobile: run.w < 500 });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: run.scheme }, { name: 'prefers-reduced-motion', value: run.reduce ? 'reduce' : 'no-preference' }] });
  await send('Page.navigate', { url });
  await sleep(1500);
  await evaluate('document.fonts.ready.then(() => true)');
  await sleep(400);
  const info = await evaluate(`(() => { const d = document.documentElement; return {
    height: d.scrollHeight, clientWidth: d.clientWidth, scrollWidth: d.scrollWidth,
    wider: [...document.querySelectorAll('main *, header *, footer *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > d.clientWidth + 1 || r.left < -1) && !e.closest('svg'); }).slice(0, 6).map(e => e.tagName + '.' + e.className),
    h1: document.querySelectorAll('h1').length,
    heroBottom: Math.round(document.getElementById('top').getBoundingClientRect().bottom),
    firstScreen: Math.round(document.querySelector('.actions').getBoundingClientRect().bottom) }; })()`);
  let i = 0;
  for (let y = 0; y < info.height - run.h * 0.3; y += Math.round(run.h * 0.92)) {
    await evaluate(`window.scrollTo({ top: ${y}, behavior: 'instant' }), true`);
    await sleep(run.reduce ? 150 : 420);
    await shot(`${name}-${String(i++).padStart(2, '0')}.png`);
  }
  await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' }), true`);
  await sleep(250);
  await shot(`${name}-full.png`, { x: 0, y: 0, width: run.w, height: info.height, scale: run.w > 500 ? 0.5 : 1 });
  // Close-ups: each figure and each later section, clipped from the page after everything has been seen.
  const boxes = await evaluate(`[...document.querySelectorAll('.fig, #practice, #path, #now, #contact')].map((e, n) => { const r = e.getBoundingClientRect(); return { id: e.id || 'fig' + n, x: 0, y: Math.max(0, Math.round(r.top + scrollY) - 20), h: Math.round(r.height) + (e.id === 'contact' ? 160 : 40) }; })`);
  for (const b of boxes) await shot(`${name}-clip-${b.id}.png`, { x: 0, y: b.y, width: run.w, height: Math.min(b.h, 1500), scale: 1 });
  report.push({ name, slices: i, ...info, overflow: info.scrollWidth > info.clientWidth });
}
const base = new URL(url).origin;
const external = [...requests].filter((u) => !u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('about:'));
const summary = { url, runs: report, requests: requests.size, externalRequests: external, pageErrors: [...new Set(problems)] };
writeFileSync(join(out, 'summary.json'), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 1));
ws.close();
chrome.kill();
await sleep(300);
rmSync(profile, { recursive: true, force: true });

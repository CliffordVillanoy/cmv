// Exports PNG frames from mockups/ with headless Chrome over CDP. No dependencies, Node 22+.
// Run: node export.mjs   (from docs/design/UX-002). Output: png/
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = path.join(here, 'png');
fs.mkdirSync(OUT, { recursive: true });
const page = f => pathToFileURL(path.join(here, 'mockups', f)).href;

const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'cmv-cap-'));
const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9334', `--user-data-dir=${prof}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 2500));
const tab = (await (await fetch('http://127.0.0.1:9334/json')).json()).find(t => t.type === 'page');
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(r => (ws.onopen = r));
let id = 0; const pend = {};
ws.onmessage = e => { const m = JSON.parse(e.data); pend[m.id]?.(m); };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.result.value;
const wait = ms => new Promise(r => setTimeout(r, ms));

async function open(url, width) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
  await send('Page.navigate', { url });
  await wait(1500);
  await evalJs('document.fonts.ready.then(() => true)');
  const h = await evalJs('document.documentElement.scrollHeight');
  await send('Emulation.setDeviceMetricsOverride', { width, height: h, deviceScaleFactor: 1, mobile: width < 500 });
  await wait(300);
  return { h, overflow: await evalJs('document.documentElement.scrollWidth') - width };
}
async function save(name, clip) {
  const r = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 }, captureBeyondViewport: true } : {}) });
  fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.result.data, 'base64'));
}
const sections = { nav: '.nav', hero: '#top', role: '#role', projects: '#projects', about: '#about', contact: '#contact', footer: '.footer' };
const log = [];

for (const theme of ['light', 'dark']) {
  for (const width of [1440, 768, 375]) {
    const { h, overflow } = await open(`${page('index.html')}?theme=${theme}&static=1`, width);
    log.push(`${width} ${theme} height ${h} overflow ${overflow}`);
    await save(`${width}-${theme}-full`);
    for (const [name, sel] of Object.entries(sections)) {
      const r = await evalJs(`(() => { const b = document.querySelector('${sel}').getBoundingClientRect(); return { x: 0, y: b.top + scrollY, width: innerWidth, height: b.height }; })()`);
      await save(`${width}-${theme}-${name}`, r);
    }
  }
  await open(`${page('index.html')}?theme=${theme}&static=1&menu=open`, 375);
  await save(`375-${theme}-menu-open`, { x: 0, y: 0, width: 375, height: 320 });
  await open(`${page('index.html')}?theme=${theme}&static=1&graph=empty&counter=hidden`, 1440);
  const gp = await evalJs(`(() => { const b = document.querySelector('.graph').getBoundingClientRect(); const f = document.querySelector('.footer').getBoundingClientRect(); return [{ x: 0, y: b.top + scrollY - 24, width: innerWidth, height: b.height + 48 }, { x: 0, y: f.top + scrollY, width: innerWidth, height: f.height }]; })()`);
  await save(`1440-${theme}-graph-empty`, gp[0]);
  await save(`1440-${theme}-footer-counter-hidden`, gp[1]);
  const s = await open(`${page('states.html')}?theme=${theme}`, 1440);
  log.push(`states ${theme} height ${s.h} overflow ${s.overflow}`);
  await save(`states-${theme}`);
  const sm = await open(`${page('states.html')}?theme=${theme}`, 375);
  log.push(`states-375 ${theme} overflow ${sm.overflow}`);
  await save(`states-375-${theme}`);
  for (const width of [1440, 375]) {
    const r = await open(`${page('projects-ideas.html')}?theme=${theme}`, width);
    log.push(`projects-ideas ${width} ${theme} overflow ${r.overflow}`);
    await save(`projects-ideas-${width}-${theme}`);
  }
  for (const width of [1440, 375]) {
    const r = await open(`${page('projects-refined.html')}?theme=${theme}`, width);
    log.push(`projects-refined ${width} ${theme} overflow ${r.overflow}`);
    await save(`projects-refined-${width}-${theme}`);
  }
  for (const width of [1440, 375]) {
    for (const [name, qs] of [['portfolio', 'mode=portfolio'], ['front', 'mode=business'], ['back', 'mode=business&side=back']]) {
      const r = await open(`${page('business-card.html')}?theme=${theme}&static=1&${qs}`, width);
      log.push(`business-card ${name} ${width} ${theme} overflow ${r.overflow}`);
      await save(`business-card-${name}-${width}-${theme}`);
    }
  }
}
console.log(log.join('\n'));
proc.kill();
process.exit(0);

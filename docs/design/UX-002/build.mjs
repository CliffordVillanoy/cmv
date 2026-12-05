// Builds mockups/ and prototype/ HTML from src/ templates, inlining SVG icons from the repo-level assets/icons (D:Project AgentPortfoliossets).
// Run: node build.mjs   (from docs/design/UX-002). No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const read = p => fs.readFileSync(path.join(here, p), 'utf8');

const strip = svg => svg.replace(/<!--[\s\S]*?-->/g, '').replace(/<title>[\s\S]*?<\/title>/g, '').replace(/\s+/g, ' ').trim();
function icon(name, cls = '') {
  let svg = strip(read(`../../../assets/icons/ui/${name}.svg`));
  const brand = !svg.includes('stroke="currentColor"'); // Simple Icons are filled
  svg = svg.replace(/<svg[^>]*>/, brand
    ? `<svg class="icon icon-fill ${cls}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" fill="currentColor">`
    : `<svg class="icon ${cls}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">`);
  return svg;
}
// Lucide and Simple Icons both ship no LinkedIn mark, so this is an authored glyph in the Lucide stroke style.
const linkedin = `<svg class="icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M12 13a2.5 2.5 0 0 1 5 0v3"/></svg>`;

// Colored tech-stack logos. Black brand parts follow the theme text color so they stay visible in dark mode.
function tech(name) {
  let svg = strip(read(`../../../assets/icons/tech/${name}.svg`)).replace(/fill="#(?:000|161614)"/g, 'fill="var(--color-text)"');
  return svg.replace('<svg ', '<svg class="tech-icon" aria-hidden="true" focusable="false" ');
}

// Certification provider logos. Dark brand parts follow the theme text color (readable in dark mode).
function prov(name) {
  const svg = strip(read(`../../../assets/icons/providers/${name}.svg`)).replace(/fill="#(?:181818|173361|252f3e|000|161614)"/gi, 'fill="var(--color-text)"');
  return svg.replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
}

const proto = `
<div id="proto" style="position:fixed;left:12px;bottom:12px;z-index:30;background:var(--color-surface);border:1px solid var(--color-border);border-radius:12px;padding:8px;box-shadow:var(--shadow-md);display:flex;gap:6px;flex-wrap:wrap;max-width:calc(100vw - 24px);font:600 12px/1 var(--font-sans)">
  <span style="align-self:center;color:var(--color-muted);padding:0 6px">Prototype only</span>
  <button class="btn" type="button" id="p-motion" aria-pressed="false" style="min-height:36px;padding-inline:12px;font-size:12px">Reduce motion: off</button>
  <button class="btn" type="button" id="p-counter" aria-pressed="false" style="min-height:36px;padding-inline:12px;font-size:12px">Counter: live</button>
  <button class="btn" type="button" id="p-graph" aria-pressed="false" style="min-height:36px;padding-inline:12px;font-size:12px">Graph: data</button>
</div>
<script>
(() => {
  const on = (id, fn) => document.getElementById(id).addEventListener('click', e => fn(e.currentTarget));
  let m = false, c = false, g = false;
  on('p-motion', b => { m = !m; cmvSetMotion(!m); b.textContent = 'Reduce motion: ' + (m ? 'on' : 'off'); b.setAttribute('aria-pressed', m); });
  on('p-counter', b => { c = !c; cmvCounter(c ? 'hidden' : 'live'); b.textContent = 'Counter: ' + (c ? 'hidden' : 'live'); b.setAttribute('aria-pressed', c); });
  on('p-graph', b => { g = !g; cmvGraphEmpty(g); b.textContent = 'Graph: ' + (g ? 'empty' : 'data'); b.setAttribute('aria-pressed', g); });
})();
</script>`;

function render(tpl, withProto) {
  return tpl
    .replace(/\{\{icon:([\w-]+)(?:\|([\w-]+))?\}\}/g, (_, n, c) => icon(n, c))
    .replace(/\{\{fill:([\w-]+)\}\}/g, (_, n) => icon(n))
    .replace(/\{\{tech:([\w-]+)\}\}/g, (_, n) => tech(n))
    .replace(/\{\{prov:([\w-]+)\}\}/g, (_, n) => prov(n))
    .replace(/\{\{img:([\w-]+)\}\}/g, (_, n) => { const dir = path.join(here, '../../../assets/images'); const ext = ['webp', 'png', 'jpg'].find(x => fs.existsSync(path.join(dir, `${n}.${x}`))); return `data:image/${ext === 'jpg' ? 'jpeg' : ext};base64,${fs.readFileSync(path.join(dir, `${n}.${ext}`)).toString('base64')}`; })
    .replace('{{linkedin}}', linkedin)
    .replace('{{proto}}', withProto ? proto : '');
}
fs.mkdirSync(path.join(here, 'mockups'), { recursive: true });
fs.mkdirSync(path.join(here, 'prototype'), { recursive: true });
fs.writeFileSync(path.join(here, 'mockups/index.html'), render(read('src/page.html'), false));
fs.writeFileSync(path.join(here, 'prototype/index.html'), render(read('src/page.html'), false));
fs.writeFileSync(path.join(here, 'mockups/states.html'), render(read('src/states.html'), false));
fs.writeFileSync(path.join(here, 'mockups/projects-refined.html'), render(read('src/projects-refined.html'), false));
fs.writeFileSync(path.join(here, 'mockups/projects-ideas.html'), render(read('src/projects-ideas.html'), false));
fs.writeFileSync(path.join(here, 'mockups/business-card.html'), render(read('src/business-card.html'), false));
console.log('built mockups/index.html, mockups/states.html, prototype/index.html');

// Self-contained single file (CSS, fonts as data URIs, JS inlined) for viewers that block linked files.
function inlineAll(html) {
  const css = f => {
    let c = read(f);
    c = c.replace(/url\("(assets\/fonts\/[^"]+)"\)/g, (_, p) => `url("data:font/woff2;base64,${fs.readFileSync(path.join(here, p)).toString('base64')}")`);
    return `<style>${c}</style>`;
  };
  return html
    .replace(/<link rel="stylesheet" href="\.\.\/([\w.-]+)">/g, (_, f) => css(f))
    .replace('<script src="../site.js"></script>', () => `<script>${read('site.js')}</script>`);
}
fs.mkdirSync(path.join(here, 'preview'), { recursive: true });
fs.writeFileSync(path.join(here, 'preview/UX-002-high-fidelity.html'), inlineAll(render(read('src/page.html'), false)));
fs.writeFileSync(path.join(here, 'preview/UX-002-projects-refined.html'), inlineAll(render(read('src/projects-refined.html'), false)));
fs.writeFileSync(path.join(here, 'preview/UX-002-projects-ideas.html'), inlineAll(render(read('src/projects-ideas.html'), false)));
fs.writeFileSync(path.join(here, 'preview/UX-002-business-card.html'), inlineAll(render(read('src/business-card.html'), false)));
console.log('built preview/UX-002-high-fidelity.html (single file)');

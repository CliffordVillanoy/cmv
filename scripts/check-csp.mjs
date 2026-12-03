// Fails if an inline <script> in dist/index.html has no matching 'sha256-...' in the CSP.
// Checks the meta CSP in index.html (what GitHub Pages enforces) and dist/_headers when present (Cloudflare).
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
const policies = { 'index.html meta CSP': html };
if (existsSync('dist/_headers')) policies['_headers'] = readFileSync('dist/_headers', 'utf8');

// shortcut: regex scan, fine for one static index.html; use an HTML parser if the page grows.
const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
const hashes = inline.map((body) => `sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}`);

let failed = false;
for (const [name, text] of Object.entries(policies)) {
  for (const h of hashes.filter((h) => !text.includes(`'${h}'`))) {
    console.error(`CSP: ${name} has no allowed hash for an inline script. Add: '${h}'`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log(`CSP ok: ${inline.length} inline script(s) allowed in ${Object.keys(policies).join(' and ')}.`);

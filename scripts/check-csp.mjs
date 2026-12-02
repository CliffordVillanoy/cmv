// Fails if an inline <script> in dist/index.html has no matching 'sha256-...' in dist/_headers.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
const headers = readFileSync('dist/_headers', 'utf8');

// shortcut: regex scan, fine for one static index.html; use an HTML parser if the page grows.
const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);

const missing = inline
  .map((body) => `sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}`)
  .filter((hash) => !headers.includes(`'${hash}'`));

if (missing.length) {
  console.error(`CSP: no allowed hash in _headers for ${missing.length} inline script(s). Add:`);
  for (const h of missing) console.error(`  '${h}'`);
  process.exit(1);
}
console.log(`CSP ok: ${inline.length} inline script(s) allowed.`);

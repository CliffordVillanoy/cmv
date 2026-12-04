// Build-time snapshot of the contribution graph for GitHub Pages, which has no server to hold the token.
// Writes dist/contributions.json. Never fails the build: without it the page shows its empty state.
import { existsSync, writeFileSync } from 'node:fs';
import { fetchContributions } from '../functions/api/contributions.ts';

const { CONTRIB_TOKEN: token, CONTRIB_LOGIN: login } = process.env;

if (existsSync('dist/contributions.json')) {
  // public/contributions.json is the profile snapshot (includes private contributions, which the API omits).
  console.log('contributions: committed snapshot kept.');
} else if (!token || !login) {
  console.warn('contributions: CONTRIB_TOKEN or CONTRIB_LOGIN missing, skipped.');
} else {
  try {
    const data = await fetchContributions(token, login);
    writeFileSync('dist/contributions.json', JSON.stringify(data));
    console.log(`contributions: wrote ${data.total} contributions.`);
  } catch {
    // Error text is dropped on purpose: it must never carry token detail into CI logs.
    console.warn('contributions: GitHub request failed, skipped.');
  }
}

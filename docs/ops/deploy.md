# Deploy runbook

Interim hosting: **GitHub Pages** (Cloudflare Pages cannot be created on this account, see `DEV-006-plan.md`). Site URL: `https://cliffordvillanoy.github.io/cmv/`.

## Tooling rule (D-28, D-29)

No global installs and no `wrangler`. npm cache lives in `.npm-cache` via the project `.npmrc`. Downloads go to `downloads/`.

## How deploys happen

- Open a PR into `main`. `CI` runs (lint, typecheck, test, build, CSP check, audit). `main` only accepts the PR when `ci` is green.
- On merge, `.github/workflows/pages.yml` builds and deploys `dist` to GitHub Pages.
- The same workflow also runs on demand (Actions, Run workflow). There is no schedule: the contribution graph is a static snapshot, `public/contributions.json` (D-38), refreshed by hand.
- There are no PR preview URLs on GitHub Pages. Check a change locally (`npm run build`, then serve `dist/`) or after merge.

## One-time setup

Repo Settings, Pages, Source: **GitHub Actions** (done through the API by Dev Ops). No secrets or variables are needed. The old `CONTRIB_TOKEN` secret and `CONTRIB_LOGIN` variable are unused since D-38 and are no longer read by the workflow; delete them in repo settings and revoke the token.

## Roll back

GitHub Pages has no one-click rollback. Use either:

- Revert the bad merge (a revert PR into `main`), which redeploys the previous code; or
- Actions, open the last good "Deploy to GitHub Pages" run, Re-run all jobs. This rebuilds that commit.

## When a deploy fails

- CI red: the PR cannot merge. Open the Actions log, fix, push.
- Pages deploy red on `main`: the previous site keeps serving. Read the run log, fix forward or revert.
- Graph shows "Contribution data is unavailable": `contributions.json` is missing from `dist` or malformed. Check `public/contributions.json`.
- CSP error in the browser console after a change to the inline script in `index.html`: run `node scripts/check-csp.mjs` after `npm run build` and update the hash in the meta tag in `index.html` (and in `public/_headers`).

## Known gaps on GitHub Pages

- No custom response headers: the CSP is a `<meta>` tag. `frame-ancestors` (clickjacking), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and cache headers are not sent. `public/_headers` is ignored here and kept for Cloudflare.
- The graph is a static snapshot of the profile calendar and goes stale until someone regenerates `public/contributions.json`.
- Repo and site are public. No secrets live in the repo.

## Checks after a production deploy

```powershell
curl.exe -s https://cliffordvillanoy.github.io/cmv/contributions.json
```

Expect JSON with `total`, `weeks`, `fetchedAt`. Then open the site and check the graph and a theme toggle.

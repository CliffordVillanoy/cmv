# Deploy runbook

Interim hosting: **GitHub Pages** (Cloudflare Pages cannot be created on this account, see `DEV-006-plan.md`). Site URL: `https://cliffordvillanoy.github.io/cmv/`.

## Tooling rule (D-28, D-29)

No global installs and no `wrangler`. npm cache lives in `.npm-cache` via the project `.npmrc`. Downloads go to `downloads/`.

## How deploys happen

- Open a PR into `main`. `CI` runs (lint, typecheck, test, build, CSP check, audit). `main` only accepts the PR when `ci` is green.
- On merge, `.github/workflows/pages.yml` builds, writes `dist/contributions.json` from the GitHub API, and deploys `dist` to GitHub Pages.
- The same workflow also runs twice a week, Monday and Thursday (`schedule`) to refresh the contribution graph, and on demand (Actions, Run workflow).
- There are no PR preview URLs on GitHub Pages. Check a change locally (`npm run build`, then serve `dist/`) or after merge.

## One-time setup

1. Repo Settings, Pages, Source: **GitHub Actions** (done through the API by Dev Ops).
2. Repo Settings, Secrets and variables, Actions:
   - Variable `CONTRIB_LOGIN` = `cliffordvillanoy`.
   - Secret `CONTRIB_TOKEN` = the fine-grained token (`cmv-contributions`, public repositories, no permissions; expires 2027-03-03). The `GITHUB_` prefix is reserved by GitHub, so these names differ from the Cloudflare ones.

## Rotate the GitHub token

Do this before the token expires, or at once if it may have leaked.

1. GitHub, Settings, Developer settings, fine-grained tokens: create a new token (same settings, new expiry).
2. Repo Settings, Secrets and variables, Actions, edit `CONTRIB_TOKEN`, paste the new value.
3. Actions, Deploy to GitHub Pages, Run workflow. Check the log line `contributions: wrote <n> contributions.` and the graph on the site.
4. Revoke the old token. Put the new expiry date in your calendar.

Never paste the token into chat, an issue, a commit, or a workflow file. The token is only readable by workflow runs on `main` (secrets are not given to PRs from forks).

## Roll back

GitHub Pages has no one-click rollback. Use either:

- Revert the bad merge (a revert PR into `main`), which redeploys the previous code; or
- Actions, open the last good "Deploy to GitHub Pages" run, Re-run all jobs. This rebuilds that commit with a fresh snapshot.

## When a deploy fails

- CI red: the PR cannot merge. Open the Actions log, fix, push.
- Pages deploy red on `main`: the previous site keeps serving. Read the run log, fix forward or revert.
- Graph shows "Contribution data is unavailable": the snapshot was skipped (secret missing, expired or revoked, or GitHub failed). Check the `contributions:` line in the last deploy log, then rotate the token. The site is otherwise fine.
- CSP error in the browser console after a change to the inline script in `index.html`: run `node scripts/check-csp.mjs` after `npm run build` and update the hash in the meta tag in `index.html` (and in `public/_headers`).

## Known gaps on GitHub Pages

- No custom response headers: the CSP is a `<meta>` tag. `frame-ancestors` (clickjacking), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and cache headers are not sent. `public/_headers` is ignored here and kept for Cloudflare.
- The graph is a snapshot, up to 3 to 4 days old (use Run workflow for an earlier refresh). Contribution totals include private contributions only if the token allows it.
- Repo and site are public. No secrets live in the repo.

## Checks after a production deploy

```powershell
curl.exe -s https://cliffordvillanoy.github.io/cmv/contributions.json
```

Expect JSON with `total`, `weeks`, `fetchedAt`. Then open the site and check the graph and a theme toggle.

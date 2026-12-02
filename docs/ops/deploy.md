# Deploy runbook

Draft (DEV-006). Fill in real names and URLs after the repo and Pages project exist. See `DEV-006-plan.md` for the reasons behind each choice.

## Tooling rule (D-28)

No global installs. `wrangler` runs through `npx` from the project-local dev dependency (added by DEV-004). npm cache lives in `.npm-cache` via the project `.npmrc`. Downloads go to `downloads/`.

## How deploys happen

- Open a PR into `main`. GitHub Actions runs `ci` (lint, typecheck, test, build, CSP check, audit). Cloudflare builds a preview at a unique `*.pages.dev` URL.
- Merge to `main` (only possible when `ci` is green). Cloudflare builds and publishes production.
- Build settings: `npm run build`, output `dist`, Node from `.node-version`.

## Rotate the GitHub token

Do this before the token expires, or at once if it may have leaked.

1. GitHub, Settings, Developer settings, fine-grained tokens: create a new token (same name, no repository permissions, new expiry). Revoke the old one after step 4.
2. Set the new value as the secret, for production and preview:
   ```powershell
   npx wrangler pages secret put GITHUB_TOKEN --project-name <project>
   ```
   Paste the token at the prompt. For preview add `--env preview`. Or use the dashboard: Workers & Pages, project, Settings, Variables and Secrets.
3. Redeploy so the Function sees it (secrets apply to the next deployment): retry the latest deployment or push a commit.
4. Check `https://<project>.pages.dev/api/contributions` returns JSON with a `total`, then revoke the old token.
5. Put the new expiry date in your calendar.

Never paste the token into chat, an issue, a commit, or CI config.

## Roll back

Fast path (dashboard): Workers & Pages, project, Deployments, three-dot menu on the last good production deployment, Rollback to this deployment, confirm.

- Only successful production deployments still kept can be targets (kept 30 days, newest 100). Preview deployments cannot.
- Rollback changes the served build, not Git. After rolling back, fix forward on a branch (or `git revert` the bad merge) so the next merge does not redeploy the bug.
- Secrets are not rolled back; they stay as set.

## When a deploy fails

- CI red: the PR cannot merge. Open the Actions log, fix, push.
- Cloudflare build red on `main`: production keeps serving the previous deploy. Read the build log in the dashboard, fix forward or revert the merge.
- `/api/contributions` returns 503: token missing, expired or revoked. The page shows its empty graph state; the site is otherwise fine. Rotate the token (above).
- CSP error in the browser console after a change to `index.html`: run `node scripts/check-csp.mjs` on `dist/` and update the hash in `public/_headers`.

## Checks after a production deploy

```powershell
curl.exe -sI https://<project>.pages.dev/
curl.exe -s https://<project>.pages.dev/api/contributions
```

Expect: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` on the page; `Cache-Control: no-cache` on `/`; `immutable` on `/assets/*`; JSON with `total`, `weeks`, `fetchedAt` from the API.

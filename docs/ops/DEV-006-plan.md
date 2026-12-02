# DEV-006 plan: GitHub repo, Cloudflare Pages, CI, secrets

Status: draft for user review (2026-12-03). Nothing below has been created on GitHub or Cloudflare yet.

**HOLD (user, 2026-12-03, relayed by PM): "for the repo wait for it not now".** No GitHub repo, branch protection, Cloudflare Git link, repo-tied secrets or push until Planning gives the go. Local drafts only. Repo visibility question is not to be asked until then.

## Decision: deploy method

**Cloudflare Pages Git integration**, not GitHub Actions + `wrangler pages deploy`.

| | Git integration (chosen) | Actions + wrangler |
|---|---|---|
| PR preview URLs | Built in | Must script |
| Cloudflare credentials in GitHub | None | Needs a Pages-scoped API token as a GitHub secret |
| Secrets | Only in Cloudflare | Cloudflare + GitHub |
| CI gates deploy | Not directly; branch protection does (see below) | Yes, in one workflow |
| Rollback | Dashboard, one click | Same |

Why: fewer secrets, less code, previews for free. The gap (Cloudflare builds in parallel with CI) is closed by branch protection: `main` only accepts a PR whose `ci` check passed, so a failing commit never reaches `main` and never reaches production. Revisit if we need deploys gated by tests that cannot run in the PR.

Limits found in the Cloudflare docs (checked 2026-12-03):
- `_headers` is **not applied to Pages Function responses**. `functions/api/contributions.ts` must set `Content-Type`, `Cache-Control` and `X-Content-Type-Options: nosniff` itself (DEV-004).
- `_headers`: max 100 rules, 2000 chars per line. Matching rules merge, so Cache-Control rules are kept disjoint.
- PR previews only for PRs from branches in the same repo. Preview URLs are public by default.
- Node: pinned by `.node-version` (Pages build v3 ignores `engines`). Set to `22`; confirm on first build.
- Rollback: dashboard only, to any successful production deploy still kept (30 days, newest 100 kept).

## GitHub repo plan (needs user OK before creation)

- Name: `portfolio`, owner `CliffordVillanoy`. Existing repos checked: no name clash.
- Visibility: **public recommended** (it is the portfolio; the repo is part of the showcase; free CI minutes). Nothing secret lives in it. Open question for the user.
- Branch `main`, protected: require PR, require status check `ci`, require branch up to date, no force-push, no deletion. Solo owner, so 0 required approvals (1 would block self-merge). Do not enforce for admins is a choice; recommend enforcing.
- Account 2FA on GitHub and Cloudflare: user confirms.
- First push only after DEV-001 lands, with `.gitignore` already covering `node_modules`, `dist`, `downloads/`, `.wrangler`, `.dev.vars`, `.env*`.

## Cloudflare Pages plan (needs user OK before creation)

- Project `portfolio` (URL becomes `portfolio.pages.dev` if free; name choice is the user's).
- Git integration to the GitHub repo, production branch `main`.
- Build command `npm run build`, output `dist`, root `/`. `functions/` at repo root deploys with it.
- Env (production and preview): `GITHUB_LOGIN=cliffordvillanoy` plain variable; `GITHUB_TOKEN` encrypted secret.
- Preview: enable the access policy only if previews should be private; default public.

## Token plan (open question for the user)

- Owner: the user's own GitHub account (`cliffordvillanoy`). Private contributions only appear in the calendar for the token owner's own data, and only if "Include private contributions on my profile" is on (Profile settings).
- Type: fine-grained PAT, resource owner = user, **no repository permissions**, expiry 90 days (user's choice up to 1 year), name `portfolio-contributions`. Contribution calendar needs no scopes beyond a valid token; if GraphQL returns only public data, a classic PAT with `read:user` is the fallback. Test with a real token and record which total appears (826 private vs 632 public).
- Only the user creates and pastes it. I never see it. Store with `wrangler pages secret put GITHUB_TOKEN` or the dashboard.

## Order of work

1. [done] Drafts that need no app: CI workflow, `_headers`, CSP hash check, Dependabot, `.node-version`, runbook.
2. User answers open questions (visibility, project name, token owner/expiry).
3. After DEV-001 lands: run the CI steps locally, run `node scripts/check-csp.mjs` on a real `dist/`, fix the CSP hash, check `style-src 'self'` against the real UI (Radix may need `'unsafe-inline'` or a nonce; decide with evidence).
4. With user OK: create repo, push, branch protection, Pages project, secrets.
5. Verify on the live URL: headers, cache, `/api/contributions`, preview deploy, rollback drill.
6. Stop for review.

## Notes for other tickets

- DEV-001: provide `npm run lint`, `typecheck`, `test`, `build`; keep the inline theme script static; put `_headers` in `public/` so Vite copies it to `dist/`; do not remove `.node-version`.
- DEV-004: Function sets its own response headers; no `_headers` coverage.

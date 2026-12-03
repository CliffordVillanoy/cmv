# Cloudflare Pages Deploy, CI and Secrets

## 1. Ticket Information

- **Ticket ID:** DEV-006
- **Ticket Name:** Cloudflare Pages deploy, GitHub repo, CI and secrets
- **Type:** Feature
- **Priority:** High
- **Status:** In Review. Amended 2026-12-03: deployed to GitHub Pages as an interim host (D-31 to D-33) because Cloudflare Pages cannot be created on this account. Live: https://cliffordvillanoy.github.io/cmv/. Cloudflare-specific scope (Pages project, Pages Function secret, `_headers`, previews) is deferred to a later ticket. Details: `docs/ops/deploy.md`, `docs/ops/DEV-006-plan.md`.
- **Dependencies:** DEV-001 (buildable app). DEV-004 needs the `GITHUB_TOKEN` secret from this ticket. Decisions D-01, D-21, D-22. Owner: Project Dev Ops chat.

## 2. Purpose

The site must go live on Cloudflare Pages with every change checked before it ships, and the GitHub token for the graph must live only as a Cloudflare secret.

## 3. Goal

Pushing to `main` on GitHub runs CI (lint, type-check, test, build) and deploys to the `*.pages.dev` site; pull requests get preview deploys; `/api/contributions` works in production with the token stored as an encrypted secret.

## 4. Scope

### In Scope

- GitHub repo for `D:\Project Agent\Portfolio` (visibility per user decision; public recommended earlier). Branch protection on `main`: CI must pass.
- Cloudflare Pages project: build `npm run build`, output `dist`, Node version pinned, `functions/` deployed with the site.
- Secrets: `GITHUB_TOKEN` (encrypted, production and preview), `GITHUB_LOGIN=cliffordvillanoy` (plain variable).
- CI workflow (GitHub Actions): `npm ci`, `lint`, `typecheck`, `test`, `build` on pull requests and `main`.
- Security headers via `public/_headers`: CSP (self only, plus the inline theme script hash), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`.
- Cache headers: long cache for hashed assets and fonts; no cache for `index.html`.
- Dependabot or equivalent for npm and GitHub Actions.
- Deploy runbook in `docs/ops/deploy.md` (how to rotate the token, roll back a deploy).

### Out of Scope

- Custom domain (later ticket, end of 2026, D-02).
- Viewer counter Worker (DEV-005).
- Full security audit (SEC ticket).

## 5. Requirements

### Functional Requirements

- FR-001: Merge to `main` deploys production; each pull request gets a preview URL.
- FR-002: A failing lint, type-check, test or build blocks merge.
- FR-003: `/api/contributions` returns data in production using the stored secret.
- FR-004: Rolling back to a previous deploy is documented and works.

### Non-Functional Requirements

- NFR-001 (Performance): Hashed assets cached 1 year immutable; HTML revalidated.
- NFR-002 (Security): No secret in the repo, CI logs or client bundle. Token is read-only and least privilege, with an expiry and a rotation note. CSP blocks third-party scripts. GitHub Actions pinned to commit SHAs or major versions per Dev Ops policy.
- NFR-003 (Accessibility): Not applicable beyond keeping the site's checks in CI.
- NFR-004 (Maintainability): One workflow file; runbook covers token rotation and rollback.

## 6. Tasks

- [ ] Analyze the DEV-001 build output and `functions/` layout.
- [ ] Identify affected components and dependencies.
- [ ] Create the GitHub repo and branch protection.
- [ ] Create the Cloudflare Pages project and link the repo.
- [ ] Add secrets and variables.
- [ ] Add CI workflow, `_headers` and cache rules.
- [ ] Handle errors and edge cases (missing secret in preview, failed deploy).
- [ ] Verify headers and the API endpoint on the live URL.
- [ ] Write `docs/ops/deploy.md`.
- [ ] Review and validate implementation.

## 7. Technical Considerations (If needed)

- **Architecture:** GitHub to Cloudflare Pages Git integration. No wrangler (D-29): Cloudflare builds `functions/` itself.
- **Affected Files:** `.github/workflows/ci.yml`, `public/_headers`, `docs/ops/deploy.md`.
- **Dependencies:** GitHub Actions, Cloudflare Pages (Git integration). No wrangler (D-29).
- **Constraints:** Free tiers. The token owner and its private-contribution setting are open questions for the user.
- **Error Handling:** Missing secret makes the API return `503` and the graph show its empty state; the deploy itself still succeeds.
- **Security:** Account-level 2FA on GitHub and Cloudflare; Cloudflare API token for CI scoped to Pages only.
- **Backward Compatibility:** Not applicable.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Dev Ops chat:
- `agent-skills:ci-cd-and-automation`
- `agent-skills:shipping-and-launch`
- `agent-skills:security-and-hardening`
- `engineering:deploy-checklist`
- `agent-skills:git-workflow-and-versioning`
- `agent-skills:source-driven-development` (current Cloudflare Pages docs)

## 9. Definition of Done

- [ ] All functional requirements are implemented.
- [ ] All applicable non-functional requirements are satisfied.
- [ ] All acceptance criteria are met.
- [ ] All identified edge cases are handled.
- [ ] All relevant automated tests pass.
- [ ] No unintended regression is introduced.
- [ ] No unresolved critical or high-severity defects remain.
- [ ] Code follows project naming conventions and coding standards.
- [ ] Code is clean, maintainable, scalable, and reusable where appropriate.
- [ ] No unnecessary dependencies or unrelated changes are introduced.
- [ ] Build, linting, and type-checking validations pass.
- [ ] Relevant documentation is updated.
- [ ] Implementation has been reviewed and approved.

## 10. References

- `docs/brief/decisions.md` (D-01, D-02, D-21, D-22)
- `docs/design/UX-002/pm-note.md` (deploy notes)
- Cloudflare Pages: https://developers.cloudflare.com/pages/
- DEV-001, DEV-004

# CMV Portfolio

One-page portfolio. React + Vite + TypeScript, Tailwind CSS v4, shadcn/ui. Static build for Cloudflare Pages.

## Run

```powershell
npm ci
npm run dev        # dev server
npm run build      # type-check, then static site in dist/
npm run preview    # serve dist/
npm run lint
npm run typecheck
npm test
```

## Layout

| Path | What |
|---|---|
| `src/content/site.ts` | All page content, typed. Edit here, not in components. |
| `src/styles/tokens.css` | UX-002 tokens (verbatim) + shadcn variable mapping. Source of truth: `docs/design/UX-002/tokens.css`; a test fails on drift. |
| `src/styles/fonts.css`, `public/fonts/` | Self-hosted Open Sans 400/600/700 (OFL). |
| `src/components/BusinessCard.tsx`, `src/styles/business-card.css` | Business mode card (see below). |
| `src/lib/theme.ts` | Theme resolve/store. `index.html` has the matching pre-paint script. |
| `src/assets/` | Icons and images (copies of repo-level `assets/`, which the UX-002 build script still reads). |
| `docs/` | Specs, decisions, design hand-off. |

## Theme

Dark mode keys on `[data-theme="dark"]` on `<html>`. First visit follows the system; the choice is stored in `localStorage` as `cmv-theme`. Motion tokens go to 0ms under `prefers-reduced-motion` or `data-motion="reduce"`.

## Business mode

The id-card button left of the theme button swaps the page for one business card: front is the hero banner, back is the contact page (LinkedIn only, CTFL badge). Click, Enter or Space flips it; Esc or the back button flips it back; the hidden face is `inert`. State is in `App` only: every load opens the portfolio, nothing is stored, and there is no URL flag. Copy lives in `site.business` and `site.hero`. Phone tilt is a separate follow-up ticket and is not built.

## Adding shadcn components

`npx shadcn@latest add <component>`. Config is in `components.json`.

## Hosting (interim: GitHub Pages)

Cloudflare no longer lets this account create Pages projects, so the site is on GitHub Pages for now (`.github/workflows/pages.yml`). There is no server, so the graph reads a build-time snapshot, `contributions.json`, written by `scripts/fetch-contributions.mjs` from the repo secret `CONTRIB_TOKEN` and repo variable `CONTRIB_LOGIN`, refreshed twice a week (Mon and Thu) or on demand. The Function below is kept for a return to Cloudflare. See `docs/ops/deploy.md`.

## Contribution graph and the Pages Function

The graph reads `GET /api/contributions`, served by `functions/api/contributions.ts` (Cloudflare Pages Function). It calls the GitHub GraphQL API with a token held in the Function's environment, caches the result for 1 hour, and returns `{ total, weeks: [{ days: [{ date, count }] }], fetchedAt }`. The token never reaches the browser. If the token is missing or GitHub fails, the Function returns `503` and the page shows "Contribution data is unavailable right now."

| Variable | Meaning |
|---|---|
| `GITHUB_TOKEN` | Read-only token owned by the profile owner. A token that allows private contributions makes the total include them. |
| `GITHUB_LOGIN` | Profile to read (`cliffordvillanoy`). Fixed by config, never taken from the request. |

- **Production:** set both as Cloudflare Pages secrets (DEV-006).
- **Local:** copy `.dev.vars.example` to `.dev.vars` (gitignored) and run the site through `wrangler pages dev dist`. `npm run dev` has no `/api`, so the graph shows its unavailable state there.
- **Tests:** `npm test` runs the Function against a mocked GitHub response; no token or network needed.

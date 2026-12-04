# Portfolio Decisions Log

Settled decisions from planning. Specs must follow these.

| ID | Decision | Date |
|----|----------|------|
| D-01 | Superseded by D-31 (interim). Was: Hosting: Cloudflare (free `*.pages.dev` subdomain at launch). | 2026-12-02 |
| D-02 | Custom domain: buy around end of 2026; wire up in a later DEV/DevOps ticket. | 2026-12-02 |
| D-03 | Contact section: one line with a LinkedIn link. No Gmail button, no email address, no contact form (changed by UX-002, 2026-12-02). | 2026-12-02 |
| D-04 | No CMS, no database. Content lives in a file in the repo. | 2026-12-02 |
| D-05 | Nav: CMV logo left, links right (Role, Projects, About, Contact); menu button on mobile. | 2026-12-02 |
| D-06 | Superseded by D-21. Was: Astro + plain CSS + TypeScript, static output. | 2026-12-02 |
| D-07 | Certification card: rounded bordered rectangle, centered content: provider logo, cert title, provider name, and a "Verify" button (no icon) opening the verify URL in a new tab. No category tags (changed by UX-002, 2026-12-02). | 2026-12-02 |
| D-08 | Superseded by D-35. Was: Project item: name, status ("Ongoing" or "Coming soon") and description only. No tech chips, no repo or demo links. A project with a link (FlakeLens) links from its name (changed by UX-002, 2026-12-02). | 2026-12-02 |
| D-09 | Superseded by D-32 for data source (interim). Was: GitHub contribution graph at top of Projects. Drawn as own SVG in site palette. Data fetch changed by D-22: Pages Function with a GitHub token secret, cached, instead of a build-time fetch. | 2026-12-02 |
| D-10 | Theme: opens in visitor's system theme; sun/moon toggle in nav; choice remembered in that browser. | 2026-12-02 |
| D-11 | Look and feel: technical, calm, professional; Apple-like UX. | 2026-12-02 |
| D-12 | Parked by D-23 (not on the page). Original intent: live viewer counter ("N viewing now"), real time via WebSocket on a Cloudflare Durable Object. Exception to D-04: the Durable Object holds only live presence, no personal data, no cookies. Known bots skipped. Abuse covered by a SEC ticket. | 2026-12-02 |
| D-13 | Hero: "Beyond the Build." / "Building software. Automating quality." / intro / "Feel free to explore my portfolio or reach out." Portrait on the right. No name, no job title, no buttons (changed by UX-002, 2026-12-02). | 2026-12-02 |
| D-14 | Superseded: no category tags and no filters on certification cards (UX-002, 2026-12-02). | 2026-12-02 |
| D-15 | Provider logos stored in repo as small SVG/PNG files; no hotlinking. | 2026-12-02 |
| D-16 | Page order: Hero, Role, Projects, About, Contact, Footer (matches nav). | 2026-12-02 |
| D-18 | Font: Open Sans, self-hosted. | 2026-12-02 |
| D-19 | Palette base: light bg `#FDFDFD` (surface `#F3F5F8`) with navy/blue-gray text and accent; dark bg `#2B2D42` with pure white text `#FFFFFF`. No cream. Final tokens in `docs/design/UX-002/tokens.css` (changed 2026-12-02). | 2026-12-02 |
| D-20 | Design principles source of truth: Figma design basics (https://www.figma.com/resource-library/design-basics/). Reading resource only: no Figma MCP, no Figma files. Wireframes are HTML/PNG in the repo. | 2026-12-02 |
| D-17 | Superseded by D-21 to D-23. Was: Astro static assets served by a Cloudflare Worker that also hosts the Durable Object. | 2026-12-02 |
| D-21 | Superseded by D-31 for hosting only; stack unchanged (interim). Was: Stack: React + shadcn/ui (Tailwind, Radix), Vite static build, deployed on Cloudflare Pages (build `npm run build`, output `dist`). Tokens from `docs/design/UX-002/tokens.css` mapped onto shadcn CSS variables; dark mode on `[data-theme="dark"]`. Lucide icons plus brand SVGs. Replaces D-06. | 2026-12-02 |
| D-22 | Superseded by D-32 while on GitHub Pages (interim). Was: GitHub contribution feed needs a server part: a Cloudflare Pages Function (or Worker) holds a GitHub token as a secret, calls the GraphQL API, caches the result (about 1 hour) and returns daily counts. Token must include private contributions or the site shows the public count. No token in browser code. | 2026-12-02 |
| D-23 | Live viewer counter (D-12, DEV-005) is removed from the page for now. When it returns it needs a Worker with a Durable Object or KV. Styles stay in `components.css`. | 2026-12-02 |
| D-24 | Experience layout updated by D-36. About: one paragraph, no Education block. Experience tech stack shown as logo-only squircle tiles (UX-002, 2026-12-02). | 2026-12-02 |
| D-25 | Public handles: GitHub `cliffordvillanoy`, LinkedIn `clffmv`. | 2026-12-02 |
| D-26 | Content is real (from `docs/design/UX-002/src/page.html`) and lives in one typed content file; DEV-003/DEV-004 port it. Separate DEV-007 content ticket no longer needed. | 2026-12-02 |
| D-27 | GitHub repo creation is on hold until the user says go. Dev Ops drafts CI, headers and runbook locally only. Local `git init` in DEV-001 is fine. | 2026-12-03 |
| D-28 | Storage only inside `D:\Project Agent\Portfolio`; nothing on C: or elsewhere. No global or system installs (apps, tools, SDKs, browsers). Project-local npm packages allowed, with npm cache inside the folder (`.npmrc` `cache=D:\Project Agent\Portfolio\.npm-cache`). Downloads go to `downloads/`. Anything else needs user approval. | 2026-12-03 |
| D-29 | No wrangler anywhere (writes outside the project, conflicts with D-28). Pages Function tested with mocks only; live path verified on a Cloudflare preview deploy once the repo is a go. Decided by user in the Senior Dev chat. | 2026-12-03 |
| D-30 | D-27 lifted: user gave the GitHub repo to the Dev Ops chat directly; DEV-006 repo work is in progress there. | 2026-12-03 |
| D-31 | Hosting (interim): GitHub Pages at https://cliffordvillanoy.github.io/cmv/ from public repo `CliffordVillanoy/cmv` (`main` protected: PR + `ci` check, no force-push, admins included). Reason: this Cloudflare account can no longer create Pages projects (new Git projects go to Workers Builds, which need wrangler, blocked by D-29). Chosen by user via the Dev Ops chat. Stack in D-21 unchanged. Return to Cloudflare is a later ticket. | 2026-12-03 |
| D-32 | Contribution graph data (while on GitHub Pages): build-time snapshot. `scripts/fetch-contributions.mjs` writes `dist/contributions.json` from secret `CONTRIB_TOKEN` and variable `CONTRIB_LOGIN`; scheduled rebuild Mon and Thu 06:17 UTC. Page fetches `./contributions.json`. `functions/api/contributions.ts` kept for a return to Cloudflare. | 2026-12-03 |
| D-33 | Security headers (while on GitHub Pages): CSP as a meta tag in `index.html` with the theme-script hash; `.gitattributes` forces LF so the hash stays stable. Not available on GitHub Pages: `frame-ancestors`, `X-Content-Type-Options`, Referrer-Policy and Permissions-Policy headers, custom cache headers, PR preview deploys, dashboard rollback (rollback = revert PR or new run). | 2026-12-03 |
| D-34 | Superseded by D-37. Was: Graph total: show whatever GitHub's API returns. Today it returns the public count (643) although the signed-in profile shows 835 with private contributions on; likely a GitHub delay, not a code bug. | 2026-12-03 |
| D-35 | Projects: symmetric bento grid (UX-002 rows 58, 61). FlakeLens full width with screenshot `src/assets/images/flakelens.webp`; Cura and one combined Coming soon card (QAEOps, Prodctv) as equal halves below. Each card: name, status, description, 32px logo-only tech tiles (FlakeLens: Playwright, to confirm; Cura: Playwright, TypeScript). FlakeLens whole title row is the link, no arrow icon. No repo or demo links. Approved by user via the UI/UX chat. | 2026-12-04 |
| D-36 | Experience: vertical timeline rail (UX-002 row 60). Filled accent node for the current role, hollow nodes for past roles, no row borders. Copy unchanged. Approved by user via the UI/UX chat. | 2026-12-04 |
| D-37 | Graph total matches the GitHub profile total, including private contributions. GitHub's API returns public only (651, `restrictedContributionsCount` 0), so a hand-set `site.profileTotal` (845 on 2026-12-04) is shown as the total; the squares still come from the API snapshot, so total and squares do not agree. Update `profileTotal` by hand when the profile changes; remove it to fall back to the API count (and once GitHub returns private counts). Commits-only supplement (about 787) rejected by user. Shipped in PR 8 (05b5f12). | 2026-12-04 |

# UX-002 approved: note for Project Planning

**Ready for dev handoff (2026-12-02).** UX-002 unblocks DEV-002, DEV-003, DEV-004 and DEV-005. Start from `handoff.md` (component specs), `tokens.css` and `tokens.md`, and `preview/UX-002-high-fidelity.html` (single-file preview). `changes-from-ux-001.md` explains every departure from UX-001.

Date: 2026-12-02. From: Project UI/UX chat. Status: the user approved UX-002 with all changes so far (`changes-from-ux-001.md`, rows 1 to 63). The ticket is Done. No Project Planning session was running when this was written, so this file is the hand-off.

## Stack decision to record

The user will build with **React and shadcn/ui**. Please add it to `docs/brief/decisions.md` and update DEV-001 to DEV-005.

- shadcn/ui copies components into the repo and uses Tailwind and Radix. It adds no hosted service, so it does not affect deployment.
- `docs/design/UX-002/tokens.css` stays the source of truth. DEV-001 should map its tokens onto shadcn's CSS variables (`--background`, `--foreground`, `--primary`, `--card`, `--border`, `--ring` and so on) in light and dark. The dark set uses `[data-theme="dark"]`, so set Tailwind to `darkMode: ["selector", '[data-theme="dark"]']` or equivalent.
- Fonts stay self-hosted (Open Sans 400/600/700, `assets/fonts/`). Icons: Lucide (already shadcn's default), plus the brand SVGs in `assets/icons/`.

## Can this deploy on Cloudflare? Yes

- A React app built with Vite is a static site. Cloudflare Pages deploys it directly (build command `npm run build`, output `dist`). The user's FlakeLens site already runs on `pages.dev`.
- No server rendering is needed. The page is one scroll page with hash navigation.
- Two features need a small server part. Cloudflare covers both:
  1. **GitHub contribution graph.** Reading private contributions needs a GitHub token. Never put the token in browser code. Use a Pages Function (a Worker) that holds the token as a secret, calls GitHub's GraphQL API, caches the result (for example one hour) and returns daily counts. The public page shows 632 and the signed-in profile shows 826, so the token must be allowed to include private contributions, or the site shows the public number.
  2. **Live viewer counter (DEV-005).** Removed from the page for now. When it returns, a Worker with a Durable Object or KV can count active visitors. The styles are kept in `components.css`.
- Cloudflare is free for this scale, but confirm the limits when DEV-005 is scoped.

## Spec changes that need Project Planning

| Item | What changed | Why |
|---|---|---|
| D-19 and UX-001 NFR-001 | Light bg `#FDFDFD`, light surface `#F3F5F8`, dark bg `#2B2D42`, dark text pure white `#FFFFFF`. The cream palette is gone | User requests (rows 21, 23, 24) |
| UX-002 FR-004 | Verify button has no external-link icon. Only screen-reader text says it opens in a new tab | User request (row 7) |
| UX-002 FR-005 / D-08 | Projects are a symmetric bento grid: FlakeLens full width with a screenshot (`assets/images/flakelens.webp`), Cura and one Coming soon card (QAEOps, Prodctv) as equal halves. Tiles show Playwright (FlakeLens, to confirm) and Playwright plus TypeScript (Cura). No repo or demo links. FlakeLens links from its name, whole title row clickable, no arrow icon | User requests (rows 33, 58, 61) |
| Verify target size | Verify is 32px tall, below `--target-min` 44px. It passes WCAG 2.2 AA (24px minimum) | User request (rows 29, 30) |
| Nav | No underline for the current section. Current section is accent text only, which is a weak cue (WCAG 1.4.1) | User request (row 34) |
| Contact (FR-009) | One line with a LinkedIn link. No Gmail button and no email address | User request (row 40) |
| Hero | New copy ("Beyond the Build.") and a portrait on the right. No name or job title in the hero | User supplied content (rows 48 to 54) |
| About | One description. No Education block | User request (rows 38 to 42) |
| Footer | "CMV © 2026" centered. No viewer counter | User request (rows 50, 55) |
| Experience | Logo-only squircle tiles, three real entries, shown on a vertical timeline rail (filled node for the current role, hollow for past roles, no row borders) | User supplied content and request (rows 22, 25, 60) |
| Certifications | 12 real entries, centered cards, no category tags. The ASTQB logo is the user's own seal | User supplied content (rows 27 to 31) |
| Tab | Title "CMV" and "CMV \| Role/Projects/About/Contact" by section; icon is the code glyph | User request (row 41) |

## Open items

- Real full name, GitHub and LinkedIn details are set where given (LinkedIn `clffmv`, GitHub `cliffordvillanoy`). The portrait alt text needs the real name or a neutral description.
- Graph data in the mockup is the public daily counts plus a private top-up to total 826. It is an approximation; the real feed replaces it.
- Not tested: screen reader, Lighthouse, 200% and 400% zoom, real-device touch.
- `handoff.md` was updated to match the final page on 2026-12-02. Updated again 2026-12-04 for rows 58 to 61 (Projects bento grid, Experience timeline). Rows 1 to 62 of `changes-from-ux-001.md` explain each change. Dev: the React app in `src/` predates rows 58 to 61. Business mode (row 62) is a proposal; see below.

## Business mode: please draft a dev ticket (2026-12-04, development not started)

The user asked Project Planning to draft the ticket. Do not start development yet. The design is a draft (`changes-from-ux-001.md` row 62, status Proposal). The user has iterated it several times but has not said "approved", so write the ticket as ready for approval.

**What it is.** A second icon button beside the theme button. In business mode the portfolio turns into one centered business card. The front is the hero banner (CMV mark, "Beyond the Build.", "Building software. Automating quality.", portrait). Clicking the card flips it in 3D to the back, which is the contact page (role line "ISTQB CTFL | SQA Engineer", the contact sentence, the ISTQB CTFL badge, `linkedin.com/in/clffmv`). Clicking the back flips it again. The button toggles back to the portfolio. Full spec: `handoff.md`, section "Business mode". Preview: `preview/UX-002-business-card.html`. Frames: `png/business-card-*`.

**Suggested acceptance criteria.**
1. A business button sits left of the theme button, 44px, no border, tooltip on hover and focus, correct label per mode.
2. Business mode hides the wordmark, section links, menu button and all sections; the card is centered in light and dark.
3. The front shows only header, sub header, portrait and the flip icon (no intro, no closing line). The whole card flips on click, Enter and Space.
4. The back matches the front's colors. The whole back flips back on click except the LinkedIn link, which opens in a new tab. Esc and the flip button also flip back.
5. The 3D turn takes 700ms; reduced motion gives a 150ms cross-fade. The hidden face is `inert`; focus moves with the flip.
6. The card is 7:4 on desktop and 3:4 below 760px with no horizontal overflow at 375, 768 and 1440. The CTFL badge is the same size as the front portrait (shared width), both scale with the card, and on portrait phones both sit centered low on the card (portrait 6px lower than the badge).
7. **PARKED (D-41, DEV-009):** phone tilt is not built; the card stays flat. If it resumes, D-40 applies. On portrait phones the card follows the phone's tilt up to 8 degrees (device orientation; iOS permission requested on the business button tap; off with reduced motion, on desktop and in landscape; falls back to flat).
8. Leaving business mode returns to the portfolio at the top with the front face showing.

**Decided (D-39, DEV-008 drafted at `docs/specs/DEV-008-business-mode-card.md`; development waits for the user's go).**
- Every visit opens the portfolio. Business mode is only an option the visitor clicks. No localStorage, no URL flag.
- The card back stays LinkedIn only (D-03).
- The back keeps the ISTQB CTFL badge (`assets/images/istqb-ctfl.png`); Role keeps the ASTQB seal.
- Row 62 in `changes-from-ux-001.md` stays "Proposal" until the user formally approves it.
- Phone tilt is parked (D-41). DEV-008 is live (PR 13).
- Still open: a Playwright check for the flip (keyboard and click) is suggested for SQA.

**Assets to add.** `assets/icons/ui/id-card.svg`, `assets/icons/ui/flip.svg`, `assets/images/istqb-ctfl.png` (all in the repo). `build.mjs` now also reads `.png` and `.jpg` for `{{img:}}`.

**Not verified.** Phone tilt on a real iOS and Android device (only simulated events were tested), flip animation in motion, real-device touch, screen reader, and the 375 back frame after the last color change.

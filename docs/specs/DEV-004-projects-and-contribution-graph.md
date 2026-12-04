# Projects Section and GitHub Contribution Graph

## 1. Ticket Information

- **Ticket ID:** DEV-004
- **Ticket Name:** Projects list and GitHub contribution graph with a Pages Function
- **Type:** Feature
- **Priority:** High
- **Status:** Done (approved by user in the Senior Dev chat 2026-12-03). Amended 2026-12-03: on GitHub Pages the graph reads a build-time snapshot `./contributions.json` (D-31, D-32); FR-002 and FR-004 apply only after a return to Cloudflare.
- **Dependencies:** DEV-001, DEV-002. DEV-006 for the production secret. UX-002 `handoff.md` Projects. Decisions D-08, D-09, D-22, D-25.

## 2. Purpose

Projects show what the user is building, and the contribution graph shows steady activity at a glance. The graph needs live GitHub data, which needs a token, and a token must never reach the browser. A small Cloudflare Pages Function solves this.

## 3. Goal

The Projects section shows the 4 approved project cards and a contribution graph drawn from real GitHub data for `cliffordvillanoy`, fetched through `/api/contributions`, cached about 1 hour, with loading and failure states, matching UX-002 in both themes.

## 4. Scope

### In Scope

- Project cards per spec: name, status ("Ongoing" accent, "Coming soon" muted, plain text), description. FlakeLens name links out (new tab, hidden text). Entries from `src/page.html`.
- Pages Function `functions/api/contributions.ts`:
  - Reads `GITHUB_TOKEN` and `GITHUB_LOGIN` from the environment.
  - Calls GitHub GraphQL `user.contributionsCollection.contributionCalendar` for the last year.
  - Returns JSON `{ total, weeks: [{ days: [{ date, count }] }], fetchedAt }`.
  - Caches the response about 1 hour (Cache API plus `Cache-Control`).
  - On GitHub error or missing token: returns `503` with a JSON error and no stack trace or token detail.
  - Only `GET`; other methods return `405`.
- Graph component per spec: weekday and month labels, 10px cells, gap 3, levels 0 to 4 at thresholds 0, 1 to 2, 3 to 5, 6 to 9, 10+; weeks that fit the container (max 53); tooltip on hover and focus; one tab stop with arrow, Home and End keys; footer row "N contributions in the last year" and legend.
- States: loading (level-0 grid at final size, `aria-busy`), data, empty or failed ("Contribution data is unavailable right now." plus "See activity on GitHub" link).
- No local Functions runner (D-29). `.dev.vars.example` documents the variables; Function covered by mocked tests.

### Out of Scope

- Creating the production token and storing the Cloudflare secret (DEV-006, owned by Dev Ops).
- Build-time fetch (replaced by D-22).
- Viewer counter (DEV-005).

## 5. Requirements

### Functional Requirements

- FR-001: Four project cards render from `src/content/site.ts` in the approved order.
- FR-002 (Cloudflare only, see D-32): `GET /api/contributions` returns the JSON shape in Scope with daily counts for the last year.
- FR-003: The browser never receives the token; the token appears only in the Function's environment. (On GitHub Pages, per D-32: only in the Actions secret `CONTRIB_TOKEN` at build time, never in `dist/`.)
- FR-004 (Cloudflare only, see D-32): Repeat requests within the cache window do not call GitHub again.
- FR-005: The graph renders the weeks that fit, newest on the right, and recomputes on resize.
- FR-006: Tooltip and `aria-label` read "4 contributions on Dec 2", "1 contribution on ...", "0 contributions on ...".
- FR-007: Keyboard: one tab stop (latest day), Left/Right move a week, Up/Down a day, Home/End first and last day.
- FR-008: Total line shows `site.profileTotal` when set (hand-set to the GitHub profile total, D-37), else the API `total`, with `tabular-nums`. The day squares always come from the API data, so they may sum to less than the total.
- FR-009: Loading never shifts layout; failure shows the empty state with the GitHub link to `https://github.com/cliffordvillanoy`.

### Non-Functional Requirements

- NFR-001 (Performance): API response cached about 1 hour; graph renders 371 cells without jank; no layout shift between loading and data.
- NFR-002 (Security): Token is a Cloudflare secret, least privilege (read-only, no repo write). Function responses carry no token, headers or upstream error bodies. Function sets `Cache-Control` and `Content-Type: application/json`. Login is fixed by config, not by a query parameter, so the endpoint cannot be used to query other users.
- NFR-003 (Accessibility): Graph keyboard model and labels per spec; status uses words; empty state is plain text plus a link.
- NFR-004 (Maintainability): Level thresholds and label text in one module; the Function and the client share the response type.

## 6. Tasks

- [ ] Analyze `handoff.md` Projects, `site.js` graph code, `pm-note.md`.
- [ ] Identify affected components and dependencies.
- [ ] Build project cards and port data.
- [ ] Write the Pages Function with caching and error handling.
- [ ] Build the graph component with tooltip, keyboard model and states.
- [ ] Handle errors and edge cases (token missing, GitHub 401/403/5xx, rate limit, empty year, narrow screen, partial first week).
- [ ] Write tests: level thresholds; label pluralization; week fitting math; keyboard navigation; Function returns 503 without token and 405 on POST; Function output shape from a mocked GitHub response.
- [ ] Execute regression testing on DEV-001 to DEV-003.
- [ ] Update `README.md` with local Function setup (`.dev.vars`).
- [ ] Review and validate implementation.

## 7. Technical Considerations (If needed)

- **Architecture:** Static React page fetches `/api/contributions` on mount. The Pages Function lives in `functions/` and deploys with the site.
- **Affected Files:** `functions/api/contributions.ts`, `src/sections/Projects.tsx`, `src/components/{ProjectCard,ContributionGraph}.tsx`, `src/lib/contributions.ts`, `src/types/contributions.ts`, `.dev.vars.example`.
- **Dependencies:** No wrangler (D-29); Function tested with mocks. No GitHub SDK; plain `fetch` to `https://api.github.com/graphql`.
- **Constraints:** GitHub only counts private contributions in the calendar if the token belongs to the user and allows it; confirm with a real token which total appears and record it.
- **Error Handling:** Upstream failures map to `503`; client shows the empty state. Timeouts at about 5 seconds.
- **Security:** Never log the token. `.dev.vars` gitignored; commit `.dev.vars.example` with placeholder values only. SEC ticket to review the endpoint later.
- **Backward Compatibility:** Not applicable.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Senior Dev chat:
- `mattpocock-skills:tdd`: thresholds, labels, keyboard model, Function behavior.
- `agent-skills:api-and-interface-design`: response shape and errors.
- `agent-skills:security-and-hardening`: secret handling and endpoint limits.
- `dataviz`: graph rendering and legend.
- `interaction-design`: tooltip and keyboard behavior.
- `agent-skills:source-driven-development`: current Cloudflare Pages Functions and GitHub GraphQL docs.
- `superpowers:verification-before-completion`.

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

- `docs/design/UX-002/handoff.md` (Projects: contribution graph, item), `site.js`, `pm-note.md`
- `docs/brief/decisions.md` (D-08, D-09, D-22, D-25)
- Cloudflare Pages Functions: https://developers.cloudflare.com/pages/functions/
- GitHub GraphQL `contributionsCollection`: https://docs.github.com/en/graphql/reference/objects#contributionscollection
- Open questions: token owner; private (826) or public (632) total.

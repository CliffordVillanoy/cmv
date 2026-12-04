# Projects Bento Grid and Experience Timeline

## 1. Ticket Information

- **Ticket ID:** DEV-007
- **Ticket Name:** Rebuild Projects as a bento grid and Experience as a timeline rail
- **Type:** Enhancement
- **Priority:** Medium
- **Status:** Done (merged in PR 5, commit 3732d54, 2026-12-04; live visual check by Dev Ops in light and dark at 375, 768 and 1440: no overflow, no console errors; Lighthouse and screen-reader pass not done)
- **Dependencies:** DEV-003 and DEV-004 (Done; this changes their output). UX-002 `changes-from-ux-001.md` rows 58, 60, 61 and updated `handoff.md`. Decisions D-35, D-36. Deploy through the normal PR flow (D-31).

## 2. Purpose

The design changed after DEV-003 and DEV-004 were built. The live site still shows stacked project cards and bordered experience rows. This ticket brings the React app in line with the approved UX-002 design so the live page matches the preview.

## 3. Goal

The live Projects section shows the bento grid (FlakeLens full width with its screenshot, Cura and a combined Coming soon card as equal halves) and the Experience list shows the timeline rail, both matching `docs/design/UX-002/preview/UX-002-high-fidelity.html` in light and dark at 375, 768 and 1440px, with no regression elsewhere.

## 4. Scope

### In Scope

- Content types in `src/content/site.ts`: add optional `tech` (tool ids) and `image` (src, alt, width, height) to projects; group QAEOps and Prodctv into one Coming soon entry with two items.
- Projects (per `handoff.md` "Projects: item"):
  - Grid max width 56rem, two equal columns, gap 24 (`--space-3`); cells `surface`, 1px border, radius 12, padding 32 (`--space-4`), per the approved preview and `components.css`; `--shadow-sm`, no hover effect.
  - Row 1: FlakeLens spans both columns as `5fr 7fr`, text left (name 25 / 600), screenshot right (`src/assets/images/flakelens.webp`, 1px border, radius 8). Below 721px: one column, screenshot first.
  - Row 2: Cura cell and one Coming soon cell with QAEOps and Prodctv split by a 1px divider, rows evenly sized.
  - Status stays right of the title on one row at every width.
  - 32px tech tiles (18px logo, gap 6) under each description: FlakeLens Playwright, Cura Playwright and TypeScript. Reuse `TechTile` with a size variant.
  - FlakeLens: whole title row is the link (stretched `::after` target), new tab with hidden text, hover shifts to accent, no underline, no arrow icon.
- Experience (per `handoff.md` "Role: Experience"): list padded left 32px with a 2px `border` rail at x=7; rows grid `11rem 1fr`, gap 32, padding-block 24, no row borders; 12px node with 4px `bg` ring at the first line; current role filled `accent`, past roles hollow with 2px `muted` ring; below 641px one column, gap 4.
- Update tests that assert the old card and row structure.

### Out of Scope

- Copy changes (none in rows 58 to 61).
- The alternative layouts in `preview/UX-002-projects-ideas.html` (review only).
- Contribution graph behavior (unchanged).
- Confirming FlakeLens's tech stack (open question for the user; ship Playwright only until answered).

## 5. Requirements

### Functional Requirements

- FR-001: Projects renders exactly three cells: FlakeLens (full width), Cura, Coming soon (QAEOps, Prodctv).
- FR-002: FlakeLens shows its screenshot with meaningful `alt` text describing the home screen.
- FR-003: Clicking anywhere on the FlakeLens title row opens the FlakeLens link in a new tab; screen readers hear one link with the new-tab hint.
- FR-004: Tech tiles show logos only, with `title` and screen-reader names.
- FR-005: Experience shows the rail with one filled node (current role) and hollow nodes for the others; the current role is not marked by color alone (it also reads "2024 to present").
- FR-006: Layout switches at 721px (Projects) and 641px (Experience) as specified.

### Non-Functional Requirements

- NFR-001 (Performance): Screenshot served as WebP with explicit width and height (no layout shift) and `loading="lazy"`; Lighthouse mobile performance stays at or above its current score.
- NFR-002 (Security): No new external requests; CSP meta tag (D-33) still passes the `ci` CSP check; no inline style attributes added.
- NFR-003 (Accessibility): Heading order unchanged; focus ring on the FlakeLens link covers the title row; rail and nodes are decorative (`aria-hidden`); reduced motion respected.
- NFR-004 (Maintainability): Reuse `ProjectCard`, `ExperienceRow`, `TechTile`; no duplicate components; all values from tokens.

## 6. Tasks

- [ ] Analyze existing `ProjectCard`, `Projects`, `ExperienceRow`, `TechTile` and their tests against `handoff.md`.
- [ ] Identify affected components and dependencies.
- [ ] Extend content types and data.
- [ ] Implement the bento grid and the timeline rail.
- [ ] Handle errors and edge cases (missing image, long names, one-item Coming soon, narrow screens).
- [ ] Write or update automated tests.
- [ ] Execute regression testing (all sections, both themes, CSP check).
- [ ] Update relevant documentation.
- [ ] Review and validate implementation against the UX-002 preview.

## 7. Technical Considerations (If needed)

- **Architecture:** Same components, new layout and data shape. No new dependencies.
- **Affected Files:** `src/content/site.ts`, `src/components/{ProjectCard,ExperienceRow,TechTile}.tsx`, `src/sections/{Projects,Role}.tsx`, related tests and styles, `src/assets/` (copy `flakelens.webp`).
- **Dependencies:** None new.
- **Constraints:** Storage rule D-28. Changes reach the live site only through a PR to `main` with `ci` green (D-31); merging is done by the Dev Ops chat with the user's OK.
- **Error Handling:** Missing project image: render the text column full width, no broken image.
- **Security:** External link keeps `rel="noopener noreferrer"`.
- **Backward Compatibility:** Contribution graph and other sections unchanged.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Senior Dev chat:
- `agent-skills:frontend-ui-engineering`: layout and components.
- `mattpocock-skills:tdd`: update and add tests first.
- `modern-web-guidance`: CSS grid, stretched link, responsive images.
- `design:accessibility-review`: link target, decorative rail, focus.
- `agent-skills:code-simplification`: keep one component per role.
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

- `docs/design/UX-002/changes-from-ux-001.md` rows 58, 60, 61
- `docs/design/UX-002/handoff.md` (Role: Experience; Projects: item), `components.css`, `preview/UX-002-high-fidelity.html`, `png/`
- `docs/brief/decisions.md` (D-35, D-36, D-28, D-31, D-33)
- DEV-003, DEV-004
- Open question: FlakeLens tech stack (Playwright only?)

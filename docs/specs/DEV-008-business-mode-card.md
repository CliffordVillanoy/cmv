# Business Mode Card

## 1. Ticket Information

- **Ticket ID:** DEV-008
- **Ticket Name:** Business mode: nav toggle and flipping business card
- **Type:** Feature
- **Priority:** Medium
- **Status:** Done. Merged in PR 13 (squash b4e3c8a, 2026-12-05) after the user's own review; Pages run 47480222087 succeeded. Live check by Dev Ops: toggle opens the card, flip shows the back (LinkedIn, ISTQB badge), Esc returns to the front, toggle returns to the portfolio. Not checked: hover and focus states, light theme pass, most FR-008 sizes, Lighthouse, screen reader, real phone. Badge kept as PNG (D-28).
- **Dependencies:** DEV-002 (nav, theme button), DEV-003 (hero content, portrait). UX-002 `handoff.md` section "Business mode", `changes-from-ux-001.md` row 62, `preview/UX-002-business-card.html`, `png/business-card-*`. Decisions D-03, D-10, D-13, D-25, D-31, D-33. Decision for this ticket: D-39.

## 2. Purpose

Some visitors (recruiters, people met in person) want the short version: who the user is and how to reach them. Business mode turns the portfolio into one business card without a second page or route.

## 3. Goal

A second icon button beside the theme button switches the page into business mode: one centered card whose front is the hero banner and whose back is the contact page. Clicking the card flips it in 3D. The same button returns to the portfolio. Matches `preview/UX-002-business-card.html` in light and dark at 375, 768 and 1440px.

## 4. Scope

### In Scope

- **Business button** (per `handoff.md` "Business mode: Button"):
  - In the header, left of the theme button. 44px round target, 20px `id-card` icon, no border, no fill.
  - Default text color; hover and mode-on use accent.
  - Tooltip on hover and keyboard focus, under the button, right aligned: "Business mode" / "Portfolio mode".
  - Accessible name "Switch to business mode" / "Switch to portfolio mode". No `aria-pressed` (same pattern as the theme button).
- **Mode on:**
  - Header keeps only the business and theme buttons, right aligned.
  - Wordmark, section links, menu button, all sections, the graph and the footer are not rendered.
  - One card centered on the page.
- **Card:** width `min(56rem, 100%)` capped by viewport height, ratio 7:4; 3:4 on portrait screens 760px and below. Faces use `surface`, 1px `border`, radius 12, `--shadow-md`. Front and back share colors in both themes.
- **Responsive** (per `handoff.md` "Business mode: Responsive"): both faces share one grid cell, so the card grows taller than its ratio when content needs room (no clipping). Landscape phones keep the wide 7:4 layout at 36rem minimum and may scroll slightly. 380px and below use the smaller type and padding in `handoff.md`.
- **Shared media width:** one `--media-w` on the card sizes both the front portrait and the back badge, so they match.
- **Front (hero banner):**
  - "CMV" mark top left.
  - Header "Beyond the Build." and sub header "Building software. Automating quality." (from `site.ts`, no copy duplication).
  - Portrait (`portrait.webp`) at `--media-w`: 38% column on desktop; on portrait phones centered low on the card, 6px lower than the back badge.
  - Flip icon bottom left, no label.
  - The whole card is one button, label "Flip the card to show contact details".
- **Back (contact page):**
  - Top row: "CMV" mark left, "ISTQB CTFL | SQA Engineer" right.
  - Contact line "For any testing automation related roles, feel free to reach out." with the CTFL badge (`istqb-ctfl.png`, transparent) at `--media-w` to its right; on portrait phones centered low, above the LinkedIn row.
  - Bottom row: LinkedIn logo plus `linkedin.com/in/clffmv` as one plain link, no button styling, no underline on hover, hover turns accent (new tab, hidden new-tab text, `rel="noopener noreferrer"`).
  - Flip button bottom right, label "Flip the card back to the front".
  - Clicking anywhere on the back except the LinkedIn link flips back.
- **Flip:** `rotateY(180deg)` on the card inner, 700ms `--ease`, perspective 1800px, `backface-visibility: hidden`. Reduced motion (media query or `data-motion="reduce"`): 150ms cross-fade, no turn.
- **Keyboard and focus:** Enter or Space on the front button flips. Esc on the back flips back. Focus moves to the control on the new face. The hidden face is `inert`.
- **Leaving business mode:** portfolio returns, scrolled to the top, card reset to the front. Focus stays on the business button.
- **Assets:** copy `assets/icons/ui/id-card.svg`, `assets/icons/ui/flip.svg` and `assets/images/istqb-ctfl.png` into `src/assets/` following the existing icon and image pattern. Convert the badge to WebP if it saves weight without visible loss.
- Tests for the new behavior (see Tasks).

### Out of Scope

- Email, phone, contact form or QR code on the back (D-03 allows LinkedIn only).
- Print, "save contact" or vCard download.
- A separate route, URL flag or remembered mode for the card (D-39).
- Changing the Role section's ASTQB certification card.
- Any change to the approved portfolio layout.
- Phone tilt: removed from the plan by the user (D-41). The card stays flat; the flip is the only motion. Do not ship the preview's `?tilt=1` hook.

## 5. Requirements

### Functional Requirements

- FR-001: The business button renders left of the theme button at every width, with label and tooltip text matching the current mode.
- FR-002: Activating the button in portfolio mode shows only the header buttons and the card; activating it again restores the portfolio at the top.
- FR-003: The front shows only the CMV mark, header, sub header, portrait and flip icon (no intro, no closing line).
- FR-004: Click, Enter or Space on the front flips to the back. Click on the back (outside the LinkedIn link), the back flip button or Esc flips to the front.
- FR-005: The LinkedIn link opens `https://www.linkedin.com/in/clffmv` in a new tab and does not flip the card.
- FR-006: Only the visible face is reachable by keyboard and screen readers (`inert` on the hidden face); focus moves to the new face's control after each flip.
- FR-007: Every page load opens the portfolio. Business mode is only an option the visitor clicks; no storage, no URL flag (D-39).
- FR-008: Card ratio is 7:4 on wide screens and 3:4 on portrait screens 760px and below; the card grows to fit content. No horizontal overflow, nothing outside the card and no overlaps at 320x568, 360x640, 390x844, 430x932, 600x900, 768x1024, 820x1180, 1024x768, 1280x800, 1920x1080, 667x375 and 844x390.
- FR-009: Front portrait and back badge render at the same width at every size.

### Non-Functional Requirements

- NFR-001 (Performance): Badge and portrait have explicit width and height. The card and badge render only in business mode, so the portfolio loads no extra image. No new dependencies. Lighthouse mobile performance on the portfolio stays at or above its current score.
- NFR-002 (Security): No new external requests. CSP meta tag (D-33) still passes the `ci` CSP check; no inline style attributes or new inline scripts. External link keeps `rel="noopener noreferrer"`.
- NFR-003 (Accessibility): WCAG 2.2 AA. Focus ring on every control. Targets 44px or larger. Reduced motion respected. Back text contrast already passes on `surface`; recheck in both themes. Card front button covers the card but its name describes the action, not the content; the front's heading text stays readable to screen readers.
- NFR-004 (Maintainability): Reuse the header icon-button and tooltip pattern (`iconButton`, `ThemeToggle`), `InlineSvg`, `prefersReducedMotion` and existing tokens. One `BusinessCard` component and one mode hook or state in `App`; no duplicated hero copy.

## 6. Tasks

- [ ] Analyze `Header`, `ThemeToggle`, `iconButton`, `Hero`, `App` and `handoff.md` "Business mode".
- [ ] Identify affected components and dependencies.
- [ ] Add assets and the business button with tooltip.
- [ ] Add mode state and hide the portfolio parts in business mode.
- [ ] Build `BusinessCard` (front, back, flip, inert, focus, Esc, reduced motion).
- [ ] Handle errors and edge cases (missing badge image, very narrow screen, rapid repeated clicks, theme switch while flipped, mode switch while flipped, mobile menu open when entering business mode).
- [ ] Write tests: button label per mode; portfolio hidden in business mode; flip on click, Enter, Space; flip back on click, Esc and back button; LinkedIn click does not flip; hidden face `inert`; focus moves; leaving resets to the front.
- [ ] Execute regression testing (nav, theme, all sections, CSP check, both themes).
- [ ] Update relevant documentation (README feature list if present).
- [ ] Review and validate against the preview and `png/business-card-*` frames.

## 7. Technical Considerations (If needed)

- **Architecture:** Client-only state toggled by the header button; no route. In business mode the app renders the header plus `BusinessCard` instead of the sections.
- **Affected Files:** `src/components/header/{Header,ThemeToggle,iconButton}.tsx` (or a new `BusinessToggle.tsx` beside them), `src/App.tsx`, new `src/components/BusinessCard.tsx`, `src/content/site.ts` (back copy, role line), styles, tests, `src/assets/`.
- **Dependencies:** None new.
- **Constraints:** Storage rule D-28. Changes reach the live site only through a PR to `main` with `ci` green (D-31); Dev Ops commits the new design files and merges with the user's OK.
- **Error Handling:** Missing badge: the contact line takes the full width; no broken image.
- **Security:** No user input and no storage (D-39).
- **Backward Compatibility:** Portfolio mode unchanged; default load shows the portfolio.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Senior Dev chat:
- `agent-skills:frontend-ui-engineering`: component and layout.
- `mattpocock-skills:tdd`: tests first for mode, flip, keys and focus.
- `modern-web-guidance`: 3D transforms, `inert`, reduced motion, focus management.
- `interaction-design`: flip feedback, focus after flip.
- `design:accessibility-review`: card button naming, hidden face, Esc.
- `agent-skills:code-simplification`: one component, reuse header patterns.
- `superpowers:verification-before-completion`.

For the Project SQA chat (after build): a Playwright check of the flip by click and keyboard, and a screen-reader pass.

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

- `docs/design/UX-002/handoff.md` (Business mode, Motion table, Microcopy, Accessibility notes)
- `docs/design/UX-002/pm-note.md` (Business mode: suggested acceptance criteria and open decisions)
- `docs/design/UX-002/changes-from-ux-001.md` row 62
- `docs/design/UX-002/preview/UX-002-business-card.html`, `png/business-card-*`
- `docs/brief/decisions.md` (D-03, D-10, D-13, D-25, D-28, D-31, D-33)
- Decisions settled 2026-12-05 (D-39): phone tilt removed from the plan (D-41); always open in portfolio mode; back shows LinkedIn only (D-03); CTFL badge on the card back, Role keeps the ASTQB seal. User gave the go signal 2026-12-05.

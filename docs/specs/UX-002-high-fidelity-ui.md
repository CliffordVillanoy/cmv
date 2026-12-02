# Portfolio High-Fidelity UI Design

## 1. Ticket Information

- **Ticket ID:** UX-002
- **Ticket Name:** Portfolio high-fidelity UI design
- **Type:** Feature
- **Priority:** High
- **Status:** Done (approved by user 2026-12-02, with the changes logged in `docs/design/UX-002/changes-from-ux-001.md`, #1 to #56)
- **Dependencies:** UX-001 (approved wireframes and tokens), `docs/brief/decisions.md` (D-01 to D-20). Blocks DEV-002, DEV-003, DEV-004 and DEV-005.

## 2. Purpose

UX-001 fixes structure and base tokens, but wireframes do not show the finished look. The Senior Dev chat needs exact visuals, final tokens and component specs to build without guessing. This ticket turns the approved wireframes into the final, pixel-level UI for the portfolio.

## 3. Goal

One approved high-fidelity design of the full one-page portfolio, in light and dark mode, at mobile, tablet and desktop widths, with a clickable prototype for key interactions, a final token file and a hand-off document. Done when the user approves it in the Planning chat and the Senior Dev chat can build every section from it alone.

## 4. Scope

### In Scope

- High-fidelity mockups of every section from UX-001, in order: Nav, Hero, Role (Experience and Certifications), Projects (contribution graph and project list), About, Contact, Footer.
- Light and dark mode for every section at mobile 375px, tablet 768px and desktop 1440px.
- Realistic placeholder content (believable lengths, not lorem ipsum) so spacing and wrapping are tested.
- Final visual treatment for:
  - CMV text wordmark in Open Sans (styling only, no new logo).
  - Hero typography and the final hero line (from building to testing, D-13), with two alternatives for the user to pick.
  - Experience timeline (year, role, tech stack chips).
  - Certification card (D-07): provider logo, title, provider name, category tags, Verify button; missing-logo fallback with provider initials.
  - Project item (D-08): name, status tags "Ongoing" and "Coming soon", description.
  - GitHub contribution graph (D-09): 5-level color ramp per theme, month and weekday labels, legend, per-day tooltip, empty state.
  - Contact: one line with a LinkedIn link. No Gmail, no email.
  - Footer with `CMV © 2026` centered. Live counter removed for now (D-23).
  - Theme toggle (sun/moon) and mobile menu (open, closed).
- Every interactive state: default, hover, focus-visible, active, disabled where relevant.
- Clickable prototype covering: nav jump with smooth scroll, active-section highlight, theme switch, mobile menu, card hover, Verify opens new tab, section reveal on scroll, reduced-motion version.
- Final token file and component spec sheet for hand-off.
- Icon set choice for UI and brand icons.

### Out of Scope

- Production code for the site (DEV tickets).
- Real personal content (DEV-007).
- New logo design beyond a styled text wordmark.
- Custom domain, analytics, contact form, CMS.
- Changes to page structure approved in UX-001, unless the user approves them here.

## 5. Requirements

### Functional Requirements

- FR-001: Mockups cover all sections and states listed in Scope, for both themes and all three widths.
- FR-002: Layout matches the approved UX-001 wireframes. Any change is listed in `changes-from-ux-001.md` with the reason.
- FR-003: Hero shows "Beyond the Build.", a sub header, a short intro, a closing line and a portrait on the right. No name or job title, no eyebrow labels, no buttons, no scroll cue.
- FR-004: Certification card Verify button reads "Verify", opens the verify URL in a new tab. It has no icon; screen-reader text says it opens in a new tab. Verify is 32px tall, below the 44px target in NFR-004, and passes WCAG 2.2 AA (24px minimum).
- FR-005: Project cards show name, status and description only. Status tags show text ("Ongoing", "Coming soon"), not color alone. No tech chips, no repo or demo links; FlakeLens links from its name.
- FR-006: Contribution graph shows a legend ("Less" to "More"), month labels, and a tooltip per day (for example "4 contributions on Dec 2").
- FR-007: Viewer counter reads "● N viewing now" and has a defined hidden state for connection failure. Removed from the page for now (D-23); styles kept for DEV-005.
- FR-008: Theme toggle has an accessible label that names the theme it switches to.
- FR-009: Prototype runs every interaction listed in Scope, including a reduced-motion version.
- FR-010: Hand-off spec gives exact sizes, spacing, tokens and states for every component.

### Non-Functional Requirements

- NFR-001 (Palette): Start from UX-001 tokens. Any new or changed color pair must meet WCAG 2.2 AA: text 4.5:1 or above, large text and control boundaries 3:1 or above. Contrast ratios listed in `tokens.md` for every pair.
- NFR-002 (Graph ramp): Each theme has 5 graph levels. Adjacent levels are clearly different, and the highest level meets 3:1 against `bg`. Tooltip text gives the exact count, so color is never the only signal.
- NFR-003 (Typography): Open Sans only, self-hosted (D-18), weights 400, 600, 700. Final type scale and line heights documented per text style.
- NFR-004 (Accessibility): WCAG 2.2 AA. Visible focus ring on every control. Touch targets at least 44x44px, except the Verify button (32px, see FR-004). Heading order h1 to h3 with no skips. All motion has a reduced-motion version.
- NFR-005 (Motion): Calm, Apple-like (D-11). Durations 150 to 400ms, ease-out. No bounce, no parallax. Each animation documented with property, duration, easing and trigger.
- NFR-006 (Style rules): Minimalist with purpose. No eyebrow labels. No em dashes unless needed.
- NFR-007 (Performance budget for design): No background video, no large images. Icons as inline SVG. Design must allow a Lighthouse performance score of 95 or above on mobile.
- NFR-008 (Maintainability): All values are named tokens in `kebab-case`. Tokens exported as CSS custom properties ready for DEV-001, with light and dark sets.
- NFR-009 (Licensing): Icons and fonts must be free for commercial use (Open Sans: OFL; UI icons such as Lucide: ISC; brand icons such as Simple Icons: CC0). Licenses recorded in `notes.md`.

## 6. Tasks

- [ ] Review approved UX-001 wireframes, tokens and notes.
- [ ] Re-read the Figma design basics references (UI principles, typography, color, tokens, motion).
- [ ] Finalize tokens: color, graph ramp, type scale, spacing, radius, shadow, motion.
- [ ] Check contrast for every color pair; record ratios.
- [ ] Design each section in light mode at desktop, then tablet and mobile.
- [ ] Create dark mode for every frame.
- [ ] Design all component states and edge cases (long names, missing logo, empty graph, hidden counter, no repo link).
- [ ] Write hero line options and microcopy (Verify, tooltips, counter, toggle labels).
- [ ] Build the clickable prototype, including reduced-motion version.
- [ ] Run an accessibility review of the mockups.
- [ ] Write the hand-off spec and `changes-from-ux-001.md`.
- [ ] Present to the user for approval; apply feedback.

## 7. Technical Considerations (If needed)

- **Architecture:** Output feeds DEV-001 (tokens as CSS custom properties), DEV-002 (nav, theme, footer), DEV-003 (sections), DEV-004 (graph), DEV-005 (counter).
- **Affected Files:** New `docs/design/UX-002/` with:
  - `mockups/` static HTML pages using the final tokens, plus PNG exports per section, theme and width.
  - `prototype/` clickable HTML prototype.
  - `tokens.css` (light and dark custom properties) and `tokens.md` (table with contrast ratios).
  - `handoff.md` (component specs, states, motion table).
  - `changes-from-ux-001.md`, `notes.md` (licenses, open questions).
- **Dependencies:** Open Sans files, an icon set (proposed: Lucide for UI, Simple Icons for brands), provider logos stored locally (D-15).
- **Constraints:** No Figma tool or file; Figma is a principles reference only (D-20). Mockups are static HTML and PNG in the repo. No external requests from mockups (fonts and icons local).
- **Error Handling:** Design these states: missing provider logo (initials fallback), empty contribution graph, counter hidden on connection failure, project without links, very long certificate or project names (wrap, no overflow).
- **Security:** Placeholder content only; no real email, phone or address in mockups. External links show a new-tab cue.
- **Backward Compatibility:** Must stay compatible with UX-001 structure; changes need user approval.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project UI/UX chat:
- `impeccable:impeccable`: main high-fidelity design, critique and polish pass.
- `taste-skill:design-taste-frontend`: anti-generic visual quality check.
- `frontend-design:frontend-design`: HTML/CSS mockups and prototype.
- `design:design-system`: final tokens and component specs.
- `interaction-design`: states, motion, feedback.
- `dataviz`: contribution graph ramp, legend and tooltip.
- `design:ux-copy`: hero line options and microcopy.
- `design:accessibility-review`: contrast, focus, targets, reduced motion.
- `design:design-critique`: self-review before presenting.
- `design:design-handoff`: hand-off spec for Senior Dev.

## 9. Definition of Done

- [ ] All functional requirements are implemented.
- [ ] All applicable non-functional requirements are satisfied.
- [ ] All acceptance criteria are met.
- [ ] All identified edge cases are handled.
- [ ] All relevant automated tests pass. (Design ticket: contrast check and accessibility review replace tests.)
- [ ] No unintended regression is introduced. (No unapproved change to UX-001 structure.)
- [ ] No unresolved critical or high-severity defects remain.
- [ ] Code follows project naming conventions and coding standards. (Tokens in `kebab-case`.)
- [ ] Code is clean, maintainable, scalable, and reusable where appropriate.
- [ ] No unnecessary dependencies or unrelated changes are introduced.
- [ ] Build, linting, and type-checking validations pass. (Not applicable.)
- [ ] Relevant documentation is updated.
- [ ] Implementation has been reviewed and approved.

## 10. References

- UX-001: `docs/specs/UX-001-initial-wireframes.md` and its output in `docs/design/UX-001/`
- `docs/brief/portfolio-concept.md`, `docs/brief/decisions.md`
- Figma design basics (principles source of truth): https://www.figma.com/resource-library/design-basics/
  - UI design principles: https://www.figma.com/resource-library/ui-design-principles/
  - Typography: https://www.figma.com/resource-library/typography-in-design/
  - Color combinations: https://www.figma.com/resource-library/color-combinations/
  - Design token architecture: https://www.figma.com/resource-library/design-token-architecture/
  - Motion design: https://www.figma.com/resource-library/what-is-motion-design/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Open Sans: https://fonts.google.com/specimen/Open+Sans (download for self-hosting only)
- Lucide icons: https://lucide.dev ; Simple Icons: https://simpleicons.org
- Open questions from planning (placeholders until answered): full name, final hero line, GitHub username.

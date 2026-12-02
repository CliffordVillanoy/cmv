# Portfolio Initial Draft UI Wireframes

## 1. Ticket Information

- **Ticket ID:** UX-001
- **Ticket Name:** Portfolio initial draft UI wireframes
- **Type:** Feature
- **Priority:** High
- **Status:** Done (output in `docs/design/UX-001/`; wireframes approved by user 2026-12-02, reported by Project UI/UX chat)
- **Dependencies:** `docs/brief/portfolio-concept.md`, `docs/brief/decisions.md` (D-01 to D-17). Blocks DEV-002 and DEV-003.

## 2. Purpose

No visual direction exists yet. The Senior Dev chat cannot build the layout or sections until structure, hierarchy, palette and type are agreed. This ticket produces the first wireframes and base design tokens so every later DEV ticket builds from one source of truth.

## 3. Goal

One approved set of wireframes for the one-page portfolio, covering every section at desktop, tablet and mobile widths, in light and dark mode, plus a token sheet (color, type, spacing, radius, motion). Done when the user approves the set in the Planning chat.

## 4. Scope

### In Scope

- Wireframes for the full one-page scroll, in this order (D-16):
  1. Nav: CMV logo left; links Role, Projects, About, Contact right; sun/moon theme toggle; menu button on mobile (D-05, D-10).
  2. Hero: copy and portrait as in UX-002 ("Beyond the Build.", sub header, short intro, closing line, portrait on the right). No name or job title in the hero, no scroll cue, no buttons.
  3. Role: Experience list (Current work, Internship 2, Internship 1; each with year, role, tech stack). Certifications as card grid (D-07, D-14, D-15).
  4. Projects: GitHub contribution graph at top (D-09), then project list (D-08: name, status, description).
  5. About: one description. No Education.
  6. Contact: one line with a LinkedIn link (D-03).
  7. Footer: `CMV © 2026` centered. Viewer counter removed for now (D-23).
- Component states: nav link (default, hover, focus, active section), theme toggle (light, dark, focus), certification card (default, hover, focus on Verify), project status tag (Ongoing, Coming soon), contribution graph (data, empty), viewer counter (live, hidden on failure), mobile menu (open, closed).
- Breakpoints: mobile 375px, tablet 768px, desktop 1440px.
- Both themes for every frame at desktop; key frames (Hero, Role, Projects) for both themes at mobile.
- Token sheet with the palette and type below.
- Motion notes: smooth scroll, section reveal, hover and theme-switch transitions.

### Out of Scope

- High-fidelity visual design and final copy (follow-up UX ticket).
- Real content (DEV-007).
- Code of any kind.
- Logo design for CMV beyond a text wordmark placeholder.
- Custom domain, analytics, contact form.

## 5. Requirements

### Functional Requirements

- FR-001: Wireframes show all seven areas listed in Scope, in the stated order, as one continuous scroll.
- FR-002: Nav shows the logo left and links right on desktop and tablet, and collapses into a menu button at mobile width.
- FR-003: Nav marks the section currently in view.
- FR-004: Hero shows the UX-002 copy and portrait. No name or title, no eyebrow labels, no buttons.
- FR-005: Each experience entry shows title, year, role and tech stack, newest first.
- FR-006: Each certification card is a rounded, bordered rectangle with provider logo, certificate title, provider name, category tags and a "Verify" button that opens the verify URL in a new tab.
- FR-007: Each project item shows name, status tag ("Ongoing" or "Coming soon") and description. No tech chips, no repo or demo links. FlakeLens links from its name.
- FR-008: Contribution graph sits at the top of Projects as a grid of day squares, drawn in the site palette, with a legend.
- FR-009: Contact is one line with a LinkedIn link. No Gmail button, no email address.
- FR-010: Footer shows `CMV © 2026` centered, small and low-contrast but still readable. No viewer counter for now.
- FR-011: Theme toggle switches light and dark; default follows system.

### Non-Functional Requirements

- NFR-001 (Palette): Use these tokens. All text pairs were checked against WCAG 2.2 (ratios below).

  | Token | Light | Dark | Use |
  |---|---|---|---|
  | `bg` | `#FDFDFD` | `#2B2D42` | Page background |
  | `surface` | `#F3F5F8` | `#383A4D` | Cards, nav on scroll |
  | `text` | `#1B2A41` | `#FFFFFF` | Body and headings (no cream) |
  | `muted` | `#4A5B72` | `#B9C0D0` | Secondary text, years, tags |
  | `accent` | `#2B5A8C` | `#7DB2E6` | Links, Verify button, focus ring, active nav |
  | `border` | `#DCE1E9` | `#4D4F60` | Decorative card borders and dividers only |

  Final values changed by UX-002 (2026-12-02); ratios are in `docs/design/UX-002/tokens.md` (for example dark text on bg 13.49). The original UX-001 ratios no longer apply. All text pairs meet AA. `border` is decorative (low contrast) and must never be the only way a control is shown.
  The UI/UX chat may adjust these values, but every text pair must stay at 4.5:1 or above and every control boundary at 3:1 or above.
- NFR-002 (Typography): Open Sans only, self-hosted (no runtime Google Fonts call). Weights 400, 600, 700. Base 16px, line height 1.5 for body. Modular scale 1.25 (13, 16, 20, 25, 31, 39, 49px). Max line length about 70 characters.
- NFR-003 (Accessibility): WCAG 2.2 AA. Visible focus ring in `accent`. Touch targets at least 44x44px on mobile. All motion respects `prefers-reduced-motion`. Color never the only signal (status tags carry text).
- NFR-004 (Spacing and layout): 8px spacing grid. One max content width (about 1120px) on desktop. Card radius one value (12px suggested).
- NFR-005 (Motion): Calm, Apple-like (D-11). Durations 150 to 400ms, ease-out. No bouncing, no parallax, no autoplay loops except the counter dot pulse.
- NFR-006 (Style rules from brief): Minimalist with purpose. No eyebrow labels. No em dashes unless needed.
- NFR-007 (Maintainability): Every color, size, space, radius and duration is a named token so DEV-001 can copy them into CSS custom properties as-is.

## 6. Tasks

- [ ] Read the brief, decisions log and the Figma design basics references below.
- [ ] Map the page structure and content hierarchy for each section.
- [ ] Draw low-fidelity wireframes for desktop, tablet and mobile.
- [ ] Add the component states listed in Scope.
- [ ] Apply palette and type tokens; render light and dark frames.
- [ ] Recheck contrast for any changed token pair.
- [ ] Write motion notes per interaction.
- [ ] Export the token sheet as a table developers can copy.
- [ ] Present the set to the user for approval; record changes.

## 7. Technical Considerations (If needed)

- **Architecture:** Wireframes feed DEV-001 (tokens to CSS custom properties), DEV-002 (layout) and DEV-003 (sections).
- **Affected Files:** New `docs/design/UX-001/` holding wireframes as static HTML pages plus exported PNG frames, `tokens.md` and `notes.md`.
- **Dependencies:** Open Sans (SIL Open Font License, free to self-host). Provider logos as local SVG/PNG (D-15).
- **Constraints:** No Figma tool or file. Figma is a reading resource for design principles only (D-20). Wireframes are built as static HTML and PNG in the repo.
- **Error Handling:** Show the empty and failure states: no contribution data, viewer counter hidden, missing provider logo (fallback to provider initials).
- **Security:** No external assets hotlinked. Placeholder content only; no real personal data in wireframes.
- **Backward Compatibility:** Not applicable (first design ticket).

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project UI/UX chat:
- `impeccable:impeccable`: main design and critique pass.
- `frontend-design:frontend-design` or `taste-skill:design-taste-frontend`: layout and visual quality.
- `interaction-design`: component states, motion, feedback.
- `design:design-system`: token sheet.
- `design:accessibility-review`: contrast, focus, target sizes.
- `design:ux-copy`: hero line, labels, empty states.
- `design:design-handoff`: hand-off notes for Senior Dev.

## 9. Definition of Done

- [ ] All functional requirements are implemented.
- [ ] All applicable non-functional requirements are satisfied.
- [ ] All acceptance criteria are met.
- [ ] All identified edge cases are handled.
- [ ] All relevant automated tests pass. (Not applicable: design ticket. Contrast check replaces it.)
- [ ] No unintended regression is introduced.
- [ ] No unresolved critical or high-severity defects remain.
- [ ] Code follows project naming conventions and coding standards. (Token names follow `kebab-case`.)
- [ ] Code is clean, maintainable, scalable, and reusable where appropriate.
- [ ] No unnecessary dependencies or unrelated changes are introduced.
- [ ] Build, linting, and type-checking validations pass. (Not applicable.)
- [ ] Relevant documentation is updated.
- [ ] Implementation has been reviewed and approved.

## 10. References

- Source of truth for design principles: Figma design basics, https://www.figma.com/resource-library/design-basics/
  - UI design principles: https://www.figma.com/resource-library/ui-design-principles/
  - Typography: https://www.figma.com/resource-library/typography-in-design/
  - Color combinations: https://www.figma.com/resource-library/color-combinations/
  - Design tokens: https://www.figma.com/resource-library/how-to-use-design-tokens-in-figma/
  - Token architecture: https://www.figma.com/resource-library/design-token-architecture/
  - Motion design: https://www.figma.com/resource-library/what-is-motion-design/
  - Difference between UI and UX: https://www.figma.com/resource-library/difference-between-ui-and-ux/
- `docs/brief/portfolio-concept.md`
- `docs/brief/decisions.md`
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Open questions still pending from planning (wireframes use placeholders): full name, final hero line, GitHub username.

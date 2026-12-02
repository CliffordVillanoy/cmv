# Navigation, Theme Toggle and Section Tracking

## 1. Ticket Information

- **Ticket ID:** DEV-002
- **Ticket Name:** Sticky nav, mobile menu, theme toggle, active section
- **Type:** Feature
- **Priority:** High
- **Status:** Done (approved by user in the Senior Dev chat 2026-12-03; not committed)
- **Dependencies:** DEV-001. UX-002 `handoff.md` "Nav (DEV-002)". Decisions D-05, D-10, D-16.

## 2. Purpose

The nav is how visitors move through the one-page site and switch theme. It also carries the most interaction logic on the page: smooth jumps, focus handling, current-section tracking and the mobile menu.

## 3. Goal

The nav matches the UX-002 spec in both themes at 375, 768 and 1440px, every interaction in the spec works by mouse, touch and keyboard, and the tab title follows the section in view.

## 4. Scope

### In Scope

- Sticky header, 64px, max content 1120, `bg` at 86% with 12px blur; `scrolled` state after 8px (border and `--shadow-sm`).
- "CMV" wordmark linking to top.
- Links Role, Projects, About, Contact with spec typography and hover (text mixed toward accent, no underline). Current section shown in accent text.
- Link click: scripted scroll (smooth unless reduced motion) to the section, offset nav height + 16px; `history.replaceState` to the hash; focus moves to the section. Clicked link stays current until the visitor scrolls by hand.
- Current-section tracking on scroll (IntersectionObserver).
- Tab title: "CMV" at top, then "CMV | Role", "CMV | Projects", "CMV | About", "CMV | Contact".
- Theme toggle: sun in light, moon in dark, 44px target, label "Switch to dark theme" / "Switch to light theme", stores `cmv-theme`.
- Mobile (640px and below): menu button (hamburger, X when open), panel per spec, opens with fade and 8px slide (250ms). Esc, link tap, or resize above 640px closes. Open moves focus to the first link; Esc returns focus to the button.
- Loading a URL with a hash scrolls to that section on first render.

### Out of Scope

- Section content (DEV-003, DEV-004).
- Underline or other non-color cue for the current link (user's choice; known weak cue, see References).

## 5. Requirements

### Functional Requirements

- FR-001: Nav stays at the top while scrolling and gains the `scrolled` style after 8px.
- FR-002: Clicking a link lands the section heading just below the nav, updates the URL hash and moves focus to the section.
- FR-003: The link for the section in view is shown in accent; the tab title matches it.
- FR-004: Theme toggle switches theme instantly, updates its label and icon, and the choice survives reload.
- FR-005: At 640px and below, links are replaced by the menu button; the menu meets every open, close and focus rule in Scope.
- FR-006: `aria-expanded` and `aria-controls` on the menu button reflect the panel state.
- FR-007: Opening a URL like `/#projects` lands on Projects.

### Non-Functional Requirements

- NFR-001 (Performance): Scroll handling uses IntersectionObserver or passive listeners; no layout thrash. No visible jank at 60fps on mid-range mobile.
- NFR-002 (Security): No `innerHTML`; links are internal hashes only.
- NFR-003 (Accessibility): `nav` labelled "Primary"; 44px targets; 2px accent focus ring with 3px offset; current link has `aria-current="true"`; all motion off under reduced motion.
- NFR-004 (Maintainability): Section list comes from one config array shared with the page shell; adding a section needs one edit.

## 6. Tasks

- [ ] Analyze `handoff.md` nav spec, `site.js` reference behavior and `components.css`.
- [ ] Identify affected components and dependencies.
- [ ] Build header, wordmark, links and theme toggle.
- [ ] Add scroll-to-section, hash update, focus move, current-section tracking and tab title.
- [ ] Build the mobile menu (shadcn primitive only if it fits the spec without overrides fighting it).
- [ ] Handle errors and edge cases (deep link on load, resize while open, reduced motion, storage blocked).
- [ ] Write tests: theme toggle label and persistence, menu open/close/Esc focus return, `aria-current` updates, tab title.
- [ ] Execute regression testing on DEV-001 shell.
- [ ] Update relevant documentation.
- [ ] Review and validate implementation.

## 7. Technical Considerations (If needed)

- **Architecture:** `Header` component plus small hooks (`useActiveSection`, `useTheme`). Section ids from the shared config.
- **Affected Files:** `src/components/header/*`, `src/hooks/*`, `src/lib/theme.ts`, `src/config/sections.ts`.
- **Dependencies:** `lucide-react` (sun, moon, menu, x). Optional shadcn `Button`.
- **Constraints:** Must match `docs/design/UX-002/site.js` behavior and `components.css` values.
- **Error Handling:** Missing target section: ignore the click without throwing. Storage errors: theme still switches for the session.
- **Security:** No external links in nav.
- **Backward Compatibility:** Keeps DEV-001 theme storage key `cmv-theme`.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Senior Dev chat:
- `mattpocock-skills:tdd`: hooks and menu behavior.
- `agent-skills:frontend-ui-engineering`: component build.
- `interaction-design`: focus, motion, menu states.
- `modern-web-guidance`: IntersectionObserver, scroll behavior, popover/menu patterns.
- `design:accessibility-review`: keyboard and screen-reader pass.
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

- `docs/design/UX-002/handoff.md` (Nav), `components.css`, `site.js`, `png/` nav and `menu-open` frames
- `docs/design/UX-002/pm-note.md`: current link uses accent color only, a weak cue under WCAG 1.4.1, accepted by the user
- DEV-001

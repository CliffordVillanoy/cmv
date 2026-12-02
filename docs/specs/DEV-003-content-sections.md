# Hero, Role, About, Contact and Footer Sections

## 1. Ticket Information

- **Ticket ID:** DEV-003
- **Ticket Name:** Content sections: Hero, Role (Experience, Certifications), About, Contact, Footer
- **Type:** Feature
- **Priority:** High
- **Status:** Done (approved by user in the Senior Dev chat 2026-12-03; not committed)
- **Dependencies:** DEV-001, DEV-002 (scroll offsets). UX-002 `handoff.md`. Decisions D-03, D-07, D-13, D-15, D-16, D-24, D-26.

## 2. Purpose

These sections hold the portfolio's actual message: who the user is, where they worked, what they are certified in, and how to reach them. They are mostly static, so they can ship before the dynamic graph.

## 3. Goal

Hero, Role, About, Contact and Footer render the real content from `src/content/site.ts`, match UX-002 in both themes at 375, 768 and 1440px, and use the specified entrance and reveal motion.

## 4. Scope

### In Scope

- Port real content from `docs/design/UX-002/src/page.html` into `src/content/site.ts`: hero copy, 3 experience entries with tech stack, 12 certifications (title, provider, logo, verify URL), About text, Contact text and LinkedIn URL.
- Hero: two columns (text left, portrait right), one column below 760px; copy per D-13; portrait `portrait.webp` with alt text; entrance animation (400ms, 90ms stagger).
- Role: `h2` Role; `h3` Experience: rows (year, role, organization, logo-only squircle tech tiles with `title` and screen-reader names; `corner-shape: squircle` with fallback).
- Role: `h3` Certifications: card grid per spec (logo box, title, provider, Verify button pushed to the bottom; initials fallback; disabled state when no URL).
- About: one paragraph, no Education.
- Contact: one line, "LinkedIn" links to `https://www.linkedin.com/in/clffmv/` in a new tab.
- Footer: "CMV © 2026" centered, top border.
- Section reveal on first intersection (12%), staggered by index; off under reduced motion.

### Out of Scope

- Projects section and graph (DEV-004).
- Viewer counter (DEV-005).
- New copy: use the approved UX-002 text as-is.

## 5. Requirements

### Functional Requirements

- FR-001: All content comes from `src/content/site.ts`; components contain no hard-coded copy except fixed labels ("Verify", headings).
- FR-002: Hero shows "Beyond the Build.", "Building software. Automating quality.", the intro and the closing line. No name, job title, eyebrow or buttons.
- FR-003: Experience shows 3 entries newest first; the current job reads "2024 to present" in the same muted style as other years.
- FR-004: Each tech tile shows only the logo; hovering shows the tool name (`title`); screen readers read the name.
- FR-005: Each certification card shows logo, title, provider and "Verify". Verify opens the URL in a new tab with `rel="noopener noreferrer"` and hidden text "<title> certificate, opens in a new tab".
- FR-006: A missing provider logo shows the provider's initials in the same box. A missing verify URL shows a disabled Verify (`aria-disabled="true"`, no navigation).
- FR-007: Contact shows the one-line text with LinkedIn as the only link. No email address anywhere on the page.
- FR-008: Footer shows "CMV © 2026" centered.

### Non-Functional Requirements

- NFR-001 (Performance): Portrait served as WebP with explicit width and height (no layout shift), `fetchpriority="high"` only if it is the LCP element; provider and tech logos inline SVG or small files. Lighthouse mobile 95+.
- NFR-002 (Security): External links use `rel="noopener noreferrer"`. Verify URLs validated as `https:` at build time (test).
- NFR-003 (Accessibility): Heading order h1, h2, h3 with no skips; portrait alt text set (needs the user's real name or a neutral description); focus ring on every control; Verify 32px tall as approved (passes WCAG 2.2 AA 24px); reveal and entrance off under reduced motion.
- NFR-004 (Maintainability): One `CertificationCard`, one `ExperienceRow`, one `TechTile` component, each driven by typed data.

## 6. Tasks

- [ ] Analyze `handoff.md` sections, `src/page.html`, `components.css`, `site.js`.
- [ ] Identify affected components and dependencies.
- [ ] Port content into `src/content/site.ts` with types.
- [ ] Build Hero, Experience, Certifications, About, Contact, Footer.
- [ ] Add entrance and reveal motion with reduced-motion handling.
- [ ] Handle errors and edge cases (missing logo, missing URL, long titles wrapping, unsupported `corner-shape`).
- [ ] Write tests: card renders fallback initials and disabled state; all verify URLs are `https:`; contact has no `mailto:`; heading order.
- [ ] Execute regression testing on DEV-001 and DEV-002.
- [ ] Update relevant documentation.
- [ ] Review and validate implementation.

## 7. Technical Considerations (If needed)

- **Architecture:** Section components under `src/sections/`, shared pieces under `src/components/`. A `useReveal` hook for intersection reveal.
- **Affected Files:** `src/sections/{Hero,Role,About,Contact}.tsx`, `src/components/{CertificationCard,ExperienceRow,TechTile,Footer}.tsx`, `src/content/site.ts`, `src/hooks/useReveal.ts`, assets under `src/assets/` or `public/`.
- **Dependencies:** None beyond DEV-001.
- **Constraints:** Values and states must match `components.css` and `handoff.md`. ASTQB logo is the user's own seal file; Confluent logo is the issuer's mark, used only to identify the issuer.
- **Error Handling:** Bad content data fails the build (type errors or a content test), never a blank section at runtime.
- **Security:** No user input on the page. No email address published.
- **Backward Compatibility:** Uses DEV-002 section ids unchanged.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Senior Dev chat:
- `agent-skills:frontend-ui-engineering`: section components.
- `mattpocock-skills:tdd`: card states and content checks.
- `interaction-design`: entrance, reveal, hover states.
- `modern-web-guidance`: images, `corner-shape`, IntersectionObserver.
- `design:accessibility-review`: headings, alt text, link names.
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

- `docs/design/UX-002/handoff.md` (Hero, Role, About, Contact, Footer, Motion table, Microcopy)
- `docs/design/UX-002/src/page.html` (real content), `components.css`, `png/`
- `assets/icons/` (providers, tech, ui) and `assets/images/portrait.webp`
- DEV-001, DEV-002

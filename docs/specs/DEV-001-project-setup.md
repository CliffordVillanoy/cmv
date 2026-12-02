# Project Setup, Design Tokens, Fonts and Theme

## 1. Ticket Information

- **Ticket ID:** DEV-001
- **Ticket Name:** Project setup: React, shadcn/ui, tokens, fonts, theme
- **Type:** Feature
- **Priority:** Critical
- **Status:** Done (approved by user in the Senior Dev chat 2026-12-03; not committed)
- **Dependencies:** UX-002 (Done). Decisions D-04, D-10, D-18, D-19, D-21. Blocks DEV-002, DEV-003, DEV-004, DEV-006.

## 2. Purpose

No code exists yet. Every later ticket needs one agreed base: the app shell, the design tokens from UX-002 wired into shadcn/ui, self-hosted fonts, a flash-free theme, a typed content file, and working lint, type-check and test commands. Doing this once avoids each section ticket inventing its own setup.

## 3. Goal

`npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck` and `npm test` all pass on a fresh clone. The built page in `dist/` renders an empty shell in the UX-002 tokens, in light and dark, with Open Sans loaded from the repo and no theme flash on reload.

## 4. Scope

### In Scope

- Vite + React + TypeScript (strict) app at the repo root `D:\Project Agent\Portfolio`.
- Tailwind CSS and shadcn/ui initialized; only components the sections need are added later, none now except what the shell uses.
- Map every token in `docs/design/UX-002/tokens.css` onto shadcn CSS variables (`--background`, `--foreground`, `--card`, `--muted-foreground`, `--primary`, `--primary-foreground`, `--border`, `--ring`, `--radius` and so on) for light and dark. Keep project tokens that have no shadcn equivalent (graph levels, shadows, motion, type scale, `--target-min`, `--gutter`) as their own CSS custom properties.
- Dark mode keyed on `[data-theme="dark"]` on `<html>` (Tailwind custom variant for the installed Tailwind version).
- Inline script in `index.html` `<head>` that sets `data-theme` before paint: stored `cmv-theme` in localStorage (wrapped in try/catch) else `prefers-color-scheme`.
- Reduced motion: motion tokens become 0ms under `prefers-reduced-motion: reduce` and when `data-motion="reduce"` is set.
- Fonts: copy Open Sans 400, 600, 700 Latin woff2 and `OFL.txt` from `docs/design/UX-002/assets/fonts/` into the app; `@font-face` with `font-display: swap`; preload 400 and 700.
- Asset move: icons from `assets/icons/` and images from `assets/images/` made importable by the app (keep licenses and READMEs).
- Typed content file `src/content/site.ts` with types for experience, certification, project, about, contact, and stub data only (real data ported in DEV-003 and DEV-004).
- Page shell: `<a>` skip link, `<header>` slot, one `<main>` with empty `section` elements `#role`, `#projects`, `#about`, `#contact` in D-16 order, `<footer>` slot. Tab title "CMV" and favicon (code glyph from UX-002).
- Tooling: ESLint, Prettier, `tsc --noEmit`, Vitest + React Testing Library. npm scripts `dev`, `build`, `preview`, `lint`, `typecheck`, `test`.
- `git init`, `.gitignore` (at least `node_modules`, `dist`, `downloads/`, `.wrangler`, `.dev.vars`, `.env*`), `.editorconfig`, `README.md` with run commands.

### Out of Scope

- Nav, sections, graph and footer content (DEV-002 to DEV-004).
- Cloudflare project, CI, secrets, GitHub remote (DEV-006).
- Viewer counter (DEV-005).
- Server rendering or a router: the site is one page with hash navigation.

## 5. Requirements

### Functional Requirements

- FR-001: A fresh clone runs with `npm ci` then `npm run dev` and shows the page shell.
- FR-002: `npm run build` writes a static site to `dist/`.
- FR-003: First visit uses the system theme. A stored `cmv-theme` value (`light` or `dark`) wins over the system. If localStorage throws, the page still renders in the system theme.
- FR-004: Reloading in either theme shows no flash of the other theme.
- FR-005: Every color, radius, shadow, spacing, type size and duration used by components comes from a token. No raw hex values in components.
- FR-006: Light and dark token values match `docs/design/UX-002/tokens.css` exactly.
- FR-007: Open Sans loads from the app's own origin; no request goes to Google Fonts or any other host.
- FR-008: `src/content/site.ts` exports typed data that sections read; changing it changes the page without touching components.

### Non-Functional Requirements

- NFR-001 (Performance): Empty-shell build passes Lighthouse mobile performance 95+. Only 400 and 700 font weights preloaded.
- NFR-002 (Security): No secrets in the repo or client bundle. `.dev.vars` and `.env*` gitignored.
- NFR-003 (Accessibility): Skip link is the first focusable element. `lang="en"` on `<html>`. Reduced-motion tokens work.
- NFR-004 (Maintainability): TypeScript strict mode. Lint and type-check clean. Token mapping lives in one CSS file with a comment pointing to `docs/design/UX-002/tokens.css` as the source of truth.
- NFR-005 (Dependencies): Use current stable versions at setup time and lock them with `package-lock.json`. No dependency beyond the stack in D-21 and the test tooling listed here.

## 6. Tasks

- [ ] Analyze `docs/design/UX-002/handoff.md`, `tokens.css`, `tokens.md`, `fonts.css`, `notes.md`.
- [ ] Identify affected components and dependencies.
- [ ] Scaffold Vite + React + TypeScript; add Tailwind and shadcn/ui.
- [ ] Write the token mapping (light and dark) and the dark-mode custom variant.
- [ ] Add fonts, preload links and `@font-face`.
- [ ] Add the pre-paint theme script and reduced-motion handling.
- [ ] Create `src/content/site.ts` types and stub data.
- [ ] Build the page shell with skip link and empty sections.
- [ ] Set up ESLint, Prettier, type-check, Vitest; add `git init` and `.gitignore`.
- [ ] Handle errors and edge cases (localStorage blocked, unknown stored value).
- [ ] Write tests: theme resolver (stored, system, blocked storage, bad value); token parity check that every UX-002 token exists in the mapping.
- [ ] Update `README.md`.
- [ ] Review and validate implementation.

## 7. Technical Considerations (If needed)

- **Architecture:** Single-page React app, no router. Sections are components rendered in D-16 order. Content flows from `src/content/site.ts`.
- **Affected Files:** New: `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles/tokens.css` (mapping), `src/styles/fonts.css`, `src/content/site.ts`, `src/lib/theme.ts`, `components.json`, `.gitignore`, `README.md`, `public/fonts/`.
- **Dependencies:** React, React DOM, Vite, TypeScript, Tailwind CSS, shadcn/ui (Radix, `class-variance-authority`, `clsx`, `tailwind-merge`), `lucide-react`, ESLint, Prettier, Vitest, `@testing-library/react`, `jsdom`.
- **Constraints:** `handoff.md` mentions "Astro components" in its first paragraph; read that as React components (D-21 replaced Astro). Tailwind dark-mode syntax differs by major version: use the form for the installed version so `dark:` utilities follow `[data-theme="dark"]`.
- **Error Handling:** Theme script never throws: any storage error falls back to system theme.
- **Security:** No inline event handlers. The one inline head script is small and static so DEV-006 can allow it with a CSP hash.
- **Backward Compatibility:** Not applicable (first code ticket).

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Senior Dev chat:
- `agent-skills:incremental-implementation`: build in small verified steps.
- `mattpocock-skills:tdd` or `agent-skills:test-driven-development`: theme resolver and token parity tests first.
- `mattpocock-skills:codebase-design`: folder layout and module boundaries.
- `agent-skills:frontend-ui-engineering`: React and Tailwind setup.
- `modern-web-guidance`: font loading, dark mode, reduced motion.
- `agent-skills:source-driven-development`: follow current shadcn/ui and Tailwind docs, not memory.
- `superpowers:verification-before-completion`: run every npm script before calling it done.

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

- `docs/design/UX-002/handoff.md`, `tokens.css`, `tokens.md`, `fonts.css`, `notes.md`, `pm-note.md`
- `docs/brief/decisions.md` (D-04, D-10, D-18, D-19, D-21)
- shadcn/ui theming docs: https://ui.shadcn.com/docs/theming
- Vite docs: https://vite.dev

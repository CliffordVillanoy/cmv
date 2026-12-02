# UX-001 notes: frames, motion, hand-off

## Files

| File | What |
|---|---|
| `tokens.css`, `tokens.md` | Token source and readable sheet |
| `wireframe.html` | One-page scroll. `?theme=light` or `?theme=dark` forces a theme; toggle works live |
| `states.html` | Component states sheet (same `?theme=`) |
| `png/desktop-1440-{light,dark}.png` | Full page, 1440 |
| `png/tablet-768-{light,dark}.png` | Full page, 768 |
| `png/mobile-375-{light,dark}.png` | Full page, 375 |
| `png/states-{light,dark}.png` | Component states, 1440 |

Wireframes are mid-fidelity: real tokens, placeholder content (`[Full Name]`, `[Hero line]`, `@[github-username]`). Mobile frame shows both themes for the whole page, which covers the Hero, Role and Projects requirement.

## Coverage (FR check)

- FR-001 to FR-010: seven areas in D-16 order, one scroll. Hero has name, title, slogan, scroll cue only.
- FR-002/003: nav collapses to menu button at 640px and below; active section marked with accent text plus underline (shape, not color alone).
- FR-011: toggle default follows system; `data-theme` overrides.
- Empty and failure states (graph unavailable, counter hidden, missing logo initials, mobile menu open) are in `states.html`.

## Motion notes

| Interaction | Behavior |
|---|---|
| Anchor scroll | `scroll-behavior: smooth`; instant under reduced motion |
| Section reveal | Fade and 12px rise, 400ms ease-out, once on first view |
| Link/button hover | Color or fill change, 150ms |
| Card hover | Lift 2px and accent border, 250ms |
| Theme switch | Background and text cross-fade, 250ms |
| Viewer dot | 2s opacity pulse, the only loop; off under reduced motion |
| Mobile menu | Panel fades and slides 8px, 250ms; Esc or link tap closes; focus moves to first link, returns to button on close |

## Hand-off to Senior Dev

- DEV-001: copy `tokens.css` as is. Dark values appear twice (explicit `data-theme` and system preference); keep both so the toggle wins in both directions.
- Open Sans is not bundled here. Wireframes render with the system fallback. DEV-001 must self-host the woff2 files (D-18) and add `font-display: swap`.
- Provider logos: local files per D-15. Fallback is provider initials in a `--color-border` square.
- Contribution graph: wireframe uses a deterministic fake grid. Real build draws 53x7 SVG from the same `--graph-*` tokens. Below 640px the panel scrolls horizontally; DEV-003 may trim to the last 26 weeks on mobile.
- Verify link: `target="_blank" rel="noopener"`, accessible name must say it opens a new tab.

## Open items

- Real name, hero line, GitHub username (planning).
- Font files not yet vendored.
- Wireframe set approved by user 2026-12-02. High-fidelity work needs its own ticket.

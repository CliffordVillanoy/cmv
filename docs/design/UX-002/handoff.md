# UX-002 hand-off for Senior Dev

Build every section from this file, `tokens.css`, `fonts.css` and `components.css`. `components.css` and `site.js` are reference implementations: Astro components may restructure them, but class behavior, values and states must match. Open `mockups/index.html` (add `?theme=dark` for dark) and `prototype/index.html` to see it live.

## Files

| Path | Use |
|---|---|
| `tokens.css`, `tokens.md` | DEV-001: copy tokens as CSS custom properties |
| `fonts.css`, `assets/fonts/` | Open Sans 400, 600, 700, Latin woff2, OFL |
| `D:/Project Agent/Portfolio/assets/icons/` (repo level) | `ui/` Lucide, GitHub, Gmail icons; `tech/` colored tool logos (Playwright, TypeScript, Postman, Katalon, GitLab, Jira, Jira Xray, TestRail, Confluence, Google Sheets, Laravel, GitHub, VS Code). Sources and licenses in its `README.md`. Inlined in the markup |
| `components.css` | Reference component styles |
| `site.js` | Reference behavior: theme, menu, active section, reveal, graph, tooltip, counter |
| `mockups/index.html`, `mockups/states.html` | Static design and state sheet |
| `prototype/index.html` | Same page as `mockups/` (the prototype panel was removed) |
| `png/` | `{width}-{theme}-{section}.png`, plus `-full`, `menu-open`, `graph-empty`, `footer-counter-hidden`, `states-*` |
| `build.mjs`, `export.mjs` | Rebuild HTML from `src/`, re-export PNGs (see `notes.md`) |

## Page structure and heading outline

`h1` hero header; `h2` Role, Projects, About, Contact; `h3` Experience, Certifications, project names. Role entries and cards use paragraph text. One `main`, a skip link, `nav` labelled "Primary". Order (D-16): Nav, Hero, Role, Projects, About, Contact, Footer.

## Component specs

Sizes in px at 16px root. All colors and durations are tokens.

### Nav (DEV-002)
- Sticky, height 64, content max 1120, side padding `--gutter`. Background `bg` at 86% with 12px blur.
- After 8px scroll: 1px `border` bottom and `--shadow-sm` (class `scrolled`).
- Wordmark "CMV": 20 / 700, tracking 0.1em, text color, hover accent, 44px target.
- Links: 15 / 600, `--color-text` (same as body text), padding-x 16, height 44. Hover: text color only, `text` mixed 55% with `accent` over 150ms (no underline, no background); the current link stays full accent. Current section: accent text only, no underline. Active (pressed): accent.
- Link clicks: scroll in script (smooth unless reduced motion) to the section, offset by nav height + 16px, update the hash with `history.replaceState`, move focus to the section. Also needed for previews where hash navigation is blocked. The clicked link stays current until the visitor scrolls by hand.
- Theme toggle: 44px target, no border, 20px icon (sun in light, moon in dark). Label "Switch to dark theme" or "Switch to light theme". No hover effect. Active: scale 0.96. Menu button uses the same style.
- Mobile (640px and below): links hide, menu button shows (hamburger, becomes X when open, `aria-expanded`, `aria-controls`). Panel under the nav: `surface`, 1px border, radius 12, `--shadow-md`, rows 44px high with 16px padding, 8px radius on hover tint. Opens with fade and 8px slide, 250ms. Esc, link tap or resize above 640px closes it. Opening moves focus to the first link; closing by Esc returns focus to the button.
- Theme: first visit follows system; the toggle sets `data-theme` on `<html>` and stores `cmv-theme` in localStorage (wrap in try/catch; page works without it). Add an inline script in `<head>` to set the theme before paint so there is no flash.

### Hero (DEV-003)
- Min height `min(820px, 100svh - 64px)`. Two columns: text left, portrait right (`assets/images/portrait.webp`, transparent, bottom blurred and faded in the file), width `clamp(16rem, 42vw, 34rem)`, nudged 4rem into the right gutter from 1100px. Below 760px: one column, portrait under the text. Text column vertically centered, left aligned.
- Header: `--fs-hero` (32 to 52px), 700, 1.05, -0.025em, one line. Sub header: 22 / 600, accent. Intro: 16 / 400, muted, max 52ch. Closing line: 16 / 400, muted (same as the intro). 24px under header, 16px under sub header.
- Copy: "Beyond the Build." / "Building software. Automating quality." / intro paragraph (justified, hyphenated) / "Feel free to explore my portfolio or reach out." No name, no job title, no eyebrow, no buttons.

### Role: Experience
- Timeline rail (row 60): list padded left 32px with a 2px `border` line at x=7. Row: grid `11rem 1fr`, gap 32, padding-block 24, no row borders. Node: 12px circle at the row's first line, 4px `bg` ring. Current role (`.current`): filled `accent`. Past roles: hollow, 2px inset `muted` ring. Below 641px: one column, gap 4.
- Year: 16 / 600 muted, tabular numbers. All years use the same muted style; the current job reads "2024 to present" and is marked only by its filled node.
- Role: 20 / 600. Organization line: muted, 4px above, 16px below. Tech stack below as logo-only squircle tiles: 44px square, `surface` fill, 1px `border`, `--shadow-sm`, 24px colored logo, 12px gap, wrap. Corner: `corner-shape: squircle` with 14px radius where supported (Chrome 139+), else 30% rounded corners. No visible names; each tile has `title="<tool>"` and screen-reader text. Not interactive, no hover.
- Tech stack tiles gap: 6px.

### Role: Certification card (D-07, D-14, D-15)
- Grid `repeat(auto-fill, minmax(min(100%, 16rem), 1fr))`, gap 16. 12 cards. Card: `surface`, 1px `border`, radius 12, padding 16, `--shadow-sm`, content centered in a column, gap 4.
- Order: provider logo box (36 x 36, radius 8, `bg` fill, 1px border, image 22 x 22; the ASTQB seal fills its box) above the title, then the provider, then Verify. Missing logo: provider initials in the same box.
- Title 16 / 600, line height 1.3, wraps. Provider 13 muted, 8px below. No category chips.
- Verify button: 32 high, padding-x 16, 13px text, centered, pushed to the card bottom (`margin-top: auto`) so buttons align across a row. 1px accent border, rounded rectangle (`--radius-sm`), accent text, no icon. Opens `target="_blank" rel="noopener noreferrer"`; hidden text "<title> certificate, opens in a new tab" is the only new-tab cue. It is below the 44px `--target-min` but above the WCAG 2.2 AA minimum of 24px (user request).
- States: card hover lifts 2px with `--shadow-md`, 250ms; border color does not change. Button hover fills accent with `accent-contrast` text, 150ms. Button active scale 0.97. Focus-visible: 2px accent ring, 3px offset. Disabled (no verify URL): `aria-disabled="true"`, muted text and outline, `not-allowed` cursor, no navigation. No card uses it now.
- Entries (title, provider, verify): see `src/page.html`.

### Projects: contribution graph (DEV-004, D-09)
- No card: no fill, border, shadow or padding. The block is centered in the section, as wide as its grid, 48px below.
- Grid: weekday column (Mon, Wed, Fri at rows 3, 5, 7), month row on top (11px labels, muted), cells fixed 10 x 10, gap 3, radius 2, like GitHub. Weeks start Sunday; the first column may be partial.
- Cells: as many weeks as fit (`floor((container width - 72) / 13)`, at most 53). Level thresholds: 0, 1 to 2, 3 to 5, 6 to 9, 10+ (`data-l` 0 to 4, colors `--graph-0..4`).
- Cell hover: 1px muted outline (no scale). Tooltip: `tooltip-bg`, 13 / 600, padding 6 x 10, radius 8, `--shadow-tooltip`, appears above the cell on hover and keyboard focus (150ms fade), clamped inside the panel. Text "4 contributions on Dec 2" ("1 contribution" singular, "0 contributions" for none).
- Keyboard: one tab stop (latest day). Arrow Left/Right move a week, Up/Down a day, Home/End first and last day. Each cell has `aria-label` with the same text as the tooltip.
- Footer row: "826 contributions in the last year" (`tabular-nums`, no link) on the left; legend "Less", five 10px squares, "More" on the right.
- Empty or failed fetch: replace the grid with "Contribution data is unavailable right now." and a link "See activity on GitHub" (GitHub icon). Same panel size rules.
- Data is drawn as SVG or elements at build time (D-09); the mockup uses the public daily counts from the owner's GitHub profile plus a private top-up so the year totals 826. The real feed must include private contributions (token, see `pm-note.md`).

### Projects: item (D-08)
- Bento grid (row 61): max width 56rem, centered, two equal columns, gap 16. Cell: `surface`, 1px border, radius 12, padding 24, gap 8, `--shadow-sm`, no hover effect. Row 1: FlakeLens spans both columns as a grid `5fr 7fr`, text left (name 25 / 600), screenshot right (`assets/images/flakelens.webp`, 1400 wide, 1px border, radius 8, user-supplied, `alt` describes the home screen). Row 2: two equal cells, Cura, and one Coming soon cell holding QAEOps and Prodctv split by a 1px divider, rows evenly sized. Below 721px: one column, screenshot first. Tech stack: 32px tiles (18px logo), gap 6; FlakeLens shows Playwright (to confirm), Cura shows Playwright and TypeScript.
- Head: name 20 / 600 left, status right (stays on one row at every width). Description muted. No repo or demo links. FlakeLens: the name is a link (new tab, hidden text) and the whole title row is the click target (`::after` fill), inherits text color, hover shifts to accent, no underline, no arrow icon. Entries: FlakeLens (Ongoing), Cura Playwright Automation Framework (Ongoing), QAEOps and Prodctv (Coming soon, text "More details coming soon.").
- Status: plain text, 13 / 600, no border, no dot. "Ongoing": accent. "Coming soon": muted. The words carry the meaning, not the color.
- Long names wrap.

### About (DEV-003)
- One column. Text 20 / 1.7, max 68ch: "I turn ideas into working tools, then prove they work. Each habit sharpens the other, building shows me where things break and testing shows me what is worth building." No Education block.

### Contact
- One line, 20px muted, max 68ch: "For any testing automation related roles, feel free to reach out on LinkedIn." The word LinkedIn links to `https://www.linkedin.com/in/clffmv/` (new tab, hidden text). No buttons, no email address.

### Footer
- Top border 1px, padding 24, 13px muted. "CMV © 2026" centered (three-column grid, text in the middle column). Min height 44.
- Viewer counter (DEV-005, D-12): removed from the page for now. Styles stay in `components.css` for when it returns: 8px accent dot, "N viewing now", live region on the number only, dot pulse 2.4s (the only looping animation, off under reduced motion), render nothing when hidden.

## Motion table

| Animation | Property | Duration | Easing | Trigger |
|---|---|---|---|---|
| Hero entrance | opacity, translateY 12px to 0, blur 6px to 0 | 400ms, 90ms stagger, 80ms start | `--ease` | page load |
| Section reveal | opacity, translateY 14px to 0 | 400ms, 70ms stagger by `--i` | `--ease` | first intersection (12%) |
| Nav scrolled state | border color, box-shadow | 250ms | `--ease` | scroll past 8px |
| Theme switch | background, color | 250ms | `--ease` | toggle |
| Button hover (Verify, contact, project links) | color, background, border | 150ms | `--ease` | hover |
| Button press | transform scale 0.96 to 0.98 | 150ms | `--ease` | active |
| Certification card hover | transform translateY(-2px), shadow | 250ms | `--ease` | hover |
| Graph cell hover | outline | none | none | hover |
| Tooltip | opacity | 150ms | `--ease` | hover and focus |
| Mobile menu | opacity, translateY -8px to 0, visibility | 250ms | `--ease` | button |
| Anchor jump | scroll position (`scroll-behavior`) | browser | smooth | nav click |

Reduced motion: all durations 0ms, hero entrance and reveal off (content visible at once), smooth scroll off, dot static. Implemented by tokens plus `prefers-reduced-motion`; `data-motion="reduce"` forces it.

## Microcopy

| Place | Text |
|---|---|
| Hero | Beyond the Build. / Building software. Automating quality. |
| Tab title | CMV, then CMV \| Role, CMV \| Projects, CMV \| About, CMV \| Contact by section |
| Verify button | Verify (hidden: "<title> certificate, opens in a new tab") |
| Theme toggle | Switch to dark theme / Switch to light theme |
| Menu button | Open menu / Close menu |
| Graph tooltip | 4 contributions on Dec 2 |
| Graph total | 826 contributions in the last year |
| Graph empty | Contribution data is unavailable right now. See activity on GitHub |
| Contact | For any testing automation related roles, feel free to reach out on LinkedIn. |
| Disabled Verify | Verify (no link yet; no card uses it now) |

Content is the user's own except the portrait alt text, which needs the real name. Graph data is an approximation (see Projects).

## Accessibility notes for build

- Focus ring on every control (2px accent, 3px offset), never removed. Targets 44px or larger, except the Verify button (32px, passes WCAG 2.2 AA).
- Current nav link uses accent color only (known weak cue, user's choice). Status tags use words, not color alone. Graph uses exact counts.
- Skip link first in the tab order. External links name the new-tab behavior for screen readers.
- Respect `prefers-color-scheme` and `prefers-reduced-motion`. Theme is set before paint.
- Graph is one tab stop with arrow-key navigation (do not make 371 tab stops).
- Lighthouse mobile 95+ budget: no images beyond provider logos, fonts limited to three Latin woff2 files (preload the 400 and 700), icons inline, no runtime third-party requests.

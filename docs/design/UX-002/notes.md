# UX-002 notes

## Licenses (NFR-009)

| Asset | Source | License | Where |
|---|---|---|---|
| Open Sans 400, 600, 700, Latin woff2 | `@fontsource/open-sans` | SIL OFL 1.1 | `assets/fonts/`, license text `assets/fonts/OFL.txt` |
| UI icons: sun, moon, menu, x, external-link, chevron-down | `lucide-static` 1.85.0 | ISC | `D:/Project Agent/Portfolio/assets/icons/ui/`, license `LICENSE-lucide.txt` |
| Brand icons: GitHub, Gmail | `simple-icons` 16.39.0 | CC0 1.0 | `D:/Project Agent/Portfolio/assets/icons/ui/` |
| Colored tool logos (13 files) | Iconify `logos` set, Devicon 2.18.0 (TestRail), Simple Icons (Google Sheets) | CC0 1.0, MIT | `D:/Project Agent/Portfolio/assets/icons/tech/`, details in its `README.md` |
| LinkedIn glyph | Authored for this project (rounded square, "in" strokes in Lucide style) | Project-owned | inline in `build.mjs` |

`mail.svg` and `check.svg` in `assetsiconsI` are unused. Brand marks keep their owners' trademarks even where the SVG is CC0.
Source packages were downloaded to `D:\Project Agent\Portfolio\downloads\npm` (user-approved 2026-12-02). Only the files above were copied into the repo.

Certification provider logos live in `D:/Project Agent/Portfolio/assets/icons/providers/` (sources in its README). Confluent's mark is the company's own logo file, used only to show the certificate issuer.

## Rebuild and export

```powershell
node build.mjs     # src/*.html to mockups/ and prototype/, icons inlined
node export.mjs    # PNG frames to png/ (needs Chrome; set CHROME to override the path)
```

Both run from `docs/design/UX-002` with Node 22 or newer, no packages. Review URLs: add `?theme=dark`, `?static=1` (no entrance motion), `?menu=open`, `?graph=empty`, `?counter=hidden`.

## What was checked

- Rendered at 1440, 768 and 375 in both themes: no horizontal overflow on any page frame; state sheet fits at 1440 and 375.
- Prototype interactions run in headless Chrome at 375: theme toggle (label flips), menu open (focus to first link), Esc closes and returns focus, graph has one tab stop and about 140 cells (20 weeks), prototype panel toggles counter, graph state and reduced motion, menu link reaches About and marks it current. No script errors.
- Contrast for every pair in `tokens.md` computed by script. All text 4.5:1 or better; graph level 4 against bg 7.01 light and 6.03 dark; lowest text pair 4.99 (accent on dark surface).
- Impeccable detector: see below.

## Accessibility review (self, against WCAG 2.2 AA)

| Area | Result |
|---|---|
| Contrast, text and controls | Pass, lowest text pair 5.30 |
| Focus visible | Pass, one ring style on every control; skip link present |
| Target size | Pass, 44px minimum on nav, toggle, buttons, links, menu rows. Graph cells are small but have a keyboard path and tooltip; they are data, not controls |
| Color not the only signal | Pass: current nav (underline), status (words), graph (count in tooltip and aria-label) |
| Headings | h1, h2, h3, no skips |
| Reduced motion | Pass by token and media query; prototype can force it |
| Theme | Follows system, user choice stored, label names the target theme |
| Reflow at 375 | Pass |

Not done: screen-reader pass (NVDA or VoiceOver), real-device touch test, Lighthouse run. Those need the built site (DEV tickets). Zoom to 200% and 400% not tested.

## Design critique (self)

- Holds: one calm voice, one accent, restrained shadow, strong hero, readable cards, graph feels part of the palette.
- Weak spot: the hero is plain on purpose. Beyond type there is no visual anchor. If the user wants more presence, the cheapest option is a larger name or a subtle section-width rule, not imagery.
- Weak spot: cert provider logos are placeholder shapes; real logos will vary in weight and may need a monochrome treatment.
- Weak spot: Projects shows only two items, so the section looks light until real content arrives.
- Risk: the hero header "Beyond the Build." is sized to stay on one line (32 to 52px); check it if the copy changes.

## Detector findings

- `pulsing-dot` (index, states, prototype and their sources): suppressed per file. The dot marks live viewer data (D-12) and the spec defines the pulse. Stops under reduced motion. Not user-confirmed in chat; it is a spec decision. Remove the ignore if the user prefers a static dot.
- `nested-cards` (states sheet): suppressed. False positive: a tooltip sample inside the graph panel.
- Ignores live in `.impeccable/config.json`.

## Open questions

- Full name, final hero line (three options in `handoff.md`), GitHub username, LinkedIn handle: placeholders everywhere.
- Real provider logos, real project data, real About and Education text (DEV-007).
- Two items in `changes-from-ux-001.md` need the user's approval (#1 hero size, #14 two-column About).
- Impeccable has a newer version available (v4.13.0); not updated here.

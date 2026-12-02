# CMV Portfolio final tokens (UX-002)

Source of truth: `tokens.css` (light and dark sets, ready for DEV-001). Fonts: `fonts.css`. Names are `kebab-case`. Ratios computed per WCAG 2.2.

## Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-bg` | `#FDFDFD` | `#2B2D42` | Page |
| `--color-surface` | `#F3F5F8` | `#383A4D` | Cards, graph panel, menu panel (light surface vs bg is 1.07:1, so cards rely on border and shadow) |
| `--color-text` | `#1B2A41` | `#FFFFFF` | Body, headings |
| `--color-muted` | `#4A5B72` | `#B9C0D0` | Secondary text, tags, years, toggle outline |
| `--color-accent` | `#2B5A8C` | `#7DB2E6` | Links, Verify, focus ring, current nav, status |
| `--color-accent-contrast` | `#FDFDFD` | `#2B2D42` | Text on accent fill |
| `--color-border` | `#DCE1E9` | `#4D4F60` | Decorative borders and dividers only |
| `--color-tooltip-bg` | `#1B2A41` | `#FFFFFF` | Graph tooltip, inverted from text |
| `--color-tooltip-text` | `#FDFDFD` | `#2B2D42` | Tooltip text |

### Contribution graph ramp

| Token | Light | Dark | Meaning |
|---|---|---|---|
| `--graph-0` | `#DDE1E6` | `#4C4E5F` | No contributions |
| `--graph-1` | `#B3C3D5` | `#4E607E` | 1 to 2 |
| `--graph-2` | `#7F9BB9` | `#6080A6` | 3 to 5 |
| `--graph-3` | `#5379A2` | `#6F9AC7` | 6 to 9 |
| `--graph-4` | `#2B5A8C` | `#7DB2E6` | 10 or more |

Adjacent level contrast, light: 1.37, 1.60, 1.58, 1.57. Dark: 1.29, 1.56, 1.39, 1.32. Level 4 against `--color-bg`: 7.01 light, 6.03 dark (needs 3:1). Level 0 against surface: 1.20 light, 1.36 dark (empty cells are quiet on purpose). Every cell carries an exact-count tooltip and an `aria-label`, so color is never the only signal.

### Contrast (text and control pairs)

| Pair | Light | Dark | Need |
|---|---|---|---|
| text on bg | 14.20 | 13.49 | 4.5 |
| text on surface | 13.22 | 11.17 | 4.5 |
| muted on bg | 6.81 | 7.40 | 4.5 |
| muted on surface | 6.34 | 6.12 | 4.5 |
| muted on chip fill | 5.79 | 5.25 | 4.5 |
| accent on bg | 7.01 | 6.03 | 4.5 (text), 3 (control) |
| accent on surface | 6.53 | 4.99 | 4.5 |
| accent on menu hover tint (6%) | 6.01 | 4.51 | 4.5 |
| accent-contrast on accent fill | 7.01 | 6.03 | 4.5 |
| tooltip text on tooltip bg | 14.20 | 13.49 | 4.5 |
| border on bg (decorative) | 1.29 | 1.67 | none, never the only boundary |

Disabled Verify uses a `--color-muted` outline (6.81 light, 7.40 dark). The theme toggle and menu button have no outline; their icons use `--color-text` (14.20 light, 13.49 dark).

## Type (Open Sans, self-hosted, 400 / 600 / 700)

| Style | Size | Weight | Line height | Tracking | Token |
|---|---|---|---|---|---|
| Hero name | 32px to 52px, `clamp(2rem, 1.4rem + 2.4vw, 3.25rem)` | 700 | 1.05 | -0.025em | `--fs-hero` |
| Hero title | 25px | 600 | 1.2 | -0.012em | `--fs-lg` |
| Hero slogan, about text | 20px | 400 | 1.6 (about 1.7) | 0 | `--fs-md` |
| Section title | 31px | 700 | 1.2 | -0.012em | `--fs-xl` |
| Sub title | 25px | 600 | 1.2 | -0.012em | `--fs-lg` |
| Item title (role, card, project) | 20px | 600 | 1.2 | -0.012em | `--fs-md` |
| Body | 16px | 400 | 1.6 | 0 | `--fs-sm` |
| Nav link | 15px | 600 | 1 | 0 | none (documented value) |
| Wordmark | 20px | 700 | 1 | 0.1em | `--tracking-wordmark` |
| Chip, status, caption, footer | 13px | 600 / 400 | 1.6 | 0 | `--fs-xs` |
| Graph labels | 11px | 400 | 1 | 0 | none (documented value) |

Measure `--measure` 68ch. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`. Numbers in the graph total, years and counter use `tabular-nums`.

## Space, shape, layout

Space: 8, 16, 24, 32, 48, 64, 96, 128 (`--space-1` to `--space-8`). Section padding `--section-pad`: `clamp(4rem, 3rem + 5vw, 7rem)`.
Radius: `--radius` 12 (cards, panels), `--radius-sm` 8 (logo box, tooltip, menu rows), `--radius-pill` 999.
Layout: `--content-max` 1120, `--gutter` 24 / 32 at 768 / 48 at 1200, `--nav-height` 64, `--target-min` 44, `--icon-size` 20.
Focus: `--focus-ring` 2px solid accent, `--focus-offset` 3px.
Shadow (offset plus soft blur, never a hard edge): `--shadow-sm`, `--shadow-md`, `--shadow-tooltip`. Dark values are heavier black.

## Motion

| Token | Value |
|---|---|
| `--dur-fast` | 150ms |
| `--dur-base` | 250ms |
| `--dur-slow` | 400ms |
| `--ease` | `cubic-bezier(0.22, 1, 0.36, 1)` |

Reduced motion: `prefers-reduced-motion: reduce` and `[data-motion="reduce"]` set all durations to 0ms and disable the hero entrance, section reveal, smooth scroll and dot pulse.

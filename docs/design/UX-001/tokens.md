# CMV Portfolio design tokens (UX-001)

Source of truth: `tokens.css` (copy into DEV-001 as CSS custom properties, unchanged). This table mirrors it. Names are `kebab-case`.

## Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-bg` | `#FDFBD4` | `#111A24` | Page background |
| `--color-surface` | `#F6F3C4` | `#18232F` | Cards, graph panel |
| `--color-text` | `#1B2A41` | `#F2EFD6` | Body, headings |
| `--color-muted` | `#4A5B72` | `#A3AFBE` | Secondary text, years, tags, toggle outline |
| `--color-accent` | `#2B5A8C` | `#7DB2E6` | Links, Verify, focus ring, active nav, status |
| `--color-accent-contrast` | `#FDFBD4` | `#111A24` | Text on accent fill (Verify hover) |
| `--color-border` | `#D9D5A6` | `#2A3746` | Decorative card borders and dividers only |

Contribution graph levels `--graph-0` to `--graph-4` are derived with `color-mix` from `text`/`accent` on `surface`. No extra hex values.

### Contrast (WCAG 2.2, computed)

| Pair | Light bg | Light surface | Dark bg | Dark surface |
|---|---|---|---|---|
| text | 13.70 | 12.75 | 15.11 | 13.70 |
| muted | 6.58 | 6.12 | 7.88 | 7.14 |
| accent | 6.77 | 6.30 | 7.84 | 7.11 |

All text pairs pass AA (4.5:1) and most pass AAA. Control boundaries (Verify, toggle, focus ring) use `accent` or `muted`, both above 3:1. `border` is about 1.4:1 and is decorative only: no control is shown by border color alone.

## Type

Font: Open Sans, self-hosted, weights 400, 600, 700. Stack fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.

| Token | Size | Use |
|---|---|---|
| `--fs-xs` | 13px | Tags, captions, footer |
| `--fs-sm` | 16px | Body (base) |
| `--fs-md` | 20px | Card and entry titles, slogan |
| `--fs-lg` | 25px | Hero title line, sub-headings |
| `--fs-xl` | 31px | Section headings |
| `--fs-2xl` | 39px | Hero name, mobile |
| `--fs-3xl` | 49px | Hero name, desktop (`clamp(39px, 7vw, 49px)`) |

Line height `--lh-body` 1.5, `--lh-heading` 1.2. Measure `--measure` 70ch. Scale ratio 1.25.

## Space (8px grid)

`--space-1` 8, `--space-2` 16, `--space-3` 24, `--space-4` 32, `--space-5` 48, `--space-6` 64, `--space-7` 96, `--space-8` 128. Section vertical padding `--space-7`.

## Shape and layout

| Token | Value |
|---|---|
| `--radius` | 12px (cards, panels) |
| `--radius-pill` | 999px (tags, buttons, toggle) |
| `--border-width` | 1px |
| `--content-max` | 1120px |
| `--gutter` | 24px mobile, 32px at 768, 48px at 1200 |
| `--target-min` | 44px |
| `--focus-ring` / `--focus-offset` | 2px solid accent / 3px |

## Breakpoints

| Name | Width | Layout |
|---|---|---|
| mobile | 375 (up to 640) | Menu button, single column, 1-col cards |
| tablet | 768 (641 to 1023) | Links visible, 2-col cards |
| desktop | 1440 (1024 up) | 3-col cards, content capped at 1120 |

## Motion

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 150ms | Hover color, button fill |
| `--dur-base` | 250ms | Theme switch, card lift |
| `--dur-slow` | 400ms | Section reveal |
| `--ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | All transitions (ease-out) |

All durations drop to 0ms under `prefers-reduced-motion: reduce`.

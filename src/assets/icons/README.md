# Icons

Shared SVG icons for the portfolio. Design mockups and the site read from here.

| Folder | Content | Source | License |
|---|---|---|---|
| `ui/` | sun, moon, menu, x, external-link, chevron-down, mail, check | Lucide (`lucide-static` 1.85.0) | ISC, see `LICENSE-lucide.txt` |
| `ui/` | flip | Eva Icons `flip-2-outline` via SVG Repo | MIT |
| `ui/` | linkedin | Authored glyph in the Lucide stroke style (no free set ships a LinkedIn mark) | Project-authored |
| `ui/` | github, gmail (single color, `currentColor`) | Simple Icons 16.39.0 | CC0 1.0 |
| `tech/` | playwright, typescript, postman, katalon, gitlab, jira, jira-xray, jira-xray-icon, confluence, github, laravel, vscode | Iconify `logos` set (gilbarbara/logos) | CC0 1.0 |
| `tech/` | testrail | Devicon 2.18.0 `testrail-original` | MIT |
| `tech/` | google-sheets | Simple Icons path, filled `#34A853` | CC0 1.0 |

Notes:
- Brand marks stay the property of their owners even where the SVG file is CC0 or MIT.
- `tech/jira-xray.svg` is the full wordmark; `tech/jira-xray-icon.svg` is the bolt only, used in chips.
- `tech/github.svg` and `tech/katalon.svg` contain black brand parts. The mockup build swaps black for the theme text color so they stay visible in dark mode (`build.mjs`, function `tech`).
- Downloaded packages live in `downloads/`; only these files are copied here.

## providers/ (certification logos)

| File | Source | License |
|---|---|---|
| anthropic.svg, databricks.svg, aws.svg | Iconify `logos` set (gilbarbara/logos): `anthropic-icon`, `databricks-icon`, `aws` | CC0 1.0 |
| credly.svg | Simple Icons 16.39.0 `credly`, filled `#FF6B00` | CC0 1.0 |
| confluent.svg, confluent-wordmark.svg | Official logo from confluent.io (Confluent, Inc. media file); `confluent.svg` is the circle mark cropped by viewBox | Trademark of Confluent, Inc.; used to identify the issuer of the certificate |
| katalon.svg, postman.svg | Same files as `tech/` | CC0 1.0 |

Not found in any free set or reachable source: ASTQB / ISTQB. The design uses the initials tile ("AS") until an official logo file is supplied. No Pearson mark is used: Credly's mark stands for "Credly by Pearson".
Dark brand parts (`#181818`, `#173361`, `#252f3e`, black) are swapped to the theme text color by `build.mjs`, function `prov`, so they stay visible in dark mode.

ASTQB seal: `astqb.png` is the logo supplied by the user (original 400x400); `astqb.svg` wraps a 132px copy. Trademark of ASTQB; used to identify the certificate issuer.
| cisco.svg | Simple Icons 16.39.0 `cisco`, filled `#049FD9` | CC0 1.0 (Cisco trademark, used to identify the issuer) |

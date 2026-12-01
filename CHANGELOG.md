# Feather Themes — Changelog

All updates are opt-in. A dev reads this file
first, then chooses whether to update, and stays on the old version as long as they want.

## Unreleased

- Rosewood accent changed: `#e5989b` → `#e06a5b` (coral rose), so rosewood no longer shares an accent with golden-hour. 5.55:1 on the rosewood background and 4.98:1 on the surface, both AA. Golden-hour keeps `#e5989b`. The logo stripe, the preview page, the social card, the demo, and the OpenFlex theme copy follow the new accent. Text and muted are unchanged.

- New skill: `skills/same-mark-everywhere/` — keeps the wordmark and the logo the same everywhere they are posted, the same way every time. The wordmark is `feather-themes` (Lora, 44, 600, letter-spacing 2, `#1c1917`); the logo is the cut-out feather from `assets/feather-themes-logo.svg`, one stripe per flagship. Every posting is checked against the canonical files before it ships.

- Heaven calibrated: accent `#b45309` → `#92400e` (4.82:1 → 6.80:1 on the page background, real AA headroom now) and border `#e6dccb` → `#cbb98d` (1.30:1 → 1.85:1, so cards, boxes, and the picker keep a visible edge). Background, surface, text, and muted are unchanged — text 16.78:1 and muted 7.32:1 were already AAA. All 1,125 themes still pass AA, 0 failures.

- Lighter files: the demo GIF is now one small still picture (`assets/demo.webp`), the 86 icons live in 5 small files (`ui/icons-1.svg` to `ui/icons-5.svg`, each under 8 KB) instead of one 26,306-byte file, and this file and `MASTER_MANIFEST.md` are shorter. Same 86 icons, same themes, nothing else changed.

- Bullets and lines: `ui/bullets.css` (6 markers: feather, diamond, chevron, dash, check, dot) and `ui/lines.css` (6 dividers: hairline, accent, dotted, fade, mark, double). CSS only, no images, no JavaScript. The feather marker is the signature leaf, drawn fresh. All colours come from the theme tokens only, so both files flip with the theme.

- Icons redrawn and grown: the icon set went from 31 icons to 86. All 31 original icons were checked against Feather Icons, Lucide, Heroicons, Material Icons, and Font Awesome; 25 were redrawn fresh so none matches another set. 55 new icons added: lips, cloud-rain, cloud-sun, shooting-star, planet, plant, cake, cupcake, cooking, chef-hat, clothes, dress, shoe, settings, download, upload, lock, unlock, eye, eye-off, trash, edit, plus, minus, filter, sort, grid, list, user-plus, users, message, phone, video, mic, speaker, wifi, battery, sun, moon, number-0 through number-9, shape-circle, shape-square, shape-triangle, shape-star, shape-diamond, shape-hexagon. The rarest: lips, shooting-star, planet, cupcake, dress, shoe — no match in Feather Icons or Lucide. Alien and heart unchanged (hers, unique). All icons stay light: 86 icons in 5 files, 27,331 bytes total, about 293 bytes per icon, 1 decimal place max, no gradients, no filters. Nothing else changed.

- New skill: `skills/media-light/` — lightens images, videos, animations, and GIFs. Images: right size, WebP or AVIF, lazy load. Videos: MP4 with H.264, right size and bitrate, short, poster first. Animations: CSS, not video. GIFs: convert to video or replace with CSS.

## 2.0.7 — 2026-11-28

What changed:

- 33 new themes, 1,092 → 1,125: three new flagships — espresso (dark, warm brown; early mornings), rosewood (dark, soft rose; the romantic flagship), heaven (light, soft white; balances Dracula) — plus one new hue in five moods (calm, morning, night, focus, grounded), 30 new generated themes. All 1,125 themes pass WCAG AA text, AAA text, and AA muted, 0 duplicates. The theme-picker and site-orchestrator skills carry the new flagships. `themes/tokens.json` version synced to 2.0.7.

What breaks in 2.0.7:

- Nothing breaking.

## 2.0.6 — 2026-11-28

What changed:

- Three new skills: `skills/mood-picker/` — names the mood, in the preview page's own words; `skills/theme-picker/` — names the theme for the time and task, with the 12-flagship table and the night rule (never a light theme after 9 at night); `skills/site-orchestrator/` — lays out the whole repo and picks its pieces, theme last. All three under 8 KB, owner-agnostic, with trigger lines, real cases, one-line rules, the tag. Nothing else changed.

What breaks in 2.0.6:

- Nothing breaking.

## 2.0.5 — 2026-11-28

What changed:

- agent-etiquette synced from its canonical (keeps this repo's own signature color).
- repo-audit synced from canonical.
- skill-use synced from canonical.
- likeness-gate synced from canonical.

What breaks in 2.0.5:

- Nothing breaking.

## 2.0.4 — 2026-11-28

What changed:

- Four skills updated to the maker's standard (title, trigger, job, steps, real cases, the rule, the tag, under 8 KB): `skills/lightweight-themes/`,
  `skills/media-light/`, `skills/tactile-button-press/`, and
  `skills/theme-contrast/`. Nothing else changed.

What breaks in 2.0.4:

- Nothing breaking.

What a dev should check before updating:

- Run `node bin/feather-fix.mjs` (dry run) and
  `node bin/feather-themes.mjs verify-all` after updating.

## 2.0.3 — 2026-11-25

What changed:

- Explorer now lists all 12 flagships: tokyo-night, catppuccin and
  dracula were missing from the picker in `preview/index.html`
  Added the three, tokens copied exactly from `themes/tokens.json`, states assigned
  (tokyo-night -> night, catppuccin -> calm, dracula -> focus).
  All 12 flagships pass AA text, AAA text, and AA muted. Nothing else changed.
- Versions synced: `themes/tokens.json` now matches `package.json` 2.0.3.

What breaks in 2.0.3:

- Nothing breaking. The explorer simply shows three more flagships in its picker.

## 2.0.2 — 2026-11-25

What changed:

- Duplicate colour sets fixed: 8 pairs shared a colour set (morning and dusk light-crisp themes at the same hue).
  The 8 colliding dusk hues were nudged by 1 degree, so all 1,092
  themes now have a unique colour set (was 1,084). 48 dusk themes change colour slightly; all 1,080 generated themes still pass AA text, AAA text, and
  AA muted (worst text 8.82, worst muted 5.43). Engine change only,
  commit c818fd6.
- Versions synced: `themes/tokens.json` now matches `package.json` 2.0.2.

What breaks in 2.0.2:

- Nothing breaking. The 48 dusk themes that change colour keep the same ids and labels — the colours shift by one degree of hue, so a dev using one of those dusk themes will see a slightly different shade.

## 2.0.1 — 2026-11-25

What changed:

- Engine shrunk: `src/engine.mjs` went from 7,963 bytes to 6,089 bytes,
  under the 6 KB budget (commit 210a0390). Three near-duplicate light/dim/dark branches are now one lookup table, and the wording is shorter. No token, colour, theme id, or theme output changed — all 1,080 generated themes match the old engine exactly.
- Preview wording brought in line: the nine hardcoded flagship wavelength lines in `preview/index.html` now match the engine's shorter wording. The flagship descriptions and state dropdown read the engine live, so they show the shorter text too. Same meaning,
  fewer words. No colours changed.
- Versions synced: `themes/tokens.json` now matches `package.json` 2.0.1.

What breaks in 2.0.1:

- Nothing breaking. No token colour changed.

## 2.0.0 — 2026-11-24

What changed:

- Bug fixer added: `bin/feather-fix.mjs`. Dry run by default; add `--fix` for the safe fixes only. It checks every theme for missing tokens, bad hex, contrast under 4.5:1, duplicate ids, and CSS/JSON out of sync. It fixes the safe ones and reports the rest. It never silently changes a brand colour.
- One-theme export added: `node bin/feather-themes.mjs export <theme-id>`
  with `--format=css|json|tailwind|swift|kotlin|dart`. One theme only,
  never the whole kit. JSON export is the 7 tokens only.
- Switcher menu added: `switcher/feather-switcher.js`, zero
  dependencies, no framework. It builds a small menu from the theme ids
  the dev passes in (default: the 12 flagships), switches with one `data-theme` flip, and saves the pick in localStorage.
- Auto time mode added: `auto/feather-auto-time.js`, browser only, zero
  dependencies. It reads the device clock, picks one of five windows (morning, midday, afternoon dip, evening, late night), and re-checks only at the next window boundary. A manual
  pick always wins and stops auto until the user taps Auto again.
- Calm wording fixed: calm is no longer listed as `440-475 nm`. It now
  reads "Low saturation + low brightness first", with the science text
  "Low-chroma, low-brightness cool tones calm first; hue is second, and
  blue near the 480 nm melanopsin peak alerts if bright, so calm is not
  a wavelength alone." Wording fix only, in `src/engine.mjs` and `README.md`.
- Versions synced: `themes/tokens.json` now matches `package.json` 2.0.0.

What breaks in 2.0.0:

- Nothing breaking. No auto-update code was added, and nothing here phones home, downloads, or updates itself.

What a dev should check before updating:

- Install it: `npm install feather-themes@2.0.0`.
- Run `node bin/feather-fix.mjs` (dry run) and
  `node bin/feather-themes.mjs verify-all` after updating.
- If they use a pinned theme id, check it still exists with `node bin/feather-themes.mjs list`.

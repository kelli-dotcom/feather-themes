# Feather Themes — Active Handoff (`HANDOFF.md`)

> **Owner:** CRTA Tech Solutions  
> **Repository:** `https://github.com/kelli-dotcom/feather-themes`  
> **Status:** `v2.0.7` — Preview page (`https://kelli-dotcom.github.io/feather-themes/preview/`) redesigned 2026-11-27 in plain language, feathericons.com structure: header, tagline, Get started → GitHub, Customize panel, clean theme grid. No jargon on the page, no theme colours altered. Powered by `themes/themes.css`, `ui/fonts.css` (`Lora` + `Source Sans 3`), `ui/buttons.css` (`.ft-btn` / `.ft-btn-secondary`), `auto/feather-auto-time.js`, and `src/engine.mjs`. Downstream: Openflex uses the themes, not the preview page — no impact on Openflex or CRTA apps. New skill `skills/media-light/` added 2026-11-27: lightens images, videos, animations, and GIFs without losing quality. Icons redrawn and grown 2026-11-27: all 31 icons checked against Feather Icons, Lucide, Heroicons, Material Icons, and Font Awesome; 25 redrawn fresh so none matches another set (cloud is byte-identical to Feather no more); 55 new icons added (lips, cloud-rain, cloud-sun, shooting-star, planet, plant, cake, cupcake, cooking, chef-hat, clothes, dress, shoe, settings, download, upload, lock, unlock, eye, eye-off, trash, edit, plus, minus, filter, sort, grid, list, user-plus, users, message, phone, video, mic, speaker, wifi, battery, sun, moon, number-0 through number-9, shape-circle, shape-square, shape-triangle, shape-star, shape-diamond, shape-hexagon) — 86 icons total, 27,331 bytes in 5 files, about 293 bytes per icon average, 1 decimal place max, no gradients, no filters. Alien and heart unchanged (hers, unique). Bullets and lines added 2026-11-27: `ui/bullets.css` (6 markers: feather, diamond, chevron, dash, check, dot) and `ui/lines.css` (6 dividers: hairline, accent, dotted, fade, mark, double) — CSS only, theme tokens only, no hardcoded colours. Downstream: OpenFlex onboarding uses them for its benefits checklist and section breaks — no impact on existing OpenFlex styles.

## Verification Command
```bash
node bin/feather-fix.mjs && node bin/feather-themes.mjs verify-all
```

Completed 2026-11-28 (v2.0.4): retro-updated four skills to the maker standard — lightweight-themes, media-light, tactile-button-press, theme-contrast.

Completed 2026-11-28 (v2.0.6): three new skills — mood-picker, theme-picker, site-orchestrator.

Completed 2026-11-28 (v2.0.7): 33 new themes — espresso, rosewood, heaven flagships + 1 new hue in calm, morning, night, focus, grounded; 1,125 themes, 0 duplicates, 0 contrast failures; tokens.json version synced to 2.0.7.
Completed 2026-11-29: docs/START_HERE.md filled — the plain start-here page (where you stand, what this is, what you need).
Completed 2026-11-30: new skill — same-mark-everywhere. The wordmark and the logo are the same everywhere they are posted, checked against assets/feather-themes-logo.svg and themes/tokens.json before shipping.

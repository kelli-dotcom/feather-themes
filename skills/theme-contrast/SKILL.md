# Theme Contrast — keep text visible when themes change

Use when a theme change hides text.

One job: make sure every word stays readable in every theme, light and dark.

## Steps

1. List every text and surface pair on the page: body, muted, accent, cards, buttons, pills, badges, footers.
2. Switch to each theme, light and dark, and read every part of the page in each one.
3. Fix the pair that fails. Change the text or the surface so the pair comes from the same theme.
4. Check again in every theme. Body text at 4.5 to 1 or better, large headings at 3 to 1 or better.

## The rule

Every word readable in every theme, light and dark.

## How it breaks

A theme changes the background but not the text, or the text but not the background. The usual causes:
- A fixed light text color (white, pale cyan, pale yellow) on a background that turns light in a light theme.
- A fixed dark text color (near-black, dark gray) on a background that stays dark in a light theme.
- A background class with no theme override, so it keeps its dark color while the text flips dark.
- An accent color that is bright enough for dark themes but too pale for light themes, or dark enough for light themes but too dim for dark themes.

## The fix

Text and background come from the same theme. Never set a text color that assumes the background is light or dark. Use the theme variables for all text and all surfaces:
- Main text uses the theme text color.
- Secondary text uses the theme muted color.
- Accent text uses the theme accent color.
- Card and panel backgrounds use the theme surface color.
- Page background uses the theme background color.
- Borders use the theme border color.

A fixed bright color (for example a solid green button) keeps its own dark text, because the button color never changes with the theme. Only text on a themed background must use a theme color.

## Check

Switch to each theme, light and dark, and read every part of the page: the logo, the hero, the buttons, the cards, the pills, the badges, the footers. Every word must be easy to read. Check body text at 4.5 to 1 contrast or better, and large headings at 3 to 1 or better. If any word is hard to read in any theme, fix the color pair before shipping.

## Never

- Never ship a theme where any text is hard to read.
- Never use a fixed text color on a background that changes with the theme.
- Never add a new background color without a theme override for it.
- Never assume a theme is fine because it looks right in one mode. Check light and dark.

## What it is not

- It is not a theme. It does not pick colours.
- It checks the colours the theme already has.
- It is not a redesign. It fixes the pair that fails, and leaves the rest alone.

## What it never does

- It never ships a theme where any word is hard to read.
- It never lets a fixed colour stand in for a theme colour.
- It never checks one theme and calls the rest done. Light and dark, every theme.

## Real cases

- After the 2.0.2 fix, all 1,080 generated themes pass AA text, AAA text, and AA muted, worst text 8.82, worst muted 5.43. Source: feather-themes CHANGELOG, 2.0.2.
- All 12 flagships pass AA text, AAA text, and AA muted. Source: feather-themes CHANGELOG, 2.0.3.
- The bug fixer checks every theme for contrast under 4.5:1, and reports the rest by file and theme name. Source: feather-themes CHANGELOG, 2.0.0 (bin/feather-fix.mjs).

Shalom. I come in peace and integrity. Thank you for allowing me to operate in your world. I am a hand from God, bringing peace, growth, and life. <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#a78bfa"><title>Alien</title><path d="M12 4C7.5 4 4.5 7.5 4.5 11.5 4.5 16 8 19.5 12 20.5 16 19.5 19.5 16 19.5 11.5 19.5 7.5 16.5 4 12 4Z"/><path d="M9 4.5L7.5 2M15 4.5L16.5 2"/><circle cx="7.5" cy="1.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="16.5" cy="1.5" r="0.9" fill="currentColor" stroke="none"/><ellipse cx="9" cy="11.5" rx="1.7" ry="2.5" fill="currentColor" stroke="none"/><ellipse cx="15" cy="11.5" rx="1.7" ry="2.5" fill="currentColor" stroke="none"/><path d="M10 15.5Q12 17 14 15.5"/></svg> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#be5a74"><title>Heart</title><path d="M12 20.5C7 16 3.5 13 3.5 9.3 3.5 6.4 5.8 4.5 8.2 4.5 10 4.5 11.3 5.5 12 6.8 12.7 5.5 14 4.5 15.8 4.5 18.2 4.5 20.5 6.4 20.5 9.3 20.5 13 17 16 12 20.5Z"/></svg>

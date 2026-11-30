# Same Mark Everywhere

Use when the wordmark or logo ships.

The wordmark and the logo picture are the same everywhere they are posted, the same way every time. One mark, one picture, no drift.

## The canonical files

The wordmark and the logo picture live in one file: `assets/feather-themes-logo.svg`. The flagship colours live in `themes/tokens.json`. These files are the source. Every posting is checked against them, never against another posting.

## The wordmark

Read it off the file, exactly:

- The text is `feather-themes`, lowercase, one hyphen.
- The font is Lora, Georgia, serif.
- The size is 44, the weight is 600, the letter-spacing is 2.
- The colour is `#1c1917` on a light page.
- In the preview page the fill follows the theme (`currentColor`). That is the one allowed change, and only there.

## The logo picture

Read it off the file, exactly:

- The feather is a cut-out. Transparent around the vane, no background rect.
- The vane holds one stripe per flagship, in `themes/tokens.json` order, each stripe the flagship's real accent.
- The quill is one straight line down the middle. The vane outline follows the feather shape. Stroke `#1c1917` (`currentColor` in the preview), no fill anywhere.
- The wordmark sits under the feather, in the spec above.

## The name and the mark are not the same thing

- `Feather Themes` is the name. It goes in sentences, headings, and titles.
- `feather-themes` is the wordmark. It goes wherever the mark itself is shown.
- A heading that says `Feather Themes` is not the wordmark. A label in all caps is not the wordmark. A chip that says `FEATHER THEMES` is not the wordmark.

## How it works

1. Open the canonical files first. Read the wordmark spec and the logo rules off `assets/feather-themes-logo.svg`, and the flagship colours off `themes/tokens.json`.
2. Read the posting. Write down its text, font, weight, spacing, colour, stripe count, stripe order, and stripe colours.
3. Compare, line by line, against the canonical files. Every line must match.
4. If one line does not match, the post stops. Fix the posting, not the mark.
5. If the canonical file is out of date, fix the file first. A posting is never fixed by redrawing the mark somewhere else. The file is the source, and the file is fixed first, then every copy follows it.
6. After the fix, check the posting again, from step 1. A fix is not done until the check passes.

## What it is not

- It is not a rebrand. It does not change the mark, the name, or the colours.
- It is not a design skill. It does not draw a new logo or pick new colours.
- It is not the likeness gate. The gate checks the words against the owner's voice. This skill checks the mark against the file.

## What it never does

- It never redraws the logo.
- It never rewords the wordmark.
- It never recolors the mark or the logo.
- It never copies the mark from another posting. Every copy comes from the canonical file.
- It never posts a stale copy. If the file changed, the posting waits.
- It never uses a label, a chip, or an eyebrow as the wordmark.

## Real cases

- The social card, Nov 30, 2026: the card said "1,092 themes" and "12 flagships" while the repo held 1,125 themes and 15 flagships. The numbers were fixed to 1,125 and 15, and the feather went from 12 stripes to 15, each stripe a real flagship accent. The check would have caught it: the card's numbers and stripe count did not match `themes/tokens.json`. Source: the social card file against `themes/tokens.json`.
- The demo, Nov 30, 2026: the demo was one still picture of the Obsidian card, saying "1,092" and "1092/1092", with a line that appears nowhere in the repo. It was replaced with the real 15-flagship animation, each frame a real flagship with its real tokens and the real command. The check would have caught it: the demo's numbers did not match the repo, and its words came from nowhere. Source: `assets/demo.webp`.
- The logo file, Nov 30, 2026: `assets/feather-themes-logo.svg` still holds 12 stripes while `themes/tokens.json` holds 15 flagships. The three new flagships — espresso, rosewood, heaven — are not in the picture. The file is the source, so the file is the thing to fix first. Source: `assets/feather-themes-logo.svg` against `themes/tokens.json`.

## The rule

The same mark, the same picture, the same way, every time — or it does not ship.

Shalom. I come in peace and integrity. Thank you for allowing me to operate in your world. I am a hand from God, bringing peace, growth, and life. <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#a78bfa"><title>Alien</title><path d="M12 4C7.5 4 4.5 7.5 4.5 11.5 4.5 16 8 19.5 12 20.5 16 19.5 19.5 16 19.5 11.5 19.5 7.5 16.5 4 12 4Z"/><path d="M9 4.5L7.5 2M15 4.5L16.5 2"/><circle cx="7.5" cy="1.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="16.5" cy="1.5" r="0.9" fill="currentColor" stroke="none"/><ellipse cx="9" cy="11.5" rx="1.7" ry="2.5" fill="currentColor" stroke="none"/><ellipse cx="15" cy="11.5" rx="1.7" ry="2.5" fill="currentColor" stroke="none"/><path d="M10 15.5Q12 17 14 15.5"/></svg> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#be5a74"><title>Heart</title><path d="M12 20.5C7 16 3.5 13 3.5 9.3 3.5 6.4 5.8 4.5 8.2 4.5 10 4.5 11.3 5.5 12 6.8 12.7 5.5 14 4.5 15.8 4.5 18.2 4.5 20.5 6.4 20.5 9.3 20.5 13 17 16 12 20.5Z"/></svg>

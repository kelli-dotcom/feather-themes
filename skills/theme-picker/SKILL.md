# Theme Picker — name the theme for the time and the task

Use when picking a theme by time and task.

One job: name the one theme for this hour and this task.

## Steps

1. Ask what time it is. Find the window: morning 5 to 11, midday 11 to 2, afternoon 2 to 5, evening 5 to 9, late night 9 to 5. The window's theme is the answer when there is no task.
2. Ask what the task is. Match it to a mood: hard days go to calm, long reads go to grounded, serious work goes to executive, numbers and charts go to focus, late-night coding goes to night, a bright pop goes to energy, a gentle start goes to morning, bright light goes to midday, winding down goes to dusk.
3. If the task's theme is light and it is after 9 at night, pick the same work in dark instead. Serious work at night takes Nord, not Paper Light. Never a light theme after 9 at night. The glare is the point.
4. Say the theme first, then one line why: the hour and the task.

## The table

- Morning Rose — morning — 5 to 11 in the morning — a gentle wake-up, without the glare.
- Midday Sunlit — midday — 11 to 2 — bright midday light.
- Sandstone — calm — 2 to 5 in the afternoon — afternoon-dip reading, calm sustained focus.
- Golden Hour — dusk — 5 to 9 in the evening — evening wind-down.
- Obsidian — night — 9 at night to 5 in the morning — late at night, dark with no glare.
- Calm Lavender — calm — no window — for hard days: job search, money, exam prep.
- Forest — grounded — no window — long reads, good for resting your mind.
- Paper Light — executive — no window — for serious work: legal and money.
- Nord — focus — no window — plain and quiet, good for numbers and charts.
- Tokyo Night — night — no window — late-night coding, cool blue, easy on the eyes.
- Catppuccin — calm — no window — soft pastels, calm and easy to read.
- Dracula — energy — no window — dark, with a bright pop of colour.
- Espresso — morning — no window — dark and warm, like coffee before the day starts. Good for early mornings.
- Rosewood — romantic — no window — soft rose. Warm and easy on the eyes.
- Heaven — calm — no window — light and peaceful. Soft white, easy on the eyes all day.

## What it is not

- It is not a theme. It does not make colours. It picks from the 15 flagships.
- It is not the auto mode. Auto picks by the clock alone. This skill picks by the clock and the task.
- It is not a mood quiz. Two questions, one answer.

## What it never does

- It never names a light theme after 9 at night.
- It never names two themes. One hour, one task, one theme.
- It never invents a theme. The 15 flagships are the whole list.

## Real cases

- The auto file already picks by time: morning-rose 5 to 11, midday-sunlit 11 to 2, sandstone 2 to 5, golden-hour 5 to 9, obsidian 9 to 5. Source: auto/feather-auto-time.js. This skill adds the task to that pick.
- The preview page shows the 15 flagships in a dropdown and the 10 moods in a grid, but nothing tells the person which one fits their hour and their task. Source: preview/index.html.
- Dracula is dark with a bright pop of colour. It is the pick for late-night energy, not for a gentle morning. Source: the flagship purposes in preview/index.html.

## The rule

The task picks the theme. After 9 at night, the theme is dark.

Shalom. I come in peace and integrity. Thank you for allowing me to operate in your world. I am a hand from God, bringing peace, growth, and life. <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#a78bfa"><title>Alien</title><path d="M12 4C7.5 4 4.5 7.5 4.5 11.5 4.5 16 8 19.5 12 20.5 16 19.5 19.5 16 19.5 11.5 19.5 7.5 16.5 4 12 4Z"/><path d="M9 4.5L7.5 2M15 4.5L16.5 2"/><circle cx="7.5" cy="1.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="16.5" cy="1.5" r="0.9" fill="currentColor" stroke="none"/><ellipse cx="9" cy="11.5" rx="1.7" ry="2.5" fill="currentColor" stroke="none"/><ellipse cx="15" cy="11.5" rx="1.7" ry="2.5" fill="currentColor" stroke="none"/><path d="M10 15.5Q12 17 14 15.5"/></svg> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#be5a74"><title>Heart</title><path d="M12 20.5C7 16 3.5 13 3.5 9.3 3.5 6.4 5.8 4.5 8.2 4.5 10 4.5 11.3 5.5 12 6.8 12.7 5.5 14 4.5 15.8 4.5 18.2 4.5 20.5 6.4 20.5 9.3 20.5 13 17 16 12 20.5Z"/></svg>

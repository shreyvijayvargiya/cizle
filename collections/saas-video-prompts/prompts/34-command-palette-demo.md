# 34. Command palette demo

A keyboard shortcut opens a palette, a query is typed and the results morph into the exact screen the user wanted. Perfect for dev tools and productivity apps.

- **Category:** GitHub repo and developer-tool videos
- **Format:** 16:9, 10s
- **You bring:** The query and the screen it opens
- **Demo video:** ../videos/34-command-palette-demo.mp4
- **Credit:** cizle

## Prompt

```text
Create a 10-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. A single paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a dark workspace (#0D1017) with a blurred, dimmed app screen behind everything (a sidebar, a header bar and a few content blocks). The palette is a 960px wide panel with a 28px corner radius, a frosted dark fill, a thin light edge and a large soft shadow. Use a clean system sans throughout.

Timeline:
0s to 3s: two keycaps for {{shortcut_keys}} rise into the centre, press down together with a small squash and a click ring, then dissolve into the palette, which scales from 92% to 100% while the background blurs a further 12px. The empty search field shows a blinking caret and six result rows (for example: invite teammates, create invoice, export report to PDF, open billing settings, toggle dark mode, search customers).
3s to 7s: "{{query_text}}" types in at about 9 characters per second. After each character the rows rescore: matching rows rise and non-matching rows sink and dim, moving smoothly to their new slots. The best match gets an accent highlight and a return-key hint.
7s to 10s: the highlighted row expands (power3.inOut, 0.9s) into a full panel for "{{target_screen_name}}", with a title, three skeleton content blocks and a small success tick.

Parameters: {{shortcut_keys}}, {{query_text}}, {{target_screen_name}}
```

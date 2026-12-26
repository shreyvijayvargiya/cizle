# Roadmap teaser

## Fill these first
| Variable | Meaning |
|---|---|
| `{{PRODUCT_NAME}}` | Product or brand name |
| `{{TAGLINE}}` | One line, what it does |
| `{{BRAND_HEX}}` | Accent colour, e.g. #ff5c2b |
| `{{CTA_TEXT}}` | What the viewer should do next |
| `{{LOGO_PATH}}` | Path to the logo, e.g. ref/logo.svg |
| `{{ASPECT_RATIO}}` | 16:9, 9:16 or 1:1 (suggested: 9:16) |

## Project
Make a video for {{PRODUCT_NAME}} ({{TAGLINE}}) at {{ASPECT_RATIO}}. Accent {{BRAND_HEX}}, logo {{LOGO_PATH}}, final call to action "{{CTA_TEXT}}".
Read ref/brand.json for facts. Put every time in timing.json and draw each frame from `renderAt(t)` in src/. Frame 1 is lit and moving.

**Goal:** show direction and momentum. Users see the product is alive, contributors see where to help, investors see the plan.

## Structure and motion
1. **Hook (2-3 s)** `title`: "What we're building next" or the biggest thing coming.
2. **The timeline (8-10 s)** `timeline`: three or four items labelled Now, Next, Later, each in 6 words or fewer. They arrive in order and the Now item pulses.
3. **Why it matters (4 s, optional)** `bullets`: what the first item unlocks for users.
4. **Outro (3 s)** `outro`: "Tell us what to build" with the issues or feedback URL.

## In each style
- **Clean:** a vertical line with dots, the current item highlighted.
- **Clay:** soft milestones along a winding path.
- **Glass:** glowing nodes on a timeline over a drifting backdrop.
- **Isometric:** a road of blocks climbing a staircase, each block a milestone.
- **Hand-drawn:** a hand-drawn treasure map with an X at "Now".
- **ASCII:** a `todo.md` with `[x]`, `[~]` and `[ ]` boxes.

## Rules
- Items come from a public roadmap, open issues, milestones or recent commits. Never invent a feature to look busy.
- Label it as direction, not a promise. No dates unless a source gives one.
- Use only "Now", "Next" and "Later" (or the source's own labels) so nobody reads a deadline into it.

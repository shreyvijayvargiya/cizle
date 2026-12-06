# 46. Before and after wipe

A vertical divider sweeps across one screen: the cluttered old workflow becomes the clean new one.

- **Category:** Product UI showcases and feature rollouts
- **Format:** 16:9, 8s
- **You bring:** Old workflow vs new workflow
- **Demo video:** ../videos/46-before-and-after-wipe.mp4
- **Credit:** cizle

## Prompt

```text
Create an 8-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 8s.

Look: a near-black backdrop (#0B0D12) with a large 1500x820px app window centred on it, 28px corner radius, a thin top bar with three dots. Use a clean system sans throughout. Two versions of the same window are stacked exactly on top of each other. The BEFORE version is cluttered and slightly off-grid: {{old_state}} shown as overlapping small panels, mismatched greys, tiny labels, two red alert badges and uneven spacing. The AFTER version is calm: one clear column, generous space, a single accent colour (#4C7DFF) and the state "{{new_state}}" as one large, well-set headline with two supporting rows.

Timeline:
0s to 2s: the BEFORE window holds with a slow 1% drift so it feels alive. Small chips in the corner read "Before".
2s to 6s: a thin white vertical divider with a round handle sweeps from the left edge of the window to the right edge (power2.inOut). Everything left of the divider shows the AFTER version, everything to the right still shows BEFORE; the chip swaps to "After" when the divider passes the middle. As the divider passes, the cluttered elements near it jitter once and settle into the clean layout.
6s to 8s: the divider fades out, the clean window holds and a bold proof number "{{proof_number}}" counts up beneath it (or fades in if it is not a number) in the accent colour at 96px, with a short caption below.

Parameters: {{old_state}}, {{new_state}}, {{proof_number}}
```

# 45. Notification cascade: chores the product removes

Stacked notification cards drop in, each naming a chore your product removes, then collapse into one calm checkmark.

- **Category:** Product UI showcases and feature rollouts
- **Format:** 9:16, 10s
- **You bring:** The chores your product removes
- **Demo video:** ../videos/45-notification-cascade-chores-the-product-removes.mp4
- **Credit:** cizle

## Prompt

```text
Create a 10-second vertical animation at 1080x1920 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline, advanced by the animation clock only: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a deep midnight background (#0A0F1F) with a soft blue radial glow behind the centre. Notification cards are 900x150px, 36px corner radius, frosted white at 10% opacity with a 1px light edge, a 78px rounded icon square on the left, a bold 34px title and a 24px muted subline reading "now, {{brand_name}}". Use a clean rounded sans throughout.

Timeline:
0s to 3s: the four chores from {{chore_list}} drop in one at a time from above the frame, 0.7s apart. Each lands with a small bounce (back.out 1.6) and pushes the earlier cards 170px down, so the cards form a growing column in the upper two thirds. A red badge in the top right counts 1, 2, 3, 4 as each lands.
3s to 7s: urgency. The column tightens to a 40px offset between cards and shakes (a 6px horizontal jitter at about 14Hz that grows in strength), while the badge pulses and the glow turns warm red.
7s to 10s: every card scales down and flies into the centre at the same time (power3.inOut, 0.9s), merging into one 300px circle. The glow turns calm green, a white checkmark draws inside the circle with a stroke animation, then "{{brand_name}}" appears under it in 64px bold and "{{closing_line}}" fades up below at 34px.

Parameters: {{chore_list}} (four short chores), {{brand_name}}, {{closing_line}}
```

---
id: cizle:product-launch-film
title: Product launch film with an anchored logo, in Claude Code
author: cizle
authorUrl: https://www.cizle.dev
category: motion
tags: motion graphics, product launch, claude code, saas, logo animation, html to mp4
model: Sonnet 5.6
lang: en
added: 2026-12-26
duration: 28 seconds
resolution: 1920x1080
aspect: 16:9
fps: 30
tools: Claude Code, HTML, JavaScript, headless Chrome, ffmpeg, Python 3
audio: original 120 BPM beat and effects, synthesised in code
video: /videos/prompts/cizle-product-launch-film.mp4
poster: /videos/prompts/cizle-product-launch-film.jpg
---

Make a 28 second, 1920x1080, 30 fps product launch film for my product, built entirely as code and rendered to MP4 on this machine. One idea holds it together: my logo stays on screen as the anchor while the world behind it changes on the beat.

INPUTS (ask me once for anything missing, then start)
- Product name, website and logo (SVG, so its parts can move separately)
- One hook line, one end line and the call to action
- 4 real numbers about the product. Never invent a number
- 4 to 6 features, each with a page on my site to screenshot
- Brand colours. Default: monochrome (#000, #111, #ebebeb, #fff, greys)
- Fonts: one display, one body

HOW TO BUILD IT
1. One HTML page at 1920x1080. Everything on screen is a pure function of time: window.renderAt(t) draws the frame for second t. No CSS transitions, no CSS animations, no setTimeout, no Math.random while drawing.
2. Wait for document.fonts.load and every image decode, then set window.ready = true.
3. Screenshot my real pages with headless Chrome at 1600x1000. Do not mock the product.
4. A small Node script drives headless Chrome over the DevTools protocol, calls renderAt(f / 30) for each frame and pipes the frames into ffmpeg (libx264, yuv420p, CRF 18, faststart).
5. Inline the logo SVG and give it helpers: rise (parts enter one by one with a back ease), wave (a gentle bounce, part after part), at(x, y, scale).
6. Easing: cubic ease-out for text and panels, back ease-out for anything that pops. Each scene starts with a 6% scale punch that settles in 0.22 s. Hard cuts, no cross-fades.

SCENES (seconds)
0.0-2.5  Black to light-grey vertical gradient. Logo parts rise in one by one. Hook line fades up under it.
2.5-5.0  A tilted wall of real product thumbnails, rows drifting in opposite directions. A dark rounded plate pops in the middle holding the logo and one sentence.
5.0-7.5  Light background. Headline, then 4 white stat cards that rise in order and count up to the real numbers.
7.5-10.25, 10.25-12.75, 12.75-15.5  Three features, alternating dark and light. Small logo top left, large feature name and one plain sentence on the left, 3 pill labels that appear one by one, and a browser window with the real screenshot sliding in from the right with a slight 3D turn. Keep the whole window inside the frame.
15.5-18.0  A fourth feature: a real dialog or detail view from the product popping in large on the right.
18.0-21.75  Dark. A headline, a terminal that types the real install or connect command at about 50 characters a second, then 5 white step cards that pop in one after another.
21.75-24.0  Light. Two panels rise from below: content or guides on one side, the paid offer on the other.
24.0-28.0  End card: logo, end line, one large button with the website that pulses on the beat, one small line about price or sign-in that is true.

SOUND (no downloaded music)
- Write a Python script that synthesises a 120 BPM bed to WAV: kick on each beat from 1.5 s, off-beat hat, clap on 2 and 4, bass moving A A F G, a quiet pad, and a held major chord with a hit at 24 s. Fade the last 1.2 s.
- Effects: a whoosh 0.2 s before every cut, ticks while text types, a pop for each card, a rise before the end card, a hit and a chime on it.
- Mix with ffmpeg adelay and amix, then a limiter at 0.95. Peak below -1 dB.

CHECK BEFORE YOU SAY IT IS DONE
- Render one still per scene, put them on a contact sheet and look at it. Fix clipped text, anything off frame, and unreadable small type.
- Then render the full film, sample it at 1.5 frames a second and look again.
- Report duration, resolution and audio peak with ffprobe and volumedetect.
- List anything on screen that belongs to someone else, such as user thumbnails or artwork, so I can decide whether to keep it.

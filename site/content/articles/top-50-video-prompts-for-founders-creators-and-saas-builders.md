---
title: "50 video prompts for founders, creators and SaaS builders"
description: "50 free, copy-paste AI video prompts for launch videos, app previews, explainers and showreels. Each one sits under the demo video it made."
date: 2026-12-20
updated: 2026-12-26
tags: [video prompts, launch video, claude code, saas]
kicker: "Video prompts"
related: [cizle-pro-video-prompt-packs, top-free-audio-for-launch-videos]
toc: 3
---
# 50 video prompts for founders, creators and SaaS builders. Bookmark this.


Most people use AI video the same way: open a blank box, type a vague idea, get something generic.

The people getting good results are not better at typing. They start from a prompt that already worked, and they change one line.

So here are 50 of them. Every one has the video it made right above it, and the full prompt right below it. Watch, copy, paste, ship.

All 50 are from **cizle.dev**, a library of prompts that already worked, each with the video to prove it.

[TOC]

## New to cizle? Start here

**What it is.** cizle is a library of prompts that already worked. Every prompt sits next to the video it made, so you can watch before you copy. There are video prompts, image prompts, an audio library and Claude Code skills, all at **cizle.dev**.

**Why I made it.** The prompts behind the videos you keep seeing are often thousands of characters long: a role, a beat map, exact timings, palettes, guardrails, and a list of things to ask you first. Nobody types that from memory, and most people never see it. I wanted one place where you can watch the result first, then copy the prompt that made it.

**How to use it.**
1. Open cizle.dev and pick Videos, Images, Audio or Pro.
2. Watch the demo. If it is what you want, copy the prompt.
3. Paste it into Claude Code from your project folder and answer what it asks.

I wrote the full walkthrough, with the six Pro packs, here: [Stop writing video prompts from scratch. Copy the ones that have already made the video.](https://x.com/treyvijay/status/2133589110984261828)

The 50 below are free to read and copy.

## How to use these

1. Pick the video you want to make. Watch it.
2. Copy the prompt block under it with the Copy button.
3. Paste it into Claude Code, from your project folder. If it can see your repo, landing page or running app, the video is made from your real product.
4. Answer the questions it asks. Look at the stills before the full render and say what to change.

```mermaid
flowchart LR
  A[Pick a video] --> B[Watch the demo]
  B --> C[Copy the prompt]
  C --> D[Paste into Claude Code]
  D --> E[Answer its questions]
  E --> F[Check the stills, then render]
```

Where a prompt has a placeholder like `[YOUR URL]`, `[YOUR PRODUCT]` or `[YOUR REPO]`, replace it with yours.

## What is in here

- **For founders: launch day** (14). Teasers, launch films and URL-to-video prompts for Product Hunt, X, LinkedIn and your landing page.
- **For SaaS builders: product, UI and app videos** (16). App Store previews, UI motion, feature releases, before and after, metrics.
- **For creators: explainers, reels and music** (20). Explainers, showreels, code-only motion and music videos.

| Section | Prompts | Best for |
|---|---|---|
| [For founders: launch day](#for-founders-launch-day) | 14 | Product Hunt, X, LinkedIn, landing page hero |
| [For SaaS builders: product, UI and app videos](#for-saas-builders-product-ui-and-app-videos) | 16 | App Store previews, feature releases, metrics |
| [For creators: explainers, reels and music](#for-creators-explainers-reels-and-music) | 20 | Explainers, showreels, code-only motion, music videos |

Bookmark it. You will want one of these on launch day.

---

## For founders: launch day

The video every product needs on day one. Use these for Product Hunt, X, LinkedIn and your landing page hero.

### 1. Launch teaser

Cinematic launch announcement: tension, build, reveal, one proof beat, outro. Fewer words than any other type.
**Format:** 9:16, 20s

<video src="https://www.cizle.dev/videos/blog/launch-teaser.mp4" poster="https://www.cizle.dev/videos/blog/launch-teaser.jpg" title="Launch teaser" controls muted loop playsinline width="100%"></video>

```prompt
Make a Launch teaser video for [YOUR PRODUCT URL]. Follow this guide exactly, using only facts from the product's own pages.

**Goal:** hype. Make people want to click on launch day (Product Hunt, X, LinkedIn, a GitHub release).

## Structure and motion
1. **Tension (2-3 s)** `title`: a short line about the problem or the status quo. Slow entrance, a held beat.
2. **Build (2-3 scenes, 2 s each)** `title`: one or two words of big type per scene, quick cuts, each entrance faster than the last.
3. **Reveal (3 s)** `title` then `screenshot`: product name + one-liner, then the best screenshot.
4. **One proof beat (2 s, optional)** `stats`: a real number.
5. **Outro (3 s)** `outro`: "Live now" / "Out today" + URL.

## In each style
- **Clean / Glass:** dark, glowing, trailer-like. Glass orbs drift behind huge type.
- **Clay:** a toy-box launch: words bounce in, the reveal pops like a surprise.
- **Isometric:** the product assembles from blocks; the reveal is the last cube clicking in.
- **Hand-drawn:** a doodled countdown that ends in a bold underlined name.
- **ASCII:** a boot sequence: `> init`, `> loading...`, `> LIVE NOW`.

## Rules
- Fewer words than any other type. Big, bold typography.
- Pace: fast. Music mood: cinematic or energetic.
- If narration is on, it is sparse and dramatic: short sentences with pauses.
- Claims must still be true: only real numbers and real features from the brief.
```

### 2. 70-second SaaS launch film with voiceover

Timestamped script for a lead-finding product: three signals, an offer, a CTA. Hard rule: never show the product posting or messaging on the user's behalf, no invented stats.
**Format:** 70s, 1920x1080, voiceover

<video src="https://www.cizle.dev/videos/blog/70-second-saas-launch-film-with-voiceover.mp4" poster="https://www.cizle.dev/videos/blog/70-second-saas-launch-film-with-voiceover.jpg" title="70-second SaaS launch film with voiceover" controls muted loop playsinline width="100%"></video>

```prompt
<inputs>
Ask me for: my product name, my logo (SVG or high-res PNG), my brand colours (or pull them from my logo), what my product does in one line, the 3 signals it finds, and the offer for the end ("100 free leads"). If I skip any, use the defaults: product "athra", a simple white mark, a calm blue family (hue ~211, X blue #1D9BF0 for X UI), "finds high-intent people on X and shows the post that proves it", signals "hiring posts" / "asking for recs" / "competitor complaints", offer "100 free leads, no subscription".
</inputs>

<direction>
A 70.8 s product launch film, 1920x1080, 60 fps (f0–f4245), with voiceover and music. Feeling: a founder's bad day turning into relief. Clean white SaaS world, soft 3D, everything tilts in real perspective.
Palette: my brand colours mapped onto these roles; if I give none: white page, soft blue gradients (#FFFFFF → #EAF3FC → #BFDCF6), mid blue #8EC1F0, deep blue #2F6FC0, X ink #0F1419, grey #536471, border #EFF3F4, X blue #1D9BF0 only on X UI. Captions in Poppins 600, UI in Inter. No purple, no orange.
Background for brand scenes: a 160 px tile grid (2 px white lines at 55%) over a soft radial gradient, a few tiles slightly brighter, slowly breathing.
Captions: short lines centred above the action, one accent phrase per line in the brand blue, words reveal as they are spoken.
Motion law: arrive fast, land soft. Nothing freezes. Real 3D (perspective, rotateX/Y, translateZ) on cards, tables and tiles. Blur follows speed. Every scene cut sits on the voiceover.
</direction>

<script>
Voiceover lines start at these times (s): 0.00 "Hm." · 1.08 "Okay." · 2.14 "Sent." · 3.04 "After a hundred DMs today, maybe someone will reply?" · 6.62 "Oh." · 9.74 "Let's be honest." · 11.14 "Your problem isn't what you sell." · 13.14 "It's spending hours building lists," · 15.56 "DMing people who are not interested," · 17.72 "and hoping volume will fix the problem." · 20.28 "It's time to change." · 23.06 "[Product] finds high-intent people on X" · 25.82 "and shows you the exact post that proves they're ready to buy." · 30.50 "You ask in plain English," · 31.78 "[Product] understands your offer, your market, and clearly defines who you should target and why they'd buy." · 37.78 "It then scans posts and bios on X to spot the words that signal intent," · 42.22 "like hiring posts, asking for recommendations, and complaining about a competitor." · 46.88 "[Product] checks every person and keeps only the ones it can prove" · 49.96 "and saves them to your pipeline, with the post, the link, and why they fit." · 54.64 "You stop wasting time on cold prospects." · 57.38 "You get a hundred free leads, each one with proof, without a subscription." · 61.78 "All of this from one prompt." · 64.22 "Find buyers when they're ready." · 65.98 "Try [Product] free." · 67.52 "Works in Claude and ChatGPT."
Never show the product sending, posting or messaging for the user. No invented stat

[Closing instruction: ask me for the inputs, then show me the beat map and 4 stills before you render the full film.]
```

### 3. 30-second SaaS launch video in Remotion

The shortest strong launch prompt in the set. It reads your landing page and codebase to pull the real copy, colours, font and logo, then checks its own frames before showing you.
**Format:** 30s, Remotion

<video src="https://www.cizle.dev/videos/blog/30-second-saas-launch-video-in-remotion.mp4" poster="https://www.cizle.dev/videos/blog/30-second-saas-launch-video-in-remotion.jpg" title="30-second SaaS launch video in Remotion" controls muted loop playsinline width="100%"></video>

```prompt
Act as a senior motion designer and build a 30-second launch video for [product] in Remotion, entirely in code so I can edit and re-render it: first read my landing page and codebase to pull the real story, copy, colors, font and logo file (trace the logo to SVG so it stays sharp and can be animated), then write the video as one story (why the market matters, why it's painful today, how [product] fixes it, what you get) in 4 to 5 scenes with one short title each, animate everything like a premium product film (kinetic typography word by word, spring easing, smooth camera pushes and pans, depth and glow, elements that build in on the beat instead of just appearing), keep each scene on screen long enough to read, add one soft sound effect for every element that appears and silence otherwise, and end on a memorable animated logo reveal with the tagline and URL, then render it, check the frames yourself and fix anything that overlaps, clips or feels rushed before showing me the result.
```

### 4. 40-second black-and-white release film

Beat-by-beat structure for a model or tool release: research and cite every fact first, then eclipse, terminal, benchmark bars, pricing, end card. Swap the product, keep the structure.
**Format:** 40s, 1920x1080, 60fps

<video src="https://www.cizle.dev/videos/blog/40-second-black-and-white-release-film.mp4" poster="https://www.cizle.dev/videos/blog/40-second-black-and-white-release-film.jpg" title="40-second black-and-white release film" controls muted loop playsinline width="100%"></video>

```prompt
Make a 40-second launch film for Grok 4.7 (released Sept 21, 2026), 1920x1080, 60fps, pure code.

Research first: verify every fact and benchmark from real sources. Put nothing on screen you can't cite.

Style: black and white only, xAI look. Wide heavy font (Archivo, width 125, weight 800) for headlines, Geist for UI. Use the real Grok logo. Every transition is the Grok slash sweeping across the frame.

Structure (120 BPM, 20 bars, something happens on every beat):
0-8s: an eclipse ignites. "Some problems take hours." A timer races. "Grok 4.7 was trained for them." A slash cuts the eclipse and it becomes the Grok logo on the first hit.
10-20s: a Grok Build terminal. A prompt types. Plan. Search. Build (8 agents in parallel). Verify.
20-24s: breakdown. Code lines pull back into a galaxy. Counter to 500K tokens.
24-28s: word slams: Coding. Agents. Knowledge work. Then half a beat of silence.
28-32s: drop. Benchmark bars slam in, with the source on screen.
32-40s: pricing, "Available now", then the logo end card.

Build: one HTML file where every frame is computed from time (seek(t)), animated with spring physics. Compose the music yourself in Python at 120 BPM with a breakdown and a drop. Place every sound effect on its beat. Render with Playwright, 4 subframes per frame for motion blur, encode with ffmpeg. Check one frame per beat before the full render.
```

### 5. 15-second launch video from a real brand kit

Animates the real SVG logo strokes, brand colours, font and UI components. All demo data fake, only real product claims, something moves on every beat. Names [YOUR PRODUCT]; swap it.
**Format:** 15s

<video src="https://www.cizle.dev/videos/blog/15-second-launch-video-from-a-real-brand-kit.mp4" poster="https://www.cizle.dev/videos/blog/15-second-launch-video-from-a-real-brand-kit.jpg" title="15-second launch video from a real brand kit" controls muted loop playsinline width="100%"></video>

```prompt
Make a 15-second launch video for [YOUR URL] an AI SDR (sales rep) for cold email. Make it showreel-grade: dynamic, kinetic motion graphics. Go all out.

Use the real brand: the [YOUR PRODUCT] SVG logo (animate its strokes), the app's colors, Manrope type, icons, and UI components. The logo is a short stinger.

The product is the hero.

Rules: all demo data is fake (made-up people and companies, no real leads). Show only real product claims. Something moves on every beat. Text is never covered.
```

### 6. Landing page to 9-scene vertical video

Breaks your landing page into nine scenes, resets the copy word for word in web fonts and redraws the logo as SVG. Great for repurposing a page into Reels or Shorts.
**Format:** 9 scenes, vertical, 60fps

<video src="https://www.cizle.dev/videos/blog/landing-page-to-9-scene-vertical-video.mp4" poster="https://www.cizle.dev/videos/blog/landing-page-to-9-scene-vertical-video.jpg" title="Landing page to 9-scene vertical video" controls muted loop playsinline width="100%"></video>

```prompt
1. Break the LP (landing page) down into 9 scenes and make it the structure of a vertical video. Reset the copy word for word in web fonts, and redraw the logo in SVG.

2. The people photos in the original image are about 150px and fall apart when enlarged -> regenerate in high resolution, calling Codex

3. Write the motion in HTML/CSS/JavaScript (the hair sway in WebGL), capture it frame by frame in the browser and make it 60fps. Do not use video editing software. BGM is Lyria 3 Pro.
```

### 7. One prompt from your codebase to a launch video

The shortest "go all out" showreel prompt: real screenshots, logo and assets broken into components and animated, music matched to motion.
**Format:** 30s

<video src="https://www.cizle.dev/videos/blog/one-prompt-from-your-codebase-to-a-launch-video.mp4" poster="https://www.cizle.dev/videos/blog/one-prompt-from-your-codebase-to-a-launch-video.jpg" title="One prompt from your codebase to a launch video" controls muted loop playsinline width="100%"></video>

```prompt
Make a dynamic 30-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.
Make it a video to introduce [YOUR PRODUCT] ([YOUR PRODUCT URL]). Use actual product screenshot/logo/assets Must have music and motion must match the music Do it like a real professional production video, not like a demo or prototype. Add more animation and motion design; avoid using screenshots as raw; instead, break them down into components/ icons so we can animate those too. Make the motions more juicy. Use the best motion design techniques you can.
```

### 8. Website URL to motion showreel

Paste your site and the model first explores the product, audience and visual identity, then builds the film. The most reused URL-to-video pattern in the library.
**Format:** Showreel, 16:9

<video src="https://www.cizle.dev/videos/blog/website-url-to-motion-showreel.mp4" poster="https://www.cizle.dev/videos/blog/website-url-to-motion-showreel.jpg" title="Website URL to motion showreel" controls muted loop playsinline width="100%"></video>

```prompt
make a dynamic motion graphics video about [PASTE YOUR WEBSITE HERE] that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.

First explore and understand the product, its audience, visual identity and what makes it interesting.

Turn that understanding into an insanely creative motion graphics film.

Keep it as short and concise as possible while still telling a compelling story and showcasing the product properly. Maximum duration: 60 seconds. Never stretch the video just to reach 60 seconds.

Don't make a generic product demo or SaaS explainer.

Don't just animate screenshots.

Use the actual product as inspiration for the story, visuals and animation.

Show what the product does through creative visual metaphors, UI animation, kinetic typography, cinematic camera movement, unexpected transitions, morphing interfaces, 2D and 3D motion and whatever other techniques make the film spectacular.

Use the product's existing branding, website and visual identity as inspiration.

Give yourself complete creative freedom. Don't follow a predictable storyboard. Surprise me.

The product should be understandable, but the main objective is to demonstrate how insanely good your motion design can be.

Actually create the finished video, not a storyboard, concept or explanation.

Make it feel like an award-winning motion designer created a personal showreel piece for this product.

Make every second count.

go absolutely wild.
```

### 9. URL to launch video, plus a v2 feedback prompt

Two prompts in one: research the site and build a HyperFrames project, then a second pass that fixes slow, boring spots. The follow-up is the real trick.
**Format:** HyperFrames Studio project

<video src="https://www.cizle.dev/videos/blog/url-to-launch-video-plus-a-v2-feedback-prompt.mp4" poster="https://www.cizle.dev/videos/blog/url-to-launch-video-plus-a-v2-feedback-prompt.jpg" title="URL to launch video, plus a v2 feedback prompt" controls muted loop playsinline width="100%"></video>

```prompt
Create a launch video for [YOUR PRODUCT URL] using HyperFrames. Research [YOUR PRODUCT URL] yourself and identify its unique value proposition, then communicate that proposition accurately. Make the video exciting, engaging, modern, and worthy of a contemporary product launch. Its UI, colors, typography, branding, design language, and motion language should feel unmistakably Cosmos. Choose the concept, story, copy, pacing, imagery, and animation yourself. Build a complete, playable HyperFrames Studio project in this folder, review it at normal speed, and give me the Studio link.

Needed this prompt 2 to improve it:

I want you to examine your result visually. I want you to examine the rhythm of it, the speed of it, everything, and look for ways to improve it. Remember that the goal is to make it exciting, more energetic, and more fit for social media, meaning probably quicker cuts and just more subtle detail and more subtle polish across the board.

As I'm looking at it, in some places it feels a bit slow. In some places it feels a bit boring. I need you to make it 5x more exciting. Think about using maybe 3JS, maybe some shaders, maybe whatever you need, or something to make it more exciting and more creative. Just make it much more creative, clever, fun to watch, and more exciting to watch, so that even if you're 10 years old and you have no idea what the video is about, you still want to watch to the end because it's just so fun and so exciting. Please create a v2 of it based on this feedback. You need to visually inspect your result and find the gap between what I described and what you currently have.
```

### 10. HyperFrames launch template

The clean version of the URL-to-launch prompt with the "make it exciting, faster cuts" revision built in.
**Format:** HyperFrames

<video src="https://www.cizle.dev/videos/blog/hyperframes-launch-template.mp4" poster="https://www.cizle.dev/videos/blog/hyperframes-launch-template.jpg" title="HyperFrames launch template" controls muted loop playsinline width="100%"></video>

```prompt
Create a launch video for (ur brand) using HyperFrames. Research (ur website) yourself and identify its unique value proposition, then communicate that proposition accurately. Make the video exciting, engaging, modern, and worthy of a contemporary product launch. Its UI, colors, typography, branding, design language, and motion language should feel unmistakably Cosmos. Choose the concept, story, copy, pacing, imagery, and animation yourself. Build a complete, playable HyperFrames Studio project in this folder, review it at normal speed, and give me the Studio link.
want you to examine your result visually. I want you to examine the rhythm of it, the speed of it, everything, and look for ways to improve it. Remember that the goal is to make it exciting, more energetic, and more fit for social media, meaning probably quicker cuts and just more subtle detail and more subtle polish across the board.
```

### 11. 3D motion film of your website

Turns a site into an 8-bar 3D film rendered in Blender. A Python timeline file is the single clock for capture, 3D and sound.
**Format:** 1920x1080, 30fps, Blender

<video src="https://www.cizle.dev/videos/blog/3d-motion-film-of-your-website.mp4" poster="https://www.cizle.dev/videos/blog/3d-motion-film-of-your-website.jpg" title="3D motion film of your website" controls muted loop playsinline width="100%"></video>

```prompt
Make an 8-bar 3D motion design film of my website: 1920x1080, 30 fps, Blender Cycles on GPU, headless, built entirely from code, in this folder.

INPUTS
SITE: [path to your site's repo, or its live URL]
HERO: [a .glb, 3 to 4 views of your character, or "the site's logo mark"]
AUDIO: [a WAV you own or licensed, with a clear drop, or "synth"]
LINE: [the one sentence the film proves]

STORY
Bar 1, hook: the site fills the frame, flat, and something alive inside it moves within 2 seconds. No title card.
Bar 2, premise: the hero breaks out of the page and the page splits into its sections as floating slabs.
Bar 3, drop: the first landing hits the music's drop.
Bars 3 to 5, proof: each landing switches one real section on. A landing that changes nothing gets cut.
Bar 6, breadth: every section lit in one frame.
Bar 7, thesis: the slabs fly back into one page.
Bar 8, close: a clean poster frame. Make the last frame match the first so it loops.

TRUTH
- Real pixels only. Capture each section of the running site with headless Chrome. Replace every clock the page uses (the performance timer, requestAnimationFrame, setTimeout and CSS animations) with a stepper so every frame is reproducible. Measure every target from the DOM.
- Never draw a screen, logo, number or claim that is not on the site. Cut empty sections.
- The look comes from the site: color, type, radius and easing tokens (from the code, or computed styles for a live URL), written into a style guide with the source of each. Anything not on the site is marked as a film choice.
- Banned: dark chrome, iridescent porcelain, a centered title over a gradient, fade-in on everything, particles that mean nothing.

TIMING
- One Python timeline file is the only clock: every event in beats at the track's tempo, with a check that fails on gaps. Capture, Blender and sound all read its JSON.
```

### 12. Research-first product showreel

Tells the model to research the product, reuse the logo and icon assets from the app and render at 60fps with motion blur on text transitions.
**Format:** Under 60s, 60fps, Remotion

<video src="https://www.cizle.dev/videos/blog/research-first-product-showreel.mp4" poster="https://www.cizle.dev/videos/blog/research-first-product-showreel.jpg" title="Research-first product showreel" controls muted loop playsinline width="100%"></video>

```prompt
Do your research on [YOUR PRODUCT]. Make a dynamic under-a-minute motion graphics video on [YOUR PRODUCT] that shows what an incredible motion designer you are, like it's your showreel - Go all out!

If you need an idea as to how the UI looks inside the application, screenshots of every screen are available in a branch "ui-capture-2026-09-24" under /artifacts.

Provide me with questions and suggestions on how the theme and overall direction of the video should be, wait for my answers and then start building the video.

You may use Hyperframes or Remotion to generate the video, pick the one you feel most confident that you can get the best results out of.

The video must be super smooth, render at 60fps. Use motion blur on text between transitions to make it feel cohesive. Use the logo/icon assets that are already in the app.
```

### 13. 30-second launch video from your site URL

Give it your site URL and get back a dynamic 30-second launch video.
**Format:** 16:9, 30s

<video src="https://www.cizle.dev/videos/blog/30-second-launch-video-from-your-site-url.mp4" poster="https://www.cizle.dev/videos/blog/30-second-launch-video-from-your-site-url.jpg" title="30-second launch video from your site URL" controls muted loop playsinline width="100%"></video>

```prompt
Create a dynamic 30sec launch vdo for your site url here. Make it feel like a high-end motion designer’s resume/showreel piece, bold, cinematic, polished, and visually impressive. Showcase the website’s identity, UI, features, and overall concept through fast-paced motion graphics, smooth transitions, kinetic typography, creative camera movements, and strong visual storytelling.

Go all out with the motion design. Make every second feel intentional and demonstrate exceptional creativity, timing, composition, and animation quality. The final video should feel like a professional product launch + motion design showreel, not a generic website promo.
```

### 14. Professional 30-second product showreel

A tidy 30-second showcase with real screenshots, logo and music that matches the motion.
**Format:** 16:9, 30s

<video src="https://www.cizle.dev/videos/blog/professional-30-second-product-showreel.mp4" poster="https://www.cizle.dev/videos/blog/professional-30-second-product-showreel.jpg" title="Professional 30-second product showreel" controls muted loop playsinline width="100%"></video>

```prompt
Make a dynamic 30-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. go all out.  Make it a video to introduce [YOUR URL] Use actual product screenshot/logo/assets Must have music and motion must match the music  Do it like a real professional production video, not like a demo or prototype. Add more animation and motion design; avoid using screenshots as raw; instead, break them down into components/icons so we can animate those too. Make the motions more juicy. Use the best motion design techniques you can.
```

## For SaaS builders: product, UI and app videos

Show the product itself: screens, flows, features, releases and your repo.

### 15. 45-50 second vertical app tour

Records each real feature running in the simulator, lets each one "break out of the phone", and keeps text clear of TikTok and Instagram UI.
**Format:** 45-50s, vertical

<video src="https://www.cizle.dev/videos/blog/45-50-second-vertical-app-tour.mp4" poster="https://www.cizle.dev/videos/blog/45-50-second-vertical-app-tour.jpg" title="45-50 second vertical app tour" controls muted loop playsinline width="100%"></video>

```prompt
Make a 45–50 second vertical video for my app: a glance inside the app.
Show every feature, use motion, be creative. I want it good enough for your CV.

- Real, not mocked: record each feature being used in the simulator (tap a filter, open a result, add it).
- Stretch your imagination: let each feature break out of the phone and change the world around it.
- The bar: a motion designer's showreel piece. The best motion you can do. Go all out.
- Nothing made up: every number and label on screen comes from the recordings.
- No stock sound effects; I'll add the music.
- Keep text clear of the TikTok/Instagram interface.
- Let viewers follow: each feature stays on screen for at least 2.5 seconds.
```

### 16. App Store preview video

A short, direct brief for an App Store preview video that asks the model to research what converts, then build it with JavaScript, Playwright and FFmpeg.
**Format:** App Store preview

<video src="https://www.cizle.dev/videos/blog/app-store-preview-video.mp4" poster="https://www.cizle.dev/videos/blog/app-store-preview-video.jpg" title="App Store preview video" controls muted loop playsinline width="100%"></video>

```prompt
I want to test your video creation capabilities. I want you to create a launch-style video (like when a big brand launches a new feature) to use as an App Store preview video. Look up best practices and what converts best for these types of videos.

To create the video, use only JavaScript, Playwright, and FFmpeg. I added the hyperframes skill and you can use it if you deem it necessary. Be creative and fun, aligned with the communication we already use in the App.
```

### 17. Animated welcome screen for a fintech or wallet app

Feels safe, premium and simple within three seconds. One HTML file at iPhone size you can screen-record for your onboarding video.
**Format:** HTML, 390x844

<video src="https://www.cizle.dev/videos/blog/animated-welcome-screen-for-a-fintech-or-wallet-app.mp4" poster="https://www.cizle.dev/videos/blog/animated-welcome-screen-for-a-fintech-or-wallet-app.jpg" title="Animated welcome screen for a fintech or wallet app" controls muted loop playsinline width="100%"></video>

```prompt
Create an animated welcome screen for a mobile crypto wallet called "Nova". It's the first thing a new user sees — within 3 seconds it should feel safe, premium and simple.

Visual:
Deep navy-to-black radial gradient background with subtle grain. Accent color electric blue #2F6BFF with a soft glow. Clean geometric sans-serif (Inter). A frosted glass card in the center — translucent, 1px light border, soft inner highlight, rounded corners.
Animation sequence (~3.5s, plays on load):
0.0s — a soft blue light slowly blooms from the center of the dark background
0.3s — the glass card rises from below with a spring ease, slightly tilted in 3D, and settles flat; a light sweep moves across its surface
0.8s — on the card, the balance counts up from $0.00 to $2,480.00 and a small line chart draws itself
1.6s — the name "Nova" appears above the card, sliding up letter by letter
2.2s — the line "Hold, send and grow crypto — safely." fades in
2.6s — a white pill "Get started" button scales in with a soft glow pulse
After — the card gently floats in an idle loop, and the light sweep repeats every 4 seconds
Technical: single HTML file with CSS and vanilla JS, no external libraries, sized for iPhone (390×844). Make the motion smooth and polished, like a premium fintech app.
```

### 18. 15-second vertical product usage video

Strict storyboard: product, two-step demo, result with a visible hold, name card. Only your own assets, no invented sales data, and it stops if assets are missing.
**Format:** 15s, 1080x1920, Remotion

<video src="https://www.cizle.dev/videos/blog/15-second-vertical-product-usage-video.mp4" poster="https://www.cizle.dev/videos/blog/15-second-vertical-product-usage-video.jpg" title="15-second vertical product usage video" controls muted loop playsinline width="100%"></video>

```prompt
Please make a 15-second product usage instruction video in the current project, using Remotion, vertical 1080×1920, 30fps, 450 frames in total. Use only the product images provided in the assets directory and the facts I give you; do not download unfamiliar assets, and do not invent sales data.

Seconds 0 to 3 show the product and one line about the usage scenario. Seconds 3 to 9 demonstrate a two-step operation, with only one action appearing per step. Seconds 9 to 13 show the result, and keep a clearly visible hold time. The last 2 seconds show the product name, with no call to purchase.

First list the storyboard and any asset gaps, then make a preview. Lay out the subtitles separately, and compute the animation from the current frame number. Do not drive the timeline with a real clock, and do not use non-deterministic random numbers. Configure the product, text and shot timings separately so they are easy to replace later.

Deliver an editable project, the start and render commands, the MP4, and still frames at seconds 1, 5, 10 and 14. If necessary assets are missing, stop and explain; do not substitute fake assets."
```

### 19. Phone reveal for your mobile app

A phone slides up, tilts to face the viewer and its screen lights with your home view while a one-line promise types above.
**Format:** 9:16, 8s

<video src="https://www.cizle.dev/videos/blog/phone-reveal-for-your-mobile-app.mp4" poster="https://www.cizle.dev/videos/blog/phone-reveal-for-your-mobile-app.jpg" title="Phone reveal for your mobile app" controls muted loop playsinline width="100%"></video>

```prompt
Create an 8-second vertical animation at 1080x1920 as ONE self-contained HTML file built with CSS and GSAP. Use a single GSAP timeline that autoplays on load. The animation must be driven only by time, with no audio, no downloads and no user input. Hold the final frame at 8s.

Look: a deep charcoal background (#0E0F13) with a faint radial vignette. Build the phone purely in CSS: a 520x1060px rounded rectangle with a 72px corner radius, a graphite bezel with a thin top-edge highlight, a pill camera cutout and a long soft drop shadow. The screen starts black. Use a rounded geometric sans throughout.

Timeline:
0s: The phone starts 900px below the frame inside a 1600px perspective, tilted at rotateX 35deg and rotateY -18deg. It rises with power3.out and untilts to face the viewer, settling with a gentle back.out(1.2) overshoot by 1.9s.
2s: The screen wakes. It flashes from black to {{screen_colour}} over 0.4s. Then the home view assembles: a status bar, "{{app_name}}" in bold at the top, a 2x3 grid of rounded tiles and a bottom tab bar. Each element fades up 30px with a 0.08s stagger on expo.out.
4s: Hold the view. The tiles breathe with a 1.5% sine scale loop and the phone floats 8px up and down.
6s: Above the phone, "{{promise_line}}" types in at about 22 characters per second, in white at 64px, with a blinking caret. When the line is complete, a soft {{screen_colour}} glow pulses once behind the phone and the text (80px blur, opacity 0 to 0.6 to 0.3, sine.inOut).

Parameters: {{app_name}}, {{promise_line}}, {{screen_colour}}
```

### 20. GitHub repo to product promo

Tells the model to clone the repo, read the landing components, and build a deterministic render(t) timeline with frame-by-frame capture and synthesised audio. Replace the repo with yours.
**Format:** 1920x1080, Playwright + ffmpeg

<video src="https://www.cizle.dev/videos/blog/github-repo-to-product-promo.mp4" poster="https://www.cizle.dev/videos/blog/github-repo-to-product-promo.jpg" title="GitHub repo to product promo" controls muted loop playsinline width="100%"></video>

```prompt
# Task: Create a product promo video for "[YOUR PRODUCT]"

## Background
[YOUR PRODUCT] is my AI image platform (GitHub: [YOUR REPO]) featuring three workspaces: Image Generation, Infinite Canvas, and Creative Agent. Clone the repo and inspect src/components/landing/ (LandingPage.tsx, landing.css) and docs/zh-CN/user-guide.md before starting.

## Specs
- 16:9, 1920x1080, 30fps, ~60s, MP4 (H.264)
- No voiceover or BGM; subtle interaction SFX only

## Assets (Important)
- All generated images must use real landing preview files: public/landing/preview-{1..3}-{1..4}.webp
  - Set 1: Steak product shot
  - Set 2: Embroidered bird and flower illustration
  - Set 3: Rainy night city street
- Display real prompts verbatim; do not fabricate
- Disallow public/inspiration images and docs sketch screenshots
- Do not fake unrendered outputs (e.g. inpainting shows brush only)
- Add disclaimer text: "UI simulated · Images genuinely generated with [YOUR PRODUCT]"

## Visual Style
- Intro/Outro: Warm fluid gradient fog with film grain; title reveals from mask; floating framed cards
- Product sections: HTML re-creation of dark UI (sidebar, credits, inputs, canvas, Agent chat)
- Palette: Paper #faf8f3, Ink #171719, Accent #c26855; ease cubic-bezier(0.23, 1, 0.32, 1)
- Progressive image reveal animation
- Glassmorphism caption card in lower-left

## Simulated Cursor
- Smooth movement, click squash with ripple, hover states, drag-and-drop targeting dynamic element positions

## Storyboard
1. Intro (0-6s): Landing hero, "From Inspiration / To Image", click CTA
2. Image Generation (6-27s): Type steak prompt, select 4 images, send, progressive reveal, favorite, launch inpainting brush
3. Infinite Canvas (27-41s): Connect text node to config node, generate 2 embroidery images, zoom out to minimap
4. Creative Agent (41-55s): Prompt agent for rainy night city, tool execution cards stream, canvas updates with new nodes
5. Outro (55-63s): Fog background, closing tagline, CTA click
Credits balance decrements accurately throughout.

## Sound Design
- Synthesized procedural SFX (subtle clicks, light typing, soft tonal chimes, breath transitions, ending chord); peak ~ -15 dBFS

## Implementation
- Single HTML page + deterministic timeline: render(t)
- Playwright frame-by-frame capture, ffmpeg encoding
- Python (numpy/scipy) audio synthesis merged into final video
```

### 21. Turn one technical decision into a blueprint animation

Reads your recent commits, lists three decisions worth explaining, then builds a 40-second blueprint-style explainer: problem, options, trade-offs, choice. A perfect build-in-public clip.
**Format:** ~40s, HyperFrames

<video src="https://www.cizle.dev/videos/blog/turn-one-technical-decision-into-a-blueprint-animation.mp4" poster="https://www.cizle.dev/videos/blog/turn-one-technical-decision-into-a-blueprint-animation.jpg" title="Turn one technical decision into a blueprint animation" controls muted loop playsinline width="100%"></video>

```prompt
Turn one technical decision in this project into a roughly 40-second blueprint-style explainer animation: each step circles the problem first, turns the screen into a blueprint, moves only what changes, then ends on one line about why we chose it.

1. Read the recent commits and the related code, list 3 decisions worth explaining, and let me pick one.
2. Once I pick, split it into 3 to 5 steps, following problem → options we considered → trade-offs → final choice, one sentence per step. Show me the storyboard first.
3. After I confirm, build it with HyperFrames (if it isn't installed, set it up from hyperframes.dev). Use code snippets and architecture diagrams, and make it readable on a phone: keep only the key lines of code and use large text. Cut straight between steps, no black screens. Render it as an MP4.
4. After rendering, grab one frame per second into a contact sheet and check it yourself: no overlapping text, every step clear, and the visuals match what the code actually does. Fix what you find, then show me.
```

### 22. Command palette demo

A keyboard shortcut opens a palette, a query is typed and the results morph into the exact screen the user wanted. Perfect for dev tools and productivity apps.
**Format:** 16:9, 10s

<video src="https://www.cizle.dev/videos/blog/command-palette-demo.mp4" poster="https://www.cizle.dev/videos/blog/command-palette-demo.jpg" title="Command palette demo" controls muted loop playsinline width="100%"></video>

```prompt
Create a 10-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. A single paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a dark workspace (#0D1017) with a blurred, dimmed app screen behind everything (a sidebar, a header bar and a few content blocks). The palette is a 960px wide panel with a 28px corner radius, a frosted dark fill, a thin light edge and a large soft shadow. Use a clean system sans throughout.

Timeline:
0s to 3s: two keycaps for {{shortcut_keys}} rise into the centre, press down together with a small squash and a click ring, then dissolve into the palette, which scales from 92% to 100% while the background blurs a further 12px. The empty search field shows a blinking caret and six result rows (for example: invite teammates, create invoice, export report to PDF, open billing settings, toggle dark mode, search customers).
3s to 7s: "{{query_text}}" types in at about 9 characters per second. After each character the rows rescore: matching rows rise and non-matching rows sink and dim, moving smoothly to their new slots. The best match gets an accent highlight and a return-key hint.
7s to 10s: the highlighted row expands (power3.inOut, 0.9s) into a full panel for "{{target_screen_name}}", with a title, three skeleton content blocks and a small success tick.

Parameters: {{shortcut_keys}}, {{query_text}}, {{target_screen_name}}
```

### 23. Code-based UI motion showreel

The open template behind many viral UI morph videos: one shape becomes a button, loader, player, slider, tabs, chart, command palette.
**Format:** 1440x1440, beat-synced

<video src="https://www.cizle.dev/videos/blog/code-based-ui-motion-showreel.mp4" poster="https://www.cizle.dev/videos/blog/code-based-ui-motion-showreel.jpg" title="Code-based UI motion showreel" controls muted loop playsinline width="100%"></video>

```prompt
<inputs>
Ask me for: 8 to 12 UI states I want the shape to become (e.g. button, loader, player, slider, toggle, tabs, chart, command palette, toast), pure black and white or one accent color, and a royalty-free song around 120 BPM (e.g. Mixkit, free for commercial use).
</inputs>

<direction>
Dribbble-level UI motion. One shape, never cut: every state is the same element morphing its size, radius and color while its content swaps with a short blur. A cursor drives every change with real clicks and drags. Light warm-gray canvas, black and white components, one clean UI font (Geist). Springs everywhere, a tiny overshoot at most. The camera zooms so each state fills the frame. The last frame is the first frame, so it loops.
Banned: bouncy easing, particle bursts, glows, gradients on UI chrome, mismatched icon strokes, dead time, anything that looks like a template.
</direction>

<structure>
120 BPM, 7 bars, something happens on every beat.
Button → loader → check → dynamic island → music player with a play/pause morph → scrub the progress bar → it becomes a volume slider that stretches when dragged past max → a toggle flips on the beat → the knob becomes a liquid tab indicator → the tabs open into a chart that draws itself, with a tooltip on hover → it collapses into ⌘K → type to filter → enter → toast → back to the button.
</structure>

<build>
1. One HTML file, square 1440x1440. Every style is computed from time inside seek(t): no CSS transitions, no timers, no state carried between frames.
2. Springs are closed-form step responses. A value that changes target many times is the sum of one spring per change, so it stays a pure function of time.
3. The tab indicator's two edges ride different springs, so the leading edge stretches ahead of the trailing one. Same trick for the toggle knob.
4. Drags are direct manipulation: while the cursor is held, the value is computed from its position. On release it springs back from wherever it was.
5. Analyze the song with numpy for the beat grid and start on a downbeat. Place every UI sound by its measured peak.
6. Render with Playwright: 4 subframes per frame, blended with ffmpeg tmix for motion blur at 60fps.
7. Render one frame per beat before the full render. Fix anything off the grid, cramped or hard to read.
</build>

<gotchas>
Never put will-change on anything the camera scales or the text renders blurry. Text that swaps inside a morphing container needs its own enter and exit timing or it overlaps. Make the last frame identical to the first, cursor position and speed included, or the loop stutters.
</gotchas>

<start>
Ask me for the inputs, then show me the state list on the beat grid before you write any code.
</start>
```

### 24. Minimal high-end product promo

One accent colour, 3-5 UI moments and your own vertical clips, all mapped to the beat grid before any code.
**Format:** 1920x1080

<video src="https://www.cizle.dev/videos/blog/minimal-high-end-product-promo.mp4" poster="https://www.cizle.dev/videos/blog/minimal-high-end-product-promo.jpg" title="Minimal high-end product promo" controls muted loop playsinline width="100%"></video>

```prompt
<inputs> Ask me for: the product name and a one-line promise, 3 to 5 UI moments to show, one accent color, 10 to 20 real vertical clips I own, and a royalty-free song with a clear drop (e.g. Mixkit, free for commercial use).
</inputs>

<direction>
High-end minimal. One idea per shot, plenty of empty space, one accent color, one clean sans (Geist or Inter) with tight tracking.
Masked type reveals, match cuts, one consistent camera language.
Real footage only, never placeholder cards. No full stops in on-screen text.
Banned: shockwave rings, particle bursts, RGB split, camera shake, lens flares, neon glows, grid floors, flashing backgrounds, bouncy easing.
</direction>

<structure>
10 bars at 120 BPM, 2 seconds each.
Bar 1: the hook appears word by word on the beats.
Bar 2: one hook word morphs into the product UI. A cursor types and clicks.
The drop: a circle expands out of the button into a dark scene.
Then one move per bar:
a wall of real clips with a scan line and 3 winners
the key output revealed as big type
a 3D carousel of real videos with floor reflections and a motion-blurred whip onto one hero clip
the hero inside a phone next to a panel that flips into results
big stats on push cuts
a 3-word ticker
a logo reveal
a fade to black
</structure>

<build>
One HTML file at 1920x1080. Every style is calculated from time inside render(t): no CSS animations, no timers, no state between frames.
Real video: extract clips into 30fps JPEG sequences with ffmpeg and swap img sources per frame. seek awaits the image decodes.
Analyze the song with numpy: tempo, beat grid, energy per bar, and the drop. Calibrate the grid to the actual kick hits. Every cut lands on a downbeat, every UI hit on a beat.
Render with Playwright: 3 subframes per frame at t minus, at, and plus 1/240s, then blend with ffmpeg tmix for real motion blur at 60fps.
Place every sound effect so its measured peak, not its file start, lands on the event. Keep the effects quiet beneath the music. Loudnorm to -14 LUFS.
Check 20 or more frames before the full render. Fix anything cluttered, overlapping, or difficult to read.

</build>

<gotchas>
Never set opacity or filter on a preserve-3d element, because it flattens and both faces become visible.
Fade its wrapper instead.
Measure element positions at runtime for accurate match cuts.
Only use music and sound effects with licenses that allow commercial use.
</gotchas>

<start>
Ask me for the inputs, then show me a storyboard with every timing mapped to the beat grid before writing any code.
```

### 25. Real-UI product story in 1:1, 16:9 and 9:16

"Real UI, real data, no placeholders": a cursor clicks through 8-12 states of your product on a 120 BPM grid, exported in all three aspect ratios in parallel.
**Format:** 1:1, 16:9, 9:16

<video src="https://www.cizle.dev/videos/blog/real-ui-product-story-in-1-1-16-9-and-9-16.mp4" poster="https://www.cizle.dev/videos/blog/real-ui-product-story-in-1-1-16-9-and-9-16.jpg" title="Real-UI product story in 1:1, 16:9 and 9:16" controls muted loop playsinline width="100%"></video>

```prompt
<inputs> 
Ask me for: 
• my product + URL 
• 8–12 UI states that tell its story 
• the real data shown in each state 
• brand colors + fonts + accent color 
• required formats (1:1, 16:9, 9:16) 
</inputs>

<rules> 
One HTML file. One canvas
One draw(t) function

No CSS transitions
No timers
No state carried between frames

One shape, never cut

Every state is the same element changing size, radius and color while the content swaps

A cursor drives the sequence with real clicks, typing and one drag

Real UI. Real data. No placeholders.

</rules>
<structure> 
120 BPM grid

Something happens on every bea

logo → button → handle field → “is this you?” → loader → pin → globe filling with users → matches → tabs → RSVP → search → logo

</structure>

<motion> 
Closed-form springs everywhere with only a tiny overshoot.

If a value changes target multiple times, sum one spring per change

Content enters after its container starts morphing and leaves before the next morph so text never overlaps

Use a short blur on transitions

Never fade black directly into the accent color. Move an accent element between states instead

Make tab indicators stretch by putting each edge on a different spring

Zoom the camera so every state fills the frame

Make the last frame equal the first so the whole thing loops
</motion>

<export> 
First render one frame per beat as a contact sheet

Fix anything cramped or broken

Then render every frame in headless Chrome at 60fps, averaging 6 subframes for motion blur

Pipe into ffmpeg:
H.264 + yuv420p

Export all aspect ratios in parallel
</export>

motion design is becoming a prompt
```

### 26. "The one question a user asks" product loop

Square loop where a single user question and one-line answer carry the whole story, ending on your logo. Excellent for chat and AI products.
**Format:** 22s, 1440x1440 loop

<video src="https://www.cizle.dev/videos/blog/the-one-question-a-user-asks-product-loop.mp4" poster="https://www.cizle.dev/videos/blog/the-one-question-a-user-asks-product-loop.jpg" title="The one question a user asks product loop" controls muted loop playsinline width="100%"></video>

```prompt
<inputs>
Ask me for: the one question a user asks my product and its one-line answer, two album covers, a royalty-free song around 110 BPM with a quiet intro and a hard drop (Mixkit, free for commercial use), and my logo for the ending. If I skip any, use the defaults: "is this all code?" / "yes. every frame.", two atmospheric photos, Mixkit "Head Bang".
</inputs>

<direction>
A 22 second square loop, 1440x1440 at 60fps, 2D only, one continuous take. Nothing ever cuts: every scene grows out of the last, and every gesture physically carries the camera into the next world. Every morph glides for 0.8s on cubic-bezier(.45,0,.15,1) and the camera zoom rides the same curve, so shapes change so smoothly you barely notice. Content dissolves in the back half of each glide. One gesture per scene.
Look: a warm light stage (#f3f3f0 to #e3e3de), black UI, the app world dark (#121212) tinted from the current album cover, one green accent (#1ed760). Geist for UI, the real macOS pointer, soft layered shadows that grow with the shape's height.
Banned: hard cuts, bouncy springs, particles, glows, zooming in and straight back out, holds longer than 1s, anything that looks like a template.
</direction>

<structure>
Beats are the song's, and the press lands on its drop.
Generate: the cursor clicks, the pill glides into a spinner, then a check.
Chat: the check splits into three typing dots (goo). The left dot flies up into the question bubble and types it, the right one flies down into the reply. Both contract back into dots while gliding in and pour into the middle one.
Play: the middle dot bends into a play triangle, point by point. The cursor presses it on the drop: a white button pops in under the click and the dark app floods out around it, so the leftover white becomes the play button. The camera pulls back to reveal the full now-playing screen: big cover, title, heart (liked, fills green), progress, controls, volume.
Swipe: the cursor drags the cover sideways, the next track slides in, and the whole app retints from the new cover.
Drag: the camera glides to the volume. The cursor drags it to max and keeps pulling: the bar rubber-bands and drags the camera sideways out of the app, tracking the knob across a dark dotted canvas.
Chart: the line lands and bends up into a green chart while the number counts up. The volume knob becomes its last point.
Dive: the cursor clicks that point and the camera dives into it until the light stage fills the frame.
Ending: an "Ask [my product]" button grows out of the light, thins into a line, and the line fans out into my logo (default: the Claude spark, six copies rotating into twelve rays in Claude orange). It folds back into the line, which thickens into Generate. Last frame = first frame.
</structure>
```

### 27. Slow, polished hype teaser over one Mac desktop

One continuous camera over a macOS desktop, no hard cuts, oversized cursor, lowercase copy. Matches the product UI from your launch post.
**Format:** ~27s, landscape, no audio

<video src="https://www.cizle.dev/videos/blog/slow-polished-hype-teaser-over-one-mac-desktop.mp4" poster="https://www.cizle.dev/videos/blog/slow-polished-hype-teaser-over-one-mac-desktop.jpg" title="Slow, polished hype teaser over one Mac desktop" controls muted loop playsinline width="100%"></video>

```prompt
Using HyperFrames, make a hype teaser for my product. Landscape, around 27 seconds. Match the product UI, wallpaper and copy from the post's video 

Motion should feel slow and polished - one continuous camera over one Mac desktop, no hard cuts. Camera pushes, pulls and pans run like 1.5 to 3 seconds on gentle ease-in-out curves, nothing snappy - aim for half the speed you'd default to. Add motion blur on fast moves and a light film grain finish. Use an oversized macOS cursor. No audio. All on-screen copy lowercase like the post.

1. Open on a big centered line - "in the AI era, the hard part is" - entering word by word from the right with an orange colorama text wipe over it (the `colorama-wipe` registry component). Hold it about a second, then scale it down into place above a spinning list.
2. The list rotates through 30 hard things about working in the AI era - spending tokens wisely, picking the right model, managing context windows, etc - each with a real app icon. Go fast, it's not meant to be read, then land slowly on "managing your desktop". 0.2s after it lands a question mark pops on after it.
3. Pull the camera back to reveal the Mac desktop as windows pile in on top of each other, arriving from behind the camera - Claude, ChatGPT, Grok, Linear, Chrome, Spotify, Slack and Claude Code in a terminal. Build these as accurate recreations of the real apps with real icons. 
4. Push back in so the windows fly past the camera, back to text - "don't make your browser / one of them".
5. Pan up to a really tight framing of just the notch and the top of the wallpaper. A cursor comes up and hovers - the notch morphs into a pill with the name "NotchBrowser", then opens into the browser panel exactly like in the video. 
6. Click through the tabs like the video does, then click the collapse chevron so the panel retracts into the notch.
7. End on a checklist of the post's claims with rings and ticks drawing on
```

### 28. Notification cascade: chores the product removes

Stacked notification cards drop in, each naming a chore your product removes, then collapse into one calm checkmark.
**Format:** 9:16, 10s

<video src="https://www.cizle.dev/videos/blog/notification-cascade-chores-the-product-removes.mp4" poster="https://www.cizle.dev/videos/blog/notification-cascade-chores-the-product-removes.jpg" title="Notification cascade: chores the product removes" controls muted loop playsinline width="100%"></video>

```prompt
Create a 10-second vertical animation at 1080x1920 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline, advanced by the animation clock only: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a deep midnight background (#0A0F1F) with a soft blue radial glow behind the centre. Notification cards are 900x150px, 36px corner radius, frosted white at 10% opacity with a 1px light edge, a 78px rounded icon square on the left, a bold 34px title and a 24px muted subline reading "now, {{brand_name}}". Use a clean rounded sans throughout.

Timeline:
0s to 3s: the four chores from {{chore_list}} drop in one at a time from above the frame, 0.7s apart. Each lands with a small bounce (back.out 1.6) and pushes the earlier cards 170px down, so the cards form a growing column in the upper two thirds. A red badge in the top right counts 1, 2, 3, 4 as each lands.
3s to 7s: urgency. The column tightens to a 40px offset between cards and shakes (a 6px horizontal jitter at about 14Hz that grows in strength), while the badge pulses and the glow turns warm red.
7s to 10s: every card scales down and flies into the centre at the same time (power3.inOut, 0.9s), merging into one 300px circle. The glow turns calm green, a white checkmark draws inside the circle with a stroke animation, then "{{brand_name}}" appears under it in 64px bold and "{{closing_line}}" fades up below at 34px.

Parameters: {{chore_list}} (four short chores), {{brand_name}}, {{closing_line}}
```

### 29. Before and after wipe

A vertical divider sweeps across one screen: the cluttered old workflow becomes the clean new one.
**Format:** 16:9, 8s

<video src="https://www.cizle.dev/videos/blog/before-and-after-wipe.mp4" poster="https://www.cizle.dev/videos/blog/before-and-after-wipe.jpg" title="Before and after wipe" controls muted loop playsinline width="100%"></video>

```prompt
Create an 8-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 8s.

Look: a near-black backdrop (#0B0D12) with a large 1500x820px app window centred on it, 28px corner radius, a thin top bar with three dots. Use a clean system sans throughout. Two versions of the same window are stacked exactly on top of each other. The BEFORE version is cluttered and slightly off-grid: {{old_state}} shown as overlapping small panels, mismatched greys, tiny labels, two red alert badges and uneven spacing. The AFTER version is calm: one clear column, generous space, a single accent colour (#4C7DFF) and the state "{{new_state}}" as one large, well-set headline with two supporting rows.

Timeline:
0s to 2s: the BEFORE window holds with a slow 1% drift so it feels alive. Small chips in the corner read "Before".
2s to 6s: a thin white vertical divider with a round handle sweeps from the left edge of the window to the right edge (power2.inOut). Everything left of the divider shows the AFTER version, everything to the right still shows BEFORE; the chip swaps to "After" when the divider passes the middle. As the divider passes, the cluttered elements near it jitter once and settle into the clean layout.
6s to 8s: the divider fades out, the clean window holds and a bold proof number "{{proof_number}}" counts up beneath it (or fades in if it is not a number) in the accent colour at 96px, with a short caption below.

Parameters: {{old_state}}, {{new_state}}, {{proof_number}}
```

### 30. Metrics counter: downloads, uptime and rating

Three numbers count up around a product card, then one headline metric and the release name hold. Example values: 12,400 teams, 99.9% uptime, 4.8 rating.
**Format:** 16:9, 10s

<video src="https://www.cizle.dev/videos/blog/metrics-counter-downloads-uptime-and-rating.mp4" poster="https://www.cizle.dev/videos/blog/metrics-counter-downloads-uptime-and-rating.jpg" title="Metrics counter: downloads, uptime and rating" controls muted loop playsinline width="100%"></video>

```prompt
Create a 10-second widescreen animation at 1920x1080 as ONE self-contained HTML file using CSS and GSAP. One paused GSAP timeline plus small time-driven functions: no audio, no downloads, no user input. Hold the last frame at 10s.

Look: a deep indigo backdrop (#0C0B1E) with a soft violet radial glow and a faint dot grid. In the centre sits a 520x640px product card: 36px corner radius, a bright gradient header, a simplified interface of rows and a chart sparkline, and a long soft shadow. Use a bold geometric sans for numbers and a clean system sans for labels.

Timeline:
0s to 3s: the product card drops from above the frame, overshoots slightly, settles with a springy back.out(1.4) and then floats gently. Thin orbit rings appear behind it.
3s to 7s: the three figures from {{three_metrics}} appear one after another around the card (left top, right middle, left bottom), about 1.2 seconds apart. Each sits in a frosted pill with a small label, and its number counts up from zero to its target over 1.4 seconds with an expo.out curve, then gives a small pulse.
7s to 10s: the card and the three pills slide and fade back while the headline figure "{{headline_metric}}" scales up in the centre to 220px, with a bright glow behind it. "{{release_name}}" fades up beneath it in 48px with wide letter spacing, and a thin accent line draws across under it.

Parameters: {{three_metrics}} (three figures with labels), {{headline_metric}}, {{release_name}}
```

## For creators: explainers, reels and music

Make something people watch, share and save.

### 31. Fully autonomous 60-second explainer

"I'm stepping away, work until it's done." The model decides the script, visuals and audio, reviews its frames, and hands you the source code.
**Format:** 60s, 1920x1080

<video src="https://www.cizle.dev/videos/blog/fully-autonomous-60-second-explainer.mp4" poster="https://www.cizle.dev/videos/blog/fully-autonomous-60-second-explainer.jpg" title="Fully autonomous 60-second explainer" controls muted loop playsinline width="100%"></video>

```prompt
I want you to make a 60-second, fully animated explainer video, end to end, completely on your own. I'm stepping away from my computer, so work autonomously until it's done. Don't stop to ask me questions; make the calls yourself and tell me what you decided at the end.

Topic: the journey of photons 

Style: whimsical, charming, storybook. Give the photon a personality. It should feel like a professional motion-design studio made it, not "AI video". The whole thing should be a pure JavaScript animation, rendered from code frame by frame. Don't use AI video generators for the visuals. I've seen the videos people are posting from Opus 5.5 (kinetic typography reels, continuous infinite zooms, data-driven explainers like The Pudding or 3Blue1Brown), and what makes them great is that they're code-rendered: crisp, precise, with a coherent design system and one strong formal idea per scene. Aim for that bar or above.

Make it genuinely educational and accurate. Where you can, simulate the real thing: the random walk should be an actual random walk, not a drawing of one. Include real numbers (core temperature, distance, travel time, years inside the Sun) and be honest about uncertainty in the estimates. Use humor and visual gags to keep attention: onomatopoeia, little characters, callbacks. Put what was happening on Earth during those 100,000 years alongside the photon's timeline.

Deliverable: 1920x1080 at 60fps, exactly 60 seconds, with:
- A voiceover script you write yourself, voiced with the highest-quality text-to-speech model you can access
- Burned-in captions, since most people watch on X with the sound off
- An original music score that fits the whimsical tone and changes with each scene
- Sound design synced exactly to the on-screen action (every bounce, pop, whoosh and ding)
- A professional mix: music ducks under the voice, mastered to streaming loudness

You write the script, design the characters, pick the typography and palette, compose the music, and build the animation engine. Use any tools and resources you can find access to: open fonts, sample libraries, open-source models. Use whatever works.

Quality is paramount. Build verification loops: render stills of every scene and review them critically, check transitions frame by frame, measure the audio mix numerically, fix what's weak and re-render. Don't hand me a first draft. Hand me something you'd put your name on. Also give me the source code so it's reproducible
```

### 32. 15-second paper-style explainer

Paper-light canvas, marker notes that draw on, real physics, huge kinetic type, a new idea every 1.5-2 seconds. Uses a {{PRODUCT}} placeholder.
**Format:** 15s, HyperFrames + GSAP

<video src="https://www.cizle.dev/videos/blog/15-second-paper-style-explainer.mp4" poster="https://www.cizle.dev/videos/blog/15-second-paper-style-explainer.jpg" title="15-second paper-style explainer" controls muted loop playsinline width="100%"></video>

```prompt
Create a 15s motion-graphics film explaining {{PRODUCT}}. HyperFrames + GSAP, no voiceover, no footage.
Style: paper-light canvas, marker notes that draw on, real physics, huge kinetic type,
hard light/dark switches, a new idea every 1.5–2 s, a sound on every hit.

COPY: read {{POSITIONING_DOCS}} first. {{ONE_LINER}} For {{AUDIENCE}}. {{WHAT_IT_DOES}}
Name what the product learns, never the abstraction.

RULES
- No chrome (scrubber, timecode, fps, headers). No animator jargon on screen
  ("squash", "stagger", "easing"...). Every word speaks to the buyer.
- No invented results: no %, multipliers, customer names or figures.
- Never use: {{BANNED_WORDS}}.
- Logo: real mark {{LOGO_FILE}} + "{{PRODUCT}}" in {{WORDMARK_FONT}}; never a boxed logo file.

CRAFT
- Colours {{COLOR_CANVAS}} / {{COLOR_INK}} / {{COLOR_ACCENT_1}} / {{COLOR_ACCENT_2}}; notes in the
  accents; dark mode = charcoal matching the palette.
- Fonts {{BRAND_FONTS}}; Anton for kinetic type; Caveat handwriting via stroke-dashoffset.
- Real easing, squash/stretch, stagger, overlap, onion skin, smear, follow-through. Check the
  HyperFrames registry first. Set every from-state at t=0 (seek-safe); never cover an exit.
  One primary move per transition; no generic push/slide/rotate-swing.
- Music in sections: drums drop on the dark switch and while the ball is airborne, slam back
  on the type and the logo. SFX: pops, pen scribbles, whooshes, logo sub-hit. CC0 or generated
  only; log sources. Master -14 LUFS, -2 dBTP, re-measured after AAC encode.
```

### 33. 60-second interactive-style science explainer

Make a concept feel like exploring a live simulation, not watching slides.
**Format:** 60s

<video src="https://www.cizle.dev/videos/blog/60-second-interactive-style-science-explainer.mp4" poster="https://www.cizle.dev/videos/blog/60-second-interactive-style-science-explainer.jpg" title="60-second interactive-style science explainer" controls muted loop playsinline width="100%"></video>

```prompt
Create a visually stunning 60-second video explaining how an earthquake happens through an interactive tectonic sandbox.

Make it feel like we are watching someone explore a beautiful real-time simulation, not a slideshow or traditional educational video.

Start with a clean 3D cross-section of Earth’s crust. Two tectonic plates slowly move against each other. Visualize the fault between them and show friction locking the plates while stress gradually builds.

As pressure increases, make the simulation more intense: rock layers deform, stress zones glow, subtle vibrations begin, and a live seismograph starts reacting.

Then trigger the earthquake. The fault suddenly slips and releases a massive burst of energy. Show seismic waves radiating outward through the ground, then transition upward to the surface where the landscape and a small city begin shaking.

Visualize P-waves and S-waves traveling differently through the Earth, followed by the strongest surface waves. Show buildings reacting differently depending on distance from the epicenter.

End by zooming back underground to reveal smaller aftershocks around the fault, then pull out to show the complete tectonic system.

Use cinematic motion graphics, satisfying physics simulations, dramatic scale transitions, premium 3D scientific visualization, minimal typography, dynamic labels, smooth UI overlays and seamless transitions.

The pacing should constantly evolve and reveal something new every few seconds so the full 60 seconds stays visually engaging.

Make it feel like an Apple-quality interactive science visualization turned into a cinematic motion-design video.
```

### 34. 12-second motion video in one HTML file

A code-only motion video with synthesized sound. No editor, no stock.
**Format:** 16:9, 12s

<video src="https://www.cizle.dev/videos/blog/12-second-motion-video-in-one-html-file.mp4" poster="https://www.cizle.dev/videos/blog/12-second-motion-video-in-one-html-file.jpg" title="12-second motion video in one HTML file" controls muted loop playsinline width="100%"></video>

```prompt
Make a 12s motion video in code (1920x1080, 30fps, one HTML file drawing every frame from a single seek(t) function, rendered with Playwright + ffmpeg, with original synthesized sound).

Story: a dark prompt pill on an off-white page types "make a launch video" with a real keystroke rhythm → enter, the button flashes orange and the pill slides up → a 12-frame filmstrip stamps in left to right, one frame per beat at 120 BPM; each frame shows one pose of an orange ball's bounce (squash on contact, stretch mid-air, real arcs) → a playhead sweeps the strip while a big viewer above plays the poses as a flipbook, twice, faster the second time → the strip slides away, "every frame is code." fills the screen, and the ball arcs over and lands as the period.

Rules: arrive fast, land soft (cover 12–19% of the remaining distance per frame); nothing ever freezes (slow push on every hold); stagger 2–4 frames; blur only on fast moves; big and readable on a phone; off-white, ink and one orange only. Sound: a tick per key, a click on enter, a rising note per frame stamp, a thump when the ball lands.

Show me 5 stills first (typing, strip half-built, flipbook, headline, last frame), critique them like a harsh motion director, fix the 3 worst problems, then render.
```

### 35. 15-second motion video in code, 60 fps

Smooth 60 fps motion graphics with a 128 BPM soundtrack from a single prompt.
**Format:** 16:9, 15s

<video src="https://www.cizle.dev/videos/blog/15-second-motion-video-in-code-60-fps.mp4" poster="https://www.cizle.dev/videos/blog/15-second-motion-video-in-code-60-fps.jpg" title="15-second motion video in code, 60 fps" controls muted loop playsinline width="100%"></video>

```prompt
Make a 15s motion video in code (1920x1080, 60fps, one HTML file drawing every frame from a single seek(t) function, rendered with Playwright + ffmpeg, original synthesized sound at 128 BPM).
Idea: a blank résumé fills itself in, one skill per bar, and every skill gets proved on screen before it's ticked.
Story: a paper résumé slams onto a dark page and its rows type in (skills, type, systems, depth, data) → the camera pushes into the orange bullet until it floods the frame → five skill meters fill, each on a different curve → one word swings from thin to black on the beat, then flips through six typefaces → a dot grid ripples and resolves into a pixel mascot → a square tunnel flies at the camera and an extruded "3D" slams out → bars trace a spring curve while a counter lands on the reel's real frame count → "EVERY FRAME ON THE BEAT." one word per beat → the résumé comes back, filled in, mascot in the photo box.
Rules: one orange accent carries every transition; springs, never linear; every state change sits on the beat; no corner labels, no fake HUD numbers.
```

### 36. Kinetic lyric music video

Type that moves with the beat, synced word by word to your vocal.
**Format:** HTML, interactive

<video src="https://www.cizle.dev/videos/blog/kinetic-lyric-music-video.mp4" poster="https://www.cizle.dev/videos/blog/kinetic-lyric-music-video.jpg" title="Kinetic lyric music video" controls muted loop playsinline width="100%"></video>

```prompt
Make a fully interactive music video for this song as a single HTML file, at the level of a motion designer, sound engineer and creative director's showreel. The first frame has to stop the scroll and hook the viewer. Go all out.

Lyrics are below. Sync them word by word to the actual vocal. Separate the stems first, then time every word from the vocal track rather than estimating. Detect tempo, beats, kicks and snares, and drive the visuals from them.

Rules:
- One visual and type system across every section. Quiet sections should feel like the same video with the energy held back, not a different style.
- Every word must be crisp and readable over the effects. Glow and trails go behind the type, never through it.
- Give each lyric its own visual idea where it fits. No section should be filler.
- Don't add any audio to the song unless I ask.
- Interactions: hold to muffle the band, tap for a spark quantized to the beat, scroll for gain, stem mute buttons, a scrubbable timeline.
- Include an "Export 1080p video" button that renders every frame on a fixed clock and saves a 1920x1080 16:9 MP4 (H.264 + AAC) with the audio muxed in.
- Make the HTML file run on its own by double-clicking it in Chrome, with the audio built in.

[LYRICS WITH SECTION TAGS]
```

### 37. One-shot music video from a song and lyrics

One prompt, one continuous camera, synced to your track.
**Format:** 16:9

<video src="https://www.cizle.dev/videos/blog/one-shot-music-video-from-a-song-and-lyrics.mp4" poster="https://www.cizle.dev/videos/blog/one-shot-music-video-from-a-song-and-lyrics.jpg" title="One-shot music video from a song and lyrics" controls muted loop playsinline width="100%"></video>

```prompt
create a music video for this entire song, check lyrics.txt to sync the visuals to. style should be a mix between monty-python/vox style "postcards in space" mixed with sketchy ballpoint pen style visuals. this needs to look professional. theme of the video is a creepy evil pizza parlor, camera starts outside and works through the inside, through a secret bookshelf door into a basement with untold horrors and pizza sauce all over the place. use whatever tools or methods you need to make this look professional. final export should be an .mp4 of the entire music video.
```

### 38. 15-second motion-designer showreel

A bold reel brief: kinetic type, 3D, particles, masks and camera moves, paced like the opening of a motion designer's portfolio.
**Format:** 15s

<video src="https://www.cizle.dev/videos/blog/15-second-motion-designer-showreel.mp4" poster="https://www.cizle.dev/videos/blog/15-second-motion-designer-showreel.jpg" title="15-second motion-designer showreel" controls muted loop playsinline width="100%"></video>

```prompt
Create a bold, dynamic 15-second motion graphics showreel that feels like the ultimate portfolio piece of an exceptionally talented motion designer. Showcase a wide range of advanced techniques: kinetic typography, smooth transitions, 2D and 3D animation, abstract geometry, fluid simulations, particles, distortion, creative masking, compositing, lighting, depth, and seamless camera movement. Keep the pacing fast, confident, and visually surprising, with every shot transitioning naturally into the next. Make it feel meticulously art-directed rather than like a random collection of effects. Push the creativity, polish, timing, and visual impact as far as possible. This should feel like the opening reel that gets a motion designer hired.
```

### 39. Cinematic 2-minute documentary-style film

An epic, emotional trailer-style film with a soundtrack composed in code.
**Format:** 16:9, 2 min

<video src="https://www.cizle.dev/videos/blog/cinematic-2-minute-documentary-style-film.mp4" poster="https://www.cizle.dev/videos/blog/cinematic-2-minute-documentary-style-film.jpg" title="Cinematic 2-minute documentary-style film" controls muted loop playsinline width="100%"></video>

```prompt
Make a cinematic 2-minute video on the history of artificial intelligence, titled "Building the Brain: A History of Artificial Intelligence". Make it epic and emotional, like a documentary trailer. Go all out.

Compose the soundtrack yourself, fully synthesized in code. No samples, no audio files, no VST instruments. Cut the visuals to the music.

1920x1080, 60fps. No downloaded images or footage, every frame generated in code. Render the final video with the music mixed in as an MP4 and save it [here] (your preferred file location).
```

### 40. Explainer video for any open source repo

What it does, a map of the code, the life of a request, the core ideas.
**Format:** Long-form explainer

<video src="https://www.cizle.dev/videos/blog/explainer-video-for-any-open-source-repo.mp4" poster="https://www.cizle.dev/videos/blog/explainer-video-for-any-open-source-repo.jpg" title="Explainer video for any open source repo" controls muted loop playsinline width="100%"></video>

```prompt
every single open source repo should have an explainer video like this 7min one for SQLite

1. explains what the repo does and why its useful
2. shows a high level map of the code (beautiful graphic!)
3. life of a query through the codebase
4. the core abstractions in the repo
5. a real trace of execution and what happens, with a bit on join-order query planning
```

### 41. 20-second "make it crazy" science film

A 20-second story told with real numbers and a hard-to-forget visual.
**Format:** 20s, Remotion

<video src="https://www.cizle.dev/videos/blog/20-second-make-it-crazy-science-film.mp4" poster="https://www.cizle.dev/videos/blog/20-second-make-it-crazy-science-film.jpg" title="20-second make it crazy science film" controls muted loop playsinline width="100%"></video>

```prompt
make a 20-second video about anything, your call; make it crazy. The photon is born in the Sun's core and bounces around for up to 170,000 years before it gets out. Then it takes 8 min 19 s to reach Earth, passing Mercury and Venus at their real light travel times, and ends up aimed at your pupil. Built in Remotion with no stock footage and no images. Everything is drawn in code. The soundtrack is synthesised from scratch by a Node script that reads the same bounce data as the animation, so every bounce you see is a click you hear.
```

### 42. 15-second studio motion-design reel

One orange circle is the through-line for toggles, morphs and kinetic type.
**Format:** 15s, 1920x1080

<video src="https://www.cizle.dev/videos/blog/15-second-studio-motion-design-reel.mp4" poster="https://www.cizle.dev/videos/blog/15-second-studio-motion-design-reel.jpg" title="15-second studio motion-design reel" controls muted loop playsinline width="100%"></video>

```prompt
15s studio motion-design reel, 1920x1080.
Warm off-white, black type, one orange accent only.
A single orange circle with motion blur is the through-line and the cut.
Show: toggle click, the word Motion, shape morphs, dotted connector, rounded diamond, circular kinetic type (KINETIC TYPE · 3D · LOOPS · SPRINGS · EASING), dot grid, then the card “Opus 5.5 / Motion designer. / 0 keyframes”.
Springs, no glow, no particles, no default easing.
Looks like a refined product-studio showreel, not an AI trailer.
```

### 43. A film about its own prompt

Zero keyframes, zero samples: every frame and every sound is code.
**Format:** 15s, 120 BPM

<video src="https://www.cizle.dev/videos/blog/a-film-about-its-own-prompt.mp4" poster="https://www.cizle.dev/videos/blog/a-film-about-its-own-prompt.jpg" title="A film about its own prompt" controls muted loop playsinline width="100%"></video>

```prompt
Make a film about its own prompt.
15 seconds. 0 keyframes. 0 samples
every frame is code. every sound is code. even the equalizer is dancing to its own soundtrack

step 1 → score first - the music is written in code at 120 BPM, every beat exported as data
step 2 → one function draws everything - seek(t) paints frame t, no timers, no randomness
step 3 → the visuals hear the song - FFT on its own mix, the bars are the real track
step 4 → it grades itself - one still per beat, scored 1-10, fixes the lowest on camera
```

### 44. Color-wheel explainer in 20 seconds

A spinning wheel clicks through eight colour harmonies. Swap in any topic.
**Format:** ~20s

<video src="https://www.cizle.dev/videos/blog/color-wheel-explainer-in-20-seconds.mp4" poster="https://www.cizle.dev/videos/blog/color-wheel-explainer-in-20-seconds.jpg" title="Color-wheel explainer in 20 seconds" controls muted loop playsinline width="100%"></video>

```prompt
Explain the color wheel in a dynamic ~20-second motion graphics video, same energy as a motion designer's showreel. Use the classic 12-hue artist's wheel and cover eight color harmonies: complementary, split complementary, analogous, triadic, square, compound, monochromatic and shades. The wheel should spin and click into place while the colors get selected, and each harmony should be drawn as its own shape on the wheel. Make it a journey of colors, not a static diagram: every harmony becomes a full-screen world made from its palette, and the camera dives through the center of the wheel into the next one. Use short English captions with the name, the angle and the swatches with hex codes, and sound designed in code, synced to every spin and selection.
```

### 45. 20-second story that finds its sound

Twelve seconds of silence, then a colourful music machine builds itself.
**Format:** 20s, 16:9

<video src="https://www.cizle.dev/videos/blog/20-second-story-that-finds-its-sound.mp4" poster="https://www.cizle.dev/videos/blog/20-second-story-that-finds-its-sound.jpg" title="20-second story that finds its sound" controls muted loop playsinline width="100%"></video>

```prompt
Make a 20-second 16:9 motion graphics video that tells a little story with sound. For the first 12 seconds there is no sound at all: on a warm paper background, the words "make it catchy." type themselves out, then the letters fall apart and build a colorful music machine piece by piece: ramps, spinning gears, a row of blocks like piano keys and a big drum. It ends with a ball waiting at the top. At 12 seconds the ball drops and the machine comes alive. Every block it hits plays a note, the drum kicks, the gears tick in rhythm, and it all becomes a catchy 4-second beat. Then everything snaps into the words "ONE PROMPT" on a final hit, followed by silence. Use bold geometric shapes in ink black, cobalt blue and sunflower yellow, and make every sound match a movement you can see. Go all out and render the final MP4.
```

### 46. Beat-synced morphing UI template

One element morphs through UI states on a measured beat grid.
**Format:** 30s, 1080x1080, 60 fps

<video src="https://www.cizle.dev/videos/blog/beat-synced-morphing-ui-template.mp4" poster="https://www.cizle.dev/videos/blog/beat-synced-morphing-ui-template.jpg" title="Beat-synced morphing UI template" controls muted loop playsinline width="100%"></video>

```prompt
Make me a 30-second motion design video in code, 1080x1080, 60 fps. The music is [path to your track].

First measure the track with numpy. Find the BPM, the beat times and the drop, then cut 30 seconds starting on its first downbeat. If the song ends too soon after it, pick an earlier drop.

The video is one UI element that never cuts. It morphs through 8-12 states of [your app or idea], for example an input field, a button, a loader, a card, a slider, a toggle, a timer, a toast, a chart, and back to the input. Each change lands on a beat, and each state stays on screen for at least 2 beats so people can read it. The last frame must equal the first for a clean loop. Nothing should move at t=0, and every spring should settle before the end. Move the cursor with left and top, since Chrome draws scaled elements slightly differently after an animation.

Style rules:
- one flat background, black and white components, one font (Geist)
- no gradients, glows, particles or bouncy easing
- a cursor clicks or drags before every change
- the camera zooms so each state fills most of the frame
- content inside the element swaps with a 0.15 s blur

Build it as one HTML page where every style is a pure function of time in [YOUR URL] Animate with closed-form damped springs (damping around 0.75, about 3% overshoot), one spring per target change, summed.

Before writing any code, show me the list of states on the beat grid and wait for my OK. After the code, render one frame per beat as a contact sheet and hold until I approve it.

For the final render, drive the page with Playwright, take 4 subframes per frame, blend them with ffmpeg tmix for motion blur, then add the music cut and export H.264.
```

### 47. Paper-cutout educational explainer

Tiny square characters explain big ideas in stop-motion style.
**Format:** 90-120s

<video src="https://www.cizle.dev/videos/blog/paper-cutout-educational-explainer.mp4" poster="https://www.cizle.dev/videos/blog/paper-cutout-educational-explainer.jpg" title="Paper-cutout educational explainer" controls muted loop playsinline width="100%"></video>

```prompt
Hey Opus 5.5. 

Create a 90–120 second educational motion-graphics video in English about the current limitations of recursive self-evolving AI agents. 

Use a paper-cutout stop-motion style on a white background, with tiny square characters explaining large visualized concepts.

Juicy motion design such as anticipation, overshoot, squash and stretch, and paper tear, flip and slide transitions. 

Build it from dozens or even hundreds of paper elements generated with GPT Image 2.5 on Fal AI.

Before animating, study articles from the last three months on the limitations and open problems of self-evolving agents, and turn them into one engaging story.
 
Keep all on-screen text plain, specific and grammatically correct, and avoid AI-slop patterns: no "not X, but Y" constructions, no three-fragment lists, no rhetorical questions, no dramatic ellipses
```

### 48. Hand-drawn collage film

A whimsical collage animation with narration, on any topic you pick.
**Format:** 30-60s

<video src="https://www.cizle.dev/videos/blog/hand-drawn-collage-film.mp4" poster="https://www.cizle.dev/videos/blog/hand-drawn-collage-film.jpg" title="Hand-drawn collage film" controls muted loop playsinline width="100%"></video>

```prompt
Create a pure javascript animation. 30s-60s whimsical hand drawn collage style with appropriate audio on the topic what is the purpose of life ?

Entire video should be as high of a production value as possible. Please spend your time on this, it's very important.

Use high quality text-to-speech model for generation. You can find open router API key in .env file

You can use any tools you can find access to and resources on the internet. You create the script, the assets, the animation, concept, everything.
I have to go away from my computer so please work autonomously until done. Quality is paramount. Production value should be on professional level.

One more thing: max OpenRouter spend is $10
```

### 49. Infinite-zoom landscape loop

The camera flies through vintage objects from one landscape to the next.
**Format:** Loop

<video src="https://www.cizle.dev/videos/blog/infinite-zoom-landscape-loop.mp4" poster="https://www.cizle.dev/videos/blog/infinite-zoom-landscape-loop.jpg" title="Infinite-zoom landscape loop" controls muted loop playsinline width="100%"></video>

```prompt
Build a looping "infinite zoom" animation, After Effects style: the camera
travels from landscape to landscape by flying through vintage objects.

LOOK: vintage collage realistic photo landscapes + black & white newspaper
cutout objects (halftone, white paper border, soft shadow). Film grain,
vignette, light flicker.

WORLDS (loop): snowy mountains → pocket watch (swinging on its chain) →
sea cliffs → box camera lens → desert dunes → magnifying glass →
misty lake → hand mirror → back to start.
Extras: floating hat, phone, umbrella, gramophone, key; a 1950s man walking
toward the watch; a whale swimming across the cliffs sky.

HOW:
- Generate everything via the Magnific MCP (Seedream 5 Pro landscapes,
  GPT 2.5 transparent cutouts, depth maps, Kling 2.5 animation, Lyria 3
  music). List the generations + credit cost and wait for my OK first.
- Split each landscape into 3 depth layers from its depth map and fill the
  hidden areas. Parallax: layer scale = camera^Z, Z between 0.45 and 1.22.
- Each portal's glass holds the next world; cut seamlessly when it fills
  the frame.
- Constant speed: exponential zoom to a fixed point, each segment's duration
  proportional to log(zoom). Verify the cuts frame by frame.
- Man & whale: generate on pure green (#00B140), animate in place with
  Kling, key out every frame, build a seamless loop (ping-pong if needed).
- Cutouts animate at 15 fps (on twos).
- 20 s loop, 1920×1080, 30 fps. Music: 96 BPM, cut to exactly 8 bars = 20 s.

DELIVER: an interactive artifact (viewer, AE-style timeline, music +
MP4 download) and a rendered MP4 with music under 30 MB.
Show me screenshots before each expensive step.
```

### 50. Data story: a topic in numbers

Pulls real data and animates it into a short, hand-drawn film.
**Format:** 3 min

<video src="https://www.cizle.dev/videos/blog/data-story-a-topic-in-numbers.mp4" poster="https://www.cizle.dev/videos/blog/data-story-a-topic-in-numbers.jpg" title="Data story: a topic in numbers" controls muted loop playsinline width="100%"></video>

```prompt
All right, this is an empty repo. Make me a 3-minute animated visualization using JavaScript, or you can do it in TypeScript if you want, about Japan's hot weather in 2026. Pull some online data to see why it was hot and how it compares to other years. I really want the animation to be visually appealing. I wanted to use a hand-drawn pencil style with a little bit of tasteful chromatic aberration. And maybe a bit of a pastiche look but it's supposed to look really, really cool. Also, use a JavaScript synthesizer to make a melody for this visualization that goes along with the theme.
```

---

## Want more?

There are 2,000+ video prompts, 2,800+ image prompts, a 373-clip [audio library](/audio) and Claude Code skills on [cizle.dev](/). Every one shows what it made.

- Browse every [video prompt](/videos) and [image prompt](/images).
- Score your video with the [audio library](/audio), and read [the best free audio for launch videos](/blog/top-free-audio-for-launch-videos).
- Want the full, tested packs with extra demos? Read [the Pro packs, explained](/blog/cizle-pro-video-prompt-packs) or open [Pro](/pro).
- Every prompt credits the person who made it: see [the creators page](/sources).

## FAQ

### Are these 50 video prompts really free to copy?

Yes. Every prompt in this article is complete and free to read and copy. Nothing is cut off and nothing is behind a sign-in.

### Do I need Claude Code to use them?

Most of them are written for Claude Code, which builds the video in code (Remotion, HyperFrames, Three.js or plain HTML) on your own machine. A few are written for AI video models instead; the first lines of each prompt say which, and what to supply.

### What do the placeholders like [YOUR URL] mean?

They are the only parts you change. Replace `[YOUR URL]`, `[YOUR PRODUCT]` or `[YOUR REPO]` with yours. Most prompts also ask you for inputs (a URL, a few screenshots, a track) before they build anything.

### How long is a good launch video prompt?

The ones in this list run from a few hundred to a few thousand characters. Length is not the point: a good prompt states the goal, the timing of each scene, the palette, and what the model must ask you before it starts.

### Where do I find music for these videos?

The [cizle audio library](/audio) has 373 clips (299 music, 51 ambience, 23 sound effects). Our guide to [the best free audio for launch videos](/blog/top-free-audio-for-launch-videos) shows which to pick and how to credit the creators.

### Can I make the same video for a different product?

Yes. Open the prompt, swap the placeholders and any example product details, and run it from your project folder so Claude Code can read your real landing page or app.

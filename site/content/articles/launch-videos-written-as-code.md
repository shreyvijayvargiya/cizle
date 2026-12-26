---
title: "Launch videos, written as code with Claude Code"
description: "Make product videos with Claude Code: one timing file, four agents, three examples and a QA script. See the demo render and the Motion Studio Kit."
date: 2026-12-25
tags: [video as code, claude code, launch video, motion kit]
kicker: "Motion Studio Kit"
related: [cizle-pro-video-prompt-packs, top-50-video-prompts-for-founders-creators-and-saas-builders]
toc: 2
---
You can make a launch video without a video editor. The video is a web page that draws any second of itself, and your machine joins the frames into an MP4. One file holds every timing, four Claude Code agents split the work, and a script says pass or fail before you post.

[TOC]

## The 15 second demo

This render never touched a video editor.

<video src="/blog-media/motion-kit/demo.mp4" poster="/blog-media/motion-kit/demo.jpg" controls muted loop playsinline></video>

## Why we made it

One-line prompts give a different video every time. Colours drift, numbers get invented, and fixing one scene breaks another.

We wanted to run the same process for every release, so the facts live in one folder, the timing lives in one file and a check runs at the end.

## Others are going the same way

- Remotion [announced Agent Skills for making videos with Claude Code](https://x.com/Remotion/status/2013626968386765291), documented [here](https://www.remotion.dev/docs/ai/skills).
- AI Chris Lee [shared a motion video made from one prompt](https://x.com/aichrislee/status/2103878567540961335), noting it took 36 minutes.
- Yan Liu [shared a video](https://x.com/yanliudesign/status/2104393313935839698) whose visuals and music were all created by code.
- Apoorv Jain [shared a 20 second video about a single photon](https://x.com/apoorvjain25/status/2104818940467945542).
- klöss [had a music video made purely in code](https://x.com/kloss_xyz/status/2112006151885705553), after more than nine hours of self-checks.

:::note
These people and projects are not affiliated with the kit and have not endorsed it. A long run is real, so approve the plan before anything is built.
:::

## How one clock works

![One file controls the timeline](/blog-media/motion-kit/cover-timeline.png)

`timing.json` is the only place a time is written. `renderAt(t)` draws the picture for second `t`, with no random numbers, clocks or CSS animations.

```json
{
  "fps": 60,
  "duration": 15,
  "aspect": "16:9",
  "scenes": [{ "id": "hook", "start": 0, "end": 3, "title": "Your launch video, written as code" }],
  "sfx": [{ "t": 2.75, "file": "sfx/whoosh.wav" }]
}
```

```mermaid
flowchart LR
  A[Your facts] --> B[Director plans]
  B --> C[You approve]
  C --> D[Animator builds]
  D --> E[Export MP4]
  E --> F[QA checks]
```

![Four scenes from the demo](/blog-media/motion-kit/four-scenes.png)

## Three ways to use it

### A launch video

```prompt
Use the director agent. Make a 15 second launch video from
prompts/01-product-launch-demos/launch.md. Show me the scene table first.
```

### The same video for every feed

```bash
bash scripts/export-mp4.sh out/reel.mp4 --aspect 9:16
bash scripts/export-mp4.sh out/post.mp4 --aspect 1:1
```

![The same frame in 16:9, 9:16 and 1:1](/blog-media/motion-kit/three-shapes.png)

### A different brand

Change the colours and logo in `ref/` and the words in `timing.json`. The scene code stays the same. "Northwind Notes" below is an invented example.

![The template with two brands](/blog-media/motion-kit/rebrand.png)

## Check before you post

![A render and its checks](/blog-media/motion-kit/cover-terminal.png)

| Check | What it catches |
|---|---|
| Size, frame rate, duration | A render that does not match the plan |
| Lit and moving first frame | A dead first second in the feed |
| Black and frozen stretches | Gaps between scenes |
| Audio stream | A silent upload |
| Random and clock calls | Frames that change between renders |

The demo passes 15 of 15. A script cannot judge taste or your claims, so watch the video once.

## What is in the kit

![Everything in the folder](/blog-media/motion-kit/cover-inside.png)

30 motion prompts, four agents, the template and exporter, six sound cues and the QA script. Read the [kit docs](/pro/motion-studio-kit), browse [Cizle Pro](/pro), or find more ideas in the [50 video prompts](/blog/top-50-video-prompts-for-founders-creators-and-saas-builders).

**[Get the Cizle Motion Studio Kit on Gumroad](https://shreyvijayvargiya.gumroad.com/l/cizle-motion-studio-kit)**

## FAQ

### Do I need a video editor?

No. The video is rendered from code with headless Chrome and ffmpeg.

### What do I need to run it?

Claude Code, Node 22 or newer, Python 3, ffmpeg and Chrome or Chromium. It was built and tested on macOS.

### Can I make vertical videos?

Yes. The template exports 16:9, 9:16 and 1:1. Check each layout before you post.

### Can I use the videos for client work?

Yes. You can deliver rendered MP4 files to clients. You cannot resell or share the raw kit.

### Are music and voices included?

No. Six synthesised sound cues are included. Music, voices and model subscriptions are yours to bring.

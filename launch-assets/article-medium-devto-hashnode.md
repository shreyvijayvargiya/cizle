# Launch videos without a timeline: write them as code

*How to make product videos with Claude Code: one timing file, four agents, three worked examples and a script that says pass or fail.*

![Video as code](images/blog/cover-poster.png)

Here is a 15 second video that was never touched in a video editor. It is a web page, drawn frame by frame and joined into an MP4.

![The 15 second demo render](images/blog/demo.gif)

## Why we made it

Asking an AI for "a launch video" is easy. Getting the same quality twice is not. The colours drift, the timing changes, a made-up number sneaks onto the screen, and fixing one scene breaks another.

We wanted something we could run again next week for the next release:

- **Facts stay ours.** Names, colours and numbers come from a folder we control.
- **Timing lives in one file**, so a change is one edit.
- **The same second draws the same frame**, so a fix stays fixed.
- **A check runs before we post**, so a black frame or a silent file does not slip through.

That became the Cizle Motion Studio Kit.

## This is not a fringe idea any more

- **Remotion**, the React video library, [announced Agent Skills for making videos with Claude Code](https://x.com/Remotion/status/2013626968386765291), and documents them [here](https://www.remotion.dev/docs/ai/skills).
- **AI Chris Lee** [shared a motion graphics video made from a single prompt in Claude Code](https://x.com/aichrislee/status/2103878567540961335), noting it took 36 minutes.
- **Yan Liu** [shared a 15 second video about Seattle](https://x.com/yanliudesign/status/2104393313935839698) where the visuals, animation and music were all created by code.
- **klöss** [had a music video made purely in code](https://x.com/kloss_xyz/status/2112006151885705553), after more than nine hours of the model checking its own work.
- **HeyGen** maintains [HyperFrames](https://github.com/heygen-com/hyperframes), an open-source way to turn HTML into video.

Two lessons stand out. Code is a real way to make video now. And one prompt can mean a long wait, so a plan you approve first is worth having.

*These people and projects are not affiliated with this kit and have not endorsed it.*

## How it works

![One file controls the timeline](images/blog/cover-timeline.png)

`timing.json` is the only place a time is written:

```json
{
  "fps": 60,
  "duration": 15,
  "aspect": "16:9",
  "scenes": [{ "id": "hook", "start": 0, "end": 3, "title": "Your launch video, written as code" }],
  "sfx": [{ "t": 2.75, "file": "sfx/whoosh.wav" }]
}
```

The scene code has one job: `renderAt(t)` draws the picture for second `t`. No random numbers, no clocks, no CSS animations. [Headless Chrome](https://developer.chrome.com/docs/chromium/headless) captures each frame and [ffmpeg](https://ffmpeg.org/download.html) joins them.

![Four scenes from the demo](images/blog/four-scenes.png)

Four [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) split the work: a director plans, an animator builds, a reviewer checks and a sound editor places cues.

## Example 1: a launch video

Put your facts in `ref/brand.json`, open the folder in [Claude Code](https://code.claude.com/docs/en/overview) and type:

```text
Use the director agent. Make a 15 second launch video from
prompts/01-product-launch-demos/launch.md. Show me the scene table first.
```

Read the table, change what you don't like, and only then say:

```text
Approved. Use the animator agent to build it.
```

Then render:

```bash
bash scripts/export-mp4.sh out/launch.mp4
```

## Example 2: the same video for every feed

```bash
bash scripts/export-mp4.sh out/reel.mp4 --aspect 9:16
bash scripts/export-mp4.sh out/post.mp4 --aspect 1:1
```

To check a layout without waiting for a full render, ask for one frame:

```bash
bash scripts/export-mp4.sh --still 7.8 --aspect 9:16
```

![The same frame in 16:9, 9:16 and 1:1](images/blog/three-shapes.png)

## Example 3: a different brand in two edits

Change the colours and logo in `ref/`, change the words in `timing.json`, and render. The scene code stays the same.

![The template with two brands](images/blog/rebrand.png)

*"Northwind Notes" is an invented example.*

## More things to try

| You want | Start from | Ask for |
|---|---|---|
| A release video | `whats-new.md` | "Use my changelog. Three changes, no invented numbers." |
| A punchy reel | `myth-busting.md` | "9:16, one myth per scene." |
| A landing page loop | `glass-orbit-hero.md` | "Seamless 8 second loop in my accent colour." |
| A feature demo | `command-palette-demo.md` | "Use these three commands from my app." |

The Three.js loops need the library added to your project, which the prompt asks Claude to do.

## Check before you post

![A render and its checks](images/blog/cover-terminal.png)

This is the real result for the demo above:

```text
PASS  video: size  (1920x1080)
PASS  video: frame rate  (60.00 fps)
PASS  video: has audio
PASS  frame 1: lit
PASS  frame 1: moving
PASS  video: no black stretches
PASS  video: nothing frozen for 1.5 s
...
QA: 15/15 passed
```

A script cannot judge taste or check your claims. Watch it once yourself.

## Optional: your own models and voice

- Give each agent role its own model through [OpenRouter](https://openrouter.ai/docs/quickstart). You bring the key.
- Point the voice hook at any text-to-speech command, such as [edge-tts](https://github.com/rany2/edge-tts). Check that service's terms for your use.

## What you get

![Everything in the folder](images/blog/cover-inside.png)

30 motion prompts, four agents, the template and exporter, six sound cues and the QA script. You need Claude Code, Node 22+, Python 3, ffmpeg and Chrome. Built and tested on macOS. Music, voices and model subscriptions are not included.

**[Get the Cizle Motion Studio Kit](https://shreyvijayvargiya.gumroad.com/l/cizle-motion-studio-kit)**

More from me: [6 prompt packs, each with the video it made](https://x.com/treyvijay/status/2133589110984261828).

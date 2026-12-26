# Launch videos, written as code

![Video as code](images/blog/cover-poster.png)

This 15 second video never touched a video editor.

![The demo render](images/blog/demo.gif)

## Why we made it

One-line prompts give you a different video every time. Colours drift. Numbers get invented. Fixing one scene breaks another.

We wanted to run the same process for every release, so we put the facts in one folder, the timing in one file and a check at the end.

## Others are going the same way

- Remotion announced Agent Skills for Claude Code: https://x.com/Remotion/status/2013626968386765291
- A full motion video from one prompt, in 36 minutes: https://x.com/aichrislee/status/2103878567540961335
- Visuals and music, all created by code: https://x.com/yanliudesign/status/2104393313935839698
- A 20 second video about a single photon: https://x.com/apoorvjain25/status/2104818940467945542
- A music video in pure code, after 9+ hours of self-checks: https://x.com/kloss_xyz/status/2112006151885705553

None of them are connected to this kit. They show what code can do, and that a long run is real, so approve the plan first.

## One clock

![The timeline is a file](images/blog/cover-timeline.png)

`timing.json` holds fps, length, aspect, scenes and sound cues. `renderAt(t)` draws any second. Same second, same frame.

![Four scenes](images/blog/four-scenes.png)

## Try it in three lines

**Launch video:**
"Use the director agent. 15 second launch video from launch.md. Show me the scenes first."

**Vertical cut:**
`bash scripts/export-mp4.sh out/reel.mp4 --aspect 9:16`

![One scene, three shapes](images/blog/three-shapes.png)

**New brand:** change `ref/` and the words in `timing.json`.

![Two brands, one template](images/blog/rebrand.png)

*Northwind Notes is an invented example.*

## Proof before posting

![The checks](images/blog/cover-terminal.png)

The demo passes 15 of 15: size, frame rate, audio, a lit and moving first frame, no black or frozen stretches. A script cannot judge taste, so watch it once.

## In the folder

![Everything inside](images/blog/cover-inside.png)

30 prompts, 4 agents, template, exporter, sound cues, QA. Needs Claude Code, Node 22+, Python 3, ffmpeg and Chrome. Tested on macOS.

**Get it:** https://shreyvijayvargiya.gumroad.com/l/cizle-motion-studio-kit

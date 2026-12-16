# Stop Prompting Videos. Build a Studio Around Your Product Link

Everybody is sharing AI videos right now

Some are excellent

Most look like the same demo

Stock footage of a laptop
A voiceover that could be about anything
A logo at the end
Nothing in it that only your product could have

The difference is not a secret prompt

It is whether the video was made from your real product, or from the model's guess about it

A prompt can produce a clip. A pipeline can produce the next clip without starting over

This is how I would engineer that pipeline. It is also how I built cizle

[ADD YOUR STORY: the first AI video you made for your own product, and the moment you noticed it could have been about any product. Two or three real sentences beat everything below.]

## What the model is actually making

You ask for a video

A good model does not need to imagine every frame as a separate image

It can write a storyboard, and a renderer can draw that storyboard

```
The model writes the script
The script becomes scenes
The scenes become frames
The frames become an MP4
The review step decides if anyone should see it
```

This changes the economics of revision

If a line of copy is wrong, you change one line
If the style is wrong, you re-render in another style
If a screenshot is stale, you replace the asset and render again

You do not ask a video model to regenerate the whole shot and hope it remembers the last version

Code-drawn video is not the answer to everything. Photoreal footage and people on camera still need a camera

But for product explainers, launch teasers, feature walkthroughs, FAQs, code walkthroughs and ads, a controllable pipeline beats a lucky generation

## The studio has five layers

Most people paste a description and judge the MP4

That skips almost every layer that decides the result

```
SOURCE     What is true about the product?
BRIEF      Who is it for, and what should they remember?
STORYBOARD What changes at each beat?
RENDERER   How is every frame produced?
CRITIC     What failed, exactly where, and why?
```

The model can help with all five

It should not be allowed to collapse them into one uninspected step

That is where generic output comes from

The model fills every missing decision with the safest default it knows

Your job is to remove the missing decisions before it starts

## 1. Start from the source, not a description

"Make a video for my SaaS" leaves the important choices undefined

The model does not know your product

So it invents one

The fix is boring and works: give it the real thing

```
Website         the page people actually land on
Docs, pricing   the exact claims you make
FAQ, blog       the language your users already use
GitHub repos    what you really shipped
Screenshots     taken from the live site, not drawn
```

cizle does this first. You add your website and your repos once. It reads them, takes real screenshots, and writes what it learned into a markdown file on your machine

```
products/<slug>/product.md
```

Notice what this does

It separates facts about the product from choices about the film

The model can invent a camera move
It cannot invent your dashboard

It can propose a stronger opening
It cannot quietly swap your pricing for a better-looking number

That boundary matters more than a longer adjective list

## 2. Write a brief the model can't skip

Thariq from the Claude Code team made a point that stuck with me: the "Claude one-shot this" post usually hides a long prompt, plus skills, plus examples

So give the model a small production document before a render task

```
FILM
One sentence: what the viewer should remember
Audience:     who this is for
Length:       seconds
Formats:      16:9 / 9:16 / 1:1

FACTS
Only claims found in the product's own pages
No invented prices, discounts, reviews or results

LOOK
One style, chosen on purpose

NOT ACCEPTABLE
Anything that could be about a different product
```

In cizle this is the review card

Before it spends anything, an AI step checks for duplicates and asks the few questions that matter: who is it for, what is the point, free or paid models

You approve, then it renders

Thirty seconds of your answers does more than any model setting

## 3. Pick a look on purpose

If you don't choose a visual style, the model chooses the safest one

That is why unrelated one-prompt videos look related

So choose

```
HAND-DRAWN    sketch explainers, "here's how it works"
CLAY          friendly, tactile, consumer apps
GLASS         clean SaaS, dashboards, fintech
ISOMETRIC     systems, infrastructure, dev tools
ASCII         code, CLIs, anything built for developers
```

These are not stock clips with a filter

Each one has its own entrance animations and its own rules

A hand-drawn walkthrough of your own post looks like you made a choice

Because you did

## 4. Turn the story into beats, not effects

"Zoom in, then morph, then add particles" is a list of effects

It describes activity, not meaning

A stronger plan says what the viewer knows at each moment

```
00-02s   HOOK     One image that earns the next second
02-06s   PROBLEM  Show the friction, not a paragraph about it
06-14s   REVEAL   The real product, doing the real thing
14-22s   PROOF    One screen or number that backs the claim
22-30s   CLOSE    A clean last frame and one action
```

Each beat needs an entry state, an exit state and a reason to exist

If you can't explain why a scene is there, it doesn't belong in the render

cizle ships 21 video types so you aren't writing this from a blank page

Seven for products:

```
showcase · features · FAQ · comparison · glossary · launch · sketch explainer
```

Fourteen for founders:

```
founder story · how it works · pricing · pitch teaser · code walkthrough · more
```

Each type is a markdown file with the beats already laid out

## 5. Keep the storyboard. It's the real product

This is the part most people miss

The MP4 is not the asset

The storyboard is

When cizle makes a video from Claude Code, it stores the storyboard

That means you can re-render it without calling a model again

```
SAME STORY
  -> another style      free
  -> another aspect     free
  -> 9:16, 16:9, 1:1    free
```

A 16:9 launch video and a 9:16 Reel are different compositions. The vertical one needs bigger type and fewer things on screen at once

So render each format from the source. Don't crop the center of one wide video and call it done

## 6. Put the loop in your own session

Here is the version I like most

You don't need an API key at all

```bash
npm run mcp:install
```

Then, in Claude Code, in any project:

```
Use cizle to make a 40-second sketch explainer of the latest blog post
on my site. Explain the code using the main concept.
```

Claude writes the storyboard from your blog or code, on your own subscription

cizle doesn't call a model. It renders and stores. The video lands in your dashboard, marked "Made with Claude Code", with captions and music included

If you'd rather click than type, the dashboard does the same thing through OpenRouter, and the free models work

## 7. Inspect before you publish

The first render always feels like progress

Don't watch a full export ten times

Check the frames

```
[ ] Text readable at phone size
[ ] Nothing crossing the safe area
[ ] Real product screens, not redrawn ones
[ ] Same type and colour across scenes
[ ] First two seconds contain a real hook
[ ] Last frame is strong enough to be a poster
[ ] Every claim is on a page you published
```

Then tell the model to judge only what it can see

```
Identify the three largest defects.
Give each one a timestamp, evidence and a local fix.
Patch only those scenes. Re-render them.
```

That is the difference between "AI made a video" and "AI directed a video"

The first stops when the file exists

The second stops when the evidence says it works

## 8. Ads need a stricter studio

An ad is a video with a lawyer standing behind it

So cizle has ad formats for Meta, TikTok and Google Ads, each with the platform's length, aspect ratio and safe margins

```
Meta         Reels hook · feed offer · problem and solution
TikTok       creator-style hook · offer drop · 3 reasons demo
Google Ads   6s bumper · 15s YouTube · Shorts
Banners      Meta feed and Stories sets · Google display sizes
```

Every one of them carries the same laws:

```
A hook in two seconds
One offer
One action
Readable with sound off
Platform safe zones
Only claims the brand really made
```

That last line is the one that keeps you out of trouble

No invented discounts. No invented reviews. No fake before and after

Ad specs change. Check each platform's current rules before you spend money

## 9. Keep the studio in files, not in chat

If the only record of your video is a conversation, you don't have a production system

You have a lucky session

So everything lives as plain markdown on your machine:

```
products/<slug>/product.md   what the product is, in its own words
prompts/types/*.md           the 21 video types and ad formats
library/                     20 skills and 532 community prompts
```

No database. No account. Nothing leaves your computer unless you choose a hosted model

The next video starts with a real base

Swap the product. Keep the structure, the review step and the output formats

Then add Sync

It watches for new commits, releases and pages since last time, and turns them into video ideas

You ship a feature. cizle notices. It suggests the video that goes with it

## 10. Don't skip the free library

You don't have to install anything to start

The library is open and free:

```
20 skills
532 community prompts
One markdown file each, named after the prompt
```

Use it inside Claude directly. cizle serves it as a remote MCP server:

```bash
claude mcp add --transport http cizle https://cizle.dev/mcp
```

No sign-in. Search it, open one, steal what works

## What cizle will not do

I'd rather say it than have you find out

It won't replace your taste. If your product page is vague, the video will be vague. Garbage in, tidy garbage out

Voice-over costs money, because text-to-speech is paid. Captions and music are free, and a good captioned video is enough for most launches

And it is not for photoreal footage, people on camera or cinematic live action

## The prompt I'd actually give Claude

The useful prompt is not "make a viral video"

It is a production contract

```
Use cizle to make a [length]-second [type] video for [my product URL].

Audience: [who this is for]
The viewer should remember: [one sentence]

Rules:
- Use only claims found on my site and repos
- Use real screenshots, never redrawn ones
- Show me the review card before you render
- Style: [hand-drawn / clay / glass / isometric / ASCII]

Then:
1. Render 16:9 and 9:16 as separate compositions
2. Check the frames for readability and the hook
3. Fix the three worst defects and re-render those scenes
4. Tell me what still needs a human to look at
```

That prompt is longer than the viral one-liner

The length isn't the point

It gives the model a sequence of decisions, artifacts and stop conditions

You can reuse it for the next launch instead of asking for a miracle from scratch

## The real shift

One-prompt video is impressive because the first result arrives fast

A product video pipeline is valuable because the tenth result is better than the first

```
The source gives it facts
The brief gives it direction
The style gives it a look
The storyboard gives it structure
The review gives it evidence
The loop turns evidence into improvement
```

```
PROMPT -> CLIP

LINK -> STORYBOARD -> FILM -> REVIEW -> BETTER FILM
```

That is the difference between generating a demo and operating a studio

-> Try the free library at cizle.dev
-> Install it in two lines: `npm run mcp:install`
-> Bookmark this before you ask an AI to "make a video" with no source, no brief and no way to check it
-> Follow @shreyvijayvargiya and tell me what you'd want cizle to turn into a video next

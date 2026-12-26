---
title: "Claude Code Video Editing: Free Audio Library and Prompts"
description: "Use Claude Code for video editing on YouTube, Reels and TikTok: 373 free audio clips with licences shown, plus copy-paste prompts and commands."
date: 2026-12-26
tags: [audio, claude code, video editing, music]
kicker: "Audio library"
related: [top-free-audio-for-launch-videos, top-50-video-prompts-for-founders-creators-and-saas-builders]
toc: 2
---
You can use Claude Code for video editing: it writes and runs the commands that add music, lower it under your voice, place sound effects and set the volume. The cizle [audio library](/audio) gives it 373 free clips to pick from (299 music tracks, 51 ambience beds and 23 sound effects), each with its creator and licence. Below are the setup, six prompts you can copy and picks for YouTube, Instagram and TikTok.

[TOC]

## What Claude Code can do in video editing

Claude Code works on your files through the terminal, so with ffmpeg installed it can:

- trim and join clips
- add music and fade it in and out
- lower the music while someone speaks
- place a sound effect at an exact second
- even out the loudness and export

It does not hear your video the way you do. It can measure length and volume, but you decide whether a track feels right. Play the result before you post it.

```mermaid
flowchart LR
  A[Your video] --> B[Ask Claude Code]
  B --> C[Search the audio library]
  C --> D[Get the MP3 and credit]
  D --> E[Mix with ffmpeg]
  E --> F[You listen]
```

## Connect the free audio library to Claude Code

Add the cizle server once. It needs no account and no token.

```bash
claude mcp add --transport http cizle https://www.cizle.dev/mcp
```

You also need ffmpeg. On macOS with Homebrew:

```bash
brew install ffmpeg
```

Then ask in plain words:

```prompt
Search the cizle audio library for calm piano music. Show me the table
with length, licence and creator. Do not download anything yet.
```

Claude searches with `search_audio` and opens a clip with `get_audio`, which returns the file link, the licence and the credit. The MP3 files are previews of up to 90 seconds. For a longer video, loop the clip or get the full track from the original source on its page.

## Six audio prompts to copy

Replace the parts in square brackets. Each prompt asks Claude to keep your original file.

### Add background music

```prompt
Add background music to [video.mp4]. Search the cizle audio library for
[mood] music that is public domain or CC0. Show me three options first.
After I pick one, loop it to the video length, set it low, fade it in,
and save a new file. Do not overwrite my video.
```

The command behind it looks like this:

```bash
ffmpeg -i video.mp4 -stream_loop -1 -i music.mp3 -filter_complex "[1:a]volume=0.25,afade=t=in:d=1[a]" -map 0:v -map "[a]" -c:v copy -shortest with-music.mp4
```

This replaces the video's own sound. If someone speaks in your video, use the next one.

### Lower the music under your voice

```prompt
[video.mp4] has my voice on it. Add [music.mp3] under it and duck the music
whenever I speak, then bring it back in the pauses. Keep my voice at the
same level. Save a new file.
```

```bash
ffmpeg -i voiced.mp4 -stream_loop -1 -i music.mp3 -filter_complex "[0:a]asplit=2[voice][key];[1:a]volume=0.5[m];[m][key]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[low];[voice][low]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -map "[a]" -c:v copy -shortest ducked.mp4
```

### Add a sound effect at an exact time

```prompt
Add [sound effect] from the cizle audio library to [video.mp4] at
[2.75] seconds. Keep the existing audio. Save a new file.
```

```bash
ffmpeg -i with-music.mp4 -i ding.mp3 -filter_complex "[1:a]adelay=2750:all=1[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -map "[a]" -c:v copy with-sfx.mp4
```

### Cut on the beat

```prompt
Find the beat times in [music.mp3]. Then cut the clips in [folder] so each
change lands on a beat. Show me the list of cut times before you render.
```

### Even out the volume

```prompt
Normalise the audio of [video.mp4] to about -14 LUFS with a true peak of
-1.5 dB. Tell me the loudness before and after. Save a new file.
```

```bash
ffmpeg -i with-sfx.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:v copy final.mp4
```

### Write the credits

```prompt
List every audio clip used in this edit with its title, creator, licence
and source link, formatted for a video description.
```

## Royalty free music for YouTube videos and Shorts

For talking videos, pick something steady with no big drop. Royalty free means no fee per use; the licence can still ask for credit.

### Chill Beat

By Maddy, CC0. A lo-fi bed for tutorials. [Clip page](/audio/chill-beat)

<audio controls preload="none" src="/audio/v1/a01-chill-beat-0d674.mp3"></audio>

### Jazz at the park

By Manwithmetalpig, CC0. Relaxed, good for vlogs. [Clip page](/audio/jazz-at-the-park)

<audio controls preload="none" src="/audio/v1/a01-jazz-at-the-park-d4c4c.mp3"></audio>

### Liftoff

By Florian CUNY, CC BY 4.0. For intros and reveals. [Clip page](/audio/background-music-liftoff)

<audio controls preload="none" src="/audio/v1/a01-background-music-liftoff-6ad62.mp3"></audio>

## Royalty free music for Instagram Reels

Reels need a track that starts fast. Ask Claude to skip any quiet intro.

### Happy Alley

By Kevin MacLeod, CC BY 3.0. Upbeat, for product and lifestyle clips. [Clip page](/audio/happy-alley-isrc-usuan1100482)

<audio controls preload="none" src="/audio/v1/a01-happy-alley-isrc-usuan1100482-52af9.mp3"></audio>

### Flight School

By Soybean_56, CC BY 4.0. Bright, for before-and-after edits. [Clip page](/audio/flight-school-soybean-56)

<audio controls preload="none" src="/audio/v1/a01-flight-school-soybean-56-1269a.mp3"></audio>

```prompt
Make [video.mp4] a 9:16 Reel. Add [track] from the cizle audio library,
start the music where it gets going, and end with a short fade out.
```

## Royalty free music for TikTok

TikTok limits which sounds business accounts can use, so check its current rules before you post a brand video.

### Braam

By Unfa, CC0, 10 seconds. A trailer hit for the first frame. [Clip page](/audio/647712-unfa-braam)

<audio controls preload="none" src="/audio/v1/a01-647712-unfa-braam-d7a5f.mp3"></audio>

### Rise of Legends

By Sascha Ende, CC BY 4.0. For a build-up and reveal. [Clip page](/audio/rise-of-legends-by-sascha-ende-cc-by)

<audio controls preload="none" src="/audio/v1/a01-rise-of-legends-by-sascha-ende-cc-by-fd244.mp3"></audio>

## Sound effects for video editing and ambience

The library has 23 sound effects and 51 ambience beds. It is stronger on places and weather than on editing sounds: there is no whoosh pack.

### Door bell

By Amada44, CC0. For a notification or a new item. [Clip page](/audio/sound-effect-door-bell)

<audio controls preload="none" src="/audio/v1/a01-sound-effect-door-bell-e1308.mp3"></audio>

### Sonic boom

By AirMan, CC BY 3.0. For one big impact. [Clip page](/audio/sonic-boom-massive-sound)

<audio controls preload="none" src="/audio/v1/a01-sonic-boom-massive-sound-59073.mp3"></audio>

### Rain, thunder and steps

By ezwa, public domain. Texture under a story. [Clip page](/audio/rain-thunder-steps)

<audio controls preload="none" src="/audio/v1/a01-rain-thunder-steps-fcc53.mp3"></audio>

## Which licence is safe for your video

Public domain and CC0 are the easiest. The library has 79 of those.

| Licence | Credit needed | What else to know |
|---|---|---|
| Public domain, CC0 | No | A thank you is still kind |
| CC BY | Yes | Say if you changed the track |
| CC BY-SA | Yes | Share-alike terms can apply to what you make with it |

A licence does not stop a platform's automated copyright check. Keep the source link so you can answer a claim.

## More from cizle

Browse the [audio library](/audio) and [the creators page](/sources). For launch videos, see [the best free audio for launch videos](/blog/top-free-audio-for-launch-videos). For visuals, copy one of the [50 video prompts](/blog/top-50-video-prompts-for-founders-creators-and-saas-builders). Thank you to every creator named above; if you want a credit changed or a clip removed, [tell us](/contact).

## FAQ

### Can Claude Code edit videos?

Yes, through tools such as ffmpeg that it runs on your computer. You check the result by watching and listening.

### Is the music on cizle free to use?

The clips are free to play and download. Each has its own licence, which may ask for credit, so read it on the clip page.

### Do I have to credit the creator?

Not for public domain or CC0 clips. CC BY and CC BY-SA clips need credit.

### Can I use these clips in a monetised video?

The licences listed above allow commercial use when you follow their terms. Platform rules and automated claims are separate, so keep proof of the source.

### How is this different from the YouTube Audio Library?

The YouTube Audio Library is inside YouTube Studio. The cizle library can be searched by Claude Code and lists a creator and licence for each clip.

### Can Claude search the audio library?

Yes. Add the cizle MCP server and ask for a mood, a sound or a length.

### Is Claude Code free?

Claude Code needs a paid Claude plan or API usage. The cizle library and ffmpeg are free.

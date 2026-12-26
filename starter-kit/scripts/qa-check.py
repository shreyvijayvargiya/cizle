#!/usr/bin/env python3
"""Pass or fail checks for the project and a rendered MP4: python3 scripts/qa-check.py [out/video.mp4]"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
results = []

def check(name, ok, detail=""):
    results.append(ok)
    print(f"{'PASS' if ok else 'FAIL'}  {name}" + (f"  ({detail})" if detail else ""))

def run(*cmd):
    return subprocess.run(cmd, capture_output=True)

def frame(video, t):
    """One frame as 160x90 greyscale bytes."""
    return run("ffmpeg", "-v", "error", "-ss", str(t), "-i", video, "-frames:v", "1", "-vf", "scale=160:90,format=gray", "-f", "rawvideo", "-").stdout

timing = json.loads((ROOT / "timing.json").read_text())
brand = json.loads((ROOT / "ref" / "brand.json").read_text())
scenes = timing["scenes"]
check("timing: scenes are ordered and inside the duration", all(0 <= s["start"] < s["end"] <= timing["duration"] + 1e-6 for s in scenes) and all(a["end"] <= b["start"] + 1e-6 for a, b in zip(scenes, scenes[1:])))
check("timing: no gap between scenes", scenes[0]["start"] == 0 and abs(scenes[-1]["end"] - timing["duration"]) < 1e-6 and all(abs(a["end"] - b["start"]) < 1e-6 for a, b in zip(scenes, scenes[1:])))
check("timing: cues are inside the duration", all(0 <= c["t"] < timing["duration"] for c in timing.get("sfx", [])))
check("brand: 16:9, 9:16 and 1:1 are defined", {"16:9", "9:16", "1:1"} <= set(brand["aspects"]))

code = "\n".join(p.read_text() for p in (ROOT / "src").rglob("*") if p.suffix in {".js", ".html", ".css"})
banned = sorted(set(re.findall(r"Math\.random|Date\.now|new Date\(|performance\.now|setTimeout|setInterval|@keyframes", code)))
check("src: deterministic", not banned, ", ".join(banned))
check("src: no network assets", not re.search(r"(src|href)=[\"']https?://|url\([\"']?https?://", code))

video = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "out" / "demo-cizle.mp4")
if not video.exists():
    check("video exists", False, str(video))
else:
    v = str(video)
    info = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", v).stdout)
    vs = next(s for s in info["streams"] if s["codec_type"] == "video")
    size = brand["aspects"][timing["aspect"]]
    check("video: size", (vs["width"], vs["height"]) == (size["width"], size["height"]), f"{vs['width']}x{vs['height']}")
    num, den = map(int, vs["r_frame_rate"].split("/"))
    check("video: frame rate", round(num / den) == timing["fps"], f"{num / den:.2f} fps")
    dur = float(info["format"]["duration"])
    check("video: duration matches timing.json", abs(dur - timing["duration"]) < 0.1, f"{dur:.2f}s")
    check("video: H.264 yuv420p", vs["codec_name"] == "h264" and vs["pix_fmt"] == "yuv420p")
    check("video: has audio", any(s["codec_type"] == "audio" for s in info["streams"]))
    first, sixth = frame(v, 0), frame(v, 0.2)
    lit = sum(1 for p in first if p > 60) / max(1, len(first))
    moved = sum(abs(a - b) for a, b in zip(first, sixth)) / max(1, len(first))
    check("frame 1: lit", lit > 0.01, f"{lit:.1%} bright pixels")
    check("frame 1: moving", moved > 0.3, f"mean change {moved:.2f}")
    log = run("ffmpeg", "-i", v, "-vf", "blackdetect=d=0.2:pix_th=0.05,freezedetect=n=-60dB:d=1.5", "-an", "-f", "null", "-").stderr.decode()
    check("video: no black stretches", "black_start" not in log)
    check("video: nothing frozen for 1.5 s", "freeze_start" not in log)

print(f"QA: {sum(results)}/{len(results)} passed")
sys.exit(0 if all(results) else 1)

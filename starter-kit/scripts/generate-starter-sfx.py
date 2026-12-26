#!/usr/bin/env python3
"""Synthesise the starter sound cues into sfx/. Pure maths, seeded noise: no samples, so no licence to clear."""
import math, random, struct, wave
from pathlib import Path

RATE = 48000
OUT = Path(__file__).resolve().parent.parent / "sfx"

def env(t, dur, attack=0.005, curve=3.0):
    return min(1.0, t / attack) * max(0.0, 1 - t / dur) ** curve

def tone(dur, f0, f1=None, attack=0.005, curve=3.0, harmonics=((1, 1.0),)):
    f1 = f0 if f1 is None else f1
    out, phase = [], 0.0
    for i in range(int(dur * RATE)):
        t = i / RATE
        phase += 2 * math.pi * (f0 + (f1 - f0) * t / dur) / RATE
        out.append(sum(a * math.sin(phase * h) for h, a in harmonics) * env(t, dur, attack, curve))
    return out

def noise(dur, lo, hi, seed):
    rng, y, out = random.Random(seed), 0.0, []
    for i in range(int(dur * RATE)):
        x = i / (dur * RATE)
        k = 1 - math.exp(-2 * math.pi * (lo + (hi - lo) * math.sin(math.pi * x)) / RATE)
        y += k * (rng.uniform(-1, 1) - y)
        out.append(y * math.sin(math.pi * x) ** 2)
    return out

def save(name, samples, peak=0.8):
    top = max(abs(s) for s in samples) or 1.0
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(b"".join(struct.pack("<h", int(s / top * peak * 32767)) for s in samples))
    print(f"sfx/{name}.wav  {len(samples) / RATE:.2f}s")

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    save("whoosh", noise(0.55, 200, 4500, 1), 0.6)
    save("tick", tone(0.05, 2400, curve=4), 0.5)
    save("pop", tone(0.14, 320, 780), 0.6)
    save("rise", tone(1.2, 180, 900, attack=0.9, curve=0.4, harmonics=((1, 1), (2, 0.3))), 0.5)
    save("impact", [a + b * 0.5 for a, b in zip(tone(0.9, 110, 40), noise(0.9, 80, 900, 2))], 0.9)
    save("chime", tone(1.4, 880, curve=2.5, harmonics=((1, 1), (1.5, 0.5), (2, 0.25))), 0.55)

#!/usr/bin/env python3
"""
Original, procedurally synthesised sound design for THE INVISIBLE RESISTANCE.

Deterministic (seeded). No samples, no music, no voice, no azan or recitation.
Event times mirror src/three/choreography.ts and src/config/timeline.json.

Usage: python3 -I scripts/sound_design.py public/audio/sound_design.wav
"""
import json
import math
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
TL = json.loads((ROOT / "src/config/timeline.json").read_text())
FPS = TL["fps"]
SR = 48000
DUR = TL["durationInFrames"] / FPS
N = int(SR * DUR)
rng = np.random.default_rng(20250506)

L = np.zeros(N)
R = np.zeros(N)


def fr(f):
    """frame → seconds"""
    return f / FPS


def place(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    lg = math.cos((pan + 1) * math.pi / 4) * gain
    rg = math.sin((pan + 1) * math.pi / 4) * gain
    L[i : i + len(sig)] += sig * lg
    R[i : i + len(sig)] += sig * rg


def band(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    mask = ((f >= lo) & (f <= hi)).astype(float)
    # soft edges
    mask = np.convolve(mask, np.hanning(31) / np.hanning(31).sum(), mode="same")
    return np.fft.irfft(X * mask, len(x))


def env(n, a=0.002, d=0.1):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
    return e


def stone_click(freq=2400, d=0.035, n=0.12):
    n = int(SR * n)
    nz = band(rng.standard_normal(n), freq * 0.5, freq * 2.2)
    t = np.arange(n) / SR
    body = np.sin(2 * math.pi * freq * 0.37 * t) * 0.35
    return (nz + body) * env(n, 0.0008, d)


def thud(freq=60, d=0.35, n=0.9):
    n = int(SR * n)
    t = np.arange(n) / SR
    pitch = freq * (1 + 0.6 * np.exp(-t / 0.04))
    ph = 2 * math.pi * np.cumsum(pitch) / SR
    return np.sin(ph) * env(n, 0.003, d)


def ping(freq=880, d=1.6, n=2.5):
    n = int(SR * n)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for k, (ratio, amp) in enumerate([(1, 1), (2.76, 0.45), (5.40, 0.2), (8.93, 0.08)]):
        s += amp * np.sin(2 * math.pi * freq * ratio * t + k) * np.exp(-t / (d / (1 + k * 0.8)))
    return s * env(n, 0.002, 10)


def noise_sweep(dur, lo0, hi0, lo1, hi1, shape="swell"):
    n = int(SR * dur)
    out = np.zeros(n)
    seg = 2048
    src = rng.standard_normal(n + seg)
    for i in range(0, n, seg // 2):
        k = i / n
        lo = lo0 + (lo1 - lo0) * k
        hi = hi0 + (hi1 - hi0) * k
        chunk = band(src[i : i + seg], lo, hi) * np.hanning(seg)
        m = min(seg, n - i)
        out[i : i + m] += chunk[:m]
    t = np.linspace(0, 1, n)
    e = np.sin(math.pi * t) ** 1.5 if shape == "swell" else (1 - t) ** 2
    return out * e


def tone(dur, freqs, amp=1.0, a=1.5, r=2.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * math.pi * f * t + i) / (i + 1) for i, f in enumerate(freqs))
    e = np.minimum(1, t / a) * np.minimum(1, (dur - t) / r)
    return s * np.clip(e, 0, 1) * amp


def scrape(dur, rate_fn, lo=300, hi=2500):
    """Rolling stone on stone: grainy noise, density follows speed."""
    n = int(SR * dur)
    base = band(rng.standard_normal(n), lo, hi)
    t = np.arange(n) / SR
    rate = np.array([rate_fn(x) for x in t])
    grain = np.abs(np.sin(2 * math.pi * np.cumsum(rate * 9) / SR)) ** 6
    edge = np.clip(np.minimum(t / 0.35, (dur - t) / 0.5), 0, 1)
    return base * (0.25 + 0.75 * grain) * np.clip(rate, 0, 1.5) / 1.5 * edge


# ------------------------------------------------------------------ bed
t_all = np.arange(N) / SR
dark = np.clip(1 - (t_all - fr(1985)) / (fr(2120) - fr(1985)), 0, 1)
drone = (
    0.55 * np.sin(2 * math.pi * 49 * t_all)
    + 0.35 * np.sin(2 * math.pi * 49.4 * t_all + 1)
    + 0.18 * np.sin(2 * math.pi * 98.3 * t_all)
)
air = band(rng.standard_normal(N), 80, 600)
bed_env = np.clip(t_all / 3.0, 0, 1) * dark
# tension rises through S04, eases before S06
tension = 0.6 + 0.4 * np.clip((t_all - fr(780)) / fr(700), 0, 1) * np.clip((fr(1940) - t_all) / 2.0, 0, 1)
L += (drone * 0.05 + air * 0.012) * bed_env * tension
R += (drone * 0.05 + air * 0.013) * bed_env * tension

# ------------------------------------------------------------------ S01
for f in (20, 48, 100):
    place(stone_click(1800, 0.05), fr(f), 0.12, -0.2)
place(thud(46, 0.6, 1.4), fr(2), 0.25)
place(noise_sweep(0.7, 200, 1200, 600, 6000), fr(160), 0.18)
place(thud(70, 0.25), fr(180), 0.3)

# ------------------------------------------------------------------ S02 grid
for i in range(100):
    order = math.hypot(i // 10 - 3, i % 10 - 5)
    t0 = 176 + order * 4
    place(stone_click(2000 + rng.uniform(-500, 700), 0.025), fr(t0 + 3), 0.05, (i % 10 - 4.5) / 6)
for k in range(24):
    place(thud(110, 0.08, 0.25), fr(296 + k * 0.8), 0.04, 0.3)
place(ping(660, 1.2), fr(384), 0.07, 0.45)

# ------------------------------------------------------------------ S03
place(noise_sweep(2.0, 200, 900, 400, 3000), fr(548), 0.12)
for i in range(0, 50, 2):
    place(stone_click(1500, 0.03), fr(600 + i * 0.9), 0.04, -0.5 if i % 4 else 0.5)
for a, b in ((625, 678), (705, 742)):
    fric = noise_sweep((b - a) / FPS + 0.1, 300, 1500, 900, 4000)
    place(fric, fr(a), 0.12, 0.05)
    place(thud(85, 0.18), fr(b), 0.18)

# ------------------------------------------------------------------ S04A stream
for k in range(int((900 - 784) / 2.5)):
    f = 784 + k * 2.5
    g = 0.035 * min(1, (f - 784) / 20) * min(1, (900 - f) / 20)
    place(stone_click(3200 + rng.uniform(-400, 400), 0.012, 0.05), fr(f), g, 0.55)
place(noise_sweep(3.6, 1500, 5000, 2500, 8000), fr(785), 0.035, 0.6)

# ------------------------------------------------------------------ S04B ring (DELAY)
for c in range(3):
    s = 912 + c * 34
    for j in range(9):
        place(stone_click(4200, 0.01, 0.04), fr(s + 26 * (1 - (1 - j / 9) ** 3) * 0.95), 0.06)
    place(noise_sweep(0.22, 2000, 6000, 300, 900, shape="fall"), fr(s + 28), 0.09)

# ------------------------------------------------------------------ S04C separation
place(tone(3.0, [392, 588], 0.02, 0.5, 1.6), fr(1040))
place(stone_click(5200, 0.02, 0.06), fr(1092), 0.06, -0.3)
place(stone_click(4800, 0.02, 0.06), fr(1100), 0.05, 0.4)

# ------------------------------------------------------------------ S04D compression
rum = band(rng.standard_normal(int(SR * 2.3)), 30, 160)
rum *= np.linspace(0, 1, len(rum)) ** 2
place(rum, fr(1166), 0.3)
place(thud(52, 0.5, 1.2), fr(1234), 0.32)
place(noise_sweep(0.8, 300, 2500, 120, 900, shape="fall"), fr(1238), 0.12)

# ------------------------------------------------------------------ S04E/F groove & corridor
place(thud(60, 0.3), fr(1296), 0.25)


def speed(tsec):
    f = 1296 + tsec * FPS
    if f < 1380:
        return 1.0
    if f < 1420:
        return 1.4
    if f < 1450:
        return 1.4 * (1450 - f) / 30
    if f < 1464:
        return 0.0
    return 0.7


place(scrape((1500 - 1296) / FPS, speed), fr(1296), 0.11)
for k in range(13):
    place(thud(140, 0.06, 0.2), fr(1386 + k * 1.6), 0.05, (k / 6.5) - 1)
place(thud(80, 0.2), fr(1424), 0.2)

# ------------------------------------------------------------------ S05 loop
STAGE_U = [0.09, 0.25, 0.41, 0.62, 0.86]
laps = [(1545, 1695), (1695, 1820), (1820, 1920)]
for li, (a, b) in enumerate(laps):
    for su in STAGE_U:
        # invert the per-lap time warp numerically
        ss = np.linspace(0, 1, 2000)
        warp = ss - 0.045 * np.sin(2 * math.pi * (ss - 0.18))
        s = ss[np.argmin(np.abs(warp - su))]
        f = a + s * (b - a)
        place(thud(98 + li * 6, 0.12, 0.4), fr(f), 0.1 + 0.03 * li)
        place(stone_click(1400, 0.04), fr(f), 0.03)
loop_roll = scrape((1920 - 1545) / FPS, lambda x: 0.8 + 0.15 * x / 12, 200, 1400)
place(loop_roll, fr(1545), 0.07)

# ------------------------------------------------------------------ S06 — space
place(tone(6.5, [130.8, 196.0], 0.035, 3.0, 3.0), fr(2070))

# ------------------------------------------------------------------ S07/S08 alignment
for i in range(5):
    place(stone_click(900, 0.06, 0.2), fr(2240 + i * 14), 0.05)
for f in (2262, 2346, 2436):
    place(ping(523.25, 0.7, 1.2), fr(f), 0.025)
place(thud(65, 0.35, 1.0), fr(2598), 0.12)
place(ping(392, 2.4, 3.0), fr(2600), 0.04)
place(tone(4.0, [130.8, 196.0, 261.6], 0.03, 1.0, 2.6), fr(2560))

# ------------------------------------------------------------------ room + master
ir_n = int(SR * 1.1)
ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR / 0.28)
ir = band(ir, 200, 7000)
ir /= np.abs(ir).sum() / 8


def conv(x):
    n = len(x) + ir_n
    nfft = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(ir, nfft), nfft)[: len(x)]


L = L + 0.18 * conv(L)
R = R + 0.18 * conv(R)
# end in true silence
fade = np.clip((DUR - t_all) / 1.2, 0, 1)
L *= fade
R *= fade
peak = max(np.abs(L).max(), np.abs(R).max())
g = 10 ** (-3 / 20) / peak
L *= g
R *= g
pcm = (np.stack([L, R], axis=1) * 32767).astype(np.int16)
out = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "public/audio/sound_design.wav")
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
rms = 20 * math.log10(np.sqrt(np.mean((pcm / 32767.0) ** 2)) + 1e-12)
print(f"wrote {out} {DUR:.2f}s peak -3.0 dBFS rms {rms:.1f} dBFS")

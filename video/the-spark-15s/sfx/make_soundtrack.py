"""Builds public/audio/soundtrack.wav: the 120 BPM music bed + synthesized SFX (all generated here, no third-party samples).
usage: python3 sfx/make_soundtrack.py <music.mp3> <out.wav>"""
import sys, subprocess, numpy as np, wave
SR = 48000; DUR = 30.0; N = int(SR * DUR); S = 2  # timeline stretch (matches src/theme.ts)
music_src, out = sys.argv[1], sys.argv[2]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '0.04', '-t', '29.0', '-i', music_src, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
mus = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)[:N].copy()
mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
t = np.arange(N) / SR
fade = np.clip((29.0 - t) / 1.2, 0, 1)[:, None]; mus *= fade
sfx = np.zeros((N, 2), dtype=np.float64)
rng = np.random.default_rng(7)

def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if i >= N: return
    l, r = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    sfx[i:j, 0] += sig[:j - i] * gain * l * 1.41; sfx[i:j, 1] += sig[:j - i] * gain * r * 1.41

def lp(x, a):  # one-pole lowpass
    y = np.zeros_like(x); acc = 0.0
    for k in range(len(x)): acc += a * (x[k] - acc); y[k] = acc
    return y

def whoosh(d=0.45, up=True):
    n = int(d * SR); x = rng.standard_normal(n)
    env = np.sin(np.linspace(0, np.pi, n)) ** 2
    sweep = np.linspace(0.02, 0.35, n) if up else np.linspace(0.35, 0.02, n)
    y = np.zeros(n); acc = 0.0
    for k in range(n): acc += sweep[k] * (x[k] - acc); y[k] = acc
    y = y - lp(y, 0.01)
    return y / (np.abs(y).max() + 1e-9) * env

def click():
    n = int(0.06 * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1350 * tt) * np.exp(-tt * 90) + 0.6 * rng.standard_normal(n) * np.exp(-tt * 900))

def pluck(freq, d=0.6):
    n = int(d * SR); tt = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * freq * h * tt) / h ** 1.6 for h in (1, 2, 3, 4))
    return s * np.exp(-tt * 7) * (1 - np.exp(-tt * 400))

def bell(freqs, d=1.6):
    n = int(d * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * (2.2 + i)) for i, f in enumerate(freqs)) * (1 - np.exp(-tt * 300))

def thump():
    n = int(0.35 * SR); tt = np.arange(n) / SR
    f = 120 * np.exp(-tt * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)

fr = lambda f: f * S / 60.0
# hook: a short swish on each question
for k in range(8): add(click(), fr(k * 5), 0.22, 0.3 if k % 2 else -0.3)  # chat bubbles
add(whoosh(0.3), fr(48), 0.25); add(thump(), fr(56), 0.35)
add(whoosh(0.55), fr(104), 0.4)            # iris into the planner
add(whoosh(0.5), fr(196), 0.3, -0.2)        # card rises
for h in (42, 58, 76, 146, 162, 178, 238, 254): add(click(), fr(200 + h), 0.32, 0.15)
for h in (112, 218): add(whoosh(0.3, False), fr(200 + h - 4), 0.28, 0.3)
add(whoosh(0.6), fr(488), 0.42)              # card collapses into the spark
penta = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5]
add(whoosh(0.5), fr(515 + 12), 0.3)
for i, (f, at) in enumerate(zip(penta, [74, 100, 126, 146, 151, 156, 161, 166])): add(pluck(f), fr(515 + at), 0.22, -0.5 + i / 7)
add(bell([523.25, 659.25, 783.99, 1046.5]), fr(515 + 176), 0.18)
add(whoosh(0.5), fr(737), 0.35); add(thump(), fr(751), 0.5)
add(whoosh(0.45), fr(806), 0.35, 0.2)
add(thump(), fr(872), 0.45); add(click(), fr(872), 0.25)
add(bell([392.0, 523.25, 659.25, 783.99], 2.6), fr(872), 0.16)  # final ring-out under the credit
mix = mus * 0.9 + sfx
pk = np.abs(mix).max(); mix = mix / max(pk, 1.0) * 0.98
pcm = (np.clip(mix, -1, 1) * 32767).astype('<i2')
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', out)

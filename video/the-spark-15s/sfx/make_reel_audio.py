"""Builds public/audio/reel.wav for the SiteReel composition: the 120 BPM music bed + synthesized SFX
placed on the events in src/reel/screen.json (taps, scrolls, cuts). usage: python3 sfx/make_reel_audio.py <music.mp3> <out.wav>"""
import sys, json, subprocess, wave, numpy as np
SR = 48000
d = json.load(open('src/reel/screen.json'))
SCREEN = d['total']; LOGO = SCREEN - 0.3; CREDIT = LOGO + 2.5; DUR = CREDIT + 3.0; N = int(SR * DUR)
music_src, out = sys.argv[1], sys.argv[2]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '0.04', '-t', '29.0', '-i', music_src, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
src = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()
A, B = 8 * SR, 12 * SR; xf = int(0.02 * SR); ramp = np.linspace(0, 1, xf)[:, None]
chunk = src[A:B].copy(); tail = src[B:].copy()
chunk[:xf] = chunk[:xf] * ramp + src[B:B + xf] * (1 - ramp)
tail[:xf] = src[B:B + xf] * ramp + src[A:A + xf] * (1 - ramp)
mus = np.concatenate([src[:B], chunk, tail])[:N]; mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
t = np.arange(N) / SR; mus *= np.clip((DUR - t) / 1.2, 0, 1)[:, None]
sfx = np.zeros((N, 2)); rng = np.random.default_rng(11)
def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if i >= N or i < 0: return
    l, r = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    sfx[i:j, 0] += sig[:j - i] * gain * l * 1.41; sfx[i:j, 1] += sig[:j - i] * gain * r * 1.41
def lp(x, a):
    y = np.zeros_like(x); acc = 0.0
    for k in range(len(x)): acc += a * (x[k] - acc); y[k] = acc
    return y
def whoosh(dd=0.45, up=True):
    n = int(dd * SR); x = rng.standard_normal(n); env = np.sin(np.linspace(0, np.pi, n)) ** 2
    sw = np.linspace(0.02, 0.35, n) if up else np.linspace(0.35, 0.02, n); y = np.zeros(n); acc = 0.0
    for k in range(n): acc += sw[k] * (x[k] - acc); y[k] = acc
    y = y - lp(y, 0.01); return y / (np.abs(y).max() + 1e-9) * env
def click():
    n = int(0.06 * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * 1350 * tt) * np.exp(-tt * 90) + 0.6 * rng.standard_normal(n) * np.exp(-tt * 900)
def tick():
    n = int(0.03 * SR); tt = np.arange(n) / SR
    return rng.standard_normal(n) * np.exp(-tt * 600) * 0.7 + np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 300) * 0.3
def pluck(freq, dd=0.6):
    n = int(dd * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * freq * h * tt) / h ** 1.6 for h in (1, 2, 3, 4)) * np.exp(-tt * 7) * (1 - np.exp(-tt * 400))
def bell(freqs, dd=1.6):
    n = int(dd * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * (2.2 + i)) for i, f in enumerate(freqs)) * (1 - np.exp(-tt * 300))
def thump():
    n = int(0.35 * SR); tt = np.arange(n) / SR; f = 120 * np.exp(-tt * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
sec = {s['k']: s for s in d['sections']}
add(whoosh(0.7), 0.0, 0.35)                        # phone rises
add(thump(), 52 / 60, 0.42)                         # "אז בניתי לזה אתר."
for c in d['cuts']: add(whoosh(0.32), c - 0.16, 0.2, 0.2)
for s in d['scrolls']: add(whoosh(0.4, False), s['a'], 0.13, -0.2)
penta = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5]
ci = 0
for p in d['taps']:
    if p['k'].startswith('candle'):
        add(pluck(penta[ci % 8]), p['t'], 0.24, -0.5 + ci / 7); ci += 1
    elif not p['hover']:
        add(click(), p['t'], 0.26, (p['x'] - 215) / 400)
    if p['k'] in ('name', 'organizer'):              # typing
        n = 19 if p['k'] == 'name' else 4
        for k in range(n): add(tick(), p['t'] + 0.12 + k * (45 / 1.45 / 1000 * 1.0 + 0.0) * (1 if p['k'] == 'name' else 1.33), 0.08, 0.1)
add(bell([523.25, 659.25, 783.99, 1046.5]), sec['finale']['a'], 0.18)
add(whoosh(0.5), LOGO + 0.03, 0.35); add(thump(), LOGO + 16 * 2 / 60, 0.5)
add(whoosh(0.45), CREDIT - 8 / 60, 0.35, 0.2)
add(thump(), CREDIT + 62 * 2 / 60, 0.45); add(click(), CREDIT + 62 * 2 / 60, 0.25)
add(bell([392.0, 523.25, 659.25, 783.99], 2.0), CREDIT + 62 * 2 / 60, 0.16)
mix = mus * 0.9 + sfx; mix = mix / max(np.abs(mix).max(), 1.0) * 0.98
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print('ok', out, round(DUR, 2), 's')

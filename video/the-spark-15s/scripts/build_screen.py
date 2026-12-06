"""Cut the captured site session (slowed-down capture, virtual time) into the reel's screen track.
usage: python3 scripts/build_screen.py <capture_dir>
writes public/video/screen.mp4 (860x1864, 60 fps) and src/reel/screen.json (taps, scrolls, sections in reel seconds)."""
import json, subprocess, sys, os
from PIL import Image
cap = sys.argv[1]
d = json.load(open(f'{cap}/_times.json')); shots = d['shots']; log = d['log']
ev = {}
for l in log: ev.setdefault(l['k'], l)
T = lambda k: ev[k]['t']
FPS = 60
# (src_start, src_end, speed, section)
SEG = [
    (0.6, T('tap:skipfilm') - 0.2, 1.7, 'open'),
    (T('tap:skipfilm') - 0.2, T('tap:skipfilm') + 0.45, 1.5, 'open'),
    (T('tap:skipintro') + 0.9, T('tap:toplan') + 1.3, 1.45, 'hero'),
    (T('tap:toplan') + 1.3, T('scroll:toWhen'), 1.45, 'name'),
    (T('scroll:toWhen'), T('scroll:toMenu'), 1.45, 'when'),
    (T('scroll:toMenu'), T('scroll:toActs'), 1.45, 'menu'),
    (T('scroll:toActs'), T('scroll:toSubmit') + 0.3, 1.6, 'acts'),
    (T('scroll:toSubmit') + 0.3, T('hover:submit') + 0.7, 1.5, 'submit'),
    (T('tap:close') - 0.45, T('tap:candle0') - 0.3, 1.5, 'game'),
    (T('tap:candle0') - 0.3, T('allfound') + 0.5, 1.55, 'game'),
    (T('allfound') + 0.5, T('allfound') + 5.2, 1.5, 'finale'),
]
# map reel time -> source time
spans = []; t = 0.0
for a, b, sp, sec in SEG:
    dur = (b - a) / sp; spans.append((t, t + dur, a, b, sp, sec)); t += dur
TOTAL = t
def src(te):
    for t0, t1, a, b, sp, _ in spans:
        if te < t1: return a + (te - t0) * sp
    return spans[-1][3]
def reel(ts):  # source -> reel (first span containing it)
    for t0, t1, a, b, sp, _ in spans:
        if a <= ts <= b: return t0 + (ts - a) / sp
    return None
import bisect
N = int(round(TOTAL * FPS))
out = 'public/video/screen.mp4'
ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                       '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', '-r', str(FPS), out], stdin=subprocess.PIPE)
for j in range(N):
    s = src(j / FPS)
    i = min(max(bisect.bisect_left(shots, s), 0), len(shots) - 1)
    if i > 0 and abs(shots[i - 1] - s) < abs(shots[i] - s): i -= 1
    ff.stdin.write(open(f'{cap}/{i:05d}.jpg', 'rb').read())
ff.stdin.close(); ff.wait()
taps = []
for l in log:
    if l['k'].startswith(('tap:', 'hover:')) and l.get('x') is not None:
        r = reel(l['t'])
        if r is not None: taps.append({'k': l['k'].split(':', 1)[1], 't': round(r, 3), 'x': round(l['x'], 1), 'y': round(l['y'], 1), 'hover': l['k'].startswith('hover')})
scrolls = []
for l in log:
    if l['k'].startswith('scroll:'):
        name = l['k'].split(':', 1)[1]; a, b = reel(l['t']), reel(ev['scrollend:' + name]['t'])
        if a is not None and b is not None: scrolls.append({'k': name, 'a': round(a, 3), 'b': round(b, 3)})
sections = []
for t0, t1, a, b, sp, sec in spans:
    if sections and sections[-1]['k'] == sec: sections[-1]['b'] = round(t1, 3)
    else: sections.append({'k': sec, 'a': round(t0, 3), 'b': round(t1, 3)})
cuts = [round(s[0], 3) for s in spans[1:]]
json.dump({'total': round(TOTAL, 3), 'taps': taps, 'scrolls': scrolls, 'sections': sections, 'cuts': cuts}, open('src/reel/screen.json', 'w'), indent=1)
print('reel screen', round(TOTAL, 2), 's', N, 'frames'); print(json.dumps(sections, ensure_ascii=False))

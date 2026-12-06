import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {EASE, T, abs, fill, fit} from '../kit';
import {Logo} from '../scenes/Logo';
import {Credit} from '../scenes/Credit';
import data from './screen.json';

// Feed reel: the live site, used like a real user, on a phone mockup with a moving camera.
// Screen track = a real capture of the-spark-inky.vercel.app (scripts/build_screen.py). Times below are seconds.
const R = 60;
const SCREEN = data.total;
const LOGO_AT = SCREEN - 0.3;
const CREDIT_AT = LOGO_AT + 2.5;
export const REEL_FRAMES = Math.round((CREDIT_AT + 3.0) * R);

type Tap = {k: string; t: number; x: number; y: number; hover: boolean};
const taps = data.taps as Tap[];
const tap = (k: string) => taps.find((t) => t.k === k)!;
const scroll = (k: string) => data.scrolls.find((s) => s.k === k)!;
const sec = (k: string) => data.sections.find((s) => s.k === k)!;

// phone geometry
const SW = 640, SH = (SW * 932) / 430, B = 16, K = SW / 430;
const PX = 540 - SW / 2 - B, PY = 440;

const cl = (t: number, a: number, b: number, from = 0, to = 1, e = EASE.inOut) =>
  interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

// camera keyframes: zoom + focus point (screen CSS px)
type Cam = {t: number; z: number; fx: number; fy: number};
const CAM: Cam[] = [
  {t: 0, z: 1, fx: 215, fy: 466},
  {t: sec('hero').a + 0.2, z: 1.08, fx: 215, fy: 560},
  {t: tap('name').t - 0.45, z: 1.42, fx: 215, fy: 430},
  {t: scroll('toWhen').a, z: 1.05, fx: 215, fy: 466},
  {t: tap('night5').t - 0.4, z: 1.3, fx: 215, fy: 540},
  {t: scroll('toMenu').a, z: 1.04, fx: 215, fy: 466},
  {t: tap('meat').t - 0.4, z: 1.3, fx: 215, fy: 330},
  {t: scroll('toActs').a, z: 1.0, fx: 215, fy: 466},
  {t: tap('submit').t - 0.45, z: 1.32, fx: 215, fy: 800},
  {t: sec('game').a, z: 1.0, fx: 215, fy: 466},
  {t: sec('finale').a + 0.2, z: 1.12, fx: 215, fy: 560},
  {t: SCREEN - 0.55, z: 1.12, fx: 215, fy: 560},
  {t: SCREEN + 0.05, z: 2.6, fx: 215, fy: 520},
];
const camAt = (t: number) => {
  let z = CAM[0].z, fx = CAM[0].fx, fy = CAM[0].fy;
  for (let i = 1; i < CAM.length; i++) {
    const c = CAM[i], d = i === CAM.length - 1 ? 0.6 : 0.5;
    const k = cl(t, c.t - (i === CAM.length - 1 ? d : 0), c.t + (i === CAM.length - 1 ? 0 : d));
    z += (c.z - z) * k; fx += (c.fx - fx) * k; fy += (c.fy - fy) * k;
  }
  return {z, fx, fy};
};

// captions per section (site copy)
const CAPS: {k: string; big: string; small?: string; gold?: boolean}[] = [
  {k: 'hero', big: 'מתכננים את מסיבת החנוכה', small: 'המשפחתית, במקום אחד'},
  {k: 'name', big: 'פותחים מסיבה', small: 'שם המסיבה, מי מארגנת ואיפה'},
  {k: 'when', big: 'באיזה ערב?', small: 'בוחרים כמה ערבים, והמשפחות מצביעות'},
  {k: 'menu', big: 'מה מביאים?', small: 'המשפחות בוחרות מה להביא'},
  {k: 'acts', big: 'פעילויות ומשימות', small: 'משחקים, הפעלות ומה צריך לסדר'},
  {k: 'submit', big: 'ושולחים הזמנה', small: 'קישור הזמנה לכל המשפחות'},
  {k: 'game', big: 'וגם משחק חנוכה', small: 'מוצאים 8 נרות חבויים בעיר'},
  {k: 'finale', big: 'והעיר נדלקת', small: 'the-spark-inky.vercel.app'},
];

const Caption: React.FC<{t: number; a: number; b: number; big: string; small?: string; gold?: boolean; first?: boolean}> = ({t, a, b, big, small, first}) => {
  if (t < a - 0.05 || t > b + 0.3) return null;
  const pin = first ? 1 : spring({frame: Math.round((t - a) * R), fps: R, config: {damping: 15, stiffness: 170}});
  const ps = spring({frame: Math.round((t - a - 0.12) * R), fps: R, config: {damping: 15, stiffness: 170}});
  const out = cl(t, b - 0.02, b + 0.22, 0, 1, EASE.in);
  const BS = fit(big, 104, 960), SS = fit(small || '', 50, 960, 600, F.body);
  return (
    <div style={{...abs, top: 150, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - out,
      transform: `translateY(${-out * 40}px)`}}>
      <div style={{overflow: 'hidden', height: BS * 1.25, paddingTop: 6}}>
        <div style={{transform: `translateY(${(1 - pin) * 110}%)`}}>
          <T s={BS} c={C.cream} style={{textShadow: '0 6px 30px rgba(7,22,34,.8)'}}>{big}</T>
        </div>
      </div>
      {small && (
        <div style={{marginTop: 6, opacity: ps, transform: `translateY(${(1 - ps) * 24}px)`}}>
          <T s={SS} w={600} f={F.body} c={C.gold} ltr={small.includes('.app')} style={{textShadow: '0 4px 20px rgba(7,22,34,.9)'}}>{small}</T>
        </div>
      )}
    </div>
  );
};

const Finger: React.FC<{t: number}> = ({t}) => {
  // taps
  const near = taps.filter((p) => t > p.t - 0.45 && t < p.t + 0.4);
  const parts: React.ReactNode[] = [];
  near.forEach((p, i) => {
    const prev = taps[taps.indexOf(p) - 1];
    const travel = prev && p.t - prev.t < 0.9 ? cl(t, p.t - 0.38, p.t - 0.04) : 1;
    const x = prev && p.t - prev.t < 0.9 ? prev.x + (p.x - prev.x) * travel : p.x;
    const y = prev && p.t - prev.t < 0.9 ? prev.y + (p.y - prev.y) * travel : p.y;
    const o = cl(t, p.t - 0.45, p.t - 0.3) * (1 - cl(t, p.t + 0.22, p.t + 0.4));
    const press = p.hover ? 0 : Math.max(0, 1 - Math.abs(t - p.t) / 0.09);
    const ring = cl(t, p.t, p.t + 0.42, 0, 1, EASE.out);
    parts.push(
      <React.Fragment key={p.k + i}>
        {!p.hover && t >= p.t && <div style={{...abs, left: x * K, top: y * K, width: 40 + 150 * ring, height: 40 + 150 * ring, borderRadius: '50%',
          transform: 'translate(-50%,-50%)', border: `5px solid ${C.gold}`, opacity: (1 - ring) * 0.9}} />}
        <div style={{...abs, left: x * K, top: y * K, width: 86, height: 86, borderRadius: '50%', transform: `translate(-50%,-50%) scale(${1 - 0.22 * press})`,
          background: 'rgba(255,255,255,.42)', border: '3px solid rgba(255,255,255,.85)', boxShadow: '0 8px 24px rgba(0,0,0,.35)', opacity: o}} />
      </React.Fragment>,
    );
  });
  // scroll drags
  data.scrolls.forEach((s) => {
    if (t < s.a - 0.2 || t > s.b + 0.15) return;
    const k = cl(t, s.a, s.b);
    const o = cl(t, s.a - 0.2, s.a - 0.05) * (1 - cl(t, s.b, s.b + 0.15));
    parts.push(<div key={s.k} style={{...abs, left: 300 * K, top: (760 - 440 * k) * K, width: 86, height: 86, borderRadius: '50%',
      transform: 'translate(-50%,-50%)', background: 'rgba(255,255,255,.42)', border: '3px solid rgba(255,255,255,.85)', opacity: o}} />);
  });
  return <>{parts}</>;
};

export const SiteReel: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / R;
  const enter = spring({frame: f - 4, fps: R, config: {damping: 16, stiffness: 90, mass: 1.1}});
  const cam = camAt(t);
  const rotY = -4 * Math.sin(t * 0.8) * (1 - cl(t, SCREEN - 0.8, SCREEN - 0.3));
  const rotX = (1 - enter) * 38 + 2 * Math.sin(t * 0.6 + 1);
  const cutFlash = data.cuts.reduce((a, c) => Math.max(a, 1 - Math.min(1, Math.abs(t - c) / 0.1)), 0);
  const ox = B + cam.fx * K, oy = B + cam.fy * K;
  const toLogo = cl(t, SCREEN - 0.5, SCREEN);
  // hook (first seconds): the pain, then the turn
  const hookEnd = sec('hero').a;
  const h1 = spring({frame: f - 2, fps: R, config: {damping: 14, stiffness: 160}});
  const h2 = spring({frame: f - 52, fps: R, config: {damping: 14, stiffness: 160}});
  const hOut = cl(t, hookEnd - 0.05, hookEnd + 0.2, 0, 1, EASE.in);
  const H1 = Math.min(fit('47 הודעות בקבוצה', 112, 960), fit('של המשפחה?', 112, 960)), H2 = fit('אז בניתי לזה אתר.', 84, 960);
  return (
    <AbsoluteFill style={{background: C.night}}>
      {t < LOGO_AT + 0.5 && (
        <>
          <div style={{...fill, transform: `scale(${1.15 + 0.08 * (t / SCREEN)})`, filter: 'blur(26px) brightness(.55) saturate(1.2)'}}>
            <Img src={staticFile('img/lit.webp')} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
          </div>
          <div style={{...fill, background: 'linear-gradient(180deg, rgba(7,22,34,.92) 0%, rgba(7,22,34,.55) 30%, rgba(7,22,34,.35) 70%, rgba(7,22,34,.85) 100%)'}} />
          <div style={{...abs, left: 540 - 520, top: 820, width: 1040, height: 1040, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,186,72,.28) 0%, rgba(255,186,72,0) 65%)'}} />
          {/* phone */}
          <div style={{...fill, perspective: 2600}}>
            <div style={{...abs, left: PX, top: PY + (1 - enter) * 1300, width: SW + 2 * B, height: SH + 2 * B,
              transformOrigin: `${ox}px ${oy}px`, transform: `scale(${cam.z}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              opacity: 1 - cl(t, SCREEN - 0.15, SCREEN + 0.1)}}>
              <div style={{...fill, borderRadius: 92, background: 'linear-gradient(145deg,#2b3440,#0c1117 55%,#1d252e)',
                boxShadow: '0 60px 120px rgba(0,0,0,.6), inset 0 0 0 3px rgba(255,255,255,.12)'}} />
              <div style={{...abs, left: B, top: B, width: SW, height: SH, borderRadius: 78, overflow: 'hidden', background: '#000'}}>
                <OffthreadVideo src={staticFile('video/screen.mp4')} muted style={{width: SW, height: SH, filter: `brightness(${cl(t, 0.05, 0.6)})`}} />
                <div style={{...fill, background: '#fff', opacity: cutFlash * 0.18}} />
                <Finger t={t} />
                {/* dynamic island */}
                <div style={{...abs, left: SW / 2 - 92, top: 20, width: 184, height: 52, borderRadius: 26, background: '#000'}} />
                <div style={{...fill, background: 'linear-gradient(125deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 32%)', pointerEvents: 'none'}} />
              </div>
            </div>
          </div>
          {/* caption backdrop */}
          <div style={{...abs, left: 0, top: 0, width: 1080, height: 520, background: 'linear-gradient(180deg, rgba(7,22,34,.92) 0%, rgba(7,22,34,.7) 55%, rgba(7,22,34,0) 100%)',
            opacity: 0.35 + 0.65 * cl(cam.z, 1.05, 1.3, 0, 1, EASE.out)}} />
          {/* hook */}
          {t < hookEnd + 0.3 && (
            <div style={{...abs, top: 70, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - hOut}}>
              <div style={{opacity: h1, transform: `translateY(${(1 - h1) * 40}px) scale(${0.92 + 0.08 * h1})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <T s={H1} c={C.gold} style={{textShadow: '0 6px 30px rgba(7,22,34,.9)'}}>47 הודעות בקבוצה</T>
                <T s={H1} c={C.gold} style={{textShadow: '0 6px 30px rgba(7,22,34,.9)', marginTop: -4}}>של המשפחה?</T>
              </div>
              <div style={{marginTop: 10, overflow: 'hidden', height: H2 * 1.25}}>
                <div style={{transform: `translateY(${(1 - h2) * 110}%)`}}>
                  <T s={H2} c={C.cream} style={{textShadow: '0 6px 30px rgba(7,22,34,.9)'}}>אז בניתי לזה אתר.</T>
                </div>
              </div>
            </div>
          )}
          {CAPS.map((c) => {
            const s = sec(c.k);
            const b = c.k === 'finale' ? SCREEN - 0.35 : s.b;
            return <Caption key={c.k} t={t} a={s.a} b={b} big={c.big} small={c.small} />;
          })}
          <div style={{...fill, background: C.night, opacity: toLogo * 0}} />
        </>
      )}
      <Sequence from={Math.round(LOGO_AT * R)} durationInFrames={Math.round(2.9 * R)}><Logo /></Sequence>
      <Sequence from={Math.round(CREDIT_AT * R)} durationInFrames={Math.round(3.0 * R)}><Credit /></Sequence>
      <Audio src={staticFile('audio/reel.wav')} />
    </AbsoluteFill>
  );
};

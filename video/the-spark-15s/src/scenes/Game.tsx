import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../theme';
import {EASE, Flame, T, abs, fill, fit, ip, pop, snap, soft} from '../kit';
import {useT} from '../kit';

// Game chapter (units). Bridge title explains the context, then the site's flashlight game:
// three hero finds in a magnifier, five quick finds, and the city lights up from the last candle.
// Candle sprite boxes on the mobile artwork (941×1672), decoded from the site's app.js.
type Cand = {id: string; x: number; y: number; w: number; h: number};
const box = (id: string, x: number, y: number, w: number, h: number): Cand => ({id, x, y, w, h});
const ORDER: Cand[] = [
  box('balcony', 583, 505, 41, 43), box('sign', 744, 846, 32, 50), box('lamp', 202, 770, 33, 54),
  box('pot', 822, 510, 33, 60), box('ledge', 129, 645, 39, 72), box('sill', 167, 247, 39, 66),
  box('bus', 196, 990, 29, 44), box('sidewalk', 123, 1281, 43, 78),
];
const FOUND = [74, 100, 126, 146, 151, 156, 161, 166];
const HERO = 3;
const S0 = 1080 / 941;
const LIGHT = 176; // city lights up

export const Game: React.FC = () => {
  const g = useT();
  const R = ip(g, 0, 26, 0, 2300, EASE.inOut);
  const zoom = ip(g, 0, 190, 1.16, 1.0, EASE.inOut);
  const toScreen = (px: number, py: number) => ({x: 540 + (px * S0 - 540) * zoom, y: 960 + (py * S0 - 960) * zoom});
  const ctr = (c: Cand) => toScreen(c.x + c.w / 2, c.y + c.h / 2);
  // spark path
  const pts = [{x: 540, y: 1040}, ...ORDER.map(ctr)];
  const times = [56, ...FOUND];
  let sx = pts[0].x, sy = pts[0].y;
  for (let i = 1; i < pts.length; i++) {
    if (g >= times[i - 1]) {
      const k = ip(g, times[i - 1], times[i], 0, 1, EASE.inOut);
      sx = pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k;
      sy = pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k - Math.sin(k * Math.PI) * 70;
    }
  }
  const found = FOUND.filter((t) => g >= t).length;
  const last = ctr(ORDER[7]);
  const litR = ip(g, LIGHT, LIGHT + 30, 0, 2400, EASE.inOut);
  const darkA = 0.8 * (1 - ip(g, LIGHT + 6, LIGHT + 30));
  const torch = `radial-gradient(circle 330px at ${sx}px ${sy}px, rgba(7,22,34,0) 0%, rgba(7,22,34,0) 40%, rgba(7,22,34,${darkA}) 100%)`;

  // bridge title → shrinks into the chapter caption
  const bt = ip(g, 52, 70, 0, 1, EASE.inOut);
  const B1 = fit('וגם משחק חנוכה', 120, 900);
  const B2 = fit('מצאו את הנרות והדליקו את העיר', 70, 900);
  const capOut = ip(g, LIGHT - 4, LIGHT + 8);
  return (
    <AbsoluteFill style={{background: C.night, clipPath: `circle(${R}px at 540px 1040px)`}}>
      <div style={{...fill, transform: `scale(${zoom})`}}>
        <Img src={staticFile('img/nocandles.webp')} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
      </div>
      <div style={{...fill, background: torch}} />
      {/* lit candles */}
      {ORDER.map((c, i) => {
        if (g < FOUND[i]) return null;
        const p = pop(g, FOUND[i]);
        const pos = ctr(c);
        const ring = ip(g, FOUND[i], FOUND[i] + 16);
        const w = c.w * S0 * zoom * 1.25, h = c.h * S0 * zoom * 1.25;
        return (
          <React.Fragment key={c.id}>
            <div style={{...abs, left: pos.x, top: pos.y, width: 50 + ring * 200, height: 50 + ring * 200, borderRadius: '50%',
              transform: 'translate(-50%,-50%)', border: `4px solid ${C.gold}`, opacity: (1 - ring) * 0.9}} />
            <Img src={staticFile(`img/c-${c.id}.png`)} style={{...abs, left: pos.x - w / 2, top: pos.y - h / 2, width: w, height: h,
              transform: `scale(${0.3 + 0.7 * p})`, opacity: 1 - ip(g, LIGHT, LIGHT + 20)}} />
          </React.Fragment>
        );
      })}
      {/* city lights up, spreading from the last candle */}
      <div style={{...fill, clipPath: `circle(${litR}px at ${last.x}px ${last.y}px)`}}>
        <div style={{...fill, transform: `scale(${zoom})`}}>
          <Img src={staticFile('img/lit.webp')} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
        </div>
      </div>
      {/* hero magnifier on the first three finds */}
      {ORDER.slice(0, HERO).map((c, i) => {
        const t0 = FOUND[i], t1 = i < HERO - 1 ? FOUND[i + 1] - 4 : 142;
        if (g < t0 || g > t1 + 12) return null;
        const o = snap(g, t0) * (1 - ip(g, t1, t1 + 10, 0, 1, EASE.in));
        const pos = ctr(c);
        const r = 200;
        const lx = Math.min(Math.max(pos.x, 270), 810), ly = Math.min(Math.max(pos.y - 40, 600), 1150);
        const M = 2.7, s = S0 * M;
        const px = c.x + c.w / 2, py = c.y + c.h / 2;
        return (
          <div key={'m' + c.id} style={{...abs, left: lx - r, top: ly - r, width: 2 * r, height: 2 * r + 120, transform: `scale(${o})`, transformOrigin: `${r}px ${r}px`, opacity: Math.min(1, o * 1.5)}}>
            <div style={{width: 2 * r, height: 2 * r, borderRadius: '50%', overflow: 'hidden', border: `7px solid ${C.gold}`, boxSizing: 'border-box',
              boxShadow: '0 24px 60px rgba(0,0,0,.55)', position: 'relative', background: C.night}}>
              <Img src={staticFile('img/lit.webp')} style={{...abs, width: 941 * s, height: 1672 * s, left: r - px * s, top: r - py * s}} />
            </div>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}>
              <div style={{padding: '14px 34px', borderRadius: 40, background: C.paper, boxShadow: '0 10px 24px rgba(0,0,0,.4)'}}>
                <T s={38} c={C.deep}>{`נמצא נר ${i + 1} מתוך 8`}</T>
              </div>
            </div>
          </div>
        );
      })}
      {g < LIGHT + 4 && g > 40 && <Flame x={sx} y={sy} s={1.1} f={g} halo={0.7} o={ip(g, 40, 50)} />}
      {/* bridge title (context) → becomes the chapter caption */}
      <div style={{...abs, top: 640 + (250 - 640) * bt, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center',
        transform: `scale(${1 - 0.5 * bt})`, transformOrigin: '50% 0%', opacity: 1 - capOut}}>
        <div style={{opacity: ip(g, 14, 22), transform: `translateY(${(1 - snap(g, 14)) * 60}px)`}}>
          <T s={B1} c={C.cream} style={{textShadow: '0 6px 30px rgba(7,22,34,.9)'}}>וגם משחק חנוכה</T>
        </div>
        <div style={{marginTop: 18, opacity: ip(g, 24, 32), transform: `translateY(${(1 - snap(g, 24)) * 40}px)`}}>
          <T s={B2} c={C.gold} style={{textShadow: '0 4px 24px rgba(7,22,34,.95)'}}>מצאו את הנרות והדליקו את העיר</T>
        </div>
      </div>
      {/* counter — site HUD */}
      <div style={{...abs, top: 1390, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(g, 60, 70) * (1 - capOut),
        transform: `translateY(${(1 - snap(g, 60)) * 60}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 34, padding: '20px 48px', borderRadius: 44, background: 'rgba(7,22,34,.82)',
          border: '2px solid rgba(249,230,187,.25)', direction: 'rtl'}}>
          <T s={34} w={600} c={C.cream}>נרות דולקים</T>
          <div style={{display: 'flex', gap: 12, direction: 'rtl'}}>
            {ORDER.map((_, i) => <div key={i} style={{width: 20, height: 20, borderRadius: 10, background: i < found ? C.gold : 'rgba(249,230,187,.25)',
              transform: `scale(${i < found ? 1 + 0.5 * (1 - snap(g, FOUND[i])) : 1})`}} />)}
          </div>
          <T s={92} c={C.gold} ltr style={{transform: `scale(${found ? 1 + 0.18 * (1 - snap(g, FOUND[found - 1])) : 1})`}}>{`${found}/8`}</T>
        </div>
      </div>
      {/* payoff — site copy */}
      <div style={{...abs, top: 1220, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <div style={{opacity: ip(g, LIGHT + 12, LIGHT + 20), transform: `translateY(${(1 - soft(g, LIGHT + 12)) * 50}px)`}}>
          <T s={fit('כל הנרות דולקים.', 96, 900)} c={C.cream} style={{textShadow: '0 6px 30px rgba(7,22,34,.8)'}}>כל הנרות דולקים.</T>
        </div>
        <div style={{opacity: ip(g, LIGHT + 18, LIGHT + 26), transform: `translateY(${(1 - snap(g, LIGHT + 18)) * 40}px)`}}>
          <T s={52} w={600} c={C.gold} style={{textShadow: '0 4px 20px rgba(7,22,34,.9)'}}>העיר חוזרת לחיים.</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};

import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../theme';
import {EASE, Flame, T, abs, fill, fit, ip, pop, snap} from '../kit';
import {useT} from '../kit';

// 8.58–12.0s — the spark drops into the dark city: the site's flashlight game, 8 hidden candles, the city lights up.
// Candle sprite boxes on the mobile artwork (941×1672), decoded from the site's app.js.
const CAND: [string, number, number, number, number][] = [
  ['sill', 167, 247, 39, 66], ['balcony', 583, 505, 41, 43], ['pot', 822, 510, 33, 60], ['ledge', 129, 645, 39, 72],
  ['lamp', 202, 770, 33, 54], ['sign', 744, 846, 32, 50], ['bus', 196, 990, 29, 44], ['sidewalk', 123, 1281, 43, 78],
];
const S0 = 1080 / 941;
const FOUND = CAND.map((_, i) => 34 + i * 15);
const START = {x: 540, y: 1040};

export const Game: React.FC = () => {
  const g = useT();
  const R = ip(g, 0, 26, 0, 2300, EASE.inOut);
  const zoom = ip(g, 0, 175, 1.32, 1.0, EASE.inOut);
  const toScreen = (px: number, py: number) => ({x: 540 + (px * S0 - 540) * zoom, y: 960 + (py * S0 - 960) * zoom});
  // spark path through the candles
  const pts = [START, ...CAND.map((c) => toScreen(c[1] + c[3] / 2, c[2] + c[4] / 2))];
  const times = [16, ...FOUND];
  let sx = pts[0].x, sy = pts[0].y;
  for (let i = 1; i < pts.length; i++) {
    if (g >= times[i - 1]) {
      const k = ip(g, times[i - 1], times[i], 0, 1, EASE.inOut);
      sx = pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k;
      sy = pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k - Math.sin(k * Math.PI) * 60;
    }
  }
  const found = FOUND.filter((t) => g >= t).length;
  const allLit = ip(g, 150, 178, 0, 1, EASE.inOut);
  const hole = 230 + allLit * 2200;
  const dark = `radial-gradient(circle ${hole}px at ${sx}px ${sy}px, rgba(7,22,34,0) 0%, rgba(7,22,34,0) 45%, rgba(7,22,34,.94) 100%)`;
  const hintOut = ip(g, 150, 162);
  return (
    <AbsoluteFill style={{background: C.night, clipPath: `circle(${R}px at 540px 1040px)`}}>
      <div style={{...fill, transform: `scale(${zoom})`}}>
        <Img src={staticFile('img/nocandles.webp')} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
        <Img src={staticFile('img/lit.webp')} style={{...abs, left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', opacity: allLit}} />
      </div>
      <div style={{...fill, background: dark}} />
      {CAND.map((c, i) => {
        if (g < FOUND[i]) return null;
        const p = pop(g, FOUND[i]);
        const pos = toScreen(c[1] + c[3] / 2, c[2] + c[4] / 2);
        const ring = ip(g, FOUND[i], FOUND[i] + 22);
        const w = c[3] * S0 * zoom, hh = c[4] * S0 * zoom;
        return (
          <React.Fragment key={c[0]}>
            <div style={{...abs, left: pos.x, top: pos.y, width: 60 + ring * 170, height: 60 + ring * 170, borderRadius: '50%',
              transform: 'translate(-50%,-50%)', border: `3px solid ${C.gold}`, opacity: (1 - ring) * 0.9}} />
            <Img src={staticFile(`img/c-${c[0]}.png`)} style={{...abs, left: pos.x - w / 2, top: pos.y - hh / 2, width: w, height: hh,
              transform: `scale(${0.4 + 0.6 * p})`, opacity: (1 - allLit * 0.6)}} />
          </React.Fragment>
        );
      })}
      {g < 172 && <Flame x={sx} y={sy} s={1.05} f={g} halo={0.8} />}
      {/* hint pill — site style */}
      <div style={{...abs, top: 280, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(g, 18, 28) * (1 - hintOut),
        transform: `translateY(${(1 - snap(g, 18)) * -40}px)`}}>
        <div style={{padding: '22px 46px', borderRadius: 60, background: C.paper, boxShadow: '0 12px 30px rgba(0,0,0,.35)'}}>
          <T s={44} c={C.flame}>מצאו את הנרות החבויים בעיר</T>
        </div>
      </div>
      {/* counter */}
      <div style={{...abs, top: 1370, width: 1080, display: 'flex', justifyContent: 'center', opacity: ip(g, 20, 30) * (1 - hintOut),
        transform: `translateY(${(1 - snap(g, 20)) * 60}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 34, padding: '20px 48px', borderRadius: 44, background: 'rgba(7,22,34,.78)',
          border: '2px solid rgba(249,230,187,.25)', direction: 'rtl'}}>
          <T s={34} w={600} c={C.cream}>נרות דולקים</T>
          <div style={{display: 'flex', gap: 12, direction: 'rtl'}}>
            {CAND.map((_, i) => <div key={i} style={{width: 20, height: 20, borderRadius: 10, background: i < found ? C.gold : 'rgba(249,230,187,.25)',
              transform: `scale(${i < found ? 1 + 0.5 * (1 - snap(g, FOUND[i])) : 1})`}} />)}
          </div>
          <T s={92} c={C.gold} ltr style={{transform: `scale(${found ? 1 + 0.18 * (1 - snap(g, FOUND[found - 1])) : 1})`}}>{`${found}/8`}</T>
        </div>
      </div>
      {/* payoff — site copy */}
      <div style={{...abs, top: 1240, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <div style={{opacity: ip(g, 160, 170), transform: `translateY(${(1 - snap(g, 160)) * 50}px)`}}>
          <T s={fit('כל הנרות דולקים.', 96, 900)} c={C.cream} style={{textShadow: '0 6px 30px rgba(7,22,34,.8)'}}>כל הנרות דולקים.</T>
        </div>
        <div style={{opacity: ip(g, 168, 178), transform: `translateY(${(1 - snap(g, 168)) * 40}px)`}}>
          <T s={52} w={600} c={C.gold} style={{textShadow: '0 4px 20px rgba(7,22,34,.9)'}}>העיר חוזרת לחיים.</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};

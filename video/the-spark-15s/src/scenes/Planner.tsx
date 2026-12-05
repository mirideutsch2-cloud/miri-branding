import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';
import {EASE, Finger, Rise, T, abs, fit, ip, pop, snap, soft} from '../kit';
import {useT} from '../kit';

// 3.33–9.0s — the planner itself, rebuilt from the live site's UI (paper, deep navy, flame CTA).
// Three features, one persistent card whose content is pushed RTL between steps.
const CARD = {x: 110, y: 540, w: 860, h: 1000};
const SW = [112, 218]; // panel switches (local frames)

const NIGHTS = [
  ['נר שני', 'שבת 5.12'], ['נר שלישי', 'ראשון 6.12'], ['נר רביעי', 'שני 7.12'], ['נר חמישי', 'שלישי 8.12'],
  ['נר שישי', 'רביעי 9.12'], ['נר שביעי', 'חמישי 10.12'], ['נר שמיני', 'שישי 11.12'],
];
const FOOD = [['סופגניות', 'מתוק'], ['לביבות', 'עיקרי'], ['סלט ירקות', 'סלטים'], ['עוגה', 'קינוח']];

const chipPos = (i: number) => ({x: 48 + (i % 2 === 0 ? 394 : 0), y: 180 + Math.floor(i / 2) * 150});
// finger taps in stage coordinates
const TAPS = [
  {t: 42, x: CARD.x + 48 + 185, y: CARD.y + 180 + 150 + 64},
  {t: 58, x: CARD.x + 48 + 394 + 185, y: CARD.y + 180 + 300 + 64},
  {t: 76, x: 540, y: CARD.y + 790 + 45},
  {t: 146, x: CARD.x + 48 + 150, y: CARD.y + 300 + 0 * 135 + 62},
  {t: 162, x: CARD.x + 48 + 150, y: CARD.y + 300 + 2 * 135 + 62},
  {t: 178, x: CARD.x + 48 + 150, y: CARD.y + 300 + 1 * 135 + 62},
  {t: 238, x: 540, y: CARD.y + 280 + 60},
  {t: 254, x: CARD.x + CARD.w - 48 - 110, y: CARD.y + 450 + 45},
];
const tapped = (h: number, t: number) => h >= t;

const Pill: React.FC<{on: boolean; w: number; h: number; children: React.ReactNode; onColor?: string; s?: number}> = ({on, w, h, children, onColor = C.deep, s = 1}) => (
  <div style={{width: w, height: h, borderRadius: h / 2, border: `3px solid ${on ? onColor : '#cfd8df'}`, background: on ? onColor : '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`}}>
    {children}
  </div>
);

const Header: React.FC<{n: string; t: string}> = ({n, t}) => (
  <div style={{...abs, top: 52, right: 48, display: 'flex', alignItems: 'center', gap: 22, direction: 'rtl'}}>
    <div style={{width: 76, height: 76, borderRadius: 38, background: C.deep, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <T s={40} c="#fff">{n}</T>
    </div>
    <T s={64} c={C.deep}>{t}</T>
  </div>
);

const Panel1: React.FC<{h: number}> = ({h}) => (
  <>
    <Header n="2" t="מתי" />
    {NIGHTS.map(([n, d], i) => {
      const p = snap(h, 6 + i * 3);
      const on = (i === 3 && tapped(h, 42)) || (i === 4 && tapped(h, 58));
      const bump = on ? 1 + 0.06 * (1 - snap(h, i === 3 ? 42 : 58)) : 1;
      const {x, y} = chipPos(i);
      return (
        <div key={i} style={{...abs, left: x, top: y, width: 370, height: 128, borderRadius: 26, opacity: p,
          transform: `translateY(${(1 - p) * 40}px) scale(${(0.85 + 0.15 * p) * bump})`,
          background: on ? C.deep : '#fff', border: `3px solid ${on ? C.deep : '#d9e1e7'}`,
          display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', padding: '0 30px', boxSizing: 'border-box'}}>
          <T s={42} c={on ? '#fff' : C.deep}>{n}</T>
          <T s={28} w={500} c={on ? 'rgba(255,255,255,.75)' : '#6b7c88'} style={{marginTop: 6}}>{d}</T>
        </div>
      );
    })}
    <div style={{...abs, top: 790, left: 0, width: CARD.w, display: 'flex', justifyContent: 'center', gap: 22, direction: 'rtl'}}>
      {['18:30', '19:00', '19:30'].map((t, i) => {
        const p = snap(h, 30 + i * 3);
        const on = i === 1 && tapped(h, 76);
        return (
          <div key={t} style={{opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
            <Pill on={on} w={200} h={90} s={on ? 1 + 0.08 * (1 - snap(h, 76)) : 1}><T s={38} c={on ? '#fff' : C.deep} ltr>{t}</T></Pill>
          </div>
        );
      })}
    </div>
    <div style={{...abs, top: 905, left: 0, width: CARD.w, display: 'flex', justifyContent: 'center', opacity: ip(h, 60, 70)}}>
      <T s={40} c={C.deep}>{h >= 58 ? 'נבחרו 2 ערבים' : 'נבחר ערב אחד'}</T>
    </div>
  </>
);

const Panel2: React.FC<{h: number}> = ({h}) => {
  const claims = [146, 178, 162, 9999];
  const n = claims.filter((t) => h >= t).length;
  return (
    <>
      <Header n="3" t="אוכל" />
      <div style={{...abs, top: 180, right: 48, display: 'flex', gap: 18, direction: 'rtl'}}>
        {['חלבי', 'בשרי', 'פרווה'].map((t, i) => (
          <Pill key={t} on={i === 0} w={200} h={84}><T s={36} c={i === 0 ? '#fff' : C.deep}>{t}</T></Pill>
        ))}
      </div>
      {FOOD.map(([name, tag], i) => {
        const p = snap(h, 124 + i * 4);
        const on = h >= claims[i];
        const b = on ? 1 + 0.07 * (1 - snap(h, claims[i])) : 1;
        return (
          <div key={i} style={{...abs, top: 300 + i * 135, left: 48, width: CARD.w - 96, height: 124, opacity: p,
            transform: `translateX(${(1 - p) * -60}px)`, borderBottom: '2px solid #e8edf1', display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', direction: 'rtl'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <T s={40} c={C.deep}>{name}</T>
              <div style={{padding: '6px 18px', borderRadius: 20, background: 'rgba(57,153,170,.14)'}}><T s={26} w={600} c={C.teal}>{tag}</T></div>
            </div>
            <div style={{transform: `scale(${b})`}}>
              <Pill on={on} w={310} h={80} onColor={C.flame}>
                <T s={26} c={on ? '#fff' : C.deep}>{on ? '✓ המשפחה שלנו' : 'אנחנו מביאים'}</T>
              </Pill>
            </div>
          </div>
        );
      })}
      <div style={{...abs, top: 880, left: 0, width: CARD.w, display: 'flex', justifyContent: 'center', opacity: ip(h, 140, 150)}}>
        <T s={40} c={C.deep}>{`אוכל: ${n}/4 שובצו`}</T>
      </div>
    </>
  );
};

const Panel3: React.FC<{h: number}> = ({h}) => {
  const waP = h >= 238 ? 1 - 0.06 * Math.sin(Math.min(1, (h - 238) / 10) * Math.PI) : 1;
  const tiles: [number, string][] = [[24, 'מבוגרים מגיעים'], [17, 'ילדים מגיעים'], [9, 'משפחות אישרו']];
  return (
    <>
      <Header n="✓" t="הזמנת משפחות" />
      <div style={{...abs, top: 185, left: 0, width: CARD.w, display: 'flex', justifyContent: 'center', opacity: ip(h, 222, 232)}}>
        <T s={38} w={600} c="#4b5d6a">המסיבה נוצרה. עכשיו מזמינים.</T>
      </div>
      <div style={{...abs, top: 280, left: 48, width: CARD.w - 96, height: 120, borderRadius: 60, background: C.wa, transform: `scale(${waP})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, boxShadow: '0 16px 30px rgba(37,211,102,.3)'}}>
        <T s={46} c="#fff">שליחה בוואטסאפ</T>
      </div>
      <div style={{...abs, top: 450, left: 48, width: CARD.w - 96, display: 'flex', justifyContent: 'space-between', alignItems: 'center', direction: 'rtl',
        opacity: ip(h, 244, 252), transform: `translateY(${(1 - snap(h, 244)) * 40}px)`}}>
        <T s={44} c={C.deep}>מגיעים?</T>
        <div style={{display: 'flex', gap: 14, direction: 'rtl'}}>
          {['מגיעים', 'אולי', 'לא נוכל'].map((t, i) => {
            const on = i === 0 && h >= 254;
            return <Pill key={t} on={on} w={i === 2 ? 190 : 160} h={84} onColor={C.teal} s={on ? 1 + 0.08 * (1 - snap(h, 254)) : 1}>
              <T s={32} c={on ? '#fff' : C.deep}>{t}</T></Pill>;
          })}
        </div>
      </div>
      <div style={{...abs, top: 595, right: 48, opacity: ip(h, 258, 266)}}><T s={40} c={C.deep}>לוח המארגן</T></div>
      <div style={{...abs, top: 665, left: 48, width: CARD.w - 96, display: 'flex', gap: 22, direction: 'rtl'}}>
        {tiles.map(([v, l], i) => {
          const p = snap(h, 262 + i * 4);
          const val = Math.round(v * ip(h, 264 + i * 4, 292 + i * 4, 0, 1, EASE.out));
          return (
          <div key={l} style={{flex: 1, height: 230, borderRadius: 30, background: C.paper, border: `2px solid ${C.line}`, opacity: p,
            transform: `translateY(${(1 - p) * 50}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <T s={96} c={C.flame} ltr>{val}</T>
            <T s={24} w={600} c="#4b5d6a" style={{marginTop: 8}}>{l}</T>
          </div>
        );})}
      </div>
    </>
  );
};

const Caption: React.FC<{h: number; d: number; out: number; title: string; sub: string; accent: number}> = ({h, d, out, title, sub, accent}) => {
  const words = title.split(' ');
  const ts = fit(title, 116, 900), ss = fit(sub, 40, 940, 500);
  return (
    <div style={{...abs, top: 215, width: 1080}}>
      <div style={{display: 'flex', justifyContent: 'center'}}>
        <Rise f={h} d={d} h={140} out={out}>
          <div style={{display: 'flex', gap: 26, direction: 'rtl'}}>
            {words.map((w, i) => <T key={i} s={ts} c={i === accent ? C.flame : C.deep}>{w}</T>)}
          </div>
        </Rise>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 14}}>
        <Rise f={h} d={d + 6} h={60} out={out - 2}>
          <T s={ss} w={500} c="#3f5566">{sub}</T>
        </Rise>
      </div>
    </div>
  );
};

export const Planner: React.FC = () => {
  const h = useT();
  const enter = soft(h, 0);
  // camera: each step switch swings the card in 3D
  const swing = SW.reduce((a, t) => a + (h >= t ? 9 * (1 - soft(h, t)) * Math.cos((h - t) * 0.18) : 0), 0);
  const drift = ip(h, 0, 320, 1, 1.035);
  // morph: card collapses into the spark
  const m = ip(h, 296, 320, 0, 1, EASE.inOut);
  const cw = CARD.w + (64 - CARD.w) * m, ch = CARD.h + (64 - CARD.h) * m;
  const cx = CARD.x + CARD.w / 2, cy = CARD.y + CARD.h / 2;
  const panelX = (k: number) => {
    const inT = k === 0 ? -999 : SW[k - 1], outT = k === 2 ? 9999 : SW[k];
    const a = k === 0 ? 1 : snap(h, inT), b = h >= outT ? snap(h, outT) : 0;
    return (1 - a) * -CARD.w + b * CARD.w;
  };
  // finger
  const vis = TAPS.filter((tp) => h >= tp.t - 16 && h <= tp.t + 10);
  let fx = 0, fy = 0, press = 0, fo = 0;
  if (vis.length) {
    const tp = vis[0];
    const i = TAPS.indexOf(tp);
    const prev = TAPS[i - 1] && tp.t - TAPS[i - 1].t < 24 ? TAPS[i - 1] : {x: tp.x + 120, y: tp.y + 220};
    const k = ip(h, tp.t - 14, tp.t - 2, 0, 1, EASE.out);
    fx = prev.x + (tp.x - prev.x) * k; fy = prev.y + (tp.y - prev.y) * k;
    press = ip(h, tp.t - 3, tp.t, 0, 1) * (1 - ip(h, tp.t + 1, tp.t + 8));
    const nxt = TAPS[i + 1];
    fo = (TAPS[i - 1] && tp.t - TAPS[i - 1].t < 24 ? 1 : ip(h, tp.t - 16, tp.t - 10)) * (nxt && nxt.t - tp.t < 24 ? 1 : 1 - ip(h, tp.t + 4, tp.t + 10));
  }
  return (
    <AbsoluteFill style={{background: `rgba(251,246,234,${ip(h, 18, 28)})`}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - m}}>
        <Caption h={h} d={8} out={104} title="באיזה ערב?" sub="אפשר לבחור כמה ערבים, והמשפחות יצביעו" accent={1} />
        <Caption h={h} d={116} out={210} title="מה מביאים?" sub="המשפחות יבחרו מה להביא." accent={1} />
        <Caption h={h} d={222} out={292} title="מגיעים?" sub="מזמינים את המשפחות בוואטסאפ" accent={0} />
      </div>
      <div style={{position: 'absolute', inset: 0, perspective: 2200}}>
        <div style={{...abs, left: cx - cw / 2, top: cy - ch / 2, width: cw, height: ch, borderRadius: 44 + (32 - 44) * m,
          background: m > 0 ? `rgb(${255 - 0 * m},${255 - 69 * m},${255 - 183 * m})` : '#fff',
          boxShadow: `0 40px 90px rgba(16,61,102,${0.18 * (1 - m)})`, overflow: 'hidden',
          transform: `translateY(${(1 - enter) * 1300}px) rotateX(${(1 - enter) * 22}deg) rotateY(${swing}deg) scale(${drift})`}}>
          <div style={{...abs, left: 0, top: 0, width: CARD.w, height: CARD.h, opacity: 1 - ip(h, 296, 306),
            transform: `translate(${(cw - CARD.w) / 2}px, ${(ch - CARD.h) / 2}px)`}}>
            <div style={{...abs, inset: 0, transform: `translateX(${panelX(0)}px)`}}><Panel1 h={h} /></div>
            {h >= SW[0] && <div style={{...abs, inset: 0, transform: `translateX(${panelX(1)}px)`}}><Panel2 h={h} /></div>}
            {h >= SW[1] && <div style={{...abs, inset: 0, transform: `translateX(${panelX(2)}px)`}}><Panel3 h={h} /></div>}
          </div>
        </div>
      </div>
      {/* party tab: every step belongs to one party — site placeholder name */}
      <div style={{...abs, top: CARD.y - 44, width: 1080, display: 'flex', justifyContent: 'center', opacity: (1 - m) * ip(h, 16, 24),
        transform: `translateY(${(1 - enter) * 1300 + (1 - snap(h, 16)) * 30}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 30px', borderRadius: 40, background: C.deep,
          boxShadow: '0 12px 26px rgba(16,61,102,.3)', direction: 'rtl'}}>
          <T s={26} w={600} c={C.gold}>מסיבת חנוכה משפחתית</T>
          <div style={{width: 8, height: 8, borderRadius: 4, background: 'rgba(249,230,187,.6)'}} />
          <T s={26} c="#fff">חנוכה אצל משפחת כהן</T>
        </div>
      </div>
      {fo > 0 && <Finger x={fx} y={fy} press={press} o={fo} />}
      {m > 0.85 && <div style={{...abs, left: cx - 60, top: cy - 60, width: 120, height: 120, borderRadius: 60, transform: `scale(${pop(h, 318)})`,
        background: 'radial-gradient(circle, rgba(255,186,72,.65), rgba(234,128,35,0) 70%)'}} />}
    </AbsoluteFill>
  );
};
